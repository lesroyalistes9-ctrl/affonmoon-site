#!/usr/bin/env node
// Checks the built site: links, titles, structured data, wording rules.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html') && !/\/google[0-9a-f]+\.html$/.test(p)) files.push(p); // search engine ownership files are not pages
  }
})(DIST);
const errors = [];
const BANNED = [/\binvest(?!ment statements|or protection)(ment|ing|or)?s?\b/i, /\bbroker\b/i, /\bguaranteed?\b/i, /passive income/i, /easy money/i, /risk-free/i, /\bsignals\b/i, /get rich/i, /official (moon )?(partner|program)/i, /—/, /\bStake\b(?![^<]{0,80}(Gambling\.com|press|do not mention|documents))/];
const AFF = 'moon.com/?c=AFFONMOON';
for (const f of files) {
  const rel = f.slice(DIST.length - 1).replace(/index\.html$/, '');
  const html = readFileSync(f, 'utf8');
  const body = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ');
  const text = body.replace(/<[^>]+>/g, ' ');
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const noindex = /<meta name="robots" content="noindex/.test(html);
  if (!noindex && (title.length < 20 || title.length > 70)) errors.push(`${rel}: title length ${title.length}`);
  if (!noindex && (desc.length < 70 || desc.length > 165)) errors.push(`${rel}: description length ${desc.length}`);
  if ((body.match(/<h1[\s>]/g) || []).length !== 1) errors.push(`${rel}: h1 count`);
  if (!/<link rel="canonical"/.test(html)) errors.push(`${rel}: no canonical`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { errors.push(`${rel}: invalid JSON-LD`); }
  }
  for (const re of BANNED) { const m = text.match(re); if (m) errors.push(`${rel}: banned wording "${m[0]}" near "${text.slice(Math.max(0, m.index - 40), m.index + 50).replace(/\s+/g, ' ')}"`); }
  if (html.includes('href="https://' + AFF) && !rel.startsWith('/go/')) errors.push(`${rel}: raw affiliate link in HTML (use /go/moon/)`);
  for (const m of body.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const p = m[1];
    if (p.startsWith('/_astro/') || p.startsWith('/go/')) continue;
    const target = join(DIST, p.endsWith('/') ? p + 'index.html' : p);
    if (!existsSync(target)) errors.push(`${rel}: broken link ${p}`);
  }
  for (const m of body.matchAll(/<a [^>]*href="\/go\/moon\/"[^>]*>/g)) if (!/rel="sponsored nofollow noopener"/.test(m[0])) errors.push(`${rel}: /go/ link without rel sponsored`);
}
for (const f of ['robots.txt', 'llms.txt', 'llms-full.txt', 'data/moon.json', 'data/changelog.json', 'feed.xml', 'sitemap-index.xml', 'x/plan.json', '_redirects', 'favicon.svg']) if (!existsSync(join(DIST, f))) errors.push(`missing ${f}`);
console.log(`${files.length} pages checked`);
if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
console.log('QA passed');
