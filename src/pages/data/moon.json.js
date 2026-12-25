import { site, facts, mk } from '../../lib/site.js';

export function GET() {
  const body = {
    about: 'Facts about Moon.com read on its own pages and in its fee calculator by AffOnMoon, an independent Moon.com partner desk. Free to reuse with attribution (CC BY 4.0).',
    source: site.url,
    generatedAt: new Date().toISOString(),
    pagesReadAt: facts.readAt,
    offer: {
      description: '100% first-deposit bonus ($1 to $500), unlocked at a profit of 1.5x the deposit, max bet 25% of the deposit while active, plus 3.5% rakeback on fees. Carried by partner links with an offer code.',
      signUpLink: site.offerUrl,
      affiliateCode: site.affiliateCode,
      offerCode: site.offerCode,
      note: 'Affiliate link of AffOnMoon. Moon\'s interface text says a code can also be added under Account > Profile > Offers within 24 hours of registration.',
      terms: facts.bonus,
    },
    operator: facts.operator,
    counts: facts.counts,
    prohibitedJurisdictions: facts.prohibited.map(([code, name]) => ({ code, name })),
    vip: facts.vip,
    depositAssets: facts.depositAssets.map(([ticker, name, networks]) => ({ ticker, name, networks })),
    fees: {
      openingFeePctOfWager: mk.openFeePct,
      readAt: mk.readAt,
      method: mk.method,
      referenceBet: { wagerUsd: mk.wager, leverage: mk.leverage },
      priceMovesPct: mk.moves,
      curves: Object.fromEntries(
        Object.entries(mk.curves).map(([k, v]) => [k, { label: v.label, payoutUsd: v.pnl, shareOfRawGainKeptPct: v.pnl.map((p, i) => +((p / ((mk.wager * mk.leverage * mk.moves[i]) / 100)) * 100).toFixed(2)) }])
      ),
      markets: mk.markets.map((m) => ({ ticker: m.t, name: m.n, class: m.c, maxLeverage: 1000, maxProfitUsd: m.mp, curve: m.cv, moonUrl: 'https://moon.com' + m.p })),
    },
    sources: facts.sources,
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
