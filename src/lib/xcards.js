// The picture posted with each X post on @AffOnMoon: one card per topic of /x/plan.json.
// White cards carry a fact and its source. Ink cards carry the offer, and only they use amber.
// scripts/xcards.mjs draws them into public/x/cards/ and writes src/data/xcards.json.
// A card is only offered in /x/plan.json while its words still match the data it was drawn from.
import { createHash } from 'node:crypto';
import { site, mk, facts, keptPct, usd, readings, pagesRead } from './site.js';

const k = (cv, i) => Math.round(keptPct(cv, i) * 10) / 10;
const p1 = (n) => n.toFixed(1) + '%';
const usd0 = (n) => '$' + Number(n).toLocaleString('en-US');
const calc = `Moon's fee calculator, read ${readings}`;
const pages = `Moon's own pages, checked ${pagesRead}`;
const bet = `$${mk.wager} bet at ${mk.leverage}x`;
const kept = (cv, i, label) => ({ label, pct: k(cv, i), value: p1(k(cv, i)) + ' kept' });
const byTicker = (t) => mk.markets.find((m) => m.t.split('/')[0] === t);
const b = facts.bonus;

const factCards = {
  'fee-btc-small': {
    series: 'Fees', page: '/fees/', source: calc,
    h: `A $100 win on Bitcoin pays ${usd(mk.curves.A.pnl[1])}`,
    sub: `${bet}, price moves 0.10% your way. The raw gain is $100.`,
    bars: [{ label: 'You keep', pct: k('A', 1), value: usd(mk.curves.A.pnl[1]), rest: `Fee ${usd(100 - mk.curves.A.pnl[1])}`, tall: true }],
    lines: ['Moon charges a performance fee on wins. It takes the largest share of the smallest moves.'],
  },
  'fee-curve': {
    series: 'Fees', page: '/fees/', source: calc,
    h: 'The bigger the move, the more of the win you keep',
    sub: `Bitcoin on Moon.com, ${bet}. Share of the raw gain left after the fee.`,
    bars: [kept('A', 1, '0.10% move'), kept('A', 3, '0.50% move'), kept('A', 4, '1% move'), kept('A', 6, '5% move')],
  },
  'fee-alts': {
    series: 'Fees', page: '/fees/', source: calc,
    h: 'Same move, different fee',
    sub: `What a winning ${bet} keeps after a 0.10% move.`,
    bars: [kept('R', 1, 'Orbit, Titan'), kept('A', 1, 'Bitcoin'), kept('B', 1, 'Most altcoins')],
    lines: [`After a 5% move the three groups keep ${p1(k('R', 6))}, ${p1(k('A', 6))} and ${p1(k('B', 6))}.`],
  },
  'fee-rng': {
    series: 'Fees', page: '/markets/rng-coins/', source: calc,
    big: p1(k('R', 1)),
    h: 'of a 0.10% win is kept on Orbit and Titan',
    lines: ["They are Moon's two simulated RNG coins, and the best ratio on the site.", 'The weekly seed is published afterwards, so the price path can be recomputed.'],
  },
  bust: {
    series: 'How it works', page: '/leverage/', source: pages,
    h: 'The move that busts the bet',
    sub: 'How far the price has to go against you: 100% divided by the leverage.',
    bars: [{ label: '100x', pct: 100, value: '1% move' }, { label: '500x', pct: 20, value: '0.2% move' }, { label: '1000x', pct: 10, value: '0.1% move' }],
    lines: ['The loss is capped at the wager.'],
  },
  kyc: {
    series: 'Rules', page: '/kyc/', source: pages,
    h: 'ID first, deposit second',
    lines: ["Moon's help centre says identity documents are submitted before a first deposit and approved before a withdrawal.", 'Moon.com is not a no-KYC site.'],
  },
  countries: {
    series: 'Rules', page: '/countries/', source: pages,
    big: String(facts.counts.prohibited),
    h: "prohibited jurisdictions in Moon's terms",
    lines: ['Among them the US, the UK, France, Germany, Australia and Ontario.', 'A VPN is a breach of the terms.'],
  },
  withdraw: {
    series: 'Rules', page: '/withdrawal/', source: pages,
    h: 'Wager the deposit once, then withdraw',
    lines: ['Deposit $100, wager $100.', 'Withdrawals leave in the asset of your last deposit.'],
  },
  markets: {
    series: 'Markets', page: '/markets/', source: pages,
    big: String(facts.counts.markets),
    h: 'markets, all of them up to 1000x',
    rows: [['Cryptocurrencies', 'crypto'], ['Stocks', 'stocks'], ['Commodities', 'commodities'], ['Index futures', 'futures'], ['Forex pairs', 'forex'], ['RNG coins', 'rng']].map(([n, c]) => [n, String(mk.markets.filter((m) => m.c === c).length)]),
  },
  'max-profit': {
    series: 'Markets', page: '/markets/', source: pages,
    h: 'Every market caps the profit of one bet',
    sub: 'The most a single bet can win, whatever the wager and the leverage.',
    bars: ['BTC', 'XAU', 'HBAR'].map((t) => { const m = byTicker(t); return { label: m.n, pct: (m.mp / 200000) * 100, value: usd0(m.mp) }; }),
  },
  holding: {
    series: 'How it works', page: '/leverage/', source: pages,
    h: 'A holding fee of 2 basis points every 8 hours',
    lines: ["That is what Moon's interface text states.", 'It also says a bet closes if those fees reach the wager.'],
  },
  'open-fee': {
    series: 'Fees', page: '/fees/', source: pages,
    big: mk.openFeePct + '%',
    h: 'opening fee, charged on the wager',
    lines: ['Not on the leveraged position: $1,000 at 10x pays $10.', 'A Flip charges it again.'],
  },
  licence: {
    series: 'Rules', page: '/review/', source: pages,
    h: 'Who runs Moon.com',
    rows: [['Operator', facts.operator.name], ['Licence', facts.operator.regulator]],
    lines: ["Both are named in Moon's risk disclosure."],
  },
  app: {
    series: 'How it works', page: '/app/', source: pages,
    h: 'No Moon.com app in the stores',
    lines: ["Moon's help centre says one is being built.", 'It explains how to add the site to a phone home screen.'],
  },
  calculator: {
    series: 'Fees', page: '/calculator/', source: calc,
    h: 'What does the win pay after fees?',
    lines: ['Pick a market, a wager, a leverage and a move.', "The calculator is built on readings of Moon's fee window."],
  },
  stocks: {
    series: 'Markets', page: '/markets/stocks/', source: pages,
    big: String(mk.markets.filter((m) => m.c === 'stocks').length),
    h: 'stocks, up to 1000x',
    lines: ['Moon advertises them as open around the clock.', 'Apple, NVIDIA, Tesla, Anthropic and SpaceX are on the list.'],
  },
};

const marketCard = (m) => ({
  series: mk.classes[m.c].name, page: '/markets/' + mk.classes[m.c].slug + '/', source: calc,
  name: m.n, ticker: m.t,
  sub: `A winning ${bet} on Moon.com: share of the raw gain kept after the fee.`,
  bars: [kept(m.cv, 1, '0.10% move'), kept(m.cv, 4, '1% move'), kept(m.cv, 6, '5% move')],
  rows: [['Profit cap of one bet', usd0(m.mp)], ['Opening fee', `${mk.openFeePct}% of the wager`]],
});

// The offer cards. Posted by hand or from a tool that can set X's "Paid partnership" label.
const small = `Adults only. Closed in ${facts.counts.prohibited} jurisdictions, among them the US, the UK and France.`;
const offerCards = {
  'offer-pinned': {
    series: 'Start here', page: '/', offer: true, small,
    blocks: [
      { t: 'You want to bet on Moon.com', rows: [`${b.pct}% bonus on a first deposit of $${b.min} to $${b.max}`, `${b.rakebackPct}% of the fees you pay come back as rakeback`], cta: 'Sign up with the link in our bio' },
      { t: 'You have an audience', rows: ['25% of net gaming revenue, for life', 'Nothing paid upfront, no cap'], cta: 'Write to us here or on Telegram, @affonmoon', quiet: true },
    ],
  },
  'offer-bonus': {
    series: 'The offer', page: '/bonus/', offer: true, small,
    h: `${b.pct}% on your first deposit`,
    sub: `From $${b.min} to $${b.max}, when you sign up through our link.`,
    rows: [`Deposit and bonus unlock when profit reaches ${b.profitMultiple}x the deposit`, `No bet above ${b.maxBetPctOfDeposit}% of the deposit until then`, 'Orbit and Titan are closed until then', `${b.rakebackPct}% of the fees you pay come back as rakeback`],
    cta: 'Link in bio',
  },
  'offer-example': {
    series: 'The offer', page: '/bonus/', offer: true, small,
    h: 'Deposit $100, the balance shows $200',
    sub: 'What the first-deposit bonus on our link does, and what it asks.',
    rows: ['Nothing can be withdrawn until profit reaches $150', 'No single bet above $25 until then', 'Lose both first and nothing is left'],
    cta: 'Link in bio',
  },
  'offer-codes': {
    series: 'The offer', page: '/promo-code/', offer: true, small,
    h: 'Two codes, two jobs',
    rows: [`${site.affiliateCode}: the affiliate code. It tells Moon who sent you`, `${site.offerCode}: the offer code. It attaches the first-deposit bonus`, 'Our link carries both', 'Signed up without them? Account, Profile, Offers, within the first 24 hours'],
    cta: 'Link in bio',
  },
  'offer-rakeback': {
    series: 'The offer', page: '/vip/', offer: true, small,
    h: `${b.rakebackPct}% of the fees you pay come back`,
    sub: 'Rakeback on Moon.com, on winning and on losing bets.',
    rows: ['With a partner link: from the start', 'Without one: from Bronze VIP, at $10K wagered'],
    cta: 'Link in bio',
  },
  'offer-steps': {
    series: 'The offer', page: '/bonus/', offer: true, small,
    h: 'Signing up, in order',
    steps: [`Check that your country is not one of the ${facts.counts.prohibited} that Moon closes`, 'Open the link in our bio. It carries the two codes', 'Send your ID. Moon asks for it before a first deposit', `Deposit $${b.min} to $${b.max}. Moon adds the same amount as a bonus`],
    cta: 'Link in bio',
  },
  'offer-creators': {
    series: 'For creators', page: '/partners/', offer: true,
    h: '25% of net gaming revenue, for life',
    sub: "Moon's public affiliate page pays 10% by default. Through our desk it is 25%.",
    rows: ['Nothing paid upfront, no cap', `Your players get the ${b.pct}% first-deposit bonus, up to $${b.max}`, `And ${b.rakebackPct}% rakeback`],
    cta: 'Telegram: @affonmoon',
  },
};

const text = (c) => [c.big, c.name, c.ticker, c.h, c.sub, ...(c.bars || []).flatMap((x) => [x.label, x.value, x.rest]), ...(c.rows || []).flat(), ...(c.steps || []), ...(c.lines || []), ...(c.blocks || []).flatMap((x) => [x.t, ...x.rows, x.cta]), c.cta, c.small, c.source]
  .filter(Boolean).join(' | ');

function finish(id, c) {
  const words = text(c);
  // "2" is the version of the drawing itself: raise it when the layout changes.
  const hash = createHash('sha256').update('2|' + id + '|' + words + '|' + JSON.stringify((c.bars || []).map((x) => x.pct))).digest('hex').slice(0, 8);
  const alt = [
    c.big && c.h ? `${c.big} ${c.h}.` : c.name ? `${c.name} (${c.ticker}) on Moon.com.` : c.h ? c.h + '.' : '',
    c.sub,
    ...(c.bars || []).map((x) => `${x.label}: ${x.value}${x.rest ? ', ' + x.rest.toLowerCase() : ''}.`),
    ...(c.rows || []).map((r) => (Array.isArray(r) ? `${r[0]}: ${r[1]}.` : r + '.')),
    ...(c.steps || []).map((s, i) => `${i + 1}. ${s}.`),
    ...(c.blocks || []).map((x) => `${x.t}: ${x.rows.join('; ')}. ${x.cta}.`),
    ...(c.lines || []),
    c.cta && !c.blocks ? c.cta + '.' : '',
    c.source ? c.source + '.' : '',
  ].filter(Boolean).join(' ').replace(/\.\./g, '.');
  return { id, ...c, hash, file: `${id}-${hash}.png`, alt, words };
}

export const marketId = (m) => 'market-' + m.t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const xCards = [
  ...Object.entries(factCards).map(([id, c]) => finish(id, c)),
  ...mk.markets.map((m) => finish(marketId(m), marketCard(m))),
  ...Object.entries(offerCards).map(([id, c]) => finish(id, c)),
];
export const xCard = (id) => xCards.find((c) => c.id === id);
