/**
 * Buddy matching: deterministic, explainable ranking.
 *
 * The model never scores people. It may help a user *draft* their own card;
 * everything below is plain code so every match can say why it was made.
 *
 * Hard filters (any fail → not shown):
 *   same board · not yourself · card is active · within the seeker's radius
 *   companion cards: roles must be compatible (looking ↔ offering / either)
 *
 * Score (0–100):
 *   interest / visit fit 35 · schedule overlap 25 · distance 20 · level 10 · language 10
 */

const WEIGHTS = [
  ['interest', 'Shared interests', 35],
  ['schedule', 'Schedule overlap', 25],
  ['distance', 'Distance', 20],
  ['level', 'Experience level', 10],
  ['language', 'Language', 10],
];

const WHEN_LABEL = {
  weekday_morning: 'weekday mornings',
  weekday_day: 'weekday daytime',
  weekday_evening: 'weekday evenings',
  sat: 'Saturdays',
  sun: 'Sundays',
};

const LEVELS = ['beginner', 'intermediate', 'advanced'];

const VISIT_LABEL = {
  specialist: 'specialist visits',
  primary: 'primary care visits',
  lab_imaging: 'labs or imaging',
  procedure: 'procedures that need a ride home',
  telehealth: 'video visits (company over the call)',
};

const STOP = new Set('a an and the to of for in on at with my me i we you our is are be or near around some looking want someone who'.split(' '));

function tokens(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/)
    .map(w => w.replace(/(ing|s)$/, '')).filter(w => w.length > 2 && !STOP.has(w));
}

function jaccard(a, b) {
  const A = new Set(a), B = new Set(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / (A.size + B.size - inter);
}

function milesBetween(a, b) {
  const R = 3958.8, rad = x => x * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function rolesCompatible(a, b) {
  if (a.kind !== 'companion' && b.kind !== 'companion') return true;
  if (a.kind !== b.kind) return false;
  const ok = { looking: ['offering', 'either'], offering: ['looking', 'either'], either: ['looking', 'offering', 'either'] };
  return (ok[a.role] || []).includes(b.role);
}

function listJoin(xs) {
  if (xs.length <= 1) return xs.join('');
  return xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1];
}

/**
 * @param seeker   the user's card (with .geo = {lat, lon, city})
 * @param pool     candidate cards (each with .geo)
 * @param opts     { radius_miles, limit }
 */
function rankBuddies(seeker, pool, opts = {}) {
  const radius = Math.min(Math.max(Number(opts.radius_miles || seeker.radius_miles || 10), 1), 100);
  const limit = opts.limit || 6;
  const excluded = { self: 0, inactive: 0, role: 0, distance: 0, no_location: 0 };
  const seekerTags = (seeker.tags || []).map(t => t.toLowerCase());
  const seekerText = tokens([seeker.title, seeker.note, ...(seeker.tags || [])].join(' '));
  const seekerWhen = new Set(seeker.when || []);
  const seekerLang = new Set((seeker.languages || ['English']).map(l => l.toLowerCase()));

  const scored = [];
  for (const c of pool) {
    if (c.board !== seeker.board) continue;
    if (c.owner?.id && c.owner.id === seeker.owner?.id) { excluded.self++; continue; }
    if (c.status && c.status !== 'active') { excluded.inactive++; continue; }
    if (!rolesCompatible(seeker, c)) { excluded.role++; continue; }
    if (!seeker.geo || !c.geo) { excluded.no_location++; continue; }
    const miles = milesBetween(seeker.geo, c.geo);
    if (miles > radius) { excluded.distance++; continue; }

    const b = {}, reasons = [], misses = [];

    // 1. interest (activity) or visit fit (companion)
    if (seeker.kind === 'companion') {
      const want = new Set(seeker.visit_types || []);
      const have = new Set(c.visit_types || []);
      const shared = [...want].filter(v => have.has(v));
      const frac = want.size ? shared.length / want.size : (have.size ? 0.5 : 0);
      b.interest = Math.round(35 * frac);
      if (shared.length) reasons.push(`${c.role === 'offering' ? 'Can help with' : 'Also needs company for'} ${listJoin(shared.map(v => VISIT_LABEL[v] || v))}`);
      else misses.push('Different kind of visit');
    } else {
      const cTags = (c.tags || []).map(t => t.toLowerCase());
      const sharedTags = seekerTags.filter(t => cTags.includes(t));
      const tagScore = seekerTags.length ? sharedTags.length / seekerTags.length : 0;
      const textScore = jaccard(seekerText, tokens([c.title, c.note, ...(c.tags || [])].join(' ')));
      b.interest = Math.round(35 * Math.min(1, 0.75 * tagScore + 0.25 * Math.min(1, textScore * 3)));
      if (sharedTags.length) reasons.push(`Both into ${listJoin(sharedTags.slice(0, 3))}`);
      else misses.push('No shared tags');
    }

    // 2. schedule
    const cWhen = new Set(c.when || []);
    const overlap = [...seekerWhen].filter(w => cWhen.has(w));
    b.schedule = seekerWhen.size ? Math.round(25 * overlap.length / seekerWhen.size) : 0;
    if (overlap.length) reasons.push(`Both free ${listJoin(overlap.map(w => WHEN_LABEL[w] || w))}`);
    else misses.push('No overlapping times yet');

    // 3. distance (linear decay across the radius, ZIP-to-ZIP)
    b.distance = Math.round(20 * Math.max(0, 1 - miles / radius));
    const sameZip = seeker.zip && seeker.zip === c.zip;
    reasons.push(sameZip ? `Same ZIP code (${c.geo.city})` : `About ${miles < 1 ? '1' : Math.round(miles)} mi away in ${c.geo.city}`);

    // 4. level (activity cards only; companions are not ranked by "level")
    if (seeker.kind === 'companion') {
      b.level = 10;
    } else if (seeker.level && c.level) {
      const d = Math.abs(LEVELS.indexOf(seeker.level) - LEVELS.indexOf(c.level));
      b.level = d === 0 ? 10 : d === 1 ? 6 : 3;
      if (d === 0) reasons.push(`Same level (${c.level})`);
      else if (d === 2) misses.push(`Level gap: ${seeker.level} and ${c.level}`);
    } else {
      b.level = 5;
    }

    // 5. language
    const cLang = (c.languages || ['English']).map(l => l.toLowerCase());
    const sharedLang = cLang.filter(l => seekerLang.has(l));
    b.language = sharedLang.length ? 10 : 0;
    if (!sharedLang.length) misses.push('No shared language listed');
    else if (sharedLang.some(l => l !== 'english')) reasons.push(`Speaks ${listJoin(sharedLang.filter(l => l !== 'english').map(l => l[0].toUpperCase() + l.slice(1)))}`);

    const total = WEIGHTS.reduce((s, [k]) => s + (b[k] || 0), 0);
    scored.push({ card: c, total, breakdown: b, reasons, misses, miles: Math.round(miles * 10) / 10 });
  }

  scored.sort((a, b) => b.total - a.total || a.miles - b.miles);
  return {
    results: scored.slice(0, limit),
    counts: { pool: pool.filter(c => c.board === seeker.board).length, eligible: scored.length, returned: Math.min(limit, scored.length) },
    excluded,
    radius_miles: radius,
    weights: WEIGHTS.map(([key, label, weight]) => ({ key, label, weight })),
  };
}

module.exports = { rankBuddies, WEIGHTS, WHEN_LABEL, VISIT_LABEL, tokens, jaccard, milesBetween };
