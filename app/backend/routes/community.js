/**
 * Community: topic boards + buddy cards, per persona.
 *
 *   REST  /api/community/...   boards, posts, comments, votes, buddy cards, connect
 *   MCP   /community/mcp       find_buddies · search_threads · get_board
 *
 * Prototype storage: one JSON file (data/community-store.json), seeded from
 * data/community-seed.js on first run. No accounts: the browser sends a
 * locally generated profile id. Seeded people are labelled demo profiles.
 */

const fs = require('fs');
const path = require('path');
const express = require('express');
const seed = require('../data/community-seed');
const { rankBuddies, tokens, VISIT_LABEL, WHEN_LABEL } = require('../lib/buddy-match');
const { geocodeZip } = require('./care-mcp')._internals;

const STORE = path.join(__dirname, '..', 'data', 'community-store.json');

// ── storage ──────────────────────────────────────────────────────────────────
let db;
// Storage: a local JSON file in dev; a hosted Redis (Upstash REST) when deployed, because
// serverless functions do not keep files between requests.
// Either an Upstash-style REST endpoint, or a plain redis:// URL (Vercel Marketplace Redis).
const REST_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const REST_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const TCP_URL = !REST_URL && process.env.REDIS_URL;
const REDIS_URL = REST_URL || TCP_URL;
const REDIS_KEY = 'community:db:v1';
let tcp; // one client per warm instance
async function redis([cmd, key, value]) {
  if (REST_URL) {
    const r = await fetch(REST_URL, { method: 'POST', headers: { Authorization: `Bearer ${REST_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(value === undefined ? [cmd, key] : [cmd, key, value]) });
    if (!r.ok) throw new Error(`redis ${r.status}`);
    return (await r.json()).result;
  }
  if (!tcp) {
    tcp = require('redis').createClient({ url: TCP_URL, socket: { connectTimeout: 5000 } });
    tcp.on('error', e => console.error('[community] redis', e.message));
  }
  if (!tcp.isOpen) await tcp.connect();
  return cmd === 'GET' ? tcp.get(key) : tcp.set(key, value);
}
function seeded() { return { posts: structuredClone(seed.POSTS), cards: structuredClone(seed.CARDS), connections: structuredClone(seed.CONNECTIONS || []), circles: structuredClone(seed.CIRCLES || []) }; }
function normalize(d) {
  d.blocks ||= []; d.reports ||= []; d.circles ||= [];
  for (const c of d.cards) c.expires_at ||= new Date(new Date(c.created_at).getTime() + CARD_TTL).toISOString();
  // demo profiles keep the prototype populated: their cards renew on load (real cards still expire after 7 days)
  for (const c of d.cards) if (c.owner?.demo && c.status === 'active') c.expires_at = new Date(Date.now() + CARD_TTL).toISOString();
  const restricted = new Set(Object.values(seed.BOARDS).filter(b => b.restricted).map(b => b.id));
  const before = d.posts.length + d.cards.length;
  d.posts = d.posts.filter(p => !restricted.has(p.board));
  d.cards = d.cards.filter(c => !restricted.has(c.board));
  d.connections = d.connections.filter(c => !restricted.has(c.board));
  return d.posts.length + d.cards.length !== before;
}
function load() {
  if (db) return db;
  // file mode only; in Redis mode `hydrate` has already set db for this request
  try { db = JSON.parse(fs.readFileSync(STORE, 'utf8')); }
  catch { db = seeded(); save(); }
  if (normalize(db)) save();
  return db;
}
async function hydrate() {
  if (!REDIS_URL) return;
  const raw = await redis(['GET', REDIS_KEY]);
  db = raw ? JSON.parse(raw) : seeded();
  if (normalize(db) || !raw) save();
}
let saveTimer = null, pendingWrite = null;
function save() {
  if (REDIS_URL) { pendingWrite = redis(['SET', REDIS_KEY, JSON.stringify(db)]).catch(e => console.error('[community] save failed', e.message)); return; }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    fs.writeFile(STORE, JSON.stringify(db, null, 1), err => err && console.error('[community] save failed', err.message));
  }, 200);
}
// Load fresh state before each request and finish the write before replying.
async function storeMiddleware(req, res, next) {
  if (!REDIS_URL) return next();
  try { await hydrate(); } catch (e) { return res.status(503).json({ error: 'store_unavailable', message: 'Community data is temporarily unavailable. Try again in a moment.' }); }
  const json = res.json.bind(res);
  res.json = body => { const w = pendingWrite; pendingWrite = null; Promise.resolve(w).finally(() => json(body)); return res; };
  next();
}
const MEMBER_K = 20; // hide member counts below this (PRD §9.2)
const CARD_TTL = 7 * 24 * 3600 * 1000; // PRD §9.1: intents expire after 7 days
const live = c => c.status === 'active' && new Date(c.expires_at || 8.64e15) > new Date();
const uid = p => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// ── helpers ──────────────────────────────────────────────────────────────────
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max);
function cleanAuthor(a) {
  if (!a || typeof a !== 'object') return null;
  const id = clean(a.id, 64), name = clean(a.name, 40);
  if (!id || !name) return null;
  return { id, name, hue: Number(a.hue) % 360 || 0, ...(a.ai ? { ai: true } : {}) };
}
const GENERIC = {
  about: 'People who share an interest in this topic. Ask questions, share what you are working on, and find someone to do it with.',
  flairs: ['Question', 'Discussion', 'Resources', 'Meetups'],
  rules: ['Be kind and specific.', 'No spam or self-promotion without context.', 'Meet in public places.'],
  buddy_kind: 'activity',
  buddy_label: 'Buddy',
};
function getBoard(id) {
  if (seed.BOARDS[id]) return seed.BOARDS[id];
  if (!/^[a-z0-9-]{2,40}$/.test(String(id || ''))) return null;
  return { id, name: null, ...GENERIC, open: false };
}
// Restricted boards (health): no posts, cards, matching or connections. Enforced here,
// not in the prompt or the UI, so an MCP client or a crafted request gets the same answer.
const SENSITIVE_MSG = 'SENSITIVE_INTENT_BLOCKED: this board does not allow public posts or matching with strangers. Health visits stay private.';
function blocked(b) { return !!b?.restricted; }
function denyClosed(res) { return res.status(403).json({ error: 'BOARD_NOT_OPEN', message: 'This community opens once enough people join the waitlist.' }); }
// blocks work both ways: neither side sees, matches or contacts the other
function blockedPair(a, b) { return load().blocks.some(x => (x.by === a && x.target === b) || (x.by === b && x.target === a)); }
function denyRestricted(res) { return res.status(403).json({ error: 'SENSITIVE_INTENT_BLOCKED', message: SENSITIVE_MSG }); }
function boardOr404(req, res) {
  const b = getBoard(req.params.board);
  if (!b) { res.status(404).json({ error: 'unknown_board' }); return null; }
  return b;
}
const postScore = p => p.score + Object.values(p.votes || {}).reduce((s, v) => s + v, 0);
function hot(p) {
  const s = postScore(p), order = Math.log10(Math.max(Math.abs(s), 1)), sign = Math.sign(s);
  return sign * order + new Date(p.created_at).getTime() / 1000 / 45000;
}
function postSummary(p, viewer) {
  return {
    id: p.id, board: p.board, author: p.author, created_at: p.created_at, title: p.title, flair: p.flair, image: p.image || null, place: p.place || null, exif: p.exif || null,
    snippet: p.body.slice(0, 220), score: postScore(p), my_vote: viewer ? (p.votes?.[viewer] || 0) : 0,
    exploring: p.exploring || 0, comment_count: p.comments.length, ai_answered: p.comments.some(c => c.author?.ai), flagged: !!p.flagged,
  };
}
async function withGeo(card) {
  if (!card.geo && card.zip) {
    const g = await geocodeZip(card.zip);
    if (g) card.geo = { lat: g.lat, lon: g.lon, city: g.city, state: g.state };
  }
  return card;
}
function publicCard(c) {
  const { geo, ...rest } = c;
  return { ...rest, area: geo ? `${geo.city}, ${geo.state}` : null };
}

const CARD_WHEN = Object.keys(WHEN_LABEL);
const CARD_VISITS = Object.keys(VISIT_LABEL);
function cleanCard(body, board) {
  const kind = board.buddy_kind;
  const zip = clean(body.zip, 5);
  if (!/^\d{5}$/.test(zip)) throw new Error('A 5-digit ZIP code is required.');
  const c = {
    kind, zip,
    title: clean(body.title, 90) || (kind === 'companion' ? 'Visit companion' : 'Photo buddy'),
    note: clean(body.note, 400),
    when: (Array.isArray(body.when) ? body.when : []).filter(w => CARD_WHEN.includes(w)),
    languages: (Array.isArray(body.languages) ? body.languages : ['English']).map(l => clean(l, 20)).filter(Boolean).slice(0, 5),
    radius_miles: Math.min(Math.max(Number(body.radius_miles) || 10, 1), 50),
  };
  if (kind === 'companion') {
    c.role = ['looking', 'offering', 'either'].includes(body.role) ? body.role : 'looking';
    c.visit_types = (Array.isArray(body.visit_types) ? body.visit_types : []).filter(v => CARD_VISITS.includes(v));
  } else {
    c.tags = (Array.isArray(body.tags) ? body.tags : []).map(t => clean(t, 24).toLowerCase()).filter(Boolean).slice(0, 8);
    c.level = ['beginner', 'intermediate', 'advanced'].includes(body.level) ? body.level : null;
    c.gear = clean(body.gear, 60);
  }
  if (!c.languages.length) c.languages = ['English'];
  return c;
}

async function findBuddies({ board, card_id, card, radius_miles, limit }) {
  const b = getBoard(board);
  if (!b) throw new Error(`Unknown board: ${board}`);
  if (blocked(b)) throw new Error(SENSITIVE_MSG);
  const d = load();
  let seeker = card_id ? d.cards.find(c => c.id === card_id) : null;
  if (!seeker && card) seeker = { ...cleanCard(card, b), board, owner: cleanAuthor(card.owner) || { id: 'anonymous' } };
  if (!seeker) throw new Error('Pass card_id of a published card, or a card object.');
  await withGeo(seeker);
  if (!seeker.geo) throw new Error(`ZIP ${seeker.zip} could not be located.`);
  const me = seeker.owner?.id;
  const pool = d.cards.filter(c => c.board === board && live(c) && !(me && blockedPair(me, c.owner.id)));
  await Promise.all(pool.map(withGeo));
  const r = rankBuddies(seeker, pool, { radius_miles: radius_miles || seeker.radius_miles, limit: limit || 6 });
  if (r.results.length < 3 && (radius_miles || seeker.radius_miles || 10) < 25) {
    const wider = rankBuddies(seeker, pool, { radius_miles: 25, limit: limit || 6 });
    if (wider.results.length > r.results.length) Object.assign(r, wider, { widened_from: radius_miles || seeker.radius_miles || 10 });
  }
  return {
    board, seeker: { id: seeker.id || null, zip: seeker.zip, area: `${seeker.geo.city}, ${seeker.geo.state}` },
    ...r,
    results: r.results.map(x => ({ ...x, card: publicCard(x.card) })),
    note: 'Ranked by code from what people wrote on their own cards. Contact opens only when both sides agree.',
  };
}

function searchThreads({ board, query, limit = 5 }) {
  const q = tokens(query);
  if (!q.length) return { board, query, results: [] };
  const d = load();
  const results = d.posts.filter(p => p.board === board && !p.flagged).map(p => {
    const words = tokens([p.title, p.title, p.body, ...p.comments.map(c => c.body)].join(' '));
    const set = new Set(words);
    const hits = q.filter(t => set.has(t)).length;
    return { p, s: hits / q.length + Math.min(postScore(p), 150) / 1500 };
  }).filter(x => x.s > 0.2).sort((a, b) => b.s - a.s).slice(0, Math.min(limit, 10));
  return {
    board, query,
    results: results.map(({ p, s }) => ({
      id: p.id, title: p.title, flair: p.flair, score: postScore(p), relevance: Math.round(s * 100) / 100,
      snippet: p.body.slice(0, 200),
      top_reply: [...p.comments].sort((a, b) => b.score - a.score)[0]?.body.slice(0, 240) || null,
    })),
  };
}

// ── REST ─────────────────────────────────────────────────────────────────────
const rest = express.Router();
rest.use(storeMiddleware);
rest.use(express.json({ limit: '64kb' }));
// The guided walkthrough runs as the demo profile Emily, shared by every visitor; keep her data read-only.
const WALKTHROUGH_IDS = new Set(['demo-emily']);
rest.use((req, res, next) => {
  if (req.method !== 'POST' || !req.body) return next();
  const b = req.body, ids = [b.owner_id, b.member_id, b.by, b.owner?.id, b.author?.id, b.member?.id];
  if (ids.some(x => WALKTHROUGH_IDS.has(x))) return res.status(403).json({ error: 'WALKTHROUGH_READ_ONLY', message: 'This is the guided walkthrough, so changes are turned off. Exit it to use your own profile.' });
  next();
});

// Cross-board feed for the home "For You" stream. Personal ranking happens in the
// browser (joined communities, chat history), so the server stays stateless.
rest.get('/feed', async (req, res) => {
  const d = load(), viewer = clean(req.query.viewer, 64);
  const posts = d.posts.filter(p => !p.flagged && !(viewer && blockedPair(viewer, p.author.id))).sort((x, y) => hot(y) - hot(x)).slice(0, 40).map(p => {
    const ai = p.comments.find(c => c.author?.ai);
    const top = [...p.comments].filter(c => !c.author?.ai).sort((a, b) => b.score - a.score)[0];
    return { ...postSummary(p, viewer), body: p.body.slice(0, 600), hot: hot(p),
      ai_answer: ai ? { body: ai.body.slice(0, 420), author: ai.author } : null,
      top_reply: top ? { body: top.body.slice(0, 220), author: top.author } : null };
  });
  const cards = d.cards.filter(c => live(c) && c.owner.id !== viewer && !(viewer && blockedPair(viewer, c.owner.id)));
  await Promise.all(cards.map(withGeo));
  let origin = null;
  if (/^\d{5}$/.test(req.query.zip || '')) origin = await geocodeZip(req.query.zip);
  const out = cards.map(c => ({ ...publicCard(c), miles: origin && c.geo ? Math.round(require('../lib/buddy-match').milesBetween(origin, c.geo) * 10) / 10 : null }));
  out.sort((a, b) => (a.miles ?? 1e9) - (b.miles ?? 1e9) || new Date(b.created_at) - new Date(a.created_at));
  res.json({ posts, cards: out.slice(0, 30), origin: origin ? `${origin.city}, ${origin.state}` : null });
});

// Everything one person has on the platform: their cards on every board + connections.
rest.get('/mine', async (req, res) => {
  const owner = clean(req.query.owner_id, 64);
  if (!owner) return res.status(400).json({ error: 'owner_required' });
  const d = load();
  const cards = d.cards.filter(c => c.owner.id === owner && live(c));
  await Promise.all(cards.map(withGeo));
  const ids = new Set(d.cards.filter(c => c.owner.id === owner).map(c => c.id));
  const conns = d.connections.filter(x => ids.has(x.from)).map(x => {
    const other = d.cards.find(c => c.id === x.to);
    return { ...x, other: other ? publicCard(other) : null };
  });
  const posts = d.posts.filter(p => p.author.id === owner).map(p => postSummary(p, owner));
  const circles = d.circles.filter(c => c.members.some(m => m.id === owner && m.status === 'active')).map(c => circleSummary(c));
  const blocks = d.blocks.filter(x => x.by === owner);
  const reports = d.reports.filter(x => x.reporter === owner).map(({ reporter, ...r }) => r);
  res.json({ cards: cards.map(publicCard), connections: conns, posts, circles, blocks, reports });
});

rest.get('/boards', (req, res) => {
  const d = load(), out = {};
  for (const p of d.posts) (out[p.board] ||= { posts: 0, cards: 0, last_activity: null }).posts++;
  for (const c of d.cards) if (live(c)) (out[c.board] ||= { posts: 0, cards: 0, last_activity: null }).cards++;
  for (const p of d.posts) { const o = out[p.board]; if (!o.last_activity || p.created_at > o.last_activity) o.last_activity = p.created_at; }
  res.json({ boards: out });
});

rest.get('/boards/:board', (req, res) => {
  const b = boardOr404(req, res); if (!b) return;
  const d = load();
  res.json({ ...b, counts: {
    posts: d.posts.filter(p => p.board === b.id).length,
    cards: d.cards.filter(c => c.board === b.id && live(c)).length,
    members: new Set([...d.posts.filter(p => p.board === b.id).map(p => p.author.id), ...d.cards.filter(c => c.board === b.id).map(c => c.owner.id)]).size,
  }, member_threshold: MEMBER_K });
});

rest.get('/boards/:board/posts', (req, res) => {
  const b = boardOr404(req, res); if (!b) return;
  const { sort = 'hot', flair, viewer } = req.query;
  const q = clean(req.query.q, 100).toLowerCase();
  let list = load().posts.filter(p => p.board === b.id && (!flair || p.flair === flair));
  const by = { hot: (x, y) => hot(y) - hot(x), new: (x, y) => new Date(y.created_at) - new Date(x.created_at), top: (x, y) => postScore(y) - postScore(x) }[sort] || ((x, y) => hot(y) - hot(x));
  if (q) {
    // keyword search over title (weighted), body and replies; stemmed tokens plus raw phrase
    const qt = tokens(q);
    const rel = p => {
      const title = p.title.toLowerCase(), rest = [p.body, ...p.comments.map(c => c.body)].join(' ').toLowerCase();
      const tt = new Set(tokens(title)), rt = new Set(tokens(rest));
      let s = (title.includes(q) ? 3 : 0) + (rest.includes(q) ? 1 : 0);
      for (const t of qt) s += tt.has(t) ? 2 : rt.has(t) ? 1 : 0;
      return s;
    };
    list = list.map(p => [p, rel(p)]).filter(([, r]) => r > 0).sort((x, y) => y[1] - x[1] || by(x[0], y[0])).map(([p]) => p);
  } else {
    list = [...list].sort(by);
  }
  res.json({ board: b.id, sort, q, posts: list.map(p => postSummary(p, viewer)) });
});

rest.post('/boards/:board/posts', (req, res) => {
  const b = boardOr404(req, res); if (!b) return;
  if (blocked(b)) return denyRestricted(res);
  if (b.open === false) return denyClosed(res);
  const author = cleanAuthor(req.body.author);
  const title = clean(req.body.title, 140), body = clean(req.body.body, 4000);
  if (!author || author.ai) return res.status(400).json({ error: 'author_required' });
  if (title.length < 4) return res.status(400).json({ error: 'title_too_short', message: 'Add a title of at least 4 characters.' });
  const p = { id: uid('post'), board: b.id, author, created_at: new Date().toISOString(), title, body, flair: b.flairs.includes(req.body.flair) ? req.body.flair : b.flairs[0], score: 1, votes: {}, comments: [], flagged: !!req.body.flagged };
  load().posts.push(p); save();
  res.status(201).json(postSummary(p, author.id));
});

rest.get('/posts/:id', (req, res) => {
  const p = load().posts.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'not_found' });
  const comments = [...p.comments].sort((a, b) => (b.author?.ai ? 1 : 0) - (a.author?.ai ? 1 : 0) || b.score - a.score);
  res.json({ ...postSummary(p, req.query.viewer), body: p.body, comments });
});

rest.post('/posts/:id/comments', (req, res) => {
  const p = load().posts.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'not_found' });
  if (blocked(getBoard(p.board))) return denyRestricted(res);
  const author = cleanAuthor(req.body.author), body = clean(req.body.body, 4000);
  if (!author || !body) return res.status(400).json({ error: 'author_and_body_required' });
  if (author.ai) author.id = `ai:${p.board}`;
  const c = { id: uid('c'), author, body, created_at: new Date().toISOString(), score: 1, ...(req.body.sources ? { sources: req.body.sources.slice(0, 6) } : {}) };
  p.comments.push(c); save();
  res.status(201).json(c);
});

rest.post('/posts/:id/vote', (req, res) => {
  const p = load().posts.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'not_found' });
  const voter = clean(req.body.voter, 64), dir = Math.sign(Number(req.body.dir) || 0);
  if (!voter) return res.status(400).json({ error: 'voter_required' });
  p.votes ||= {};
  if (dir) p.votes[voter] = dir; else delete p.votes[voter];
  save();
  res.json({ id: p.id, score: postScore(p), my_vote: dir });
});

rest.get('/boards/:board/cards', async (req, res) => {
  const b = boardOr404(req, res); if (!b) return;
  const list = load().cards.filter(c => c.board === b.id && live(c));
  await Promise.all(list.map(withGeo));
  res.json({ board: b.id, cards: [...list].sort((x, y) => new Date(y.created_at) - new Date(x.created_at)).map(publicCard) });
});

rest.post('/cards/:id/renew', (req, res) => {
  const d = load(), c = d.cards.find(x => x.id === req.params.id);
  if (!c || c.owner.id !== clean(req.body.owner_id, 64)) return res.status(404).json({ error: 'not_found' });
  if (c.status !== 'active') return res.status(409).json({ error: 'withdrawn', message: 'This card was withdrawn. Publish a new one.' });
  c.expires_at = new Date(Date.now() + CARD_TTL).toISOString(); save();
  res.json(publicCard(c));
});
rest.post('/boards/:board/cards', async (req, res) => {
  const b = boardOr404(req, res); if (!b) return;
  if (blocked(b)) return denyRestricted(res);
  if (b.open === false) return denyClosed(res);
  const owner = cleanAuthor(req.body.owner);
  if (!owner || owner.ai) return res.status(400).json({ error: 'owner_required' });
  let fields;
  try { fields = cleanCard(req.body, b); } catch (e) { return res.status(400).json({ error: 'invalid_card', message: e.message }); }
  const d = load();
  let c = d.cards.find(x => x.board === b.id && x.owner.id === owner.id && live(x));
  const expires_at = new Date(Date.now() + CARD_TTL).toISOString();
  if (c) { Object.assign(c, fields, { owner, updated_at: new Date().toISOString(), expires_at }); delete c.geo; }
  else { c = { id: uid('card'), board: b.id, owner, status: 'active', created_at: new Date().toISOString(), expires_at, ...fields }; d.cards.push(c); }
  await withGeo(c);
  if (!c.geo) return res.status(400).json({ error: 'invalid_zip', message: `ZIP ${c.zip} could not be located.` });
  save();
  res.status(201).json(publicCard(c));
});

rest.post('/cards/:id/withdraw', (req, res) => {
  const c = load().cards.find(x => x.id === req.params.id);
  if (!c || c.owner.id !== clean(req.body.owner_id, 64)) return res.status(404).json({ error: 'not_found' });
  c.status = 'withdrawn'; save();
  res.json({ id: c.id, status: c.status });
});

// Double opt-in. Demo profiles accept on their own so the flow can be shown end to end.
rest.post('/connect', (req, res) => {
  const d = load();
  const from = d.cards.find(c => c.id === req.body.from_card_id);
  const to = d.cards.find(c => c.id === req.body.to_card_id);
  if (!from || !to || from.board !== to.board) return res.status(400).json({ error: 'invalid_cards' });
  if (blocked(getBoard(from.board))) return denyRestricted(res);
  if (blockedPair(from.owner.id, to.owner.id)) return res.status(403).json({ error: 'BLOCKED', message: 'You cannot connect with this person.' });
  if (from.owner.id !== clean(req.body.owner_id, 64)) return res.status(403).json({ error: 'not_your_card' });
  let conn = d.connections.find(x => x.from === from.id && x.to === to.id);
  if (!conn) {
    conn = { id: uid('conn'), from: from.id, to: to.id, board: from.board, created_at: new Date().toISOString(), status: to.owner.demo ? 'accepted' : 'pending', auto_accepted: !!to.owner.demo };
    d.connections.push(conn); save();
  }
  res.json(conn);
});

rest.get('/connections', (req, res) => {
  const owner = clean(req.query.owner_id, 64);
  const d = load();
  const mine = new Set(d.cards.filter(c => c.owner.id === owner).map(c => c.id));
  res.json({ connections: d.connections.filter(x => mine.has(x.from) || mine.has(x.to)) });
});


// ── blocks & reports (PRD FR-16, G08) ────────────────────────────────────────
rest.get('/blocks', (req, res) => res.json({ blocks: load().blocks.filter(x => x.by === clean(req.query.by, 64)) }));
rest.post('/blocks', (req, res) => {
  const by = clean(req.body.by, 64), target = clean(req.body.target, 64);
  if (!by || !target || by === target) return res.status(400).json({ error: 'invalid_block' });
  const d = load();
  if (!d.blocks.some(x => x.by === by && x.target === target)) d.blocks.push({ by, target, target_name: clean(req.body.target_name, 40), created_at: new Date().toISOString() });
  // pending invites between the two are cancelled
  for (const c of d.circles) for (const m of c.members) if (m.status === 'invited' && [by, target].includes(m.id) && c.members.some(o => o.status === 'active' && [by, target].includes(o.id) && o.id !== m.id)) m.status = 'cancelled';
  save(); res.status(201).json({ ok: true });
});
rest.post('/blocks/remove', (req, res) => {
  const d = load(), by = clean(req.body.by, 64), target = clean(req.body.target, 64);
  d.blocks = d.blocks.filter(x => !(x.by === by && x.target === target)); save(); res.json({ ok: true });
});
const REPORT_REASONS = ['harassment', 'spam', 'unsafe_meetup', 'impersonation', 'private_info', 'other'];
rest.post('/reports', (req, res) => {
  const reporter = clean(req.body.reporter, 64), type = clean(req.body.target_type, 20), target_id = clean(req.body.target_id, 64);
  const reason = REPORT_REASONS.includes(req.body.reason) ? req.body.reason : null;
  if (!reporter || !target_id || !reason || !['post', 'comment', 'card', 'member', 'message'].includes(type)) return res.status(400).json({ error: 'invalid_report' });
  const r = { id: uid('rep'), reporter, target_type: type, target_id, reason, note: clean(req.body.note, 300), status: 'RECEIVED', created_at: new Date().toISOString() };
  load().reports.push(r); save();
  const { reporter: _, ...out } = r; res.status(201).json(out);
});

// ── circles (PRD §7.1 Circle/Membership, FR-10, FR-11, FR-12) ────────────────
const CIRCLE_MIN = 3, CIRCLE_MAX = 6;
const CHALLENGES = {
  photographer: ['Shoot one ordinary moment in golden hour. Share one frame and one thing you would change.', 'Ask a stranger for a portrait (ask first, always). Share your favourite and how you asked.', 'One long exposure at night, tripod or a steady wall. Share your settings.', 'Same street, three times of day. Post the set.'],
  fitness: ['Train together once this week and film one set for form feedback.', 'Pick one lift and add a small amount of weight by Friday.', 'Try one new exercise together and share how it felt.'],
  'stock-investing': ['Each pick one company and share its revenue growth and margin.', 'Read one chapter of the club book and bring one question.', 'Explain one term (P/E, expense ratio, free cash flow) to the group in your own words.'],
  _: ['Share one thing you learned this week.', 'Pick a small goal together and check in on Friday.', 'Share a resource that helped you, and why.'],
};
const memberView = m => ({ id: m.id, name: m.name, hue: m.hue, demo: !!m.demo, role: m.role, status: m.status });
function circleSummary(c) {
  const active = c.members.filter(m => m.status === 'active');
  return { id: c.id, board: c.board, name: c.name, goal: c.goal, state: active.length >= CIRCLE_MIN ? 'ACTIVE' : 'FORMING', members: active.map(memberView), capacity: CIRCLE_MAX, week: c.week, last_message_at: c.messages.at(-1)?.created_at || c.created_at,
    next_event: (() => { const e = (c.events || []).find(x => x.state === 'CONFIRMED') || (c.events || []).find(x => x.state === 'VOTING'); return e ? { title: e.title, state: e.state, when: e.state === 'CONFIRMED' ? e.options.find(o => o.id === e.chosen_id)?.label || e.chosen : null, area: e.area } : null; })() };
}
function facilitator(c, body) {
  if (!c.ai_enabled) return;
  c.messages.push({ id: uid('m'), author: { id: `ai:facilitator`, name: 'AI Facilitator', ai: true }, body, created_at: new Date().toISOString() });
}
// state changes are plain system lines, not AI chatter
function systemNote(c, body) { c.messages.push({ id: uid('m'), author: { id: 'system', name: 'Circle', system: true }, body, created_at: new Date().toISOString() }); }
function challengeText(c) { const list = CHALLENGES[c.board] || CHALLENGES._; return list[(c.week - 1) % list.length]; }
function maybeActivate(c, before) {
  const n = c.members.filter(m => m.status === 'active').length;
  if (before < CIRCLE_MIN && n >= CIRCLE_MIN) facilitator(c, `You are ${n} now, so the circle is active. Week ${c.week} challenge: ${challengeText(c)} Share if you like; nothing is required.`);
}
function circleFor(req, res, memberId) {
  const c = load().circles.find(x => x.id === req.params.id);
  if (!c) { res.status(404).json({ error: 'not_found' }); return null; }
  if (!c.members.some(m => m.id === memberId && m.status === 'active')) { res.status(403).json({ error: 'NOT_A_MEMBER', message: 'Only circle members can see this.' }); return null; }
  return c;
}
function circleView(c, viewer) {
  return { ...circleSummary(c), ai_enabled: c.ai_enabled, challenge: challengeText(c), rules: ['Meet only in public places.', 'Share work, not personal details.', 'Anyone can leave at any time, no reason needed.'],
    invited: c.members.filter(m => m.status === 'invited').map(memberView),
    messages: c.messages.slice(-200),
    events: c.events.map(e => {
      const going = e.rsvp[viewer] === true;
      return { ...e, spot: going || e.organizer === viewer ? e.spot : null, spot_hidden: !(going || e.organizer === viewer) };
    }),
  };
}
rest.get('/circles', (req, res) => {
  const me = clean(req.query.member_id, 64);
  res.json({ circles: load().circles.filter(c => c.members.some(m => m.id === me && m.status === 'active')).map(circleSummary) });
});
// A circle starts from an accepted buddy connection: the two people are its first members.
rest.post('/circles', (req, res) => {
  const d = load(), owner = cleanAuthor(req.body.owner);
  const conn = d.connections.find(x => x.id === req.body.connection_id);
  if (!owner || !conn || conn.status !== 'accepted') return res.status(400).json({ error: 'connection_required', message: 'Start a circle from a buddy you are connected with.' });
  const a = d.cards.find(c => c.id === conn.from), b = d.cards.find(c => c.id === conn.to);
  const mine = [a, b].find(c => c?.owner.id === owner.id), other = [a, b].find(c => c && c.owner.id !== owner.id);
  if (!mine || !other) return res.status(403).json({ error: 'not_your_connection' });
  if (blocked(getBoard(conn.board))) return denyRestricted(res);
  if (blockedPair(owner.id, other.owner.id)) return res.status(403).json({ error: 'BLOCKED' });
  const existing = d.circles.find(c => c.from_connection === conn.id);
  if (existing) return res.json(circleView(existing, owner.id));
  const tags = (mine.tags || []).slice(0, 2).join(' & ');
  const c = { id: uid('circle'), board: conn.board, from_connection: conn.id, name: clean(req.body.name, 50) || `${tags ? tags.replace(/\b\w/g, m => m.toUpperCase()) : 'Weekend'} circle`,
    goal: clean(req.body.goal, 120) || mine.title, created_at: new Date().toISOString(), week: 1, ai_enabled: true, events: [], messages: [],
    members: [{ ...owner, role: 'organizer', status: 'active' }, { ...other.owner, role: 'member', status: 'active' }] };
  facilitator(c, `Welcome, ${c.members.map(m => m.name.split(' ')[0]).join(' and ')}. I'm the AI facilitator, not a member. Invite 1 to 4 more people; the circle starts at ${CIRCLE_MIN}. I'll post the weekly challenge then. Mute me any time.`);
  d.circles.push(c); save();
  res.status(201).json(circleView(c, owner.id));
});
// Open circles a newcomer can ask to join: on the boards they follow, not full, closest first.
rest.get('/circles/discover', async (req, res) => {
  const viewer = clean(req.query.viewer, 64), boards = new Set(String(req.query.boards || '').split(',').filter(Boolean));
  const origin = /^\d{5}$/.test(req.query.zip || '') ? await geocodeZip(req.query.zip) : null;
  const list = load().circles.filter(c => c.open && (!boards.size || boards.has(c.board)) && !blocked(getBoard(c.board))
    && !c.members.some(m => m.id === viewer && ['active', 'invited'].includes(m.status))
    && c.members.filter(m => m.status === 'active').length < CIRCLE_MAX);
  const out = await Promise.all(list.map(async c => {
    const g = c.zip ? await geocodeZip(c.zip) : null;
    return { ...circleSummary(c), area: g ? `${g.city}, ${g.state}` : null, miles: origin && g ? Math.round(require('../lib/buddy-match').milesBetween(origin, g) * 10) / 10 : null, spots: CIRCLE_MAX - c.members.filter(m => m.status === 'active').length };
  }));
  out.sort((a, b) => (a.miles ?? 1e9) - (b.miles ?? 1e9) || b.week - a.week);
  res.json({ circles: out.slice(0, 6) });
});
// Ask to join an open circle. Demo organizers accept automatically (labelled), so the flow can be shown.
rest.post('/circles/:id/join', (req, res) => {
  const me = cleanAuthor(req.body.member); if (!me || me.ai) return res.status(400).json({ error: 'member_required' });
  const c = load().circles.find(x => x.id === req.params.id);
  if (!c || !c.open) return res.status(404).json({ error: 'not_found' });
  if (blockedPair(me.id, c.members.find(m => m.role === 'organizer')?.id)) return res.status(403).json({ error: 'BLOCKED' });
  if (c.members.filter(m => m.status === 'active').length >= CIRCLE_MAX) return res.status(409).json({ error: 'CIRCLE_FULL', message: `Circles are capped at ${CIRCLE_MAX}.` });
  const org = c.members.find(m => m.role === 'organizer' && m.status === 'active');
  if (!org?.demo) return res.status(409).json({ error: 'REQUEST_SENT', message: 'Request sent to the organizer.' });
  c.members = c.members.filter(m => m.id !== me.id).concat({ ...me, role: 'member', status: 'active' });
  systemNote(c, `${me.name.split(' ')[0]} joined · demo organizer accepted automatically`);
  facilitator(c, `Welcome, ${me.name.split(' ')[0]}. This week: ${challengeText(c)}`);
  save(); res.json(circleView(c, me.id));
});
rest.get('/circles/:id', (req, res) => { const v = clean(req.query.viewer, 64); const c = circleFor(req, res, v); if (c) res.json(circleView(c, v)); });
// Invite candidates: people near the viewer's own card on this board, ranked by the same engine.
rest.get('/circles/:id/candidates', async (req, res) => {
  const v = clean(req.query.viewer, 64), c = circleFor(req, res, v); if (!c) return;
  const d = load();
  const taken = new Set(c.members.filter(m => ['active', 'invited'].includes(m.status)).map(m => m.id));
  const seeker = d.cards.find(x => x.board === c.board && x.owner.id === v && live(x)) || d.cards.find(x => x.board === c.board && taken.has(x.owner.id) && live(x));
  if (!seeker) return res.json({ candidates: [], note: 'Publish a buddy card on this board to see people nearby.' });
  await withGeo(seeker);
  const pool = d.cards.filter(x => x.board === c.board && live(x) && !taken.has(x.owner.id) && ![...taken].some(t => blockedPair(t, x.owner.id)));
  await Promise.all(pool.map(withGeo));
  const r = rankBuddies(seeker, pool, { radius_miles: 25, limit: 5 });
  res.json({ candidates: r.results.map(x => ({ card: publicCard(x.card), total: x.total, miles: x.miles })), radius_miles: 25 });
});
rest.post('/circles/:id/invite', (req, res) => {
  const by = clean(req.body.by, 64), c = circleFor(req, res, by); if (!c) return;
  const card = load().cards.find(x => x.id === req.body.card_id);
  if (!card || card.board !== c.board || !live(card)) return res.status(400).json({ error: 'invalid_card' });
  if (blockedPair(by, card.owner.id)) return res.status(403).json({ error: 'BLOCKED' });
  const taken = c.members.filter(m => ['active', 'invited'].includes(m.status)).length;
  if (c.members.some(m => m.id === card.owner.id && ['active', 'invited'].includes(m.status))) return res.status(409).json({ error: 'already_in_circle' });
  if (taken >= CIRCLE_MAX) return res.status(409).json({ error: 'CIRCLE_FULL', message: `Circles are capped at ${CIRCLE_MAX}.` });
  const before = c.members.filter(m => m.status === 'active').length;
  const m = { ...card.owner, role: 'member', status: card.owner.demo ? 'active' : 'invited', invited_by: by, auto_accepted: !!card.owner.demo };
  c.members = c.members.filter(x => x.id !== m.id).concat(m);
  if (m.status === 'active') systemNote(c, `${m.name.split(' ')[0]} joined · demo profile, accepted automatically`); else systemNote(c, `${m.name.split(' ')[0]} was invited`);
  maybeActivate(c, before); save();
  res.json(circleView(c, by));
});
rest.post('/circles/:id/messages', (req, res) => {
  const author = cleanAuthor(req.body.author); if (!author || author.ai) return res.status(400).json({ error: 'author_required' });
  const c = circleFor(req, res, author.id); if (!c) return;
  const body = clean(req.body.body, 2000); if (!body) return res.status(400).json({ error: 'body_required' });
  c.messages.push({ id: uid('m'), author, body, created_at: new Date().toISOString(), ...(req.body.shared ? { shared: { title: clean(req.body.shared.title, 140), sources: (req.body.shared.sources || []).slice(0, 6).map(x => clean(x, 140)) } } : {}) });
  save(); res.status(201).json(circleView(c, author.id));
});
rest.post('/circles/:id/leave', (req, res) => {
  const id = clean(req.body.member_id, 64), c = circleFor(req, res, id); if (!c) return;
  const lm = c.members.find(m => m.id === id); lm.status = 'left'; systemNote(c, `${lm.name.split(' ')[0]} left`);
  if (!c.members.some(m => m.role === 'organizer' && m.status === 'active')) { const next = c.members.find(m => m.status === 'active'); if (next) next.role = 'organizer'; }
  save(); res.json({ ok: true });
});
rest.post('/circles/:id/ai', (req, res) => {
  const id = clean(req.body.member_id, 64), c = circleFor(req, res, id); if (!c) return;
  c.ai_enabled = !!req.body.enabled;
  systemNote(c, c.ai_enabled ? 'AI facilitator turned on' : 'AI facilitator muted');
  save(); res.json(circleView(c, id));
});
rest.post('/circles/:id/next-week', (req, res) => {
  const id = clean(req.body.member_id, 64), c = circleFor(req, res, id); if (!c) return;
  c.week++; facilitator(c, `Week ${c.week} challenge: ${challengeText(c)}`); save(); res.json(circleView(c, id));
});

// ── Together: activities inside a circle (PRD FR-12, G10) ────────────────────
const PRIVATE_PLACE = /\b(my|your|his|her|our|their)\s+(place|home|house|apartment|apt|flat|room|dorm)\b|\bhome\b|\bapartment\b|\bhotel room\b/i;
rest.post('/circles/:id/events', (req, res) => {
  const by = clean(req.body.by, 64), c = circleFor(req, res, by); if (!c) return;
  const title = clean(req.body.title, 80), area = clean(req.body.area, 60), spot = clean(req.body.spot, 100);
  const options = (Array.isArray(req.body.options) ? req.body.options : []).map(o => clean(o, 40)).filter(Boolean).slice(0, 3);
  if (!title || !area || !spot || options.length < 1) return res.status(400).json({ error: 'invalid_event', message: 'Add a title, a public area, a meeting spot and at least one time.' });
  if (PRIVATE_PLACE.test(`${area} ${spot}`)) return res.status(400).json({ error: 'PRIVATE_PLACE_BLOCKED', message: 'Meetups happen in public places only.' });
  const e = { id: uid('ev'), title, area, spot, organizer: by, state: 'VOTING', created_at: new Date().toISOString(), options: options.map((label, i) => ({ id: `o${i + 1}`, label, votes: [] })), rsvp: {} };
  // demo members vote for the first option so the flow can be shown; labelled in the UI
  for (const m of c.members) if (m.demo && m.status === 'active') e.options[0].votes.push(m.id);
  e.demo_votes = c.members.filter(m => m.demo && m.status === 'active').length;
  c.events.push(e);
  systemNote(c, `Vote open: ${title} · ${area}`);
  save(); res.status(201).json(circleView(c, by));
});
function eventFor(c, req, res) { const e = c.events.find(x => x.id === req.params.eid); if (!e) res.status(404).json({ error: 'not_found' }); return e; }
rest.post('/circles/:id/events/:eid/vote', (req, res) => {
  const id = clean(req.body.member_id, 64), c = circleFor(req, res, id); if (!c) return;
  const e = eventFor(c, req, res); if (!e) return;
  if (e.state !== 'VOTING') return res.status(409).json({ error: 'voting_closed' });
  for (const o of e.options) o.votes = o.votes.filter(v => v !== id);
  const o = e.options.find(x => x.id === req.body.option_id); if (o) o.votes.push(id);
  save(); res.json(circleView(c, id));
});
rest.post('/circles/:id/events/:eid/confirm', (req, res) => {
  const id = clean(req.body.by, 64), c = circleFor(req, res, id); if (!c) return;
  const e = eventFor(c, req, res); if (!e) return;
  if (e.organizer !== id) return res.status(403).json({ error: 'organizer_only' });
  const o = e.options.find(x => x.id === req.body.option_id) || [...e.options].sort((a, b) => b.votes.length - a.votes.length)[0];
  e.state = 'CONFIRMED'; e.chosen = o.label; e.rsvp[id] = true;
  for (const m of c.members) if (m.demo && m.status === 'active' && o.votes.includes(m.id)) e.rsvp[m.id] = true;
  systemNote(c, `Confirmed: ${e.title} · ${o.label} · ${e.area}. Tap Going to see the spot.`);
  save(); res.json(circleView(c, id));
});
rest.post('/circles/:id/events/:eid/rsvp', (req, res) => {
  const id = clean(req.body.member_id, 64), c = circleFor(req, res, id); if (!c) return;
  const e = eventFor(c, req, res); if (!e) return;
  if (e.state !== 'CONFIRMED') return res.status(409).json({ error: 'not_confirmed' });
  e.rsvp[id] = !!req.body.going; save(); res.json(circleView(c, id));
});
rest.post('/circles/:id/events/:eid/cancel', (req, res) => {
  const id = clean(req.body.by, 64), c = circleFor(req, res, id); if (!c) return;
  const e = eventFor(c, req, res); if (!e) return;
  if (e.organizer !== id) return res.status(403).json({ error: 'organizer_only' });
  e.state = 'CANCELLED'; systemNote(c, `${e.title} was cancelled`);
  save(); res.json(circleView(c, id));
});

// ── MCP (Streamable HTTP, stateless, JSON-RPC 2.0) ───────────────────────────
const SERVER_INFO = { name: 'community-graph', version: '1.0.0' };
const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const boardProp = { type: 'string', pattern: '^[a-z0-9-]{2,40}$', description: 'Persona id, e.g. photographer or care-navigator' };
const TOOLS = [
  {
    name: 'find_buddies',
    title: 'Find buddies',
    description: 'Rank people on a topic board who could join the user for an activity. Deterministic and explainable: every result lists reasons and misses. Pass card_id for a published card, or a draft card. Restricted boards (health) refuse with SENSITIVE_INTENT_BLOCKED.',
    inputSchema: {
      type: 'object',
      properties: {
        board: boardProp,
        card_id: { type: 'string' },
        card: { type: 'object', description: 'Draft card: zip, when[], tags[] or visit_types[], level, role, languages[]' },
        radius_miles: { type: 'number', minimum: 1, maximum: 50 },
        limit: { type: 'number', minimum: 1, maximum: 10 },
      },
      required: ['board'],
    },
    annotations: { readOnlyHint: true },
    run: findBuddies,
  },
  {
    name: 'search_threads',
    title: 'Search community threads',
    description: 'Keyword search over a board\'s posts and replies. Use it to point the user to discussions where people already talked about their question.',
    inputSchema: { type: 'object', properties: { board: boardProp, query: { type: 'string' }, limit: { type: 'number' } }, required: ['board', 'query'] },
    annotations: { readOnlyHint: true },
    run: async a => searchThreads(a),
  },
  {
    name: 'get_board',
    title: 'Board info',
    description: 'About text, rules and flairs for a board.',
    inputSchema: { type: 'object', properties: { board: boardProp }, required: ['board'] },
    annotations: { readOnlyHint: true },
    run: async ({ board }) => { const b = getBoard(board); if (!b) throw new Error(`Unknown board: ${board}`); return b; },
  },
];

async function handle(msg) {
  const { id, method, params = {} } = msg || {};
  const ok = result => ({ jsonrpc: '2.0', id, result });
  const fail = (code, message) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });
  if (!msg || msg.jsonrpc !== '2.0' || typeof method !== 'string') return fail(-32600, 'Invalid Request');
  if (id === undefined || id === null) return null;
  switch (method) {
    case 'initialize':
      return ok({
        protocolVersion: PROTOCOL_VERSIONS.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } }, serverInfo: SERVER_INFO,
        instructions: 'Community boards and buddy cards. Never reveal a person\'s card details beyond what find_buddies returns, and never contact anyone: connecting needs both people to agree in the app.',
      });
    case 'ping': return ok({});
    case 'tools/list': return ok({ tools: TOOLS.map(({ run, ...t }) => t) });
    case 'tools/call': {
      const tool = TOOLS.find(t => t.name === params.name);
      if (!tool) return fail(-32602, `Unknown tool: ${params.name}`);
      const t0 = Date.now();
      try {
        const data = await tool.run(params.arguments || {});
        return ok({ content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data, _meta: { elapsed_ms: Date.now() - t0 } });
      } catch (e) {
        return ok({ content: [{ type: 'text', text: e.message }], isError: true, _meta: { elapsed_ms: Date.now() - t0 } });
      }
    }
    default: return fail(-32601, `Method not found: ${method}`);
  }
}

const mcp = express.Router();
mcp.use(storeMiddleware);
mcp.post('/', express.json({ limit: '128kb' }), async (req, res) => {
  const body = req.body;
  if (Array.isArray(body)) {
    const replies = (await Promise.all(body.map(handle))).filter(Boolean);
    return replies.length ? res.json(replies) : res.status(202).end();
  }
  const reply = await handle(body);
  if (!reply) return res.status(202).end();
  res.json(reply);
});
mcp.get('/', (req, res) => res.status(405).set('Allow', 'POST').json({ error: 'method_not_allowed' }));

module.exports = { rest, mcp, _internals: { findBuddies, searchThreads } };
