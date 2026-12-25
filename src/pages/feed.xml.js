import { site, changelog } from '../lib/site.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const items = [...changelog]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((e) => `<item><title>${esc(e.title)}</title><link>${site.url}/changelog/#${e.id}</link><guid isPermaLink="false">${e.id}</guid><pubDate>${new Date(e.date + 'T12:00:00Z').toUTCString()}</pubDate><description>${esc(e.body)}</description></item>`)
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Moon.com change log by AffOnMoon</title><link>${site.url}/changelog/</link><description>Dated changes to Moon.com terms, fees, markets and offers.</description><language>en</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
}
