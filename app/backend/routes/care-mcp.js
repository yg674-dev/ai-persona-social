/**
 * Care Navigator MCP server — real public provider data
 *
 * Implements the Model Context Protocol over Streamable HTTP (stateless, JSON responses):
 *   POST /mcp   JSON-RPC 2.0: initialize · notifications/initialized · ping · tools/list · tools/call
 *   GET  /mcp   405 (no server-initiated stream)
 *
 * Tools
 *   search_providers  CMS NPI Registry search near a ZIP, with real distances
 *   get_provider      one NPI record, for verifying a recommendation
 *   geocode_zip       ZIP → city, state, lat/lon (Zippopotam.us)
 *
 * Data rules: everything returned comes from the NPI Registry or the ZIP lookup.
 * Nothing is generated. Fields the public data doesn't carry (insurance, availability,
 * reviews, licence *status*) are reported as not available rather than filled in.
 */

const express = require('express');
const router = express.Router();

const NPI_API = 'https://npiregistry.cms.hhs.gov/api/';
const ZIP_API = 'https://api.zippopotam.us/us/';
const SERVER_INFO = { name: 'care-navigator-directory', version: '1.0.0' };
const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];

// ── Care Compare subset (built by scripts/build_care_compare_subset.py) ──────
let careCompare = null;
try {
  careCompare = require('../data/care-compare-subset.json');
  console.log(`[care-mcp] Care Compare subset: ${Object.keys(careCompare.clinicians).length} clinicians (${careCompare.built})`);
} catch {
  console.warn('[care-mcp] No Care Compare subset found; results carry NPI data only.');
}
function careCompareFor(npi) {
  if (!careCompare) return { available: false, reason: 'subset not loaded' };
  const c = careCompare.clinicians[npi];
  if (!c) return { available: true, found: false };
  const year = new Date().getFullYear();
  return {
    available: true, found: true,
    specialty: c.spec, secondary_specialties: c.sec_specs,
    medical_school: c.med_school, graduation_year: c.grad_year,
    years_since_graduation: c.grad_year ? year - c.grad_year : null,
    telehealth: c.telehealth, accepts_medicare_assignment: c.medicare_assignment,
    groups: c.groups,
  };
}

// ── Caches ───────────────────────────────────────────────────────────────────
const zipCache = new Map();               // zip5 → { city, state, lat, lon } | null
const npiCache = new Map();               // query url → { at, data }
const NPI_TTL_MS = 6 * 60 * 60 * 1000;

async function fetchJson(url, ms = 10000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json', 'User-Agent': 'ai-expert-care-navigator/1.0' } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`${new URL(url).host} returned ${res.status}`);
    return await res.json();
  } finally { clearTimeout(t); }
}

// ── ZIP geocoding ────────────────────────────────────────────────────────────
async function geocodeZip(zip) {
  const z = String(zip || '').slice(0, 5);
  if (!/^\d{5}$/.test(z)) return null;
  if (zipCache.has(z)) return zipCache.get(z);
  let out = null;
  try {
    const d = await fetchJson(ZIP_API + z, 6000);
    const p = d?.places?.[0];
    if (p) out = { zip: z, city: p['place name'], state: p['state abbreviation'], lat: +p.latitude, lon: +p.longitude };
  } catch { out = null; }
  zipCache.set(z, out);
  return out;
}

function milesBetween(a, b) {
  const R = 3958.8, rad = x => x * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k]); }
  }));
  return out;
}

// ── NPI ──────────────────────────────────────────────────────────────────────
async function npiQuery(params) {
  const url = NPI_API + '?' + new URLSearchParams({ version: '2.1', ...params }).toString();
  const hit = npiCache.get(url);
  if (hit && Date.now() - hit.at < NPI_TTL_MS) return hit.data;
  const data = await fetchJson(url, 12000);
  if (data?.Errors?.length) throw new Error('NPI Registry: ' + data.Errors.map(e => e.description).join('; '));
  npiCache.set(url, { at: Date.now(), data });
  return data;
}

function titleCase(s) {
  return String(s || '').toLowerCase().replace(/\b([a-z])([a-z']*)/g, (_, a, b) => a.toUpperCase() + b)
    .replace(/\bMc([a-z])/g, (_, c) => 'Mc' + c.toUpperCase());
}

function normalizeProvider(r) {
  const b = r.basic || {};
  const loc = (r.addresses || []).find(a => a.address_purpose === 'LOCATION') || (r.addresses || [])[0] || {};
  const tax = r.taxonomies || [];
  const primary = tax.find(t => t.primary) || tax[0] || {};
  const name = r.enumeration_type === 'NPI-2'
    ? titleCase(b.organization_name)
    : [b.first_name, b.middle_name && b.middle_name.length <= 2 ? b.middle_name : '', b.last_name].filter(Boolean).map(titleCase).join(' ');
  return {
    npi: r.number,
    type: r.enumeration_type === 'NPI-2' ? 'organization' : 'individual',
    name,
    credential: b.credential || null,
    sex: b.sex || null,
    status: b.status || null,
    primary_taxonomy: { code: primary.code || null, desc: primary.desc || null },
    taxonomies: tax.map(t => ({ code: t.code, desc: t.desc, primary: !!t.primary, license_state: t.state || null, license_number: t.license || null })),
    practice: {
      address: [loc.address_1, loc.address_2].filter(Boolean).map(titleCase).join(', '),
      city: titleCase(loc.city), state: loc.state || null,
      zip: (loc.postal_code || '').slice(0, 5), phone: loc.telephone_number || null,
    },
    enumeration_date: b.enumeration_date || null,
    last_updated: b.last_updated || null,
    source_url: `https://npiregistry.cms.hhs.gov/provider-view/${r.number}`,
    care_compare: careCompareFor(r.number),
  };
}

// ── Tool implementations ─────────────────────────────────────────────────────
async function toolSearchProviders(args) {
  const taxonomy = String(args.taxonomy_description || '').trim();
  const zip = String(args.patient_zip || '').trim().slice(0, 5);
  const radius = Math.min(Math.max(Number(args.radius_miles) || 25, 1), 100);
  if (!taxonomy) throw new Error('taxonomy_description is required, e.g. "Urology".');
  if (!/^\d{5}$/.test(zip)) throw new Error('patient_zip must be a 5-digit US ZIP code.');

  const origin = await geocodeZip(zip);
  if (!origin) throw new Error(`Could not locate ZIP ${zip}.`);

  const base = { enumeration_type: 'NPI-1', taxonomy_description: taxonomy, limit: '200' };
  // exact ZIP first, then the surrounding 3-digit ZIP area, then the city
  const queries = [
    { ...base, postal_code: zip },
    { ...base, postal_code: zip.slice(0, 3) + '*' },
    { ...base, postal_code: zip.slice(0, 3) + '*', skip: '200' },
    { ...base, city: origin.city, state: origin.state },
  ];
  const settled = await Promise.allSettled(queries.map(npiQuery));
  const errors = settled.filter(s => s.status === 'rejected').map(s => s.reason.message);
  const seen = new Map();
  for (const s of settled) {
    if (s.status !== 'fulfilled') continue;
    for (const r of s.value?.results || []) if (!seen.has(r.number)) seen.set(r.number, r);
  }
  if (!seen.size && errors.length) throw new Error(errors[0]);

  let providers = [...seen.values()].map(normalizeProvider);
  const inactive = providers.filter(p => p.status && p.status !== 'A').length;
  providers = providers.filter(p => !p.status || p.status === 'A');

  const zips = [...new Set(providers.map(p => p.practice.zip).filter(Boolean))];
  const geo = new Map(zips.map((z, i) => [z, null]));
  const coords = await mapLimit(zips, 8, geocodeZip);
  zips.forEach((z, i) => geo.set(z, coords[i]));
  providers.forEach(p => {
    const g = geo.get(p.practice.zip);
    p.distance_miles = g ? Math.round(milesBetween(origin, g) * 10) / 10 : null;
  });

  const inRadius = providers.filter(p => p.distance_miles !== null && p.distance_miles <= radius);
  const outside = providers.length - inRadius.length;
  inRadius.sort((a, b) => a.distance_miles - b.distance_miles);

  return {
    source: 'CMS NPI Registry (npiregistry.cms.hhs.gov); CMS Care Compare clinician file (Medicare-enrolled clinicians only); distances from ZIP centroids (zippopotam.us)',
    retrieved_at: new Date().toISOString(),
    query: { taxonomy_description: taxonomy, patient_zip: zip, patient_area: `${origin.city}, ${origin.state}`, radius_miles: radius },
    counts: { npi_records: seen.size, inactive_removed: inactive, outside_radius_or_unlocated: outside, returned: inRadius.length },
    not_in_public_data: ['commercial insurance accepted', 'appointment availability', 'patient reviews', 'current licence status (check the state medical board)'],
    care_compare_note: careCompare ? `Care Compare covers Medicare-enrolled clinicians only; built ${careCompare.built}. "found: false" means not in that file, not a negative signal.` : 'Care Compare subset not loaded.',
    providers: inRadius.slice(0, 150),
    warnings: errors,
  };
}

async function toolGetProvider(args) {
  const npi = String(args.npi || '').trim();
  if (!/^\d{10}$/.test(npi)) throw new Error('npi must be a 10-digit number.');
  const data = await npiQuery({ number: npi });
  const r = data?.results?.[0];
  if (!r) return { found: false, npi };
  return { found: true, provider: normalizeProvider(r), source: 'CMS NPI Registry', retrieved_at: new Date().toISOString() };
}

async function toolGeocodeZip(args) {
  const g = await geocodeZip(args.zip);
  return g ? { found: true, ...g } : { found: false, zip: String(args.zip || '') };
}

const TOOLS = [
  {
    name: 'search_providers',
    title: 'Search clinicians near a ZIP (NPI Registry)',
    description: 'Search the CMS NPI Registry for individual clinicians with a given NUCC taxonomy (specialty) near a US ZIP code. Returns real registry records with distance in miles, enriched with CMS Care Compare data (telehealth, Medicare assignment, graduation year, group) where the clinician is Medicare-enrolled. Does not include commercial insurance, availability, reviews, or licence status.',
    inputSchema: {
      type: 'object',
      properties: {
        taxonomy_description: { type: 'string', description: 'NUCC taxonomy description to search, e.g. "Urology", "Dermatology", "Family Medicine".' },
        patient_zip: { type: 'string', description: '5-digit US ZIP code of the patient.' },
        radius_miles: { type: 'number', description: 'Search radius in miles (default 25, max 100).' },
      },
      required: ['taxonomy_description', 'patient_zip'],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
    run: toolSearchProviders,
  },
  {
    name: 'get_provider',
    title: 'Look up one clinician by NPI',
    description: 'Fetch a single NPI Registry record by 10-digit NPI number, to verify a recommended clinician.',
    inputSchema: { type: 'object', properties: { npi: { type: 'string' } }, required: ['npi'] },
    annotations: { readOnlyHint: true, openWorldHint: true },
    run: toolGetProvider,
  },
  {
    name: 'geocode_zip',
    title: 'Locate a US ZIP code',
    description: 'Return the city, state, latitude and longitude for a 5-digit US ZIP code.',
    inputSchema: { type: 'object', properties: { zip: { type: 'string' } }, required: ['zip'] },
    annotations: { readOnlyHint: true, openWorldHint: true },
    run: toolGeocodeZip,
  },
];

// ── JSON-RPC handling ────────────────────────────────────────────────────────
async function handle(msg) {
  const { id, method, params = {} } = msg || {};
  const isNotification = id === undefined || id === null;
  const ok = result => ({ jsonrpc: '2.0', id, result });
  const fail = (code, message) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

  if (!msg || msg.jsonrpc !== '2.0' || typeof method !== 'string') return fail(-32600, 'Invalid Request');
  if (isNotification) return null; // notifications/initialized and friends need no reply

  switch (method) {
    case 'initialize': {
      const asked = params.protocolVersion;
      return ok({
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: 'Real provider data from the CMS NPI Registry. Never present insurance, availability, reviews or licence status as known: the registry does not carry them.',
      });
    }
    case 'ping':
      return ok({});
    case 'tools/list':
      return ok({ tools: TOOLS.map(({ run, ...t }) => t) });
    case 'tools/call': {
      const tool = TOOLS.find(t => t.name === params.name);
      if (!tool) return fail(-32602, `Unknown tool: ${params.name}`);
      const started = Date.now();
      try {
        const data = await tool.run(params.arguments || {});
        return ok({
          content: [{ type: 'text', text: JSON.stringify(data) }],
          structuredContent: data,
          _meta: { elapsed_ms: Date.now() - started },
        });
      } catch (e) {
        // tool errors are results, so the model or client can recover (MCP spec)
        return ok({ content: [{ type: 'text', text: e.message }], isError: true, _meta: { elapsed_ms: Date.now() - started } });
      }
    }
    default:
      return fail(-32601, `Method not found: ${method}`);
  }
}

router.post('/', express.json({ limit: '256kb' }), async (req, res) => {
  const body = req.body;
  if (Array.isArray(body)) {
    const replies = (await Promise.all(body.map(handle))).filter(Boolean);
    return replies.length ? res.json(replies) : res.status(202).end();
  }
  const reply = await handle(body);
  if (!reply) return res.status(202).end();
  res.json(reply);
});

router.get('/', (req, res) => res.status(405).set('Allow', 'POST').json({ error: 'method_not_allowed', message: 'This MCP server answers POST requests only (stateless Streamable HTTP).' }));

module.exports = router;
module.exports._internals = { toolSearchProviders, normalizeProvider, geocodeZip };
