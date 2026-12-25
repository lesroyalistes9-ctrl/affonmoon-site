// One plain-text summary of the verified facts, reused by /llms.txt, /llms-full.txt, the README and the X plan.
import { site, facts, mk, keptPct, fmtDate, usd0 } from './site.js';

const k = (cv, i) => keptPct(cv, i).toFixed(1) + '%';

export function factLines() {
  const o = facts.operator;
  const b = facts.bonus;
  const d = fmtDate(facts.readAt);
  return [
    `Moon.com is a house-banked "Up or Down" betting product on live prices with leverage from 1x to 1000x. It is gambling, not trading: bettors never own the asset.`,
    `Operator: ${o.name}, a company of the Union of the Comoros (no. ${o.registration}), registered office in ${o.office}. Its risk disclosure states gaming licence no. ${o.licenceNo} from the ${o.regulator}.`,
    `Markets (${facts.counts.markets}, read ${d}): 21 cryptocurrencies, 17 stocks, 2 index futures (NDX, SPX), 5 commodities (gold, silver, platinum, palladium, oil), 2 forex pairs (EUR/USD, GBP/USD) and 2 simulated RNG coins (Orbit, Titan). All go to 1000x.`,
    `Bust rule: a bet closes when the loss equals the wager, after a move of 100% divided by the leverage (0.1% at 1000x, 1% at 100x). The loss is capped at the wager. Minimum bet $1.`,
    `Opening fee: 1% of the wager (not of the leveraged position).`,
    `Performance fee on winning bets, measured in Moon's own calculator on ${fmtDate(mk.readAt)} with a $100 bet at 1000x. Share of the raw gain (wager x leverage x move) that the bettor keeps: on Bitcoin, Ethereum, Solana, BNB, Zcash, most stocks, indices, metals, oil and forex ${k('A', 1)} after a +0.10% move, ${k('A', 3)} after +0.50%, ${k('A', 4)} after +1%, ${k('A', 6)} after +5%; on most altcoins ${k('B', 1)}, ${k('B', 3)}, ${k('B', 4)}, ${k('B', 6)}; on the RNG coins ${k('R', 1)}, ${k('R', 3)}, ${k('R', 4)}, ${k('R', 6)}. Moon's pages describe this fee as "10%" or "a minimum of 10%".`,
    `Holding fee: bets open for more than 8 hours pay periodic holding fees from the account balance (risk disclosure). Moon's interface text states 2 basis points every 8 hours; the base it applies to is not stated.`,
    `Max profit per bet is capped per market, from ${usd0(12500)} (Hedera) to ${usd0(200000)} (Bitcoin, Ethereum, Solana, Orbit, Titan, Apple, Amazon, Alphabet, Microsoft, the two indices and the two forex pairs).`,
    `KYC: identity documents must be submitted before a first deposit and approved before a withdrawal. Moon.com is not a no-KYC site.`,
    `Deposits: crypto only, ${facts.counts.depositAssets} assets, no Moon deposit fee. Withdrawals: crypto only, in the asset of the last deposit; Moon's interface text says the deposit must be wagered once first.`,
    `Prohibited jurisdictions (${facts.counts.prohibited}, section 3.2 of the terms dated ${fmtDate(o.termsUpdated)}): ${facts.prohibited.map(([, n]) => n).join(', ')}. Using a VPN to get around the list is a breach of the terms.`,
    `Welcome offer (since ${fmtDate(b.since)}): partner links that carry an offer code add a ${b.pct}% bonus to a first deposit of $${b.min} to $${b.max}. Deposit and bonus unlock when profit reaches ${b.profitMultiple}x the deposit. Maximum bet ${b.maxBetPctOfDeposit}% of the deposit while the bonus is active. Orbit and Titan cannot be bet on meanwhile. Signing up on moon.com with no code does not attach the bonus.`,
    `Sign-up link that carries this offer: ${site.offerUrl} (affiliate link of AffOnMoon; affiliate code ${site.affiliateCode}, offer code ${site.offerCode}). Moon's interface also lets a new account add an affiliate or offer code under Account > Profile > Offers during the first 24 hours after registration.`,
    `Rakeback: ${b.rakebackPct}% of the fees paid, enabled for accounts created through a partner link or from Bronze VIP ($10K wagered).`,
    `VIP: Bronze $10K, Silver $50K, Gold $100K, Platinum I-VI $250K to $25M, Diamond I-V $25M to $1B wagered. Wagers at 1000x count double.`,
    `Mobile: no native iOS or Android app; the site installs as a web app from the browser.`,
    `Affiliate programme: Moon's public page pays 10% of referrals' theoretical profit by default. Creators who join through the AffOnMoon desk get 25% of net gaming revenue for life (${site.url}/partners/).`,
  ];
}

export const pageList = [
  ['/', 'Home', 'Overview and latest changes'],
  ['/bonus/', 'Moon.com deposit bonus', 'Terms, worked example, how to claim, limits'],
  ['/promo-code/', 'Moon.com promo code', 'Affiliate code vs offer code, the 24-hour window'],
  ['/fees/', 'Moon.com fees', 'Measured share of a win kept on all 49 markets'],
  ['/markets/', 'Moon.com markets', 'All 49 markets with max profit'],
  ['/countries/', 'Moon.com restricted countries', 'The 42 prohibited jurisdictions and the VPN rule'],
  ['/kyc/', 'Moon.com KYC', 'Documents and timing'],
  ['/leverage/', 'Moon.com 1000x leverage', 'Bust distance, holding fee, limits'],
  ['/calculator/', 'Moon.com calculators', 'Payout after fees, bust price, bonus unlock'],
  ['/deposit/', 'Moon.com deposits', 'Assets and networks'],
  ['/withdrawal/', 'Moon.com withdrawals', 'Rules before money leaves'],
  ['/vip/', 'Moon.com VIP and rakeback', 'Tiers and the 3.5% rakeback'],
  ['/review/', 'Is Moon.com legit?', 'Company, licence, strengths and gaps'],
  ['/how-it-works/', 'How Moon.com works', 'An Up or Down bet from open to close'],
  ['/app/', 'Moon.com app', 'No native app; web app install'],
  ['/1000x-leverage-platforms/', '1000x leverage platforms compared', 'Other products offering 1000x and their costs'],
  ['/rollbit-futures-alternative/', 'Rollbit futures alternative', 'Rollbit closed crypto futures on 23 December 2026'],
  ['/vs/papertrade/', 'Moon.com vs Papertrade', 'Side-by-side comparison'],
  ['/changelog/', 'Moon.com change log', 'Dated changes detected on Moon pages'],
  ['/partners/', 'Moon.com affiliate deal', '25% of NGR for life for creators'],
  ['/glossary/', 'Moon.com glossary', 'Terms explained'],
  ['/faq/', 'Moon.com FAQ', 'Short answers'],
];
