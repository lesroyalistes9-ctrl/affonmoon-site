import { site, facts, fmtDate } from '../lib/site.js';
import { factLines } from '../lib/summary.js';
import { pages, strip } from '../content/index.js';

export function GET() {
  const out = ['# AffOnMoon: full text', '', `Independent reference on Moon.com. Facts read on ${fmtDate(facts.readAt)} (UTC). Source: ${site.url}`, '', '## Verified facts about Moon.com', '', ...factLines().map((l) => '- ' + l), ''];
  for (const p of pages) {
    out.push(`## ${p.h1}`, `URL: ${site.url}/${p.slug}/`, '', p.lede, '');
    for (const s of p.sections) out.push(`### ${s.h2}`, strip(s.html.replace(/<\/(p|li|tr|dd|dt|h3)>/g, '\n')), '');
    for (const f of p.faq || []) out.push(`Q: ${f.q}`, `A: ${strip(f.a)}`, '');
  }
  return new Response(out.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
