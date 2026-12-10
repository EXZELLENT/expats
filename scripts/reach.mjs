// Writes dist/reach.json: visitors per country over the last 12 months, for the globe.
// Real numbers only, straight from analytics. Country level only; small countries are dropped.
//
// Uses whichever source has secrets set (in GitHub: Settings → Secrets and variables → Actions):
//   GA4:       GA4_PROPERTY_ID (numbers only) + GA4_SERVICE_ACCOUNT (the service account's JSON key;
//              add that account as a Viewer on the GA4 property)
//   Plausible: PLAUSIBLE_API_KEY (Stats API key) and optionally PLAUSIBLE_SITE_ID (default exzellent.co)
// With neither set it writes nothing and the page shows the no-numbers version of the globe.
//
// Run locally: node scripts/reach.mjs   (after npm run build)
import crypto from 'node:crypto';
import fs from 'node:fs/promises';

const HOST = 'expats.exzellent.co';
const MIN_PER_COUNTRY = 3;
const env = process.env;

const SCOPES = {
  all: { label: 'Exzellent’s websites', short: 'All Exzellent sites', host: null },
  expats: { label: 'this site', short: 'This site', host: HOST },
};

// ---------------------------------------------------------------- GA4 Data API
async function ga4Token(key) {
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/analytics.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })}`;
  const sig = crypto.createSign('RSA-SHA256').update(unsigned).sign(key.private_key).toString('base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }),
  });
  const j = await res.json();
  if (!res.ok) throw new Error(`GA4 token: ${j.error_description || j.error || res.status}`);
  return j.access_token;
}

async function ga4Scope(token, property, host) {
  const body = {
    dateRanges: [{ startDate: '365daysAgo', endDate: 'yesterday' }],
    dimensions: [{ name: 'countryId' }],
    metrics: [{ name: 'totalUsers' }],
    metricAggregations: ['TOTAL'],
    orderBys: [{ metric: { metricName: 'totalUsers' }, desc: true }],
    limit: 250,
    ...(host && { dimensionFilter: { filter: { fieldName: 'hostName', stringFilter: { matchType: 'EXACT', value: host } } } }),
  };
  const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${property}:runReport`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const j = await res.json();
  if (!res.ok) throw new Error(`GA4 report: ${j.error?.message || res.status}`);
  return {
    total: Number(j.totals?.[0]?.metricValues?.[0]?.value ?? 0),
    rows: (j.rows ?? []).map((r) => ({ code: r.dimensionValues[0].value, visitors: Number(r.metricValues[0].value) })),
  };
}

// ---------------------------------------------------------------- Plausible Stats API v2
async function plausibleQuery(key, site, body) {
  const res = await fetch('https://plausible.io/api/v2/query', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ site_id: site, metrics: ['visitors'], date_range: '12mo', ...body }),
  });
  const j = await res.json();
  if (!res.ok) throw new Error(`Plausible: ${j.error || res.status}`);
  return j.results ?? [];
}

async function plausibleScope(key, site, host) {
  const filters = host ? [['is', 'event:hostname', [host]]] : undefined;
  const [totalRow] = await plausibleQuery(key, site, { filters });
  const rows = await plausibleQuery(key, site, { filters, dimensions: ['visit:country'], order_by: [['visitors', 'desc']], pagination: { limit: 250 } });
  return {
    total: Number(totalRow?.metrics?.[0] ?? 0),
    rows: rows.map((r) => ({ code: r.dimensions[0], visitors: Number(r.metrics[0]) })),
  };
}

// ---------------------------------------------------------------- main
let source;
let fetchScope;
if (env.GA4_PROPERTY_ID && env.GA4_SERVICE_ACCOUNT) {
  const token = await ga4Token(JSON.parse(env.GA4_SERVICE_ACCOUNT));
  source = 'Google Analytics';
  fetchScope = (host) => ga4Scope(token, env.GA4_PROPERTY_ID.trim(), host);
} else if (env.PLAUSIBLE_API_KEY) {
  source = 'Plausible Analytics';
  fetchScope = (host) => plausibleScope(env.PLAUSIBLE_API_KEY.trim(), (env.PLAUSIBLE_SITE_ID || 'exzellent.co').trim(), host);
} else {
  console.log('reach.json: no analytics secrets set, skipped (the globe shows common routes without numbers).');
  process.exit(0);
}

const scopes = {};
for (const [id, s] of Object.entries(SCOPES)) {
  const { total, rows } = await fetchScope(s.host);
  const valid = rows.filter((r) => /^[A-Z]{2}$/.test(r.code) && r.code !== 'ZZ');
  scopes[id] = {
    label: s.label,
    short: s.short,
    total,
    countryCount: valid.filter((r) => r.visitors > 0).length,
    countries: valid.filter((r) => r.visitors >= MIN_PER_COUNTRY),
  };
  console.log(`reach.json: ${id} ${total} visitors, ${scopes[id].countryCount} countries`);
}

const out = { updated: new Date().toISOString(), period: 'in the last 12 months', source, minPerCountry: MIN_PER_COUNTRY, scopes };
await fs.mkdir(new URL('../dist/', import.meta.url), { recursive: true });
await fs.writeFile(new URL('../dist/reach.json', import.meta.url), JSON.stringify(out));
