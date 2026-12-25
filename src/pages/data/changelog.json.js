import { site, changelog } from '../../lib/site.js';

export function GET() {
  const entries = [...changelog].sort((a, b) => b.date.localeCompare(a.date)).map((e) => ({ ...e, link: e.link ? site.url + e.link : null }));
  return new Response(JSON.stringify({ source: site.url + '/changelog/', generatedAt: new Date().toISOString(), entries }, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
