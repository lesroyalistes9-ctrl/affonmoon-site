// Share image of each page: a short title and one fact copied from that page.
// [slug, title, fact, the part of the fact set in amber, last line (default "Checked 25 December 2026")]
// scripts/og.mjs draws them; Base.astro uses the same words for og:image:alt.
const rows = [
  ['home', 'Moon.com, checked every day', 'The 42 barred countries', '42'],
  ['bonus', 'Moon.com bonus', 'First deposit doubled, up to $500', '$500'],
  ['promo-code', 'Moon.com promo code', '100% first-deposit bonus up to $500', '100%'],
  ['leverage', '1000x leverage', 'A 0.1% move busts the bet', '0.1%'],
  ['how-it-works', 'How Moon.com works', 'Leverage from 1x to 1000x', '1000x'],
  ['app', 'Moon.com app', 'There is no native app yet', 'no native app'],
  ['kyc', 'Moon.com KYC', 'Documents before the first deposit', 'before'],
  ['deposit', 'Moon.com deposits', 'Its guide lists 20 assets', '20'],
  ['withdrawal', 'Moon.com withdrawals', 'Deposit $100, wager $100', 'wager $100'],
  ['vip', 'Moon.com VIP levels', '3.5% of the fees you pay', '3.5%'],
  ['review', 'Is Moon.com legit?', '42 jurisdictions are barred', '42'],
  ['vs/papertrade', 'Moon vs Papertrade', '49 markets instead of four', '49'],
  ['partners', 'Promote Moon.com', '25% of NGR, for life', '25%'],
  ['about', 'How we check', 'Every figure has a source', 'a source', 'Revised 25 December 2026'],
  ['responsible-gambling', 'Moon.com limits', 'Breaks from 24 hours to 3 months', '24 hours'],
  ['legal', 'Terms and privacy', 'It sets no cookies', 'no cookies', 'Revised 25 December 2026'],
  ['glossary', 'Moon.com glossary', 'The words Moon uses', 'words'],
  ['1000x-leverage-platforms', '1000x platforms compared', 'Six ways to charge for 1000x', 'Six'],
  ['rollbit-futures-alternative', 'Rollbit futures', 'Closed on 23 December 2026', '23 December 2026'],
  ['fees', 'Moon.com fees', '44.6% kept after a 0.10% move', '44.6%'],
  ['calculator', 'Moon.com calculator', 'What a win pays after fees', 'after fees'],
  ['countries', 'Moon.com countries', '42 prohibited jurisdictions', '42'],
  ['changelog', 'Moon.com change log', 'What changed and on which day', 'What changed'],
  ['faq', 'Moon.com questions, short answers', '1000x on all 49 markets', '49'],
  ['markets', 'The 49 markets', 'Every market goes to 1000x', '1000x'],
  ['markets/crypto', 'Crypto on Moon.com', 'Moon lists 21 cryptocurrencies', '21'],
  ['markets/rng-coins', 'Orbit and Titan', 'A new price every 250 milliseconds', '250'],
  ['markets/stocks', 'Stocks on Moon.com', 'Moon lists 17 stocks', '17'],
  ['markets/indices', 'Indices on Moon.com', '$200,000 cap per bet', '$200,000'],
  ['markets/commodities', 'Commodities on Moon.com', 'All go to 1000x', '1000x'],
  ['markets/forex', 'Forex on Moon.com', '$200,000 cap per bet', '$200,000'],
];

export const ogPages = rows.map(([slug, title, fact, hot, stamp = 'Checked 25 December 2026']) => ({
  slug,
  file: slug.replaceAll('/', '-') + '.png',
  title,
  fact,
  hot,
  stamp,
}));
export const ogDefault = { slug: 'default', file: 'default.png', title: 'Moon.com, checked every day', fact: 'Fees, bonus, countries and rules', hot: 'Fees, bonus, countries', stamp: 'Checked 25 December 2026' };

export function ogFor(path) {
  const slug = path.replace(/^\/|\/$/g, '') || 'home';
  return ogPages.find((p) => p.slug === slug) || ogDefault;
}
