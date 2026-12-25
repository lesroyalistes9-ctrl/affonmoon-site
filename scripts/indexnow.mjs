#!/usr/bin/env node
// Tells Bing and the other IndexNow engines which pages changed. Usage: node scripts/indexnow.mjs [all]
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const site = JSON.parse(readFileSync(new URL('../src/data/site.json', import.meta.url), 'utf8'));
const host = new URL(site.url).host;
let urls = [site.url + '/', site.url + '/changelog/'];
if (process.argv[2] === 'all') {
  const xml = execFileSync('curl', ['-sL', '--max-time', '30', site.url + '/sitemap-0.xml'], { encoding: 'utf8' });
  const found = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (found.length) urls = found;
}
const body = JSON.stringify({ host, key: site.indexNowKey, keyLocation: `${site.url}/${site.indexNowKey}.txt`, urlList: urls });
const out = execFileSync('curl', ['-s', '-o', '/dev/null', '-w', '%{http_code}', '-X', 'POST', 'https://api.indexnow.org/indexnow', '-H', 'Content-Type: application/json; charset=utf-8', '--data', body], { encoding: 'utf8' });
console.log(`IndexNow: ${urls.length} URL(s) submitted, HTTP ${out}`);
