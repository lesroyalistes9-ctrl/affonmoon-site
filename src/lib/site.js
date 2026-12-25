import site from '../data/site.json';
import facts from '../data/facts.json';
import mk from '../data/markets.json';
import changelog from '../data/changelog.json';

export { site, facts, mk, changelog };

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "2026-12-25" -> "25 December 2026" */
export function fmtDate(iso) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function usd(n, digits = 2) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function usd0(n) {
  return usd(n, 0);
}

/** Raw gain before Moon's performance fee for the reference bet at move index i. */
export function rawGain(i) {
  return (mk.wager * mk.leverage * mk.moves[i]) / 100;
}

/** Share of the raw gain kept (0-100) for a curve at move index i. */
export function keptPct(curveId, i) {
  return (mk.curves[curveId].pnl[i] / rawGain(i)) * 100;
}

export function pct(n, digits = 1) {
  return n.toFixed(digits) + '%';
}

export function src(id) {
  const s = facts.sources[id];
  if (!s) throw new Error('Unknown source id: ' + id);
  return s;
}

export function marketsByClass(c) {
  return mk.markets.filter((m) => m.c === c);
}

export const classOrder = ['crypto', 'rng', 'stocks', 'futures', 'commodities', 'forex'];

export const readings = fmtDate(site.readingsDate);
export const pagesRead = fmtDate(site.pagesReadDate);

export const nav = [
  ['/bonus/', 'Bonus'],
  ['/fees/', 'Fees'],
  ['/markets/', 'Markets'],
  ['/countries/', 'Countries'],
  ['/calculator/', 'Calculator'],
  ['/changelog/', 'Changes'],
  ['/partners/', 'Partners'],
];
