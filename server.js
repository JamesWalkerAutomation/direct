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
const GRACE_MS = 30_000;
const WAIT_TTL_MS = 15 * 60_000;
const SESSION_TTL = 30 * 24 * 3600 * 1000;
const scrypt = promisify(crypto.scrypt);

/* ---------------- durable key/value store ---------------- */
function fileKV(file) {
  let map = new Map(), t = null;
  const persist = () => { clearTimeout(t); t = setTimeout(async () => { try { const obj = Object.fromEntries(map); await fs.promises.mkdir(path.dirname(file), { recursive: true }); const tmp = file + '.tmp'; await fs.promises.writeFile(tmp, JSON.stringify(obj)); await fs.promises.rename(tmp, file); } catch (e) { console.error('kv persist', e.message); } }, 150); };
  return {
    async init() { try { map = new Map(Object.entries(JSON.parse(await fs.promises.readFile(file, 'utf8')))); } catch { map = new Map(); } },
    async get(k) { return map.has(k) ? map.get(k) : null; },
    async set(k, v) { map.set(k, v); persist(); },
    async del(k) { map.delete(k); persist(); },
    async list(p) { const out = []; for (const [k, v] of map) if (k.startsWith(p)) out.push(v); return out; }
  };
}
function supabaseKV(url, key) {
  const base = url.replace(/\/$/, '') + '/rest/v1/direct_kv';
  const H = { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' };
  const req = async (method, q, body, extra) => { const r = await fetch(base + (q || ''), { method, headers: { ...H, ...(extra || {}) }, body: body ? JSON.stringify(body) : undefined }); if (!r.ok) throw new Error('kv ' + r.status); return r; };
  return {
    async init() { await req('GET', '?select=k&limit=1'); },
    async get(k) { const j = await (await req('GET', '?k=eq.' + encodeURIComponent(k) + '&select=v')).json(); return j[0] ? j[0].v : null; },
    async set(k, v) { await req('POST', '', { k, v }, { Prefer: 'resolution=merge-duplicates,return=minimal' }); },
    async del(k) { await req('DELETE', '?k=eq.' + encodeURIComponent(k)); },
    async list(p) { const j = await (await req('GET', '?k=like.' + encodeURIComponent(p) + '*&select=v')).json(); return j.map(x => x.v); }
  };
}
const KV = (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY)
  ? supabaseKV(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY)
  : fileKV(process.env.DATA_FILE || path.join(__dirname, 'data', 'direct.json'));

/* ---------------- helpers ---------------- */
async function hashPw(pw) { const salt = crypto.randomBytes(16); const h = await scrypt(pw, salt, 64); return { salt: salt.toString('hex'), hash: h.toString('hex') }; }
async function verifyPw(pw, rec) { try { const h = await scrypt(pw, Buffer.from(rec.salt, 'hex'), 64); return crypto.timingSafeEqual(h, Buffer.from(rec.hash, 'hex')); } catch { return false; } }
const pub = u => ({ id: u.id, nickname: u.nickname, name: u.name || '', avatar: u.avatar || '' });
const newId = () => crypto.randomBytes(9).toString('base64url');
const newToken = () => crypto.randomBytes(24).toString('base64url');
const hits = new Map();
function rateOk(ip) { const now = Date.now(); let r = hits.get(ip); if (!r || now - r.t > 60000) { r = { t: now, n: 0 }; hits.set(ip, r); } return ++r.n <= 240; }
async function auth(req, res, next) {
  try {
    const h = req.headers.authorization || ''; const tok = h.startsWith('Bearer ') ? h.slice(7) : '';
    if (!tok) return res.status(401).json({ error: 'unauthorized' });
    const s = await KV.get('sess:' + tok); if (!s || s.exp < Date.now()) return res.status(401).json({ error: 'unauthorized' });
    const u = await KV.get('user:' + s.userId); if (!u) return res.status(401).json({ error: 'unauthorized' });
    req.user = u; req.token = tok; next();
  } catch { res.status(503).json({ error: 'storage' }); }
}
function buildIceServers(label = '') {
  const stun = (process.env.STUN_URLS ?? 'stun:stun.l.google.com:19302,stun:stun1.l.google.com:19302').split(',').map(s => s.trim()).filter(Boolean);
  const servers = []; if (stun.length) servers.push({ urls: stun });
  const turnUrls = (process.env.TURN_URLS ?? '').split(',').map(s => s.trim()).filter(Boolean);
  const secret = process.env.TURN_SECRET, user = process.env.TURN_USERNAME, pass = process.env.TURN_PASSWORD;
  if (turnUrls.length && secret) { const ttl = Math.max(60, parseInt(process.env.TURN_TTL_SECONDS ?? '3600', 10) || 3600); const username = `${Math.floor(Date.now() / 1000) + ttl}${label ? ':' + label : ''}`; const credential = crypto.createHmac('sha1', secret).update(username).digest('base64'); servers.push({ urls: turnUrls, username, credential }); }
  else if (turnUrls.length && user && pass) servers.push({ urls: turnUrls, username: user, credential: pass });
  return servers;
}

/* ---------------- contacts + history ---------------- */
async function getContacts(uid) { return (await KV.get('contacts:' + uid)) || {}; }
async function addContact(uid, cid) { if (!cid || uid === cid) return; const c = await getContacts(uid); if (!c[cid]) { c[cid] = { addedAt: Date.now(), history: [] }; await KV.set('contacts:' + uid, c); } }
async function recordCall(room, duration) {
  const seats = [...room.seats.values()];
  for (const s of seats) {
    if (!s.userId) continue;
    const other = seats.find(x => x !== s);
    if (!other || !other.userId) continue;
    const c = await getContacts(s.userId);
    if (!c[other.userId]) c[other.userId] = { addedAt: Date.now(), history: [] };
    c[other.userId].history.unshift({ ts: Date.now(), duration, direction: s.role === 'initiator' ? 'out' : 'in' });
    if (c[other.userId].history.length > 50) c[other.userId].history.length = 50;
    await KV.set('contacts:' + s.userId, c);
  }
}
function finalizeCall(room) { if (room.startedAt && !room.recorded) { room.recorded = true; recordCall(room, Math.max(0, Math.round((Date.now() - room.startedAt) / 1000))).catch(() => {}); } }

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'camera=(self), microphone=(self), display-capture=()');
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; media-src 'self' blob: mediastream:; connect-src 'self' ws: wss:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
  next();
});
app.get('/healthz', (_req, res) => res.type('text').send('ok'));
app.use('/api', express.json({ limit: '300kb' }));
const ipOf = req => req.headers['x-forwarded-for']?.split(',')[0].trim() || req.socket.remoteAddress;
const fail = (res, code, status = 400) => res.status(status).json({ error: code });

app.post('/api/register', async (req, res) => {
  try {
    if (!rateOk(ipOf(req))) return fail(res, 'rate', 429);
    const nick = String(req.body?.nickname || '').trim(), pass = String(req.body?.password || '');
    if (!NICK_RE.test(nick)) return fail(res, 'badNick');
    if (pass.length < 6) return fail(res, 'badPass');
    const key = 'name:' + nick.toLowerCase();
    if (await KV.get(key)) return fail(res, 'nickTaken');
    const id = newId();
    const user = { id, nickname: nick, pass: await hashPw(pass), name: '', avatar: '', createdAt: Date.now() };
    await KV.set('user:' + id, user); await KV.set(key, id);
    const token = newToken(); await KV.set('sess:' + token, { userId: id, exp: Date.now() + SESSION_TTL });
    res.json({ token, user: pub(user) });
  } catch { fail(res, 'storage', 503); }
});
app.post('/api/login', async (req, res) => {
  try {
    if (!rateOk(ipOf(req))) return fail(res, 'rate', 429);
    const nick = String(req.body?.nickname || '').trim().toLowerCase(), pass = String(req.body?.password || '');
    const id = await KV.get('name:' + nick); const u = id ? await KV.get('user:' + id) : null;
    if (!u || !(await verifyPw(pass, u.pass))) return fail(res, 'badLogin', 401);
    const token = newToken(); await KV.set('sess:' + token, { userId: u.id, exp: Date.now() + SESSION_TTL });
    res.json({ token, user: pub(u) });
  } catch { fail(res, 'storage', 503); }
});
app.post('/api/logout', auth, async (req, res) => { try { await KV.del('sess:' + req.token); res.json({ ok: true }); } catch { fail(res, 'storage', 503); } });
app.get('/api/me', auth, (req, res) => res.json({ user: pub(req.user) }));
app.patch('/api/me', auth, async (req, res) => {
  try {
    const u = req.user, b = req.body || {};
    if (b.nickname !== undefined) {
      const nick = String(b.nickname).trim(); if (!NICK_RE.test(nick)) return fail(res, 'badNick');
      const nk = 'name:' + nick.toLowerCase(), ok = 'name:' + u.nickname.toLowerCase();
      if (nk !== ok) { if (await KV.get(nk)) return fail(res, 'nickTaken'); await KV.del(ok); await KV.set(nk, u.id); }
      u.nickname = nick;
    }
    if (b.password) { if (String(b.password).length < 6) return fail(res, 'badPass'); if (!(await verifyPw(String(b.currentPassword || ''), u.pass))) return fail(res, 'currentPass', 403); u.pass = await hashPw(String(b.password)); }
    if (b.name !== undefined) u.name = String(b.name).replace(/[\u0000-\u001f]/g, '').slice(0, 40);
    if (b.avatar !== undefined) { const a = String(b.avatar || ''); if (a && (!/^data:image\/(png|jpeg|webp);base64,/.test(a) || a.length > 200000)) return fail(res, 'avatar'); u.avatar = a; }
    await KV.set('user:' + u.id, u); res.json({ user: pub(u) });
  } catch { fail(res, 'storage', 503); }
});

app.get('/api/contacts', auth, async (req, res) => {
  try {
    const c = await getContacts(req.user.id);
    const list = await Promise.all(Object.entries(c).map(async ([cid, v]) => { const u = await KV.get('user:' + cid); return u ? { ...pub(u), addedAt: v.addedAt, history: v.history || [] } : null; }));
    res.json({ contacts: list.filter(Boolean).sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)) });
  } catch { fail(res, 'storage', 503); }
});
app.post('/api/contacts', auth, async (req, res) => {
  try {
    const cid = String(req.body?.userId || ''); const u = await KV.get('user:' + cid);
    if (!u) return fail(res, 'notFound', 404);
    if (cid === req.user.id) return fail(res, 'self');
    await addContact(req.user.id, cid); res.json({ ok: true, contact: pub(u) });
  } catch { fail(res, 'storage', 503); }
});
app.delete('/api/contacts/:id', auth, async (req, res) => {
  try { const c = await getContacts(req.user.id); delete c[req.params.id]; await KV.set('contacts:' + req.user.id, c); res.json({ ok: true }); }
  catch { fail(res, 'storage', 503); }
});
app.get('/api/users/search', auth, async (req, res) => {
  try {
    const q = String(req.query.q || '').trim().toLowerCase();
    if (q.length < 2) return res.json({ users: [] });
    const keys = await KV.list('name:');
    const ids = keys.filter(k => k.slice(5).includes(q)).slice(0, 20);
    const users = (await Promise.all(ids.map(id => KV.get('user:' + id)))).filter(u => u && u.id !== req.user.id).map(pub);
    res.json({ users });
  } catch { fail(res, 'storage', 503); }
});
app.get('/api/users/:id', auth, async (req, res) => {
  try { const u = await KV.get('user:' + req.params.id); if (!u) return fail(res, 'notFound', 404); res.json({ user: pub(u) }); }
  catch { fail(res, 'storage', 503); }
});

app.use(express.static(path.join(__dirname, 'public')));
const server = http.createServer(app);

/* ---------------- live signalling rooms ---------------- */
const rooms = new Map();
const send = (ws, o) => { if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(o)); };
const otherSeat = (r, t) => { for (const s of r.seats.values()) if (s.token !== t) return s; return null; };
const newRoomId = () => { let id; do { id = crypto.randomBytes(9).toString('base64url'); } while (rooms.has(id)); return id; };
function removeSeat(r, s, reason) { clearTimeout(s.graceTimer); finalizeCall(r); r.seats.delete(s.token); const p = otherSeat(r, s.token); if (p) send(p.ws, { type: reason }); if (!r.seats.size) rooms.delete(r.id); }
function holdSeat(r, s) { s.ws = null; finalizeCall(r); const p = otherSeat(r, s.token); if (p) send(p.ws, { type: 'peer-disconnected' }); s.graceTimer = setTimeout(() => removeSeat(r, s, 'peer-left'), GRACE_MS); }
function seatUser(r, ws, id, role) { const token = newToken(); r.seats.set(token, { token, role, ws, graceTimer: null, userId: ws.userId || null }); if (role === 'responder') r.paired = true; ws.meta = { roomId: id, token }; return token; }
async function exchangeIdentities(r) {
  const seats = [...r.seats.values()]; if (seats.length < 2) return;
  const [a, b] = seats; if (!a.userId || !b.userId) return;
  const ua = await KV.get('user:' + a.userId), ub = await KV.get('user:' + b.userId);
  if (ua) send(b.ws, { type: 'peer-identity', user: pub(ua) });
  if (ub) send(a.ws, { type: 'peer-identity', user: pub(ub) });
  await addContact(a.userId, b.userId); await addContact(b.userId, a.userId);
}
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? '').split(',').map(s => s.trim()).filter(Boolean);
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 256 * 1024, verifyClient: ({ origin }) => !allowedOrigins.length || allowedOrigins.includes(origin) });
wss.on('connection', (ws, req) => {
  ws.isAlive = true; ws.meta = { roomId: null, token: null }; ws.userId = null;
  const ip = ipOf(req);
  ws.on('pong', () => { ws.isAlive = true; });
  ws.on('message', async raw => {
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m.type !== 'string') return;
    const r = ws.meta.roomId ? rooms.get(ws.meta.roomId) : null;
    const s = r ? r.seats.get(ws.meta.token) : null;
    switch (m.type) {
      case 'auth': {
        try { const sess = await KV.get('sess:' + String(m.token || '')); if (sess && sess.exp > Date.now()) { ws.userId = sess.userId; if (s) s.userId = sess.userId; if (r) exchangeIdentities(r).catch(() => {}); } } catch {}
        break;
      }
      case 'create': {
        if (!rateOk(ip) || ws.meta.roomId) return;
        const id = newRoomId(); const rr = { id, seats: new Map(), createdAt: Date.now(), paired: false, startedAt: 0, recorded: false }; rooms.set(id, rr);
        const token = seatUser(rr, ws, id, 'initiator');
        send(ws, { type: 'created', id, token, role: 'initiator', iceServers: buildIceServers(id) });
        break;
      }
      case 'open': {
        if (!rateOk(ip) || ws.meta.roomId) return;
        const id = String(m.id ?? ''); if (!ID_RE.test(id)) return send(ws, { type: 'error', code: 'not-found', fatal: true });
        let rr = rooms.get(id); if (!rr) { rr = { id, seats: new Map(), createdAt: Date.now(), paired: false, startedAt: 0, recorded: false }; rooms.set(id, rr); }
        if (rr.seats.size >= 2) return send(ws, { type: 'error', code: 'room-full', fatal: true });
        const role = rr.seats.size === 0 ? 'initiator' : 'responder'; const token = seatUser(rr, ws, id, role);
        if (role === 'initiator') send(ws, { type: 'created', id, token, role, iceServers: buildIceServers(id) });
        else { send(ws, { type: 'joined', id, token, role, iceServers: buildIceServers(id) }); const p = otherSeat(rr, token); if (p) send(p.ws, { type: 'peer-joined' }); exchangeIdentities(rr).catch(() => {}); }
        break;
      }
      case 'join': {
        if (!rateOk(ip) || ws.meta.roomId) return;
        const id = String(m.id ?? ''); if (!ID_RE.test(id)) return send(ws, { type: 'error', code: 'not-found', fatal: true });
        const rr = rooms.get(id); if (!rr) return send(ws, { type: 'error', code: 'not-found', fatal: true });
        if (rr.seats.size >= 2) return send(ws, { type: 'error', code: 'room-full', fatal: true });
        const token = seatUser(rr, ws, id, 'responder');
        send(ws, { type: 'joined', id, token, role: 'responder', iceServers: buildIceServers(id) });
        const p = otherSeat(rr, token); if (p) send(p.ws, { type: 'peer-joined' }); exchangeIdentities(rr).catch(() => {});
        break;
      }
      case 'resume': {
        if (!rateOk(ip)) return;
        const id = String(m.id ?? ''), token = String(m.token ?? '');
        const rr = ID_RE.test(id) ? rooms.get(id) : null; const ss = rr?.seats.get(token);
        if (!rr || !ss) return send(ws, { type: 'resume-failed' });
        clearTimeout(ss.graceTimer);
        if (ss.ws && ss.ws !== ws) { send(ss.ws, { type: 'superseded' }); ss.ws.close(); }
        ss.ws = ws; ss.userId = ws.userId || ss.userId; ws.meta = { roomId: id, token };
        const p = otherSeat(rr, token);
        send(ws, { type: 'resumed', role: ss.role, peerPresent: !!p, iceServers: buildIceServers(id) });
        if (p) send(p.ws, { type: 'peer-reconnected' });
        exchangeIdentities(rr).catch(() => {});
        break;
      }
      case 'call-start': { if (r && !r.startedAt) r.startedAt = Date.now(); break; }
      case 'signal': { if (!r || !s || s.ws !== ws || !m.data || typeof m.data !== 'object') return; const p = otherSeat(r, s.token); if (p) send(p.ws, { type: 'signal', data: m.data }); break; }
      case 'restart-request':
      case 'media-state': { if (!r || !s || s.ws !== ws) return; const p = otherSeat(r, s.token); if (p) send(p.ws, m.type === 'media-state' ? { type: 'media-state', mic: !!m.mic, cam: !!m.cam } : { type: 'restart-request' }); break; }
      case 'leave': { if (r && s && s.ws === ws) removeSeat(r, s, 'peer-left'); ws.meta = { roomId: null, token: null }; break; }
      case 'ping': send(ws, { type: 'pong' }); break;
    }
  });
  ws.on('close', () => { const r = ws.meta.roomId ? rooms.get(ws.meta.roomId) : null; const s = r ? r.seats.get(ws.meta.token) : null; if (r && s && s.ws === ws) holdSeat(r, s); });
});

/* ---------------- presence / invites ---------------- */
const online = new Map();
const wssP = new WebSocketServer({ server, path: '/presence', maxPayload: 64 * 1024, verifyClient: ({ origin }) => !allowedOrigins.length || allowedOrigins.includes(origin) });
wssP.on('connection', ws => {
  ws.userId = null; ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  ws.on('message', async raw => {
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (m.type === 'auth') {
      try { const s = await KV.get('sess:' + String(m.token || '')); if (s && s.exp > Date.now()) { ws.userId = s.userId; online.set(s.userId, ws); send(ws, { type: 'ready' }); } else send(ws, { type: 'auth-failed' }); } catch {}
      return;
    }
    if (!ws.userId) return;
    if (m.type === 'invite') {
      const target = online.get(String(m.to || ''));
      if (!target || target.readyState !== WebSocket.OPEN) return send(ws, { type: 'invite-failed', to: m.to, reason: 'offline' });
      const u = await KV.get('user:' + ws.userId).catch(() => null);
      send(target, { type: 'invite', from: pub(u || { id: ws.userId, nickname: '?' }), roomId: String(m.roomId || '') });
      send(ws, { type: 'invite-sent', to: m.to });
    } else if (m.type === 'invite-response') {
      const target = online.get(String(m.to || ''));
      if (target) send(target, { type: m.accept ? 'call-accepted' : 'call-declined', from: ws.userId, roomId: String(m.roomId || '') });
    } else if (m.type === 'call-cancel') {
      const target = online.get(String(m.to || ''));
      if (target) send(target, { type: 'call-cancel', from: ws.userId, roomId: String(m.roomId || '') });
    } else if (m.type === 'ping') send(ws, { type: 'pong' });
  });
  ws.on('close', () => { if (ws.userId && online.get(ws.userId) === ws) online.delete(ws.userId); });
});

const hb = setInterval(() => { for (const ws of wss.clients) { if (!ws.isAlive) { ws.terminate(); continue; } ws.isAlive = false; ws.ping(); } for (const ws of wssP.clients) { if (!ws.isAlive) { ws.terminate(); continue; } ws.isAlive = false; ws.ping(); } }, 25000);
const sweep = setInterval(() => {
  const now = Date.now();
  for (const r of rooms.values()) if (!r.paired && r.seats.size === 1 && now - r.createdAt > WAIT_TTL_MS) { for (const s of r.seats.values()) { clearTimeout(s.graceTimer); send(s.ws, { type: 'room-expired' }); } rooms.delete(r.id); }
  for (const [ip, rec] of hits) if (now - rec.t > 300000) hits.delete(ip);
}, 60000);

KV.init().then(() => { server.listen(PORT, () => console.log(`DIRECT on :${PORT} · TURN ${process.env.TURN_URLS ? 'on' : 'off'}`)); }).catch(e => { console.error('Store init failed:', e.message); process.exit(1); });
process.on('SIGINT', () => { clearInterval(hb); clearInterval(sweep); for (const ws of wss.clients) ws.terminate(); for (const ws of wssP.clients) ws.terminate(); server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 1500); });
