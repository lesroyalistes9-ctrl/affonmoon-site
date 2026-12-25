#!/usr/bin/env node
// Draws the share images: one 1200x630 PNG per page into public/og/. Run by hand after `npm run build`:
//   node scripts/og.mjs            all pages
//   node scripts/og.mjs fees kyc   some pages
// Needs Playwright (set PLAYWRIGHT to its path if it is not in node_modules). Words come from src/lib/og.js.
import { createRequire } from 'node:module';
import { readFileSync, statSync, mkdirSync } from 'node:fs';
import { ogPages, ogDefault } from '../src/lib/og.js';

const require = createRequire(import.meta.url);
const load = () => {
  for (const p of [process.env.PLAYWRIGHT, 'playwright', '/opt/npm-tools/node_modules/playwright'].filter(Boolean)) try { return require(p); } catch {}
  throw new Error('Playwright not found');
};
const { chromium } = load();
const root = new URL('..', import.meta.url).pathname;
const data = (p, type) => `data:${type};base64,` + readFileSync(root + p).toString('base64');
const font = data('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', 'font/woff2');
const sans = data('node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2', 'font/woff2');
const mark = data('public/favicon.svg', 'image/svg+xml');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const norm = (s) => s.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').toLowerCase();
const html = (p) => `<!doctype html><style>
@font-face{font-family:B;font-weight:200 800;src:url(${font})}
@font-face{font-family:H;font-weight:100 900;src:url(${sans})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0e1220;color:#fff;font-family:B;padding:56px 72px 110px;display:flex;flex-direction:column}
.l{display:flex;align-items:center;gap:20px;font-weight:800;font-size:42px;letter-spacing:-.03em}
.l img{width:56px;height:56px}
h1{font-weight:800;font-size:88px;line-height:1.02;letter-spacing:-.025em;margin-top:auto;text-wrap:balance}
.f{font-weight:700;font-size:54px;line-height:1.1;letter-spacing:-.02em;margin-top:24px}
.f b{color:#f6b40a;font-weight:800}
.s{font:500 26px/1 H;color:#a2a9c0;margin-top:30px}
</style><div class=l><img src="${mark}">AffOnMoon</div><h1>${esc(p.title)}</h1><p class=f>${esc(p.fact).replace(esc(p.hot), `<b>${esc(p.hot)}</b>`)}</p><p class=s>${p.stamp}</p>`;

const only = process.argv.slice(2);
const list = [...ogPages, ogDefault].filter((p) => !only.length || only.includes(p.slug));
const problems = [];
mkdirSync(root + 'public/og', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const p of list) {
  const words = `AffOnMoon ${p.title} ${p.fact} ${p.stamp}`.split(/\s+/).length;
  if (words > 14) problems.push(`${p.slug}: ${words} words`);
  if (!p.fact.includes(p.hot)) problems.push(`${p.slug}: "${p.hot}" is not in the fact line`);
  if (p !== ogDefault) {
    const built = norm(readFileSync(`${root}dist/${p.slug === 'home' ? '' : p.slug + '/'}index.html`, 'utf8').replace(/<head>[\s\S]*?<\/head>/, ' '));
    if (!built.includes(p.fact.toLowerCase())) problems.push(`${p.slug}: "${p.fact}" is not on the page`);
  }
  await page.setContent(html(p));
  const box = await page.evaluate(async () => {
    await document.fonts.ready;
    const r = (s) => document.querySelector(s).getBoundingClientRect();
    return { bottom: r('.s').bottom, gap: r('h1').top - r('.l').bottom, wide: document.documentElement.scrollWidth, factLines: Math.round(r('.f').height / 59) };
  });
  if (box.bottom > 520.5 || box.gap < 20 || box.wide > 1200 || box.factLines > 1) problems.push(`${p.slug}: layout ${JSON.stringify(box)}`);
  const out = `${root}public/og/${p.file}`;
  await page.screenshot({ path: out });
  if (statSync(out).size > 300 * 1024) problems.push(`${p.slug}: file over 300 KB`);
}
await browser.close();
console.log(`${list.length} share images drawn`);
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
