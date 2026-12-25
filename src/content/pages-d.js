import compare from './compare.js';

const U = '2026-12-25';

const terms = [
  ['wager', 'Wager', 'The amount you put on a bet. It is the most that bet can lose. Minimum $1.'],
  ['leverage', 'Leverage', 'The multiplier on your wager, from 1x to 1000x. A $100 wager at 1000x behaves like a $100,000 position. It multiplies the result and shortens the distance to a bust.'],
  ['liquidation-price', 'Liquidation price', 'The price at which your loss equals your wager and the bet closes. Moon also calls it the Max Loss Price. It sits 100% divided by your leverage away from your entry: 0.1% at 1000x.'],
  ['bust', 'Bust', 'A bet that reached its liquidation price. The whole wager is lost, never more.'],
  ['opening-fee', 'Opening fee', '1% of the wager, charged when a bet opens. It is not charged on the leveraged position. A $1,000 wager at 10x pays $10.'],
  ['performance-fee', 'Performance fee', 'Also called ROI fee. Taken from the profit of a winning bet before it is paid. Moon states a minimum of 10%. Its calculator shows much more on small moves: a Bitcoin bet keeps 44.6% of its raw gain after a 0.10% move.'],
  ['raw-gain', 'Raw gain', 'Our term for what a win would pay with no performance fee: wager x leverage x price move. $100 at 1000x on a 1% move has a raw gain of $1,000.'],
  ['share-kept', 'Share kept', 'Our term for the payout shown by Moon\'s calculator divided by the raw gain. It is the fairest way to compare markets and move sizes.'],
  ['holding-fee', 'Holding fee', 'A periodic charge on bets left open for more than 8 hours, taken from your balance. Moon\'s interface text states 2 basis points every 8 hours and that a bet closes if accumulated holding fees reach the wager.'],
  ['max-profit', 'Max profit', 'The cap on what one bet can win, set per market. From $12,500 on Hedera to $200,000 on Bitcoin.'],
  ['rakeback', 'Rakeback', '3.5% of the fees you pay, returned to you. Enabled through a partner link or at Bronze VIP.'],
  ['flip', 'Flip', 'Closes your bet and opens the opposite one at the current price. The 1% opening fee is charged again.'],
  ['auto-profit', 'Auto Profit and Auto Loss', 'Levels you set at which the bet closes by itself, in profit or in loss.'],
  ['play-money', 'Play Money', 'A simulated balance for practice, refillable to $100,000 without limit. Nothing won or lost is real.'],
  ['moon-sentiment', 'Moon Sentiment', 'Shows whether more open bets on a market are Up or Down, counted by number of bets.'],
  ['available-balance', 'Available balance', 'Your balance minus the money tied up in open bets.'],
  ['rng-coin', 'RNG coin', 'Orbit and Titan: simulated markets whose price is generated every 250 milliseconds from a weekly seed that Moon publishes afterwards.'],
  ['affiliate-code', 'Affiliate code', 'The code in a partner link that tells Moon who referred you, for example AFFONMOON. It normally enables rakeback.'],
  ['offer-code', 'Offer code', 'A code that attaches a welcome offer such as the first-deposit bonus. It can be added during the first 24 hours after registration.'],
  ['ngr', 'NGR', 'Net gaming revenue: what players lose, minus the bonuses and rakeback they receive. The base of revenue-share affiliate deals.'],
  ['kyc', 'KYC', 'Identity verification. Moon asks for documents before a first deposit and wants them approved before a withdrawal.'],
];

export default [
  {
    slug: 'glossary',
    title: 'Moon.com glossary: wager, bust, opening fee, rakeback and more',
    h1: 'Moon.com glossary',
    description: 'Plain definitions of the terms used on Moon.com: wager, leverage, liquidation price, opening fee, performance fee, holding fee, rakeback, flip, RNG coin.',
    lede: 'The words Moon uses on its bet screen, and two of our own, each in a sentence or two.',
    checked: 'Checked 25 December 2026 against Moon\'s glossary, help centre and interface text',
    keyFacts: [
      "A bust loses the whole wager, never more.",
      "The liquidation price sits 0.1% from your entry at 1000x.",
      "The opening fee is 1% of the wager, not of the leveraged position.",
      "Rakeback returns 3.5% of the fees you pay.",
    ],
    updated: U,
    offer: false,
    sections: [
      {
        h2: 'Terms',
        html: `<dl class="faq">${terms.map(([id, t, d]) => `<dt id="${id}">${t}</dt><dd>${d}</dd>`).join('')}</dl>`,
      },
    ],
    faq: [],
    sources: ['help-glossary', 'help-fees', 'help-leverage', 'help-rakeback', 'help-playmoney', 'help-rng', 'ui', 'calc'],
    definedTerms: terms,
  },
  ...compare,
];
