#!/usr/bin/env node
// Link tracker. For every page listed in monitor/links.json, checks whether it links to this site,
// with which words and which rel attribute. A page we wrote to and that has not linked yet stays "asked".
// It reads pages and writes monitor/links.json. It never contacts anyone.
// Usage: node scripts/links.mjs [--dry]
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = join(ROOT, 'monitor', 'links.json');
const site = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'site.json'), 'utf8'));
const host = new URL(site.url).host;
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const today = new Date().toISOString().slice(0, 10);
const DRY = process.argv.includes('--dry');
// Words that would make an anchor an exact keyword rather than a name. Exact anchors should stay rare.
const EXACT = /promo code|bonus|review|1000x|leverage|alternative|referral|legit/i;

function fetchPage(url) {
  try {
    const out = execFileSync('curl', ['-sL', '--compressed', '--max-time', '45', '-A', UA, '-H', 'Accept-Language: en', '-w', '\n%{http_code}', url], { maxBuffer: 64 * 1024 * 1024, encoding: 'utf8' });
    const cut = out.lastIndexOf('\n');
    return { status: Number(out.slice(cut + 1)) || 0, html: out.slice(0, cut) };
  } catch {
    return { status: 0, html: '' };
  }
}

const text = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/** Every <a> of the page that points to this site. */
function linksToUs(html) {
  const found = [];
  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = (m[1].match(/href\s*=\s*["']([^"']+)["']/i) || [])[1];
    if (!href) continue;
    let u;
    try {
      u = new URL(href, 'https://example.invalid');
    } catch {
      continue;
    }
    if (u.host.replace(/^www\./, '') !== host) continue;
    const rel = ((m[1].match(/rel\s*=\s*["']([^"']*)["']/i) || [])[1] || '').toLowerCase();
    const flags = ['nofollow', 'sponsored', 'ugc'].filter((f) => rel.split(/\s+/).includes(f));
    found.push({ to: u.pathname, anchor: text(m[2]).slice(0, 120), rel: flags.length ? flags.join(' ') : 'follow' });
  }
  return found;
}

function anchorKind(a) {
  const s = a.toLowerCase();
  if (s.includes(host) || /^https?:/.test(s)) return 'url';
  if (s.includes('affonmoon')) return 'brand';
  if (EXACT.test(s)) return 'exact';
  return 'other';
}

if (!existsSync(FILE)) {
  console.log('Link tracker: monitor/links.json not found, nothing to check.');
  process.exit(0);
}
const data = JSON.parse(readFileSync(FILE, 'utf8'));
const before = JSON.stringify(data.links);
const count = { live: 0, lost: 0, gone: 0, asked: 0, unread: 0 };
const kinds = { brand: 0, url: 0, exact: 0, other: 0 };

for (const l of data.links) {
  const { status, html } = fetchPage(l.page);
  if (status === 0 || status >= 500 || status === 403 || status === 429) {
    count.unread++; // could not be read today: keep yesterday's answer
    continue;
  }
  const wasLive = l.state === 'live' || l.state === 'lost';
  if (status === 404 || status === 410) {
    if (l.state !== 'gone') Object.assign(l, { state: 'gone', changed: today });
    l.status = status;
    count.gone++;
    continue;
  }
  const ours = linksToUs(html);
  l.status = status;
  if (ours.length) {
    const first = ours.find((o) => o.to === l.target) || ours[0];
    if (l.state !== 'live') Object.assign(l, { state: 'live', changed: today, firstSeen: l.firstSeen || today });
    Object.assign(l, { to: first.to, anchor: first.anchor, rel: first.rel });
    kinds[anchorKind(first.anchor)]++;
    count.live++;
  } else if (wasLive) {
    if (l.state !== 'lost') Object.assign(l, { state: 'lost', changed: today });
    count.lost++;
  } else {
    l.state = l.state || 'asked';
    count.asked++;
  }
}

const liveTotal = count.live || 1;
const exactShare = Math.round((kinds.exact / liveTotal) * 100);
console.log(`Link tracker: ${count.live} live, ${count.lost} lost, ${count.gone} gone, ${count.asked} asked without a link yet, ${count.unread} not readable today.`);
console.log(`Anchors of the live links: ${kinds.brand} brand, ${kinds.url} address, ${kinds.exact} exact keyword, ${kinds.other} other.` + (count.live >= 5 && exactShare > 10 ? ` Exact keywords are ${exactShare}% of anchors: above 10%, ask for the brand name instead.` : ''));
for (const l of data.links) if (l.state === 'lost' || l.state === 'gone') console.log(`  ${l.state.toUpperCase()}: ${l.page}`);

if (!DRY && JSON.stringify(data.links) !== before) {
  data.checked = today;
  writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');
}
