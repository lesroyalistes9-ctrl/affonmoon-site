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
// Key facts repeat the page: every number in the list must also be written elsewhere in the main text.
const numbers = (t) => t.match(/\$?\d[\d,]*(?:\.\d+)?(?:%|x\b)?/g)?.map((n) => n.replace(/,$/, '')) || [];
const plain = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
for (const f of files) {
  const rel = f.slice(DIST.length - 1).replace(/index\.html$/, '');
  const html = readFileSync(f, 'utf8');
  const markup = html.replace(/<script[\s\S]*?<\/script>/g, ' ');
  const main = (markup.match(/<main[\s\S]*?<\/main>/) || [''])[0];
  const KEY = /<section class="key"[\s\S]*?<\/section>/g;
  const lists = main.match(KEY) || [];
  if (lists.length > 1) errors.push(`${rel}: more than one key-facts list`);
  const rest = new Set(numbers(plain(main.replace(KEY, ' '))));
  for (const l of lists) {
    for (const n of numbers(plain(l))) if (!rest.has(n)) errors.push(`${rel}: key-facts number ${n} is not in the page text`);
    const count = (l.match(/<li[\s>]/g) || []).length;
    if (count < 3 || count > 5) errors.push(`${rel}: ${count} key facts (3 to 5 expected)`);
  }
  for (const m of markup.matchAll(/<img\b[^>]*>/g)) for (const a of ['alt', 'width', 'height']) if (!new RegExp(`\\s${a}(=|\\s|>|/)`).test(m[0])) errors.push(`${rel}: <img> without ${a}: ${m[0].slice(0, 90)}`);
  const offers = (main.match(/<aside class="offer"/g) || []).length;
  if (offers > 1) errors.push(`${rel}: ${offers} offer blocks in the main content`);
  for (const m of html.matchAll(/<(script|link)\b[^>]*\b(?:src|href)="((?:https?:)?\/\/[^"]+)"[^>]*>/g)) {
    if (m[1] === 'script' || /rel="(stylesheet|preload|modulepreload|preconnect|dns-prefetch|icon)"|\.(woff2?|ttf|otf|css|js)\b/.test(m[0])) errors.push(`${rel}: external ${m[1]} ${m[2]}`);
  }
  if (/@import\s+(url\()?['"]?(https?:)?\/\/|url\(['"]?(https?:)?\/\//.test(html)) errors.push(`${rel}: external resource in inline CSS`);
  if (/\u2014|&mdash;|&#8212;|&#x2014;/i.test(html)) errors.push(`${rel}: em dash`);
  const og = (html.match(/<meta property="og:image" content="https:\/\/affonmoon\.com([^"]+)"/) || [])[1];
  if (!og || !existsSync(join(DIST, og))) errors.push(`${rel}: share image missing (${og})`);
}
for (const f of readdirSync(join(DIST, '_astro')).filter((x) => x.endsWith('.css'))) {
  const css = readFileSync(join(DIST, '_astro', f), 'utf8');
  if (/url\(['"]?(https?:)?\/\/|@import/.test(css)) errors.push(`${f}: external resource in CSS`);
  if (css.length > 24 * 1024) errors.push(`${f}: ${css.length} bytes of CSS`);
}
for (const f of ['robots.txt', 'site.webmanifest', 'favicon-48.png', 'og/default.png', 'llms.txt', 'llms-full.txt', 'data/moon.json', 'data/changelog.json', 'feed.xml', 'sitemap-index.xml', 'x/plan.json', '_redirects', 'favicon.svg']) if (!existsSync(join(DIST, f))) errors.push(`missing ${f}`);
console.log(`${files.length} pages checked`);
if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
console.log('QA passed');
