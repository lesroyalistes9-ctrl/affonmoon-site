// Non-brand comparison pages. Every figure was re-read on the operator's own documentation on 25 December 2026.
const U = '2026-12-25';

const table = `<div class="table-scroll words"><table>
<caption>Top leverage tier of each product, a $100 stake on Bitcoin. "Kept" is the share of the raw gain (stake x leverage x move) left after the product's charge on the win. For products other than Moon and Papertrade it is our arithmetic from the rule each operator publishes. Funding or holding fees, execution fees, spread and slippage are not in the "kept" figure.</caption>
<thead><tr><th>Product</th><th>Type</th><th class="num">Top leverage</th><th>Charge on a win</th><th class="num">Kept on a +0.10% win</th><th>Other costs to know</th></tr></thead>
<tbody>
<tr class="hl"><th scope="row">Moon.com</th><td>Bets against the house</td><td class="num">1000x, 49 markets</td><td>Performance fee that shrinks as the move grows</td><td class="num">44.6%</td><td>1% of the stake to open. Holding fee after 8 hours. Bust after a 0.10% move</td></tr>
<tr><th scope="row">Papertrade</th><td>Synthetic perps against a pool</td><td class="num">1000x, BTC and ETH</td><td>Price-impact haircut, then a 2% win fee</td><td class="num">72.4%</td><td>Bust after about 0.052%</td></tr>
<tr><th scope="row">Aster 1001x</th><td>Perp DEX against a pool</td><td class="num">1001x, BTC only</td><td>15% of profit, never less than 0.03% of position size. Net profit capped near 300% of the stake</td><td class="num">about 70%</td><td>$0.20 to $0.50 execution fee to open. Funding. The closing-fee floor applies to any close by the formula</td></tr>
<tr><th scope="row">Veranta Upside Perps</th><td>Perp DEX against a vault</td><td class="num">1000x, BTC and ETH</td><td>Profit share: you keep 75% at least, up to 95% on very large gains</td><td class="num">75%</td><td>No fee on a losing trade. Funding applies. Closed at a loss of 85% of the stake</td></tr>
<tr><th scope="row">Aark 1000x mode</th><td>Perp DEX</td><td class="num">1000x</td><td>60% of profit if closed at once, falling to 20% after 30 seconds</td><td class="num">80% after 30 s, 40% if instant</td><td>Opening costs 0.01% of position size, which is 10% of the stake at 1000x, plus $0.60. A liquidation adds a fee</td></tr>
<tr><th scope="row">LeverUp</th><td>Perp DEX</td><td class="num">1000x</td><td>The smaller of 85% of profit and 0.07% of position size</td><td class="num">30%</td><td>No opening fee, no closing fee on a loss. Holding and funding fees apply</td></tr>
</tbody></table></div>`;

export default [
  {
    slug: '1000x-leverage-platforms',
    crumb: '1000x platforms compared',
    title: "1000x leverage crypto exchanges and platforms: what a win costs",
    h1: '1000x leverage: where it exists and what a win really costs',
    description: "1000x leverage crypto exchanges and platforms: Moon.com, Papertrade, Aster, Veranta, Aark and LeverUp. What a Bitcoin win costs on all six, from their own docs.",
    lede: 'Products that offer 1000x on Bitcoin do not price it like an ordinary trade. Most of the cost is a share of your wins, and that share is largest exactly where 1000x bets live: on moves of a tenth of a percent. Here are six of them, read on their own documentation.',
    checked: 'Checked 25 December 2026 against each operator\'s documentation',
    bar: true,
    keyFacts: [
      "We read the documentation of six products that offer about 1000x on Bitcoin.",
      "On a +0.10% Bitcoin win, the share of the raw gain kept runs from 30% to 80% depending on the product. On Moon.com it is 44.6%.",
      "At 1000x, Moon busts after a 0.10% move and Papertrade after about 0.052%.",
      "The \"kept\" figures leave out funding, holding fees, execution fees, spread and slippage.",
    ],
    updated: U,
    offer: 'bottom',
    offerAfter: 3,
    sections: [
      { h2: 'Six ways to charge for 1000x', html: table },
      {
        h2: 'How to read the table',
        html: `<ul>
<li><strong>A +0.10% move is a 100% gain on paper at 1000x.</strong> It is also, on Moon, the full distance to a bust on the other side. Small moves are the normal case, which is why the "kept" column matters more than any headline fee.</li>
<li><strong>Fees quoted on position size are large at 1000x.</strong> 0.01% of the position is 10% of your stake. Aster's 0.03% floor is 30% of it. LeverUp's 0.07% is 70%.</li>
<li><strong>Profit caps change the picture.</strong> Aster's documentation caps net profit near 300% of the stake at 1001x. Moon caps a bet in dollars per market, $200,000 on Bitcoin.</li>
<li><strong>Bust distance is not the same everywhere.</strong> Moon closes a bet when the loss equals the stake, 0.10% away. Veranta closes at a loss of 85% of the stake. Papertrade's documentation puts the bust near 0.052%. For the others, read the liquidation page before you trade: we did not find one clear figure.</li>
</ul>`,
      },
      {
        h2: 'On-chain product or house: what changes for you',
        html: `<p>Papertrade, Aster, Veranta, Aark and LeverUp run on a blockchain. You connect a wallet, deposit stablecoins and trade against a pool or a market maker. We did not find an identity requirement stated in the documentation pages we read. That is not proof that none applies, so check each operator's terms. At the top tier Aster lists only Bitcoin, and Veranta and Papertrade list Bitcoin and Ether.</p>
<p>Moon is a gambling site with an account. It asks for <a href="/kyc/">identity documents before a first deposit</a> and bars <a href="/countries/">42 jurisdictions</a>. In return it lists 49 markets at 1000x, including stocks, gold and indices, and partner links carry a <a href="/bonus/">first-deposit bonus</a>.</p>
<p>This page is a selection, not a census. Other products advertise 1000x, on casinos and on centralised venues. We only list those whose documentation we read ourselves.</p>`,
      },
      {
        h2: 'What changed recently',
        html: `<p>Rollbit retired its crypto futures on 23 December 2026. Its notice says positions still open at that time were closed at the market price. <a href="/rollbit-futures-alternative/">What that means and where the product type still exists</a>.</p>`,
      },
      {
        h2: 'Before any of them',
        html: `<p class="note">At 1000x a move of a tenth of a percent, or less, ends the position on every one of these products. The comparison tells you who takes less of a win. It does not make a win likely.</p>`,
      },
    ],
    faq: [
      { q: 'Which platforms offer 1000x leverage on crypto?', a: 'Among those whose documentation we read on 25 December 2026: Moon.com, Papertrade, Aster (1001x on Bitcoin), Veranta Upside Perps, Aark Digital and LeverUp. Others exist.' },
      { q: 'Is 1000x leverage real?', a: 'Yes, but not as a classic margin trade. These products are bets or synthetic positions against a pool, a market maker or a house, and a large share of small wins is taken as a fee.' },
      { q: 'What is the cheapest 1000x platform?', a: 'It depends on the size of the move. On a +0.10% Bitcoin win, Aark after 30 seconds, Veranta, Papertrade and Aster keep 70% to 80% of the gain, Moon keeps 44.6% and LeverUp 30%. Opening costs, funding and profit caps differ too.' },
      { q: 'Can you lose more than your stake at 1000x?', a: 'On Moon the loss on a bet is capped at the wager, with the opening fee and any holding fees on top. The on-chain products describe isolated positions where the margin is what is at risk, and some add a liquidation fee.' },
    ],
    sources: ['calc', 'papertrade-docs', 'aster-leverage', 'aster-fee', 'veranta-assets', 'veranta-profit', 'aark-fees', 'leverup-fees', 'rollbit-close'],
  },
  {
    slug: 'rollbit-futures-alternative',
    crumb: 'Rollbit futures alternative',
    title: "Rollbit futures closed: alternatives with 1000x leverage (2026)",
    h1: 'Rollbit closed its crypto futures. Where the same kind of bet still exists',
    description: "Rollbit futures closed on 23 December 2026, with the Crypto Portfolio. What the notice says, and alternatives with 1000x leverage: Moon.com and on-chain products.",
    lede: 'Rollbit retired Crypto Futures and its Crypto Portfolio on 23 December 2026 at 08:31 UTC, as part of what it calls Rollbit 2.0. If you used them to bet on coin prices, here is what the notice says and where that kind of product is still offered.',
    checked: 'Checked 25 December 2026 against Rollbit\'s help centre notice',
    bar: true,
    keyFacts: [
      "Rollbit's Crypto Futures and Crypto Portfolio closed on 23 December 2026 at 08:31 UTC.",
      "Positions still open were closed at the market price and credited to the balance.",
      "Moon.com offers the same kind of bet on 49 markets, up to 1000x.",
      "Moon asks for identity documents before a deposit and bars 42 jurisdictions.",
    ],
    updated: U,
    offer: 'bottom',
    offerAfter: 2,
    sections: [
      {
        h2: 'What Rollbit announced',
        html: `<ul>
<li>Crypto Futures and the Crypto Portfolio were set to close-only, then closed on 23 December 2026 at 08:31 UTC.</li>
<li>Positions still open at that time were closed, and coins sold, at the market price, with the proceeds credited to the balance.</li>
<li>Balances, deposits and withdrawals, RLB trading and the Rollercoaster game are not affected.</li>
<li>The only reason given is the Rollbit 2.0 update. Rollbit writes that it hopes to bring the product back.</li>
</ul>`,
      },
      {
        h2: 'A close equivalent: a price bet against the house',
        html: `<p>Rollbit's crypto futures were bets on coin prices placed with the casino itself. Moon.com is built on the same idea: Up or Down, a stake, leverage up to 1000x, the loss on a bet capped at the stake.</p>
<div class="table-scroll"><table>
<thead><tr><th></th><th>Moon.com</th></tr></thead>
<tbody>
<tr><th scope="row">Markets at 1000x</th><td>49: 21 coins, 17 stocks, Nasdaq 100, S&amp;P 500, gold, silver, platinum, palladium, oil, two forex pairs, two RNG coins</td></tr>
<tr><th scope="row">Fees</th><td>1% of the stake to open, then a performance fee on wins. No choice between fee types</td></tr>
<tr><th scope="row">What a win keeps</th><td>44.6% of the raw gain on a +0.10% Bitcoin move, 74.3% on +1%</td></tr>
<tr><th scope="row">Bust</th><td>When the loss equals the stake: 0.10% at 1000x</td></tr>
<tr><th scope="row">Identity</th><td>Documents sent before the first deposit, approved before a withdrawal</td></tr>
<tr><th scope="row">Countries</th><td>42 jurisdictions barred</td></tr>
<tr><th scope="row">Welcome offer</th><td>100% on a first deposit up to $500 through a partner link</td></tr>
</tbody></table></div>
<p>Two differences to weigh. Moon asks for identity documents before you deposit. And its fee on small wins is heavy: <a href="/fees/">the measured figures</a>. Other casinos offer price bets of this kind too. We have only checked Moon's.</p>`,
      },
      {
        h2: 'On-chain alternatives',
        html: `<p>Five on-chain products advertise about 1000x with other fee logics, several of them keeping more of a small win than Moon. Those whose market lists we could read offer one to four markets at that level. <a href="/1000x-leverage-platforms/">The comparison table</a> has all six side by side.</p>`,
      },
    ],
    faq: [
      { q: 'Did Rollbit remove crypto futures?', a: 'Yes. Its help centre says Crypto Futures and the Crypto Portfolio closed on 23 December 2026 at 08:31 UTC as part of Rollbit 2.0.' },
      { q: 'What happened to open Rollbit futures positions?', a: 'According to the notice, anything still open at the closing time was closed at the market price and the proceeds went to the balance.' },
      { q: 'Is Moon.com the same as Rollbit futures?', a: 'The idea is the same, a price bet against the house. The fee model, the identity documents asked before a deposit and the list of barred countries are Moon\'s own.' },
    ],
    sources: ['rollbit-close', 'calc', 'tos', 'help-account', 'markets'],
  },
];
