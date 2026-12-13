import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { WebSocketServer, WebSocket } from 'ws';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = parseInt(process.env.PORT ?? '3000', 10);
const ID_RE = /^[A-Za-z0-9_-]{8,24}$/;
const NICK_RE = /^[\p{L}\p{N}_.-]{3,24}$/u;
const GRACE_MS = 30_000, WAIT_TTL_MS = 15 * 60_000, RING_MS = 45_000;
const SESSION_TTL = 30 * 24 * 3600 * 1000;
const FETCH_TIMEOUT_MS = 6000;
const scrypt = promisify(crypto.scrypt);
/* ---------------- storage ---------------- */
function fileKV(file) {
let map = new Map(), t = null, ready = false;
const persist = () => { clearTimeout(t); t = setTimeout(async () => { t = null; try { await fs.promises.mkdir(path.dirname(file), { recursive: true }); const tmp = file + '.tmp'; await fs.promises.writeFile(tmp, JSON.stringify(Object.fromEntries(map))); await fs.promises.rename(tmp, file); } catch (e) { console.error('kv', e.message); } }, 150); };
return {
kind: 'file',
async init() {
let raw;
try { raw = await fs.promises.readFile(file, 'utf8'); }
catch (e) { if (e.code !== 'ENOENT') console.error('kv read', e.message); map = new Map(); ready = true; return; }
try { map = new Map(Object.entries(JSON.parse(raw))); }
catch (e) {
console.error('kv: corrupt JSON in ' + file + ' (' + e.message + ') — backing up as ' + file + '.corrupt');
try { await fs.promises.rename(file, file + '.corrupt'); } catch (e2) { console.error('kv corrupt rename', e2.message); }
map = new Map();
}
ready = true;
},
async get(k) { return map.has(k) ? map.get(k) : null; },
async getMany(keys) { const out = new Map(); for (const k of keys) if (map.has(k)) out.set(k, map.get(k)); return out; },
async set(k, v) { map.set(k, v); persist(); },
async del(k) { map.delete(k); persist(); },
async list(p, limit) { const out = []; for (const [k, v] of map) { if (!k.startsWith(p)) continue; out.push(v); if (limit && out.length >= limit) break; } return out; },
async flush() {
clearTimeout(t); t = null;
if (!ready) return;
try { fs.mkdirSync(path.dirname(file), { recursive: true }); const tmp = file + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(Object.fromEntries(map))); fs.renameSync(tmp, file); }
catch (e) { console.error('kv flush', e.message); }
}
};
}
function supabaseKV(url, key) {
const base = url.replace(/\/$/, '') + '/rest/v1/direct_kv';
const isNewKey = key.startsWith('sb_');
const H = {
apikey: key,
'Content-Type': 'application/json',
'User-Agent': 'DIRECT-server/1.0',
...(isNewKey ? {} : { Authorization: 'Bearer ' + key })
};
const readErr = async r => {
let body = ''; try { body = (await r.text()).slice(0, 500); } catch { /* ignore */ }
let code = ''; try { code = JSON.parse(body).code || ''; } catch { /* ignore */ }
return { status: r.status, code, body };
};
const explain = ({ status, code, body }) => {
if (code === '42501' || /permission denied for (table|relation)/i.test(body))
return 'Missing GRANT for service_role on public.direct_kv. Run in Supabase SQL editor: '
+ 'grant select, insert, update, delete on table public.direct_kv to service_role;';
if (code === 'PGRST205' || status === 404)
return 'Table public.direct_kv not found (or Data API disabled). Create it: '
+ 'create table if not exists public.direct_kv (k text primary key, v jsonb not null);';
if (status === 401)
return 'API key rejected. Use a Secret key (sb_secret_...) or legacy service_role key from '
+ 'Settings -> API Keys, and make sure SUPABASE_URL points to the SAME project.';
if (/secret API key in browser/i.test(body))
return 'Supabase treated the request as a browser (User-Agent check).';
return 'Supabase error ' + status + (code ? ' [' + code + ']' : '') + ': ' + (body || '(empty body)');
};
const fetchR = async (u, o) => {
for (let attempt = 0; ; attempt++) {
let r;
try { r = await fetch(u, { ...o, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) }); }
catch (err) { if (attempt === 0) continue; throw err; }
if (r.status >= 500 && attempt === 0) continue;
return r;
}
};
const req = async (m, q, b, x) => {
const r = await fetchR(base + (q || ''), { method: m, headers: { ...H, ...(x || {}) }, body: b ? JSON.stringify(b) : undefined });
if (!r.ok) { const e = explain(await readErr(r)); console.error('Supabase:', e); throw new Error('kv ' + r.status); }
return r;
};
return {
kind: 'supabase (' + (isNewKey ? 'new secret key' : 'legacy JWT key') + ')',
async init() {
const probe = { k: '__direct_probe__', v: { t: Date.now() } };
const steps = [
['read', () => fetchR(base + '?select=k&limit=1', { headers: H })],
['write', () => fetchR(base, { method: 'POST', headers: { ...H, Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(probe) })],
['delete', () => fetchR(base + '?k=eq.__direct_probe__', { method: 'DELETE', headers: H })]
];
for (const [name, run] of steps) {
let r;
try { r = await run(); }
catch (err) { throw new Error('Cannot reach Supabase (' + name + '): ' + err.message + ' — check SUPABASE_URL.'); }
if (!r.ok) throw new Error(explain(await readErr(r)) + ' [step: ' + name + ']');
}
},
async get(k) { const j = await (await req('GET', '?k=eq.' + encodeURIComponent(k) + '&select=v')).json(); return j[0] ? j[0].v : null; },
async getMany(keys) {
const out = new Map();
const uniq = [...new Set((keys || []).filter(k => typeof k === 'string' && k.length))];
for (let i = 0; i < uniq.length; i += 100) {
const part = uniq.slice(i, i + 100);
const val = 'in.(' + part.map(k => '"' + k.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"').join(',') + ')';
const j = await (await req('GET', '?k=' + encodeURIComponent(val) + '&select=k,v&limit=' + part.length)).json();
for (const row of j) out.set(row.k, row.v);
}
return out;
},
async set(k, v) { await req('POST', '', { k, v }, { Prefer: 'resolution=merge-duplicates,return=minimal' }); },
async del(k) { await req('DELETE', '?k=eq.' + encodeURIComponent(k)); },
async list(p, limit) {
const PAGE = 1000;
const out = [];
for (let offset = 0; ; offset += PAGE) {
const want = limit ? Math.min(PAGE, limit - out.length) : PAGE;
if (want <= 0) break;
const j = await (await req('GET', '?k=like.' + encodeURIComponent(p) + '*&select=v&order=k.asc&limit=' + want + '&offset=' + offset)).json();
for (const x of j) out.push(x.v);
if (j.length < want) break;
}
return out;
},
async flush() {}
};
}
const SB_URL = (process.env.SUPABASE_URL || '').trim();
const SB_KEY = (process.env.SUPABASE_SERVICE_KEY || '').trim();
const IS_PROD = process.env.RENDER === 'true' || process.env.NODE_ENV === 'production';
if (IS_PROD && (!SB_URL || !SB_KEY)) {
console.error('Production requires SUPABASE_URL and SUPABASE_SERVICE_KEY — fileKV is dev-only (ephemeral FS on Render).');
process.exit(1);
}
const KV = (SB_URL && SB_KEY) ? supabaseKV(SB_URL, SB_KEY) : fileKV(process.env.DATA_FILE || path.join(__dirname, 'data', 'direct.json'));
/* ---------------- helpers ---------------- */
async function hashPw(pw) { const salt = crypto.randomBytes(16); const h = await scrypt(pw, salt, 64); return { salt: salt.toString('hex'), hash: h.toString('hex') }; }
async function verifyPw(pw, rec) { try { const h = await scrypt(pw, Buffer.from(rec.salt, 'hex'), 64); return crypto.timingSafeEqual(h, Buffer.from(rec.hash, 'hex')); } catch { return false; } }
const AVATAR_RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
const AVATAR_MAX = 200000;
const validAvatar = a => !a || (AVATAR_RE.test(a) && a.length <= AVATAR_MAX);
const safeAvatar = a => (typeof a === 'string' && a.length <= AVATAR_MAX && AVATAR_RE.test(a)) ? a : '';
const pub = u => ({ id: u.id, nickname: u.nickname, name: u.name || '', avatar: safeAvatar(u.avatar), gender: u.gender || 'n' });
const newId = () => crypto.randomBytes(9).toString('base64url');
const newToken = () => crypto.randomBytes(24).toString('base64url');
const hits = new Map();
function rateOk(ip) { const now = Date.now(); let r = hits.get(ip); if (!r || now - r.t > 60000) { r = { t: now, n: 0 }; hits.set(ip, r); } return ++r.n <= 200; }
const nickKey = n => 'name:' + n.toLowerCase();
const readIndex = v => typeof v === 'string' ? v : v?.id || null;
const cleanName = v => String(v || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 40);
const validGender = g => ['f', 'm', 'n'].includes(g);
/* ---------------- per-key mutex ---------------- */
const keyLocks = new Map();
function withKeyLock(key, fn) {
const prev = keyLocks.get(key) || Promise.resolve();
const run = prev.then(() => fn());
const tail = run.then(() => {}, () => {});
keyLocks.set(key, tail);
tail.then(() => { if (keyLocks.get(key) === tail) keyLocks.delete(key); });
return run;
}
async function requireAuth(req, res, next) {
try {
const h = req.headers.authorization || '';
const tok = h.startsWith('Bearer ') ? h.slice(7) : '';
if (!tok) return res.status(401).json({ error: 'unauthorized' });
const s = await KV.get('sess:' + tok);
if (!s || s.exp < Date.now()) return res.status(401).json({ error: 'unauthorized' });
const u = await KV.get('user:' + s.userId);
if (!u) return res.status(401).json({ error: 'unauthorized' });
req.user = u; req.token = tok; next();
} catch { res.status(503).json({ error: 'storage' }); }
}
const contactsOf = uid => KV.get('contacts:' + uid).then(v => v || []);
async function addContact(uid, peer) {
if (!uid || !peer || uid === peer) return;
await withKeyLock('contacts:' + uid, async () => {
const list = await contactsOf(uid);
if (list.some(c => c.id === peer)) return;
list.unshift({ id: peer, at: Date.now(), alias: '', photo: '' });
await KV.set('contacts:' + uid, list.slice(0, 300));
});
}
async function addHistory(uid, peer, entry) {
if (!uid || !peer || uid === peer) return;
const k = 'hist:' + uid + ':' + peer;
await withKeyLock(k, async () => {
const list = (await KV.get(k)) || [];
list.unshift({ at: Date.now(), ...entry });
await KV.set(k, list.slice(0, 50));
});
}
const touchSeen = uid => { if (uid) KV.set('seen:' + uid, Date.now()).catch(() => {}); };
async function presenceOf(uid) {
const set = online.get(uid);
const on = !!set && [...set].some(w => w.readyState === WebSocket.OPEN);
return { online: on, lastSeen: (await KV.get('seen:' + uid)) || null };
}
function buildIceServers(label = '') {
const stun = (process.env.STUN_URLS ?? 'stun:stun.l.google.com:19302,stun:stun1.l.google.com:19302').split(',').map(s => s.trim()).filter(Boolean);
const servers = []; if (stun.length) servers.push({ urls: stun });
const turnUrls = (process.env.TURN_URLS ?? '').split(',').map(s => s.trim()).filter(Boolean);
const secret = process.env.TURN_SECRET, user = process.env.TURN_USERNAME, pass = process.env.TURN_PASSWORD;
if (turnUrls.length && secret) {
const ttl = Math.max(60, parseInt(process.env.TURN_TTL_SECONDS ?? '3600', 10) || 3600);
const username = `${Math.floor(Date.now() / 1000) + ttl}${label ? ':' + label : ''}`;
servers.push({ urls: turnUrls, username, credential: crypto.createHmac('sha1', secret).update(username).digest('base64') });
} else if (turnUrls.length && user && pass) servers.push({ urls: turnUrls, username: user, credential: pass });
return servers;
}
/* ---------------- HTTP API ---------------- */
const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
res.setHeader('X-Content-Type-Options', 'nosniff');
res.setHeader('Referrer-Policy', 'no-referrer');
res.setHeader('Permissions-Policy', 'camera=(self), microphone=(self), display-capture=()');
res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' blob: mediastream:; connect-src 'self' ws: wss:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
next();
});
app.get('/healthz', (_q, r) => r.type('text').send('ok'));
app.use('/api', express.json({ limit: '300kb' }));
const ipOf = r => r.headers['x-forwarded-for']?.split(',')[0].trim() || r.socket.remoteAddress;
const fail = (r, code, st = 400) => r.status(st).json({ error: code });
app.post('/api/register', async (req, res) => {
try {
if (!rateOk(ipOf(req))) return fail(res, 'rate', 429);
const nick = String(req.body?.nickname || '').trim(), pass = String(req.body?.password || '');
if (!NICK_RE.test(nick)) return fail(res, 'badNick');
if (pass.length < 6) return fail(res, 'badPass');
const gender = String(req.body?.gender || '');
if (!validGender(gender)) return fail(res, 'gender');
const name = cleanName(req.body?.name);
const avatar = String(req.body?.avatar || '');
if (!validAvatar(avatar)) return fail(res, 'avatar');
const nk = nickKey(nick);
const made = await withKeyLock(nk, async () => {
if (await KV.get(nk)) return null;
const id = newId();
const user = { id, nickname: nick, pass: await hashPw(pass), name, avatar, gender, createdAt: Date.now() };
await KV.set('user:' + id, user); await KV.set(nk, { id, nickname: nick });
return user;
});
if (!made) return fail(res, 'nickTaken');
const token = newToken(); await KV.set('sess:' + token, { userId: made.id, exp: Date.now() + SESSION_TTL });
touchSeen(made.id);
res.json({ token, user: pub(made) });
} catch { fail(res, 'storage', 503); }
});
app.post('/api/login', async (req, res) => {
try {
if (!rateOk(ipOf(req))) return fail(res, 'rate', 429);
const nick = String(req.body?.nickname || '').trim(), pass = String(req.body?.password || '');
const id = readIndex(await KV.get(nickKey(nick)));
const u = id ? await KV.get('user:' + id) : null;
if (!u || !(await verifyPw(pass, u.pass))) return fail(res, 'badLogin', 401);
const token = newToken(); await KV.set('sess:' + token, { userId: u.id, exp: Date.now() + SESSION_TTL });
touchSeen(u.id);
res.json({ token, user: pub(u) });
} catch { fail(res, 'storage', 503); }
});
app.post('/api/logout', requireAuth, async (req, res) => {
try { await KV.del('sess:' + req.token); touchSeen(req.user.id); res.json({ ok: true }); } catch { fail(res, 'storage', 503); }
});
app.get('/api/me', requireAuth, (req, res) => res.json({ user: pub(req.user) }));
app.patch('/api/me', requireAuth, async (req, res) => {
try {
const u = req.user, b = req.body || {};
if (b.nickname !== undefined) {
const nick = String(b.nickname).trim();
if (!NICK_RE.test(nick)) return fail(res, 'badNick');
const nk = nickKey(nick), ok = nickKey(u.nickname);
const taken = await withKeyLock(nk, async () => {
if (nk !== ok && await KV.get(nk)) return true;
if (nk !== ok) await KV.del(ok);
u.nickname = nick;
await KV.set(nk, { id: u.id, nickname: nick });
return false;
});
if (taken) return fail(res, 'nickTaken');
}
if (b.password) {
if (String(b.password).length < 6) return fail(res, 'badPass');
if (!(await verifyPw(String(b.currentPassword || ''), u.pass))) return fail(res, 'currentPass', 403);
u.pass = await hashPw(String(b.password));
}
if (b.name !== undefined) u.name = cleanName(b.name);
if (b.gender !== undefined) { if (!validGender(b.gender)) return fail(res, 'gender'); u.gender = b.gender; }
if (b.avatar !== undefined) {
const a = String(b.avatar || '');
if (!validAvatar(a)) return fail(res, 'avatar');
u.avatar = a;
}
await KV.set('user:' + u.id, u); res.json({ user: pub(u) });
} catch { fail(res, 'storage', 503); }
});
app.get('/api/stats', requireAuth, async (req, res) => {
try {
const uid = req.user.id;
const lists = await KV.list('hist:' + uid + ':');
let calls = 0, ms = 0;
for (const l of lists) for (const e of (l || [])) { calls++; if (e.status === 'completed') ms += e.duration || 0; }
res.json({ contacts: (await contactsOf(uid)).length, calls, ms, since: req.user.createdAt || null });
} catch { fail(res, 'storage', 503); }
});
app.post('/api/presence', requireAuth, async (req, res) => {
try {
const ids = Array.isArray(req.body?.ids) ? req.body.ids.slice(0, 60) : [];
const out = {};
for (const id of ids) if (typeof id === 'string' && ID_RE.test(id)) out[id] = await presenceOf(id);
res.json({ presence: out });
} catch { fail(res, 'storage', 503); }
});
app.get('/api/contacts', requireAuth, async (req, res) => {
try {
const list = await contactsOf(req.user.id);
const users = await KV.getMany(list.map(c => 'user:' + c.id));
const out = [];
for (const c of list) {
const u = users.get('user:' + c.id);
if (u) out.push({ user: pub(u), at: c.at, alias: c.alias || '', photo: safeAvatar(c.photo), presence: await presenceOf(u.id) });
}
res.json({ contacts: out });
} catch { fail(res, 'storage', 503); }
});
app.post('/api/contacts', requireAuth, async (req, res) => {
try {
const nick = String(req.body?.nickname || '').trim();
const id = readIndex(await KV.get(nickKey(nick)));
const u = id ? await KV.get('user:' + id) : null;
if (!u) return fail(res, 'noUser', 404);
if (u.id === req.user.id) return fail(res, 'self');
await addContact(req.user.id, u.id);
res.json({ contact: { user: pub(u), at: Date.now(), alias: '', photo: '', presence: await presenceOf(u.id) } });
} catch { fail(res, 'storage', 503); }
});
app.patch('/api/contacts/:id', requireAuth, async (req, res) => {
try {
const updated = await withKeyLock('contacts:' + req.user.id, async () => {
const list = await contactsOf(req.user.id);
const c = list.find(x => x.id === req.params.id);
if (!c) return null;
if (req.body?.name !== undefined) c.alias = cleanName(req.body.name);
if (req.body?.photo !== undefined) {
const p = String(req.body.photo || '');
if (!validAvatar(p)) return { badAvatar: true };
c.photo = p;
}
await KV.set('contacts:' + req.user.id, list);
return c;
});
if (!updated) return fail(res, 'noUser', 404);
if (updated.badAvatar) return fail(res, 'avatar');
const u = await KV.get('user:' + updated.id);
if (!u) return fail(res, 'noUser', 404);
res.json({ contact: { user: pub(u), at: updated.at, alias: updated.alias || '', photo: safeAvatar(updated.photo), presence: await presenceOf(u.id) } });
} catch { fail(res, 'storage', 503); }
});
app.delete('/api/contacts/:id', requireAuth, async (req, res) => {
try {
await withKeyLock('contacts:' + req.user.id, async () => {
const list = (await contactsOf(req.user.id)).filter(c => c.id !== req.params.id);
await KV.set('contacts:' + req.user.id, list);
});
res.json({ ok: true });
} catch { fail(res, 'storage', 503); }
});
app.get('/api/search', requireAuth, async (req, res) => {
try {
const q = String(req.query.q || '').trim().toLowerCase();
if (q.length < 2) return res.json({ users: [] });
const idx = await KV.list('name:');
const mine = new Map((await contactsOf(req.user.id)).map(c => [c.id, c]));
const out = [];
for (const e of idx) {
if (out.length >= 20) break;
let id = readIndex(e), nick = typeof e === 'string' ? null : e.nickname;
if (!id) continue;
if (!nick) { const u = await KV.get('user:' + id); if (!u) continue; nick = u.nickname; }
if (id === req.user.id || !nick.toLowerCase().includes(q)) continue;
const u = await KV.get('user:' + id); if (!u) continue;
const c = mine.get(id);
out.push({ ...pub(u), saved: mine.has(id), alias: c?.alias || '', photo: safeAvatar(c?.photo), presence: await presenceOf(id) });
}
res.json({ users: out });
} catch { fail(res, 'storage', 503); }
});
app.get('/api/history/:peer', requireAuth, async (req, res) => {
try {
if (!ID_RE.test(req.params.peer)) return res.json({ history: [] });
res.json({ history: (await KV.get('hist:' + req.user.id + ':' + req.params.peer)) || [] });
}
catch { fail(res, 'storage', 503); }
});
app.use(express.static(path.join(__dirname, 'public')));
const server = http.createServer(app);
/* ---------------- live rooms + presence ---------------- */
const rooms = new Map();
const online = new Map();
const send = (ws, o) => { if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(o)); };
const otherSeat = (r, t) => { for (const s of r.seats.values()) if (s.token !== t) return s; return null; };
const newRoomId = () => { let id; do { id = newId(); } while (rooms.has(id)); return id; };
const socketsOf = uid => [...(online.get(uid) || [])].filter(w => w.readyState === WebSocket.OPEN);
const freeSockets = uid => socketsOf(uid).filter(w => !w.meta.roomId);
const broadcastPresence = uid => {
presenceOf(uid).then(p => {
for (const ws of wss.clients) if (ws.userId && ws.userId !== uid && ws.readyState === WebSocket.OPEN) send(ws, { type: 'presence', id: uid, ...p });
}).catch(() => {});
};
function finalizeRoom(r, status) {
if (r.finalized) return; r.finalized = true;
const a = r.aUser, b = r.bUser;
if (!a || !b || a === b) return;
const dur = r.pairedAt ? Date.now() - r.pairedAt : 0;
const st = status || (r.pairedAt ? 'completed' : 'cancelled');
const video = r.video !== false;
addHistory(a, b, { dir: 'out', status: st, duration: dur, video }).catch(() => {});
addHistory(b, a, { dir: 'in', status: st === 'completed' ? 'completed' : st === 'declined' ? 'declined' : 'missed', duration: dur, video }).catch(() => {});
if (st === 'completed') { addContact(a, b).catch(() => {}); addContact(b, a).catch(() => {}); }
}
function dropRoom(r, status) {
finalizeRoom(r, status);
clearTimeout(r.ringTimer);
for (const s of r.seats.values()) { clearTimeout(s.graceTimer); if (s.ws) s.ws.meta = { ...s.ws.meta, roomId: null, token: null }; }
rooms.delete(r.id);
}
function removeSeat(r, s, reason) {
clearTimeout(s.graceTimer);
if (r.pairedAt) finalizeRoom(r, 'completed');
r.seats.delete(s.token);
const p = otherSeat(r, s.token);
if (p) send(p.ws, { type: reason });
if (!r.seats.size) dropRoom(r);
}
function holdSeat(r, s) {
s.ws = null;
const p = otherSeat(r, s.token);
if (p) send(p.ws, { type: 'peer-disconnected' });
s.graceTimer = setTimeout(() => removeSeat(r, s, 'peer-left'), GRACE_MS);
}
function seatUser(r, ws, id, role) {
const token = newToken();
r.seats.set(token, { token, role, ws, graceTimer: null, userId: ws.userId || null });
if (ws.userId) { if (role === 'initiator') r.aUser = ws.userId; else r.bUser = ws.userId; }
if (role === 'responder') { r.paired = true; r.pairedAt = Date.now(); }
ws.meta = { ...ws.meta, roomId: id, token };
return token;
}
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? '').split(',').map(s => s.trim()).filter(Boolean);
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 256 * 1024, verifyClient: ({ origin }) => !allowedOrigins.length || allowedOrigins.includes(origin) });
wss.on('connection', (ws, req) => {
ws.isAlive = true; ws.userId = null; ws.meta = { roomId: null, token: null }; ws._chain = Promise.resolve();
const ip = ipOf(req);
ws.on('pong', () => { ws.isAlive = true; });
const handleMessage = async raw => {
let m; try { m = JSON.parse(raw); } catch { return; }
if (!m || typeof m.type !== 'string') return;
const r = ws.meta.roomId ? rooms.get(ws.meta.roomId) : null;
const s = r ? r.seats.get(ws.meta.token) : null;
try {
switch (m.type) {
case 'auth': {
const sess = await KV.get('sess:' + String(m.token || ''));
if (!sess || sess.exp < Date.now()) return send(ws, { type: 'auth-failed' });
const u = await KV.get('user:' + sess.userId);
if (!u) return send(ws, { type: 'auth-failed' });
const wasOffline = !socketsOf(u.id).length;
ws.userId = u.id;
if (!online.has(u.id)) online.set(u.id, new Set());
online.get(u.id).add(ws);
touchSeen(u.id);
send(ws, { type: 'authed', user: pub(u) });
if (wasOffline) broadcastPresence(u.id);
break;
}
case 'create': {
if (!rateOk(ip) || ws.meta.roomId) return;
const id = newRoomId(); const rr = { id, seats: new Map(), createdAt: Date.now(), paired: false, video: true }; rooms.set(id, rr);
const token = seatUser(rr, ws, id, 'initiator');
send(ws, { type: 'created', id, token, role: 'initiator', iceServers: buildIceServers(id) });
break;
}
case 'join': {
if (!rateOk(ip) || ws.meta.roomId) return;
const id = String(m.id ?? '');
if (!ID_RE.test(id)) return send(ws, { type: 'error', code: 'not-found', fatal: true });
const rr = rooms.get(id);
if (!rr) return send(ws, { type: 'error', code: 'not-found', fatal: true });
if (rr.seats.size >= 2) return send(ws, { type: 'error', code: 'room-full', fatal: true });
const token = seatUser(rr, ws, id, 'responder');
send(ws, { type: 'joined', id, token, role: 'responder', iceServers: buildIceServers(id) });
const p = otherSeat(rr, token); if (p) send(p.ws, { type: 'peer-joined' });
break;
}
case 'call': {
if (!rateOk(ip) || ws.meta.roomId || !ws.userId) return send(ws, { type: 'call-failed', code: 'unauthorized' });
const toId = String(m.to || '');
if (!ID_RE.test(toId)) return send(ws, { type: 'call-failed', code: 'noUser' });
const target = await KV.get('user:' + toId);
if (!target) return send(ws, { type: 'call-failed', code: 'noUser' });
if (target.id === ws.userId) return send(ws, { type: 'call-failed', code: 'self' });
const peers = freeSockets(target.id);
if (!peers.length) return send(ws, { type: 'call-failed', code: 'unavailable' });
const me = await KV.get('user:' + ws.userId);
const id = newRoomId();
const video = m.video !== false;
const rr = { id, seats: new Map(), createdAt: Date.now(), paired: false, calleeId: target.id, bUser: target.id, ringing: true, video };
rooms.set(id, rr);
const token = seatUser(rr, ws, id, 'initiator');
send(ws, { type: 'created', id, token, role: 'initiator', direct: true, callee: pub(target), iceServers: buildIceServers(id) });
for (const p of peers) send(p, { type: 'incoming', id, from: pub(me), video });
rr.ringTimer = setTimeout(() => {
const live = rooms.get(id); if (!live) return;
for (const p of socketsOf(live.calleeId)) send(p, { type: 'incoming-cancel', id });
const initiator = [...live.seats.values()][0];
if (initiator) send(initiator.ws, { type: 'call-timeout' });
dropRoom(live, 'missed');
}, RING_MS);
break;
}
case 'accept': {
const rr = rooms.get(String(m.id || ''));
if (!rr || !rr.ringing || rr.calleeId !== ws.userId || ws.meta.roomId) return send(ws, { type: 'call-failed', code: 'not-found' });
if (rr.seats.size >= 2) return send(ws, { type: 'call-failed', code: 'room-full' });
clearTimeout(rr.ringTimer); rr.ringing = false;
const token = seatUser(rr, ws, rr.id, 'responder');
send(ws, { type: 'joined', id: rr.id, token, role: 'responder', iceServers: buildIceServers(rr.id) });
const p = otherSeat(rr, token); if (p) send(p.ws, { type: 'peer-joined' });
for (const w of socketsOf(rr.calleeId)) if (w !== ws) send(w, { type: 'incoming-cancel', id: rr.id });
break;
}
case 'decline': {
const rr = rooms.get(String(m.id || ''));
if (!rr || rr.calleeId !== ws.userId) return;
const initiator = [...rr.seats.values()][0];
if (initiator) send(initiator.ws, { type: 'declined' });
for (const w of socketsOf(rr.calleeId)) send(w, { type: 'incoming-cancel', id: rr.id });
dropRoom(rr, 'declined');
break;
}
case 'resume': {
if (!rateOk(ip)) return;
const id = String(m.id ?? ''), token = String(m.token ?? '');
const rr = ID_RE.test(id) ? rooms.get(id) : null; const ss = rr?.seats.get(token);
if (!rr || !ss) return send(ws, { type: 'resume-failed' });
clearTimeout(ss.graceTimer);
if (ss.ws && ss.ws !== ws) { send(ss.ws, { type: 'superseded' }); ss.ws.close(); }
ss.ws = ws; ws.meta = { ...ws.meta, roomId: id, token };
const p = otherSeat(rr, token);
send(ws, { type: 'resumed', role: ss.role, peerPresent: !!p, iceServers: buildIceServers(id) });
if (p) send(p.ws, { type: 'peer-reconnected' });
break;
}
case 'signal': { if (!r || !s || s.ws !== ws || !m.data || typeof m.data !== 'object') return; const p = otherSeat(r, s.token); if (p) send(p.ws, { type: 'signal', data: m.data }); break; }
case 'restart-request':
case 'media-state': {
if (!r || !s || s.ws !== ws) return;
if (m.type === 'media-state' && m.cam) r.video = true;
const p = otherSeat(r, s.token);
if (p) send(p.ws, m.type === 'media-state' ? { type: 'media-state', mic: !!m.mic, cam: !!m.cam } : { type: 'restart-request' });
break;
}
case 'leave': {
if (r && s && s.ws === ws) {
if (r.ringing) { for (const w of socketsOf(r.calleeId)) send(w, { type: 'incoming-cancel', id: r.id }); dropRoom(r, 'cancelled'); }
else removeSeat(r, s, 'peer-left');
}
ws.meta = { ...ws.meta, roomId: null, token: null };
break;
}
case 'ping': send(ws, { type: 'pong' }); break;
}
} catch { send(ws, { type: 'error', code: 'storage' }); }
};
ws.on('message', raw => { ws._chain = ws._chain.then(() => handleMessage(raw)).catch(() => {}); });
ws.on('close', () => {
const uid = ws.userId;
if (uid && online.has(uid)) {
online.get(uid).delete(ws);
if (!online.get(uid).size) { online.delete(uid); touchSeen(uid); broadcastPresence(uid); }
}
const r = ws.meta.roomId ? rooms.get(ws.meta.roomId) : null;
const s = r ? r.seats.get(ws.meta.token) : null;
if (r && s && s.ws === ws) { if (r.ringing) { for (const w of socketsOf(r.calleeId)) send(w, { type: 'incoming-cancel', id: r.id }); dropRoom(r, 'cancelled'); } else holdSeat(r, s); }
});
});
const hb = setInterval(() => { for (const ws of wss.clients) { if (!ws.isAlive) { ws.terminate(); continue; } ws.isAlive = false; ws.ping(); } }, 25000);
const sweep = setInterval(() => {
const now = Date.now();
for (const r of rooms.values()) if (!r.paired && !r.ringing && r.seats.size === 1 && now - r.createdAt > WAIT_TTL_MS) { for (const s of r.seats.values()) { clearTimeout(s.graceTimer); send(s.ws, { type: 'room-expired' }); } dropRoom(r); }
for (const [ip, rec] of hits) if (now - rec.t > 300000) hits.delete(ip);
for (const uid of online.keys()) touchSeen(uid);
}, 60000);
KV.init().then(() => server.listen(PORT, () => console.log(`DIRECT on :${PORT} · store=${KV.kind} · TURN ${process.env.TURN_URLS ? 'on' : 'off'}`)))
.catch(e => { console.error('Store init failed:', e.message); process.exit(1); });
let shuttingDown = false;
function shutdown(code = 0) {
if (shuttingDown) return; shuttingDown = true;
clearInterval(hb); clearInterval(sweep);
for (const ws of wss.clients) ws.terminate();
Promise.resolve(KV.flush?.()).catch(() => {}).finally(() => {
server.close(() => process.exit(code));
setTimeout(() => process.exit(code), 1500);
});
}
process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
process.on('unhandledRejection', err => { console.error('unhandledRejection', err); shutdown(1); });
process.on('uncaughtException', err => { console.error('uncaughtException', err); shutdown(1); });
