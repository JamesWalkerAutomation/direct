import http from 'node:http';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { WebSocketServer, WebSocket } from 'ws';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = parseInt(process.env.PORT ?? '3000', 10);
const ID_RE = /^[A-Za-z0-9_-]{8,24}$/;
const GRACE_MS = 30_000;
const WAIT_TTL_MS = 15 * 60_000;

// --- ICE servers: STUN + TURN (ephemeral coturn secret OR static provider creds) ---
function buildIceServers(label = '') {
  const stun = (process.env.STUN_URLS ?? 'stun:stun.l.google.com:19302,stun:stun1.l.google.com:19302')
    .split(',').map(s => s.trim()).filter(Boolean);
  const servers = [];
  if (stun.length) servers.push({ urls: stun });

  const turnUrls = (process.env.TURN_URLS ?? '').split(',').map(s => s.trim()).filter(Boolean);
  const secret = process.env.TURN_SECRET;
  const user = process.env.TURN_USERNAME;
  const pass = process.env.TURN_PASSWORD;

  if (turnUrls.length && secret) {
    const ttl = Math.max(60, parseInt(process.env.TURN_TTL_SECONDS ?? '3600', 10) || 3600);
    const username = `${Math.floor(Date.now() / 1000) + ttl}${label ? ':' + label : ''}`;
    const credential = crypto.createHmac('sha1', secret).update(username).digest('base64');
    servers.push({ urls: turnUrls, username, credential });
  } else if (turnUrls.length && user && pass) {
    servers.push({ urls: turnUrls, username: user, credential: pass });
  }
  return servers;
}

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'camera=(self), microphone=(self), display-capture=()');
  res.setHeader('Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline'; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; " +
    "img-src 'self' data:; media-src 'self' blob: mediastream:; " +
    "connect-src 'self' ws: wss:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
  next();
});
app.get('/healthz', (_req, res) => res.type('text').send('ok'));
app.use(express.static(path.join(__dirname, 'public')));

const server = http.createServer(app);

// --- Rooms: max two seats, secret tokens, 30s grace for reconnects ---
const rooms = new Map();
const send = (ws, obj) => { if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(obj)); };
const otherSeat = (room, token) => { for (const s of room.seats.values()) if (s.token !== token) return s; return null; };
const newId = () => { let id; do { id = crypto.randomBytes(9).toString('base64url'); } while (rooms.has(id)); return id; };
const newToken = () => crypto.randomBytes(16).toString('base64url');

function removeSeat(room, seat, reason) {
  clearTimeout(seat.graceTimer);
  room.seats.delete(seat.token);
  const peer = otherSeat(room, seat.token);
  if (peer) send(peer.ws, { type: reason });
  if (room.seats.size === 0) rooms.delete(room.id);
}
function holdSeat(room, seat) {
  seat.ws = null;
  const peer = otherSeat(room, seat.token);
  if (peer) send(peer.ws, { type: 'peer-disconnected' });
  seat.graceTimer = setTimeout(() => removeSeat(room, seat, 'peer-left'), GRACE_MS);
}

const hits = new Map();
function rateOk(ip) {
  const now = Date.now();
  let rec = hits.get(ip);
  if (!rec || now - rec.t > 60_000) { rec = { t: now, n: 0 }; hits.set(ip, rec); }
  return ++rec.n <= 80;
}

const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? '').split(',').map(s => s.trim()).filter(Boolean);
const wss = new WebSocketServer({
  server, path: '/ws', maxPayload: 256 * 1024,
  verifyClient: ({ origin }) => !allowedOrigins.length || allowedOrigins.includes(origin)
});

wss.on('connection', (ws, req) => {
  ws.isAlive = true;
  ws.meta = { roomId: null, token: null };
  const ip = req.headers['x-forwarded-for']?.split(',')[0].trim() || req.socket.remoteAddress;
  ws.on('pong', () => { ws.isAlive = true; });

  ws.on('message', (raw) => {
    let msg; try { msg = JSON.parse(raw); } catch { return; }
    if (!msg || typeof msg.type !== 'string') return;
    const room = ws.meta.roomId ? rooms.get(ws.meta.roomId) : null;
    const seat = room ? room.seats.get(ws.meta.token) : null;

    switch (msg.type) {
      case 'create': {
        if (!rateOk(ip) || ws.meta.roomId) return;
        const id = newId(), token = newToken();
        const r = { id, seats: new Map(), createdAt: Date.now(), paired: false };
        r.seats.set(token, { token, role: 'initiator', ws, graceTimer: null });
        rooms.set(id, r);
        ws.meta = { roomId: id, token };
        send(ws, { type: 'created', id, token, role: 'initiator', iceServers: buildIceServers(id) });
        break;
      }
      case 'join': {
        if (!rateOk(ip) || ws.meta.roomId) return;
        const id = String(msg.id ?? '');
        if (!ID_RE.test(id)) return send(ws, { type: 'error', code: 'not-found', fatal: true });
        const r = rooms.get(id);
        if (!r) return send(ws, { type: 'error', code: 'not-found', fatal: true });
        if (r.seats.size >= 2) return send(ws, { type: 'error', code: 'room-full', fatal: true });
        const token = newToken();
        r.seats.set(token, { token, role: 'responder', ws, graceTimer: null });
        r.paired = true;
        ws.meta = { roomId: id, token };
        send(ws, { type: 'joined', id, token, role: 'responder', iceServers: buildIceServers(id) });
        const peer = otherSeat(r, token);
        if (peer) send(peer.ws, { type: 'peer-joined' });
        break;
      }
      case 'resume': {
        if (!rateOk(ip)) return;
        const id = String(msg.id ?? ''), token = String(msg.token ?? '');
        const r = ID_RE.test(id) ? rooms.get(id) : null;
        const s = r?.seats.get(token);
        if (!r || !s) return send(ws, { type: 'resume-failed' });
        clearTimeout(s.graceTimer);
        if (s.ws && s.ws !== ws) { send(s.ws, { type: 'superseded' }); s.ws.close(); }
        s.ws = ws; ws.meta = { roomId: id, token };
        const peer = otherSeat(r, token);
        send(ws, { type: 'resumed', role: s.role, peerPresent: !!peer, iceServers: buildIceServers(id) });
        if (peer) send(peer.ws, { type: 'peer-reconnected' });
        break;
      }
      case 'signal': {
        if (!room || !seat || seat.ws !== ws) return;
        if (!msg.data || typeof msg.data !== 'object') return;
        const peer = otherSeat(room, seat.token);
        if (peer) send(peer.ws, { type: 'signal', data: msg.data });
        break;
      }
      case 'restart-request':
      case 'media-state': {
        if (!room || !seat || seat.ws !== ws) return;
        const peer = otherSeat(room, seat.token);
        if (peer) send(peer.ws, msg.type === 'media-state'
          ? { type: 'media-state', mic: !!msg.mic, cam: !!msg.cam }
          : { type: 'restart-request' });
        break;
      }
      case 'leave': {
        if (room && seat && seat.ws === ws) removeSeat(room, seat, 'peer-left');
        ws.meta = { roomId: null, token: null };
        break;
      }
      case 'ping': send(ws, { type: 'pong' }); break;
    }
  });

  ws.on('close', () => {
    const room = ws.meta.roomId ? rooms.get(ws.meta.roomId) : null;
    const seat = room ? room.seats.get(ws.meta.token) : null;
    if (room && seat && seat.ws === ws) holdSeat(room, seat);
  });
});

const hb = setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.isAlive) { ws.terminate(); continue; }
    ws.isAlive = false; ws.ping();
  }
}, 25_000);

const sweep = setInterval(() => {
  const now = Date.now();
  for (const r of rooms.values()) {
    if (!r.paired && r.seats.size === 1 && now - r.createdAt > WAIT_TTL_MS) {
      for (const s of r.seats.values()) { clearTimeout(s.graceTimer); send(s.ws, { type: 'room-expired' }); }
      rooms.delete(r.id);
    }
  }
  for (const [ip, rec] of hits) if (now - rec.t > 5 * 60_000) hits.delete(ip);
}, 60_000);

server.listen(PORT, () => {
  console.log(`DIRECT signalling on :${PORT} · TURN ${process.env.TURN_URLS ? 'configured' : 'not configured (STUN only)'}`);
});

process.on('SIGINT', () => {
  clearInterval(hb); clearInterval(sweep);
  for (const ws of wss.clients) ws.terminate();
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 1500);
});