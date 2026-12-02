"use strict";
// Symbols web app — dependency-free Node.js server (accounts, invite codes, presence, call signalling).
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const PORT = +process.env.PORT || 3000;
const DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const FILE = path.join(DIR, "data.json");
const SYMS = ["bee","butterfly","mouse","ox","cat","fox","peacock","pig","dragon","rooster","rabbit","squirrel","goat","horse","snake","tiger","ladybug","monkey","turtle"];
const ADMIN = "turtle", INV_TTL = 3 * 864e5, SESS_TTL = 30 * 864e5;
const SIGNALS = new Set(["ring","ringing","accept","decline","busy","end","sdp","ice"]);

fs.mkdirSync(DIR, { recursive: true });
let db = { users: {}, invites: {}, sessions: {} };
try { db = Object.assign(db, JSON.parse(fs.readFileSync(FILE, "utf8"))); } catch (e) {}
let saveT;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { const t = FILE + ".tmp"; fs.writeFileSync(t, JSON.stringify(db)); fs.renameSync(t, FILE); }, 50); };
const hashPw = (pw, salt = crypto.randomBytes(16).toString("hex")) => ({ salt, hash: crypto.scryptSync(pw, salt, 64).toString("hex") });
const checkPw = (pw, u) => crypto.timingSafeEqual(crypto.scryptSync(String(pw), u.salt, 64), Buffer.from(u.hash, "hex"));
if (!db.users[ADMIN]) { db.users[ADMIN] = { ...hashPw(process.env.ADMIN_PASSWORD || "1609"), at: Date.now() }; save(); }
const sidOf = t => crypto.createHash("sha256").update(t).digest("hex");
const norm = c => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const mkCode = () => { let c = ""; for (const x of crypto.randomBytes(8)) c += ALPHA[x % 31]; return c.slice(0, 4) + "-" + c.slice(4); };

const clients = new Map(); // username -> Set(res)
const online = u => clients.has(u) && clients.get(u).size > 0;
const state = () => ({ seats: SYMS.map(sym => ({ sym, taken: !!db.users[sym], online: online(sym) })) });
const sse = (res, ev, data) => res.write("event: " + ev + "\ndata: " + JSON.stringify(data) + "\n\n");
const broadcast = () => { const s = state(); for (const set of clients.values()) for (const r of set) sse(r, "state", s); };
setInterval(() => { for (const set of clients.values()) for (const r of set) r.write(":\n\n"); }, 25000);

const cookies = req => Object.fromEntries((req.headers.cookie || "").split(/;\s*/).filter(Boolean).map(c => { const i = c.indexOf("="); return [c.slice(0, i), decodeURIComponent(c.slice(i + 1))]; }));
function authed(req) {
  const t = cookies(req).sid; if (!t) return null;
  const s = db.sessions[sidOf(t)]; if (!s || Date.now() - s.at > SESS_TTL || !db.users[s.user]) return null;
  return s.user;
}
function startSession(req, res, user) {
  const t = crypto.randomBytes(32).toString("hex"); db.sessions[sidOf(t)] = { user, at: Date.now() }; save();
  const secure = req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
  res.setHeader("Set-Cookie", `sid=${t}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESS_TTL / 1000}${secure}`);
}
const fails = {};
const ipOf = req => (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress;
const locked = k => fails[k] && fails[k].until > Date.now();
const fail = k => { const f = fails[k] = fails[k] || { n: 0, until: 0 }; if (++f.n >= 5) { f.until = Date.now() + 60000; f.n = 0; } };
const json = (res, code, obj) => { res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store" }); res.end(JSON.stringify(obj)); };
const body = req => new Promise(ok => { let d = ""; req.on("data", c => { d += c; if (d.length > 1e5) req.destroy(); }); req.on("end", () => { try { ok(JSON.parse(d || "{}")); } catch (e) { ok({}); } }); });

async function api(req, res, route) {
  const b = req.method === "POST" ? await body(req) : {};
  if (route === "login" || route === "join") {
    const name = String(b.username || "").trim().toLowerCase(), key = ipOf(req) + "|" + name;
    if (locked(key)) return json(res, 429, { error: "Too many attempts — wait a minute and try again" });
    if (route === "login") {
      const u = db.users[name];
      if (!u || !checkPw(b.password, u)) { fail(key); return json(res, 401, { error: "Wrong username or password" }); }
      startSession(req, res, name); return json(res, 200, { ok: true });
    }
    const inv = db.invites[name];
    if (!SYMS.includes(name) || db.users[name] || !inv || Date.now() - inv.at > INV_TTL || norm(inv.code) !== norm(b.code)) { fail(key); return json(res, 400, { error: "Invalid or expired invite code for that username" }); }
    if (String(b.password || "").length < 4) return json(res, 400, { error: "Choose a password of at least 4 characters" });
    db.users[name] = { ...hashPw(String(b.password)), at: Date.now() }; delete db.invites[name]; save();
    startSession(req, res, name); broadcast(); return json(res, 200, { ok: true });
  }
  const me = authed(req); if (!me) return json(res, 401, { error: "Not logged in" });
  if (route === "me") return json(res, 200, { user: me, admin: me === ADMIN });
  if (route === "state") return json(res, 200, state());
  if (route === "logout") { const t = cookies(req).sid; if (t) { delete db.sessions[sidOf(t)]; save(); } res.setHeader("Set-Cookie", "sid=; Max-Age=0; Path=/"); return json(res, 200, { ok: true }); }
  if (route === "password") {
    if (!checkPw(b.old, db.users[me])) return json(res, 400, { error: "Current password is wrong" });
    if (String(b.new || "").length < 4) return json(res, 400, { error: "New password must be at least 4 characters" });
    Object.assign(db.users[me], hashPw(String(b.new))); save(); return json(res, 200, { ok: true });
  }
  if (route === "signal") {
    const to = b.to; if (!SYMS.includes(to) || to === me || !SIGNALS.has(b.t)) return json(res, 400, { error: "Bad signal" });
    const out = { t: b.t, to, from: me, s: b.s, c: b.c }, set = clients.get(to);
    if (set) for (const r of set) sse(r, "signal", out);
    return json(res, 200, { delivered: !!(set && set.size) });
  }
  if (me !== ADMIN) return json(res, 403, { error: "Admin only" });
  const sym = String(b.sym || "");
  if (route === "invites") { const o = {}; for (const [k, v] of Object.entries(db.invites)) if (Date.now() - v.at < INV_TTL && !db.users[k]) o[k] = v.code; return json(res, 200, { invites: o }); }
  if (!SYMS.includes(sym) || sym === ADMIN) return json(res, 400, { error: "Bad symbol" });
  if (route === "invite") { if (db.users[sym]) return json(res, 400, { error: "That symbol is already taken" }); const code = mkCode(); db.invites[sym] = { code, at: Date.now() }; save(); return json(res, 200, { code }); }
  if (route === "cancel") { delete db.invites[sym]; save(); return json(res, 200, { ok: true }); }
  if (route === "remove") {
    delete db.users[sym]; for (const k of Object.keys(db.sessions)) if (db.sessions[k].user === sym) delete db.sessions[k];
    for (const r of clients.get(sym) || []) r.end(); clients.delete(sym); save(); broadcast(); return json(res, 200, { ok: true });
  }
  json(res, 404, { error: "Not found" });
}

const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png", ".ico": "image/x-icon", ".json": "application/json" };
http.createServer(async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  const url = new URL(req.url, "http://x"), p = url.pathname;
  try {
    if (p === "/api/events") {
      const me = authed(req); if (!me) return json(res, 401, { error: "Not logged in" });
      res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive", "X-Accel-Buffering": "no" });
      if (!clients.has(me)) clients.set(me, new Set()); clients.get(me).add(res);
      sse(res, "state", state()); broadcast();
      req.on("close", () => { const s = clients.get(me); if (s) { s.delete(res); if (!s.size) clients.delete(me); } broadcast(); });
      return;
    }
    if (p.startsWith("/api/")) return await api(req, res, p.slice(5));
    const f = path.normalize(path.join(__dirname, "public", p === "/" ? "index.html" : p));
    if (!f.startsWith(path.join(__dirname, "public")) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream", "Cache-Control": p.startsWith("/symbols/") ? "public, max-age=86400" : "no-cache" });
    fs.createReadStream(f).pipe(res);
  } catch (e) { console.error(e); if (!res.headersSent) json(res, 500, { error: "Server error" }); }
}).listen(PORT, "0.0.0.0", () => console.log("Symbols app running on port " + PORT));
