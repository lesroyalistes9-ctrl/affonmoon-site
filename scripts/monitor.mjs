#!/usr/bin/env node
// Daily check of Moon.com's public pages. Compares each page with yesterday's copy,
// records differences in src/data/changelog.json and keeps a fingerprint of every page
// (one hash per line of text, not the text itself: Moon's pages stay on Moon's site).
// A page that cannot be downloaded is skipped, never reported as changed.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SNAP = join(ROOT, 'monitor', 'snapshots');
const STATE = join(ROOT, 'monitor', 'state.json');
const CHANGELOG = join(ROOT, 'src', 'data', 'changelog.json');
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const today = new Date().toISOString().slice(0, 10);
const DRY = process.argv.includes('--dry');

const PAGES = [
  ['tos', 'Terms of Service', 'https://moon.com/policies/terms-of-service', '/review/'],
  ['risk', 'Risk Disclosure', 'https://moon.com/policies/risk-disclosure', '/review/'],
  ['privacy', 'Privacy Policy', 'https://moon.com/policies/privacy', '/review/'],
  ['cookies', 'Cookie Policy', 'https://moon.com/policies/cookies-policy', '/review/'],
  ['affiliate-terms', 'Affiliate Terms', 'https://moon.com/policies/affiliate-terms', '/partners/'],
  ['self-exclusion', 'Self-Exclusion Policy', 'https://moon.com/policies/self-exclusion', '/responsible-gambling/'],
  ['vip', 'VIP page', 'https://moon.com/vip', '/vip/'],
  ['aff-how', 'affiliate programme page', 'https://moon.com/affiliate/how-it-works', '/partners/'],
  ['aff-faq', 'affiliate FAQ', 'https://moon.com/affiliate/faq', '/partners/'],
  ['learn-how', 'guide "How leveraged betting works"', 'https://moon.com/learn/how-leveraged-betting-works', '/how-it-works/'],
  ['learn-deposit', 'deposit guide', 'https://moon.com/learn/how-to-deposit-on-moon', '/deposit/'],
  ['learn-withdraw', 'withdrawal guide', 'https://moon.com/learn/how-to-withdraw-from-moon', '/withdrawal/'],
  ['learn-responsible', 'responsible play guide', 'https://moon.com/learn/responsible-play', '/responsible-gambling/'],
  ['learn-top', 'guide "Top cryptos to bet on"', 'https://moon.com/learn/top-cryptos-to-bet-on', '/markets/crypto/'],
];
const KEYWORDS = /fee|bonus|offer|withdraw|deposit|kyc|verif|leverage|liquidat|rakeback|basis point|limit|wager|payout|profit|restricted|prohibited|country|vip|reload/i;

function get(url) {
  try {
    return execFileSync('curl', ['-sL', '--compressed', '--max-time', '45', '-A', UA, '-H', 'Accept-Language: en', url], { maxBuffer: 64 * 1024 * 1024, encoding: 'utf8' });
  } catch {
    return '';
  }
}

function decode(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
}

/** Visible text of the <main> part of a page, one block per line. */
function visibleText(html) {
  let h = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
  const m = h.match(/<main[\s\S]*<\/main>/i) || h.match(/<article[\s\S]*<\/article>/i);
  if (m) h = m[0];
  h = h.replace(/<\/(p|div|li|h[1-6]|tr|section|dd|dt|td|th)>/gi, '\n').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ');
  return decode(h)
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
}

/** Interface strings shipped with the page (key/value pairs in the Next.js payload). */
function uiStrings(html) {
  const out = new Set();
  const re = /\\"[A-Za-z0-9_-]{6}\\":\\"((?:[^\\"]|\\\\.){12,400}?)\\"/g;
  let m;
  while ((m = re.exec(html))) if (KEYWORDS.test(m[1])) out.add(m[1].replace(/\\\\/g, '\\'));
  return [...out].sort();
}

const sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
const load = (p, fallback) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : fallback);

const lineHash = (l) => createHash('sha256').update(l).digest('hex').slice(0, 12);

const clip = (s, n = 180) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

const state = load(STATE, { lastRun: null, sources: {} });
const changelog = load(CHANGELOG, []);
const entries = [];
mkdirSync(SNAP, { recursive: true });
let ok = 0;
let failed = 0;

/**
 * plain: the text is a list of facts (URLs, tickers) and is stored as is.
 * Otherwise only one hash per line is stored. extract(text) returns structured facts kept in the state.
 */
function record(id, label, url, text, link, { describe, extract, plain = false } = {}) {
  const prev = state.sources[id];
  const file = join(SNAP, id + '.txt');
  if (!text || text.trim().length < 200) {
    failed++;
    state.sources[id] = { ...(prev || { url }), lastError: today };
    console.log(`skip  ${id} (not readable today)`);
    return;
  }
  ok++;
  const lines = text.trim().split('\n');
  const stored = plain ? lines : lines.map(lineHash);
  const hash = sha(stored.join('\n'));
  const before = existsSync(file) ? readFileSync(file, 'utf8').split('\n') : null;
  const data = extract ? extract(text) : undefined;
  const changed = Boolean(prev && prev.hash && prev.hash !== hash && before);
  if (changed) {
    const beforeSet = new Set(before);
    const nowSet = new Set(stored);
    const added = lines.filter((l, i) => !beforeSet.has(stored[i]));
    const removed = before.filter((h) => !nowSet.has(h));
    const body = describe ? describe({ added, removed, prevData: prev.data, data, prev }) : null;
    entries.push({
      id: `auto-${today}-${id}`,
      date: today,
      kind: 'detected',
      title: `Moon changed its ${label}`,
      body: body || `The text of this page differs from our reading of ${prev.lastOk}: ${added.length} line(s) new or reworded, ${removed.length} gone.` + (added[0] ? ` New text begins: "${clip(added[0])}"` : ''),
      link,
      url,
    });
    console.log(`CHANGE ${id}`);
  } else console.log(`ok    ${id}`);
  if (!DRY) writeFileSync(file, stored.join('\n'));
  state.sources[id] = { url, hash, lastOk: today, lastChanged: changed ? today : (prev && prev.lastChanged) || null, ...(data ? { data } : {}) };
}

// 1. Static documents
let anyHtml = '';
const tosFacts = (t) => {
  const m = t.match(/Afghanistan[^\n]*?Zimbabwe/);
  return { date: (t.match(/Last updated\s*:?\s*([0-9]{1,2} [A-Za-z]+ [0-9]{4})/i) || [])[1] || null, prohibited: m ? m[0].split(',').map((x) => x.trim()) : [] };
};
for (const [id, label, url, link] of PAGES) {
  const html = get(url);
  if (html.length > anyHtml.length) anyHtml = html;
  const text = visibleText(html);
  const opts = {};
  if (id === 'tos' || id === 'risk') opts.extract = tosFacts;
  if (id === 'tos') {
    opts.describe = ({ added, removed, prevData, data }) => {
      const a = (prevData && prevData.prohibited) || [];
      const b = data.prohibited;
      const parts = [];
      if (prevData && prevData.date !== data.date) parts.push(`The date on the page went from ${prevData.date} to ${data.date}.`);
      const plus = b.filter((x) => !a.includes(x));
      const minus = a.filter((x) => !b.includes(x));
      if (a.length && plus.length) parts.push(`Added to the prohibited jurisdictions: ${plus.join(', ')}.`);
      if (a.length && minus.length) parts.push(`Removed from the prohibited jurisdictions: ${minus.join(', ')}.`);
      if (a.length && b.length && a.length !== b.length) parts.push(`The list now names ${b.length} jurisdictions (${a.length} before).`);
      parts.push(`${added.length} line(s) new or reworded, ${removed.length} gone.` + (added[0] ? ` New text begins: "${clip(added[0])}"` : ''));
      return parts.join(' ');
    };
  }
  record(id, label, url, text, link, opts);
}

// 2. Market list (structured: the paths of the market pages; prices are ignored)
const listDiff = (noun, total) => ({ added, removed }) => [added.length ? `New ${noun}: ${added.join(' , ')}.` : '', removed.length ? `No longer listed: ${removed.join(' , ')}.` : '', total()].filter(Boolean).join(' ');
{
  const html = get('https://moon.com/markets');
  const paths = [...new Set([...html.matchAll(/href="\/(crypto|rng|stocks|futures|commodities|forex)\/([a-z0-9-]+)"/g)].map((m) => `https://moon.com/${m[1]}/${m[2]}`))].sort();
  record('markets', 'list of markets', 'https://moon.com/markets', paths.length >= 10 ? paths.join('\n') : '', '/markets/', { plain: true, extract: () => ({ count: paths.length }), describe: listDiff('market page(s)', () => `Moon now lists ${paths.length} markets.`) });
}

// 3. Help centre: list of articles, then each article
{
  const index = get('https://help.moon.com/en/');
  const collections = [...new Set([...index.matchAll(/href="(https:\/\/help\.moon\.com\/en\/collections\/[^"#?]+)"/g)].map((m) => m[1]))];
  const articles = new Map();
  for (const c of collections) {
    const html = get(c);
    for (const m of html.matchAll(/href="(https:\/\/help\.moon\.com\/en\/articles\/(\d+)-[^"#?]+)"/g)) articles.set(m[2], m[1]);
  }
  for (const m of index.matchAll(/href="(https:\/\/help\.moon\.com\/en\/articles\/(\d+)-[^"#?]+)"/g)) articles.set(m[2], m[1]);
  const list = [...articles.values()].sort();
  record('help-index', 'help centre (list of articles)', 'https://help.moon.com/en/', list.length >= 5 ? list.join('\n') : '', '/changelog/', { plain: true, extract: () => ({ count: list.length }), describe: listDiff('help article(s)', () => `The help centre now has ${list.length} articles.`) });
  for (const [num, url] of articles) {
    const html = get(url);
    const title = decode((html.match(/<title>([^<]*)<\/title>/i) || [, 'help article'])[1]).replace(/\s*\|.*$/, '');
    record('help-' + num, `help article "${title}"`, url, visibleText(html), '/changelog/');
  }
}

// 4. Interface text about money matters (fees, bonus, limits...)
{
  const strings = uiStrings(anyHtml);
  record('ui-strings', 'interface text about fees, bonuses and limits', 'https://moon.com/vip', strings.length >= 20 ? strings.join('\n') : '', '/changelog/', {
    describe: ({ added, removed }) => [`${added.length} sentence(s) new or reworded and ${removed.length} gone in the text Moon ships with its pages.`, added.length ? `New: ${added.slice(0, 3).map((x) => `"${clip(x, 140)}"`).join(' ; ')}` : ''].filter(Boolean).join(' '),
  });
}

state.lastRun = today;
state.ok = ok;
state.failed = failed;
const known = new Set(changelog.map((e) => e.id));
const fresh = entries.filter((e) => !known.has(e.id));
if (!DRY) {
  writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n');
  if (fresh.length) writeFileSync(CHANGELOG, JSON.stringify([...fresh, ...changelog], null, 2) + '\n');
}
console.log(`\n${ok} page(s) read, ${failed} skipped, ${fresh.length} change(s) logged.`);
if (DRY && entries.length) console.log(JSON.stringify(entries, null, 1));

// 5. Pages that link to this site, or were asked to (see scripts/links.mjs). A failure here never fails the daily check.
try {
  console.log(execFileSync('node', [join(ROOT, 'scripts', 'links.mjs'), ...(DRY ? ['--dry'] : [])], { encoding: 'utf8', timeout: 600000 }).trim());
} catch (e) {
  console.log('Link tracker skipped: ' + String(e.message || e).split('\n')[0]);
}
