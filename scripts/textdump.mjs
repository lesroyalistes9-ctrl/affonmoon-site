#!/usr/bin/env node
// Dumps the visible text of every built page, one sentence per line, sorted, to compare two builds.
//   node scripts/textdump.mjs <out-dir>            write one .txt per page of dist/
//   node scripts/textdump.mjs --diff <a> <b>       list the lines of <a> that are missing from <b>
import { readFileSync, readdirSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const ENT = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&#x27;': "'", '&nbsp;': ' ' };
const BLOCK = 'p|h[1-6]|li|ul|ol|dl|dt|dd|tr|td|th|table|caption|div|section|aside|nav|header|footer|main|figure|figcaption|label|option|select|output|button|summary|details|br|title|body|small';

export function lines(html) {
  const text = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/<nav(?![^>]*Breadcrumb)[\s\S]*?<\/nav>/g, (n) => n.replace(/<\/a>/g, '\n'))
    .replace(new RegExp(`</?(?:${BLOCK})(?=[\\s>/])[^>]*>`, 'g'), '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z#0-9]+;/gi, (e) => ENT[e] ?? e);
  return text
    .split('\n')
    .flatMap((l) => l.replace(/\s+/g, ' ').split(/(?<=[.?!])\s+(?=[A-Z0-9"$])/))
    .map((l) => l.trim())
    .filter(Boolean)
    .sort();
}

const count = (a) => a.reduce((m, l) => m.set(l, (m.get(l) || 0) + 1), new Map());
if (process.argv[2] === '--diff') {
  const [a, b] = process.argv.slice(3);
  let lost = 0;
  for (const f of readdirSync(a)) {
    const read = (d) => { try { return readFileSync(join(d, f), 'utf8').split('\n').filter(Boolean); } catch { return []; } };
    const after = count(read(b));
    for (const [l, n] of count(read(a))) if ((after.get(l) || 0) < n) { lost++; console.log(`${f}: ${after.has(l) ? `${n} -> ${after.get(l)} times` : 'lost'}: ${l}`); }
  }
  console.log(`${lost} lines lost`);
} else {
  const out = process.argv[2];
  if (!out) { console.error('usage: textdump.mjs <out-dir>'); process.exit(1); }
  mkdirSync(out, { recursive: true });
  let n = 0;
  (function walk(d) {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (p.endsWith('.html')) {
        const slug = p.slice(DIST.length).replace(/\/?index\.html$/, '').replace(/\.html$/, '').replaceAll('/', '-') || 'home';
        writeFileSync(join(out, slug + '.txt'), lines(readFileSync(p, 'utf8')).join('\n') + '\n');
        n++;
      }
    }
  })(DIST);
  console.log(`${n} pages dumped to ${out}`);
}
