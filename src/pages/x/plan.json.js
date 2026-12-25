// Material for the daily X post on @AffOnMoon: one fact, one page.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { site, changelog, mk, facts, keptPct, usd } from '../../lib/site.js';
import { xCard, marketId } from '../../lib/xcards.js';
import offerPosts from '../../data/x-offer-posts.json';

export function GET() {
  const k = (cv, i) => keptPct(cv, i).toFixed(1) + '%';
  const topics = [
    { id: 'fee-btc-small', url: '/fees/', fact: `On Moon.com a winning $100 Bitcoin bet at 1000x that catches a +0.10% move has a raw gain of $100 and pays out ${usd(mk.curves.A.pnl[1])}. The performance fee keeps the rest.` },
    { id: 'fee-curve', url: '/fees/', fact: `Share of a win kept on Moon.com (Bitcoin, read in Moon's calculator): ${k('A', 1)} after +0.10%, ${k('A', 3)} after +0.50%, ${k('A', 4)} after +1%, ${k('A', 6)} after +5%.` },
    { id: 'fee-alts', url: '/fees/', fact: `Most altcoins on Moon.com keep ${k('B', 1)} of a +0.10% win where Bitcoin keeps ${k('A', 1)}. After a +5% move both keep about 82%.` },
    { id: 'fee-rng', url: '/markets/rng-coins/', fact: `Orbit and Titan, Moon.com's simulated RNG coins, keep ${k('R', 1)} of a +0.10% win, the best ratio on the site. The weekly seed is published afterwards so the price path can be recomputed.` },
    { id: 'bust', url: '/leverage/', fact: 'On Moon.com a bet busts after a move of 100% divided by the leverage: 1% at 100x, 0.2% at 500x, 0.1% at 1000x. The loss is capped at the wager.' },
    { id: 'bonus', url: '/bonus/', fact: `Moon.com partner links carry a ${facts.bonus.pct}% first-deposit bonus on $${facts.bonus.min} to $${facts.bonus.max}. Deposit and bonus unlock when profit reaches ${facts.bonus.profitMultiple}x the deposit. Max bet ${facts.bonus.maxBetPctOfDeposit}% of the deposit meanwhile.` },
    { id: 'bonus-24h', url: '/promo-code/', fact: 'Moon.com lets a new account add an affiliate or offer code during its first 24 hours, under Account, Profile, Offers. After that the window closes.' },
    { id: 'kyc', url: '/kyc/', fact: 'Moon.com is not a no-KYC site: its help centre says identity documents must be submitted before a first deposit and approved before a withdrawal.' },
    { id: 'countries', url: '/countries/', fact: `Moon.com's terms name ${facts.counts.prohibited} prohibited jurisdictions, including the US, the UK, France, Germany, Australia and Ontario. A VPN is a breach of the terms.` },
    { id: 'withdraw', url: '/withdrawal/', fact: 'Moon.com withdrawals leave in the asset of your last deposit, and the deposit must be wagered once first.' },
    { id: 'markets', url: '/markets/', fact: `Moon.com lists ${facts.counts.markets} markets at up to 1000x: 21 cryptocurrencies, 17 stocks, the Nasdaq 100 and S&P 500, gold, silver, platinum, palladium, oil, EUR/USD, GBP/USD and two RNG coins.` },
    { id: 'max-profit', url: '/markets/', fact: 'Every Moon.com market caps the profit of a single bet: $200,000 on Bitcoin, $80,000 on gold, $12,500 on Hedera.' },
    { id: 'holding', url: '/leverage/', fact: "Moon.com's interface text states a 2 basis point holding fee every 8 hours, and that a bet closes if those fees reach the wager." },
    { id: 'rakeback', url: '/vip/', fact: `Rakeback on Moon.com returns ${facts.bonus.rakebackPct}% of the fees you pay, on winning and losing bets. It is on from the first bet through a partner link, otherwise from Bronze VIP.` },
    { id: 'open-fee', url: '/fees/', fact: 'Moon.com charges its 1% opening fee on the wager, not on the leveraged position: $1,000 at 10x pays $10. A Flip charges it again.' },
    { id: 'licence', url: '/review/', fact: "Moon.com's risk disclosure names its operator, Moon International Limited, and a gaming licence from the Gaming Board of Anjouan." },
    { id: 'app', url: '/app/', fact: 'Moon.com has no app in the stores. Its help centre says one is being built and explains how to add the site to a phone home screen.' },
    { id: 'partners', url: '/partners/', fact: "Moon.com's public affiliate page pays 10% by default. Through the AffOnMoon desk creators get 25% of net gaming revenue for life, with nothing paid upfront." },
    { id: 'calculator', url: '/calculator/', fact: 'A calculator built on readings of Moon.com\'s fee window: pick a market, a wager, a leverage and a move, and see what the win pays after fees.' },
    { id: 'stocks', url: '/markets/stocks/', fact: 'Moon.com lists 17 stocks at up to 1000x, advertised as open around the clock, including Apple, NVIDIA, Tesla, Anthropic and SpaceX.' },
  ];
  // Order of the fact posts, so that two days in a row never cover the same subject.
  // The bonus, the codes, rakeback and the creator deal are not in this rotation: they are the offer posts below,
  // published with X's "Paid partnership" label, which the scheduling tool of the daily post cannot set.
  const offerIds = ['bonus', 'bonus-24h', 'rakeback', 'partners'];
  const order = ['fee-btc-small', 'app', 'holding', 'countries', 'kyc', 'bust', 'fee-alts', 'markets', 'withdraw', 'open-fee', 'licence', 'fee-rng', 'max-profit', 'stocks', 'fee-curve', 'calculator'];
  const factTopics = order.map((id) => topics.find((t) => t.id === id)).filter(Boolean);
  for (const t of topics) if (!factTopics.includes(t) && !offerIds.includes(t.id)) factTopics.push(t);

  // One post per market, from the same readings: what a win keeps and the profit cap.
  const first = ['XAU', 'NVDA', 'ETH', 'TSLA', 'SOL', 'SPX', 'DOGE', 'WTI', 'XRP', 'NDX', 'AAPL', 'BTC'];
  const rank = (m) => { const i = first.indexOf(m.t.split('/')[0]); return i === -1 ? 100 : i; };
  const marketTopics = [...mk.markets].sort((x, y) => rank(x) - rank(y) || x.t.localeCompare(y.t)).map((m) => ({
    id: marketId(m),
    url: '/markets/' + mk.classes[m.c].slug + '/',
    fact: `${m.n} (${m.t}) on Moon.com, read in its fee calculator with $100 at 1000x: a win keeps ${k(m.cv, 1)} of the raw gain after a +0.10% move, ${k(m.cv, 4)} after +1% and ${k(m.cv, 6)} after +5%. The profit of one bet is capped at $${m.mp.toLocaleString('en-US')}. Opening fee: 1% of the wager.`,
  }));

  // Even days: a fact. Odd days: a market.
  const plan = [];
  for (let i = 0; i < marketTopics.length; i++) { plan.push(factTopics[i % factTopics.length]); plan.push(marketTopics[i]); }
  // The card of a topic is only named while its drawing exists for today's words (the file name carries their hash).
  const card = (id) => { const c = xCard(id); return c && existsSync(join(process.cwd(), 'public/x/cards', c.file)) ? { card: site.url + '/x/cards/' + c.file, cardAlt: c.alt } : {}; };
  const dated = plan.map((t) => ({ ...t, url: site.url + t.url, ...card(t.id) }));
  const offers = offerPosts.posts.map((o) => ({ ...o, ...(o.card ? card(o.card) : {}), ...(o.video ? { video: site.url + o.video } : {}) }));
  const start = Date.UTC(2026, 11, 25);
  const today = new Date();
  const dayIndex = Math.max(0, Math.floor((Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) - start) / 86400000));
  const recent = [...changelog].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5).map((e) => ({ id: e.id, date: e.date, kind: e.kind, title: e.title, body: e.body, url: site.url + '/changelog/#' + e.id }));
  return new Response(JSON.stringify({ account: '@AffOnMoon', generatedAt: new Date().toISOString(), rotation: 'topics[(whole days since 2026-12-25, counted in UTC) % topics.length]', startDate: '2026-12-25', topicsAtBuild: { utcDate: today.toISOString().slice(0, 10), index: dayIndex % dated.length }, offerPostDates: offerPosts.posts.map((o) => o.date), offerPosts: offers, topics: dated, recentChanges: recent }, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
