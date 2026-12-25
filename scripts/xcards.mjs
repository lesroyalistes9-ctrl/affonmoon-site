#!/usr/bin/env node
// Draws the X cards: one 1080x1350 PNG per topic into public/x/cards/. Run by hand after `npm run build`:
//   node scripts/xcards.mjs              every card that is not drawn yet
//   node scripts/xcards.mjs fee-curve    some cards, drawn again
//   node scripts/xcards.mjs --prune      also delete drawings whose words have changed
// Words come from src/lib/xcards.js through dist/x/cards.json. Build again afterwards so /x/plan.json sees the files.
import { createRequire } from 'node:module';
import { readFileSync, existsSync, mkdirSync, readdirSync, unlinkSync, statSync } from 'node:fs';

const require = createRequire(import.meta.url);
const load = (name) => {
  for (const p of [process.env[name.toUpperCase()], name, `/opt/npm-tools/node_modules/${name}`].filter(Boolean)) try { return require(p); } catch {}
  throw new Error(name + ' not found');
};
const { chromium } = load('playwright');
const sharp = load('sharp');
const root = new URL('..', import.meta.url).pathname;
const data = (p, type) => `data:${type};base64,` + readFileSync(root + p).toString('base64');
const font = data('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', 'font/woff2');
const sans = data('node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2', 'font/woff2');
const mark = data('public/favicon.svg', 'image/svg+xml');
const { cards } = JSON.parse(readFileSync(root + 'dist/x/cards.json', 'utf8'));

const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const css = `
@font-face{font-family:B;font-weight:200 800;src:url(${font})}
@font-face{font-family:H;font-weight:100 900;src:url(${sans})}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;font-family:H;font-weight:500;color:#0e1220;background:#fff;padding:64px 72px 56px;display:flex;flex-direction:column;--line:#dfe2ea;--mute:#586078;--track:#eceef4}
body.offer{background:#0e1220;color:#fff;--line:#2a3150;--mute:#a2a9c0;--track:#1b2136}
.top{display:flex;align-items:center;gap:16px;padding-bottom:30px;border-bottom:2px solid var(--line)}
.top img{width:54px;height:54px}
.top b{font:800 38px/1 B;letter-spacing:-.03em}
.top span{margin-left:auto;font-size:30px;color:var(--mute)}
main{flex:1;display:flex;flex-direction:column;justify-content:center;gap:40px;padding:36px 0}
.big{font:800 330px/.8 B;letter-spacing:-.045em;color:#5140d9;margin:0 0 -6px -10px}
h1{font:800 92px/1.02 B;letter-spacing:-.025em;text-wrap:balance}
.big+h1{font-size:68px;line-height:1.06}
.name{display:flex;align-items:baseline;gap:26px;flex-wrap:wrap}
.name h1{font-size:150px;line-height:.9;letter-spacing:-.035em}
.name.long h1{font-size:112px}
.name span{font:700 40px/1 H;color:var(--mute)}
.sub{font-size:40px;line-height:1.28;color:var(--mute);text-wrap:pretty;margin-top:-12px}
.bars{display:flex;flex-direction:column;gap:20px}
.bar{display:grid;grid-template-columns:var(--lab,236px) 1fr;align-items:center;gap:20px}
.bar>i{font:700 36px/1.1 H;font-style:normal}
.tr{height:86px;background:var(--track);border-radius:10px;position:relative;overflow:hidden;display:flex;align-items:center}
.fill{height:100%;background:#5140d9;border-radius:10px 0 0 10px;flex:none}
.val{font:700 36px/1 H;font-variant-numeric:tabular-nums;white-space:nowrap;padding:0 22px}
.val.in{position:absolute;left:0;color:#fff}
.rest{margin-left:auto;font:500 32px/1 H;color:var(--mute);padding:0 22px;white-space:nowrap}
.bar.tall{grid-template-columns:1fr}
.bar.tall>i{display:none}
.bar.tall .tr{height:150px}
.bar.tall .val{font-size:46px;padding:0 28px}
.bar.tall .val small{display:block;font:500 28px/1 H;opacity:.85;margin-bottom:10px}
.bar.tall .rest{font-size:36px;padding:0 28px}
.rows{border-top:2px solid var(--line)}
.rows div{display:flex;justify-content:space-between;gap:30px;align-items:baseline;padding:21px 0;border-bottom:2px solid var(--line);font-size:38px;line-height:1.22}
.rows div b{font-weight:700;text-align:right;font-variant-numeric:tabular-nums}
.rows.one div{font-size:39px;text-wrap:pretty}
.steps{counter-reset:s}
.steps div{counter-increment:s;justify-content:flex-start;gap:26px}
.steps div::before{content:counter(s);font:800 44px/1 B;color:var(--mute);min-width:34px}
.lines{display:flex;flex-direction:column;gap:14px;font-size:41px;line-height:1.3;text-wrap:pretty}
.cta{align-self:flex-start;background:#f6b40a;color:#0e1220;font:700 42px/1 H;padding:26px 38px;border-radius:14px}
.cta.quiet{background:none;color:#fff;padding:0;font-size:38px;font-weight:700}
.block{display:flex;flex-direction:column;gap:22px}
.block+.block{padding-top:40px;border-top:2px solid var(--line)}
.block h2{font:800 64px/1.04 B;letter-spacing:-.025em;text-wrap:balance}
.block .rows{border-top:0}.block .rows div{padding:14px 0;border-bottom:0;font-size:38px;color:#dfe2ee}
.block .cta{margin-top:10px}
.foot{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;padding-top:28px;border-top:2px solid var(--line);font-size:27px;line-height:1.3;color:var(--mute)}
.foot p{flex:1;text-wrap:pretty}
.foot b{font:700 32px/1 H;color:#0e1220;white-space:nowrap}
.offer .foot b{color:#fff}
`;
const bar = (x) => {
  const inside = x.pct >= 34;
  const val = `<span class="val${inside ? ' in' : ''}">${x.tall ? `<small>${e(x.label)}</small>` : ''}${e(x.value)}</span>`;
  return `<div class="bar${x.tall ? ' tall' : ''}"><i>${e(x.label)}</i><div class="tr"><div class="fill" style="width:${Math.max(x.pct, 1.5)}%"></div>${val}${x.rest ? `<span class="rest">${e(x.rest)}</span>` : ''}</div></div>`;
};
const rows = (r, cls = '') => `<div class="rows${cls}">${r.map((x) => (Array.isArray(x) ? `<div><span>${e(x[0])}</span><b>${e(x[1])}</b></div>` : `<div><span>${e(x)}</span></div>`)).join('')}</div>`;
const html = (c) => {
  const lab = c.bars ? Math.min(330, Math.max(...c.bars.map((x) => x.label.length)) * 20 + 16) : 0;
  const main = [
    c.big ? `<div class="big">${e(c.big)}</div>` : '',
    c.name ? `<div class="name${c.name.length > 9 ? ' long' : ''}"><h1>${e(c.name)}</h1><span>${e(c.ticker)}</span></div>` : '',
    c.h ? `<h1>${e(c.h)}</h1>` : '',
    c.sub ? `<p class="sub">${e(c.sub)}</p>` : '',
    c.bars ? `<div class="bars" style="--lab:${lab}px">${c.bars.map(bar).join('')}</div>` : '',
    c.rows ? rows(c.rows, Array.isArray(c.rows[0]) ? '' : ' one') : '',
    c.steps ? rows(c.steps, ' one steps') : '',
    c.lines ? `<div class="lines">${c.lines.map((l) => `<p>${e(l)}</p>`).join('')}</div>` : '',
    ...(c.blocks || []).map((b) => `<div class="block"><h2>${e(b.t)}</h2>${rows(b.rows, ' one')}<div class="cta${b.quiet ? ' quiet' : ''}">${e(b.cta)}</div></div>`),
    c.cta && !c.blocks ? `<div class="cta">${e(c.cta)}</div>` : '',
  ].join('');
  const where = 'affonmoon.com' + (c.page === '/' ? '' : c.page.replace(/\/$/, ''));
  return `<!doctype html><style>${css}</style><body class="${c.offer ? 'offer' : ''}"><div class="top"><img src="${mark}"><b>AffOnMoon</b><span>${e(c.series)}</span></div><main>${main}</main><div class="foot"><p>${e(c.small || c.source || '')}</p><b>${where}</b></div>`;
};

const args = process.argv.slice(2);
const prune = args.includes('--prune');
const only = args.filter((a) => !a.startsWith('--'));
const dir = root + 'public/x/cards/';
mkdirSync(dir, { recursive: true });
const todo = cards.filter((c) => (only.length ? only.includes(c.id) : !existsSync(dir + c.file)));
const problems = [];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
for (const c of todo) {
  if (/[\u2014\u2013]/.test(c.words)) problems.push(`${c.id}: dash in the words`);
  await page.setContent(html(c));
  const box = await page.evaluate(async () => {
    await document.fonts.ready;
    const m = document.querySelector('main');
    const kids = [...m.children];
    const used = kids.reduce((s, k) => s + k.getBoundingClientRect().height, 0) + 40 * (kids.length - 1);
    const wide = [...document.querySelectorAll('.tr')].some((t) => { const v = t.querySelector('.val'), r = t.querySelector('.rest'), f = t.querySelector('.fill'); const vr = v.getBoundingClientRect(); return (r && vr.right > r.getBoundingClientRect().left - 6) || vr.right > t.getBoundingClientRect().right || (v.classList.contains('in') && vr.right > f.getBoundingClientRect().right); });
    return { free: Math.round(m.clientHeight - 72 - used), wide, over: document.documentElement.scrollWidth > 1080 || document.documentElement.scrollHeight > 1350 };
  });
  if (box.free < 0 || box.wide || box.over) problems.push(`${c.id}: layout ${JSON.stringify(box)}`);
  const png = await page.screenshot();
  await sharp(png).png({ palette: true, colours: 128, effort: 9 }).toFile(dir + c.file);
  if (statSync(dir + c.file).size > 160 * 1024) problems.push(`${c.id}: file over 160 KB`);
}
await browser.close();
const wanted = new Set(cards.map((c) => c.file));
const stale = readdirSync(dir).filter((f) => f.endsWith('.png') && !wanted.has(f));
if (prune) for (const f of stale) unlinkSync(dir + f);
console.log(`${todo.length} cards drawn, ${cards.length} in the list, ${stale.length} stale ${prune ? 'deleted' : '(use --prune)'}`);
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
