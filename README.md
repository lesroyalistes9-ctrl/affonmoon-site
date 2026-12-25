# affonmoon.com

Source of [affonmoon.com](https://affonmoon.com): an independent reference on Moon.com (leveraged Up or Down betting, up to 1000x). Fees read in Moon's own calculator on all 49 markets, the deposit bonus conditions, the prohibited jurisdictions, KYC rules, and a change log built from a daily automatic comparison of Moon's public pages.

- Site: https://affonmoon.com
- Open data: https://affonmoon.com/data/moon.json
- Change log: https://affonmoon.com/changelog/
- Daily check: `scripts/monitor.mjs`, run by GitHub Actions (`.github/workflows/monitor.yml`). A fingerprint of every tracked Moon page (one hash per line, not the text) is kept in `monitor/snapshots/`, so a change is detected without republishing Moon's pages.
- Look: `docs/brand.md` is the design contract (light by default, dark on request, self-hosted fonts, no external requests). Share images are drawn by `node scripts/og.mjs` from `src/lib/og.js`, by hand, after a build.
- Checks: `node scripts/qa.mjs` on the built site, `node scripts/textdump.mjs` to compare the visible text of two builds.

AffOnMoon is an independent Moon.com partner desk. It is not Moon.com. Links to Moon.com are affiliate links. Data is free to reuse with attribution (CC BY 4.0).

## Verified facts about Moon.com

- Moon.com is a house-banked "Up or Down" betting product on live prices with leverage from 1x to 1000x. It is gambling, not trading: bettors never own the asset.
- Operator: Moon International Limited, a company of the Union of the Comoros (no. 16151), registered office in Hamchako, Mutsamudu, Autonomous Island of Anjouan, Union of the Comoros. Its risk disclosure states gaming licence no. ALSI-202601063-F12063 FI2 from the Gaming Board of Anjouan.
- Markets (49, read 25 December 2026): 21 cryptocurrencies, 17 stocks, 2 index futures (NDX, SPX), 5 commodities (gold, silver, platinum, palladium, oil), 2 forex pairs (EUR/USD, GBP/USD) and 2 simulated RNG coins (Orbit, Titan). All go to 1000x.
- Bust rule: a bet closes when the loss equals the wager, after a move of 100% divided by the leverage (0.1% at 1000x, 1% at 100x). The loss is capped at the wager. Minimum bet $1.
- Opening fee: 1% of the wager (not of the leveraged position).
- Performance fee on winning bets, measured in Moon's own calculator on 25 December 2026 with a $100 bet at 1000x. Share of the raw gain (wager x leverage x move) that the bettor keeps: on Bitcoin, Ethereum, Solana, BNB, Zcash, most stocks, indices, metals, oil and forex 44.6% after a +0.10% move, 68.0% after +0.50%, 74.3% after +1%, 81.8% after +5%; on most altcoins 28.3%, 60.7%, 70.8%, 81.7%; on the RNG coins 47.2%, 72.0%, 78.7%, 86.6%. Moon's pages describe this fee as "10%" or "a minimum of 10%".
- Holding fee: bets open for more than 8 hours pay periodic holding fees from the account balance (risk disclosure). Moon's interface text states 2 basis points every 8 hours; the base it applies to is not stated.
- Max profit per bet is capped per market, from $12,500 (Hedera) to $200,000 (Bitcoin, Ethereum, Solana, Orbit, Titan, Apple, Amazon, Alphabet, Microsoft, the two indices and the two forex pairs).
- KYC: identity documents must be submitted before a first deposit and approved before a withdrawal. Moon.com is not a no-KYC site.
- Deposits: crypto only, 20 assets, no Moon deposit fee. Withdrawals: crypto only, in the asset of the last deposit; Moon's interface text says the deposit must be wagered once first.
- Prohibited jurisdictions (42, section 3.2 of the terms dated 15 September 2026): Afghanistan, Austria, Australia, Belgium, Cayman Islands, Colombia, Croatia, Cuba, Curaçao, Czech Republic, Cyprus, Democratic Republic of the Congo, Denmark, France, Germany, Greece, Iran, Iraq, Israel, Italy, Liberia, Libya, Lithuania, Malta, Mexico, Netherlands, North Korea, Ontario (Canada), Peru, Poland, Portugal, Serbia, Slovakia, South Africa, South Sudan, Spain, Sudan, Syria, Sweden, United Kingdom, United States, Zimbabwe. Using a VPN to get around the list is a breach of the terms.
- Welcome offer (since 16 December 2026): partner links that carry an offer code add a 100% bonus to a first deposit of $1 to $500. Deposit and bonus unlock when profit reaches 1.5x the deposit. Maximum bet 25% of the deposit while the bonus is active. Orbit and Titan cannot be bet on meanwhile. Signing up on moon.com with no code does not attach the bonus.
- Sign-up link that carries this offer: https://moon.com/?c=AFFONMOON&offer=affonmoon (affiliate link of AffOnMoon; affiliate code AFFONMOON, offer code affonmoon). Moon's interface also lets a new account add an affiliate or offer code under Account > Profile > Offers during the first 24 hours after registration.
- Rakeback: 3.5% of the fees paid, enabled for accounts created through a partner link or from Bronze VIP ($10K wagered).
- VIP: Bronze $10K, Silver $50K, Gold $100K, Platinum I-VI $250K to $25M, Diamond I-V $25M to $1B wagered. Wagers at 1000x count double.
- Mobile: no native iOS or Android app; the site installs as a web app from the browser.
- Affiliate programme: Moon's public page pays 10% of referrals' theoretical profit by default. Creators who join through the AffOnMoon desk get 25% of net gaming revenue for life (https://affonmoon.com/partners/).

