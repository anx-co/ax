import { request } from 'playwright';
import { writeFile } from 'node:fs/promises';

const TRACKINGS = [
  '2611305867185080',
  '2624944676476892',
  '2678133804438656',
  '2657750345063783'
];

const API_BASE = 'https://api.bigsmart.mx/api/web-tracking/';
const SOURCE = 'https://x-cargo.co/#rastreo';

function normalize(raw, code) {
  const rows = Array.isArray(raw?.data) ? raw.data : [];
  const events = rows
    .filter((item) => item?.status_code)
    .map((item) => ({
      id: item.id ?? null,
      createdAt: item.created_at ?? null,
      code: item.status_code.code ?? null,
      codeType: item.status_code.code_type ?? 'line_haul',
      activity: item.status_code.activity ?? '',
      description: item.status_code.description ?? '',
      location: [
        item.location?.municipality,
        item.location?.state
      ].filter(Boolean).join(', ') || [
        item.origin_facility?.municipality,
        item.origin_facility?.state
      ].filter(Boolean).join(', ') || [
        item.destiny_facility?.municipality,
        item.destiny_facility?.state
      ].filter(Boolean).join(', ')
    }))
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

  return {
    trackingNumber: raw?.tracking_number || code,
    destination: [raw?.customer_municipality, raw?.customer_state]
      .filter(Boolean).join(', '),
    orderStatus: events[0]?.activity || null,
    events,
    fetchedAt: new Date().toISOString()
  };
}

const client = await request.newContext({
  extraHTTPHeaders: {
    Accept: 'application/json',
    Origin: 'https://x-cargo.co',
    Referer: 'https://x-cargo.co/'
  }
});
const results = {};

try {
  for (const code of TRACKINGS) {
    const response = await client.get(
      `${API_BASE}${encodeURIComponent(code)}?language=es&_=${Date.now()}`,
      { timeout: 45000 }
    );
    if (!response.ok()) throw new Error(`${code}: HTTP ${response.status()}`);
    results[code] = normalize(await response.json(), code);
  }
} finally {
  await client.dispose();
}

await writeFile('datos.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  source: SOURCE,
  tracking: results
}, null, 2) + '\n');

console.log(`Guardadas ${Object.keys(results).length} guías en datos.json`);
