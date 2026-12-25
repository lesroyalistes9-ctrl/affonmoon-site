// Player-facing guides. Every figure here was read on a Moon page or in Moon's calculator; see `sources`.
const U = '2026-12-25';

export default [
  {
    slug: 'bonus',
    video: {
      slug: 'bonus',
      title: 'Moon.com deposit bonus: the rules to read before you deposit',
      description: 'The Moon.com deposit bonus matches a first deposit of $1 to $500, but it locks your own money too: this video goes through the profit target, the bet limit and the fees with a $100 example. AffOnMoon is an independent affiliate of Moon.com; adults only, and only where Moon.com accepts customers.',
      duration: 'PT1M22S',
      uploaded: '2026-12-26T03:30:00+07:00',
      caption: 'The rules in 82 seconds, with a $100 example. Not covered in the video: the wagering clause in section 10.2 of Moon\'s terms, explained below.',
    },
    title: "Moon.com deposit bonus and bonus code: 100% up to $500, rules",
    h1: 'Moon.com deposit bonus: 100% on your first deposit, up to $500',
    description: "Moon.com first-deposit bonus and bonus code: 100% on $1 to $500, unlocked at 1.5x profit, max bet 25% of deposit, RNG coins blocked. Rules checked on Moon's pages.",
    lede: 'Sign up through a partner link that carries the offer, deposit between $1 and $500, and Moon adds the same amount as a bonus. Your deposit and the bonus stay locked until your profit reaches 1.5 times the deposit. Lose both first and nothing is left.',
    checked: 'Checked 25 December 2026 against the partner terms and the text of Moon\'s own interface',
    bar: true,
    keyFacts: [
      "The bonus is 100% of a first deposit of $1 to $500.",
      "Your balance unlocks when your profit reaches 1.5 times the deposit.",
      "The largest bet while the bonus is active is 25% of the deposit.",
      "Your own deposit is locked too until the target is met.",
      "Orbit and Titan, the two RNG coins, are blocked meanwhile.",
    ],
    updated: U,
    offer: 'top',
    sections: [
      {
        h2: 'The offer in numbers',
        html: `<div class="table-scroll"><table>
<tbody>
<tr><th scope="row">Bonus</th><td>100% of your first deposit</td></tr>
<tr><th scope="row">Deposit that qualifies</th><td>$1 to $500</td></tr>
<tr><th scope="row">What unlocks your balance</th><td>A profit equal to 1.5 times the deposit</td></tr>
<tr><th scope="row">Largest bet while the bonus is active</th><td>25% of the deposit</td></tr>
<tr><th scope="row">Wagering requirement on the bonus</th><td>None stated by the partner offer. Moon's general terms apply one by default unless the offer says otherwise</td></tr>
<tr><th scope="row">Rakeback</th><td>3.5% of the fees you pay</td></tr>
<tr><th scope="row">Markets you cannot bet on meanwhile</th><td>Orbit and Titan, the two RNG coins</td></tr>
<tr><th scope="row">Cancelling</th><td>Not possible once activated, according to the interface text</td></tr>
</tbody></table></div>
<p>The first six lines are the terms a Moon partner published on 16 December 2026, and the terms Moon gave us for our own link. The last two come from the text of Moon's interface, which says you cannot bet on Titan or Orbit while a deposit bonus is active and that an activated bonus cannot be cancelled.</p>`,
      },
      {
        h2: 'A $100 deposit, step by step',
        html: `<ol>
<li>You deposit $100. Moon adds $100. Your balance shows $200.</li>
<li>No single bet can be larger than $25, which is 25% of the deposit.</li>
<li>Your target is $150 of profit, 1.5 times the deposit. In practice the balance has to reach $350.</li>
<li>Reach it and the whole balance is yours to bet with freely or to withdraw, subject to Moon's ordinary withdrawal rules.</li>
<li>If the balance falls to zero before that, the deposit and the bonus are both gone. Moon's interface puts it this way: the balance stays locked until you complete the profit requirement or lose your deposit and bonus amount.</li>
</ol>
<p>Profit on Moon is counted after its performance fee, so the $150 is harder to reach than it looks. A winning Bitcoin bet keeps 44.6% of its raw gain after a 0.10% move and 74.3% after a 1% move. The <a href="/fees/">fee table</a> has every market, and the <a href="/calculator/#bonus">bonus calculator</a> does the sums for your own deposit.</p>`,
      },
      {
        h2: 'How to get it',
        html: `<ol>
<li>Open Moon.com through <a href="/go/moon/" rel="sponsored nofollow noopener">our link</a>. It carries the offer code <code>affonmoon</code>. Written out in full, the link is <code>https://moon.com/?c=AFFONMOON&amp;offer=affonmoon</code>.</li>
<li>Create the account and verify your email. Moon asks you to submit identity documents before a first deposit, so have them ready. See <a href="/kyc/">what Moon accepts</a>.</li>
<li>Check Account, then Profile, then Offers. A linked account shows a Welcome Offer line with the code.</li>
<li>Close any open bet before you deposit. Moon's interface warns that a deposit made with open bets forfeits the bonus.</li>
<li>Deposit between $1 and $500 in crypto and claim the bonus when it appears.</li>
</ol>`,
      },
      {
        h2: 'Already registered without a code?',
        html: `<p>Moon's interface says an affiliate or offer code can be added to an account within 24 hours of registration. The field sits under Account, Profile, Offers. After 24 hours the window closes, and an account already linked to a code or an affiliate cannot add another.</p>
<p>We have seen the Offers block in our own account. We have not added a code by hand on a fresh account, so treat the 24-hour route as Moon describes it, not as something we tested.</p>`,
      },
      {
        h2: 'What the conditions cost you',
        html: `<ul>
<li><strong>Your own money is locked too.</strong> Until the profit target is met you cannot withdraw the deposit, only keep betting.</li>
<li><strong>Small bets, big leverage.</strong> With $25 per bet, reaching $150 of profit pushes most people toward high leverage. At 1000x a 0.1% move against you ends the bet. See <a href="/leverage/">the bust distance at every leverage</a>.</li>
<li><strong>Fees come out first.</strong> Each bet pays a 1% opening fee on the wager and winning bets pay a performance fee.</li>
<li><strong>One more rule before a withdrawal.</strong> Separately from the bonus, Moon's interface says you must wager an amount equal to your deposit before withdrawing, an anti-money-laundering rule.</li>
</ul>
<p class="note">A bonus does not change the odds. Moon is the other side of every bet and takes a fee on each one. Deposit only what you can lose completely.</p>`,
      },
      {
        h2: 'What we could not check',
        html: `<p>Moon's help centre has no article about deposit bonuses. Its terms say each promotion has its own conditions, and section 10.2 adds that, unless a promotion says otherwise, bonus funds and their winnings must be wagered a set number of times before they can be withdrawn. The partner offer states no such requirement, only the profit target, so ask Moon's support to confirm before you rely on it. Section 12.5 also bars depositing mainly to extract a bonus and low-risk or matched betting to unlock one.</p>
<p>The figures on this page rest on partner publications and on what Moon told us, not on a public Moon page. Moon can change or end the offer. We will log it in the <a href="/changelog/">change log</a> when we see it.</p>`,
      },
    ],
    faq: [
      { q: 'Does Moon.com have a welcome bonus?', a: 'Yes, through partner links that carry an offer code. As of 25 December 2026 the offer is 100% on a first deposit of $1 to $500, unlocked by a profit of 1.5 times the deposit. Signing up on Moon.com directly, with no code, does not attach it.' },
      { q: 'Is there a Moon.com no-deposit bonus?', a: 'We found none on Moon\'s pages. Play Money lets you practise with a simulated balance of up to $100,000 without depositing, but nothing won there is real.' },
      { q: 'Does the Moon.com bonus have a wagering requirement?', a: 'The partner offer states none: its condition is a profit target, 1.5 times your deposit. Moon\'s general terms apply a wagering requirement to bonuses by default unless the promotion says otherwise, so confirm with support. Moon\'s interface text also says a deposit must be wagered once before a withdrawal.' },
      { q: 'Can I withdraw the bonus?', a: 'Only after the profit target is met. Until then the deposit and the bonus are locked together.' },
      { q: 'What is the Moon.com bonus code?', a: 'The offer code on our link is <code>affonmoon</code>. The link applies it for you. Moon\'s interface also lets a new account add a code during its first 24 hours.' },
    ],
    sources: ['partner-post', 'ui', 'tos', 'help-account', 'help-playmoney', 'calc'],
  },
  {
    slug: 'promo-code',
    video: {
      slug: 'promo-code',
      title: 'Moon.com promo code: where the code goes and what it changes',
      description: 'Moon.com uses two kinds of code, an affiliate code and an offer code: this video shows where each one goes, the 24-hour limit, and what they do and do not change. AffOnMoon is an independent affiliate of Moon.com; adults only, and only where Moon.com accepts customers.',
      duration: 'PT1M27S',
      uploaded: '2026-12-26T03:30:00+07:00',
      caption: 'Where each code goes and what it changes, in 87 seconds.',
    },
    title: "Moon.com promo code and referral code: AFFONMOON, how to add it",
    h1: 'Moon.com promo code: what a code gives you and how to add one',
    description: "Moon.com promo code and referral code: AFFONMOON with offer affonmoon attaches a 100% first-deposit bonus up to $500 and 3.5% rakeback. How to add it.",
    lede: 'Moon uses two kinds of code. An affiliate code tells Moon who sent you and normally switches on rakeback. An offer code attaches a welcome offer. Our link carries both: affiliate code AFFONMOON and offer code affonmoon.',
    checked: 'Checked 25 December 2026 against Moon\'s help centre and interface text',
    bar: true,
    keyFacts: [
      "Our link carries both codes: affiliate code AFFONMOON and offer code affonmoon.",
      "The offer code attaches a 100% first-deposit bonus up to $500, unlocked at a profit of 1.5 times the deposit.",
      "The affiliate code switches on rakeback: 3.5% of the fees you pay.",
      "A code can only be added during the first 24 hours after registration.",
      "A code does not lower Moon's fees.",
    ],
    updated: U,
    offer: 'top',
    sections: [
      {
        h2: 'What you get with the code',
        html: `<div class="table-scroll words"><table>
<thead><tr><th>Benefit</th><th>Detail</th><th>Where it is stated</th></tr></thead>
<tbody>
<tr><th scope="row">First-deposit bonus</th><td>100% on $1 to $500, unlocked at a profit of 1.5 times the deposit</td><td>Partner terms, 16 December 2026</td></tr>
<tr><th scope="row">Rakeback</th><td>3.5% of the fees you pay, on winning and losing bets</td><td>Moon help centre</td></tr>
</tbody></table></div>
<p>A code does not lower Moon's fees. Rakeback hands back 3.5% of the fees after you have paid them. On $100 of fees that is $3.50.</p>
<p>Without any code, rakeback only starts at Bronze VIP, which Moon's VIP page places at $10K wagered. Moon's help centre says accounts created through a partner normally get it from the start, and that support can switch it on if it did not happen.</p>`,
      },
      {
        h2: 'How to use it',
        html: `<ol>
<li><strong>Easiest:</strong> open Moon through <a href="/go/moon/" rel="sponsored nofollow noopener">this link</a> and register. Nothing to type. In full: <code>https://moon.com/?c=AFFONMOON&amp;offer=affonmoon</code>.</li>
<li><strong>If you registered less than 24 hours ago:</strong> go to Account, Profile, Offers and enter the offer code <code>affonmoon</code>. Moon's interface says codes can only be added during the first 24 hours after registration.</li>
<li><strong>After 24 hours, or if another code is already linked:</strong> the interface says the window has closed. Ask Moon's live support about rakeback, which the help centre says they can enable.</li>
</ol>`,
      },
      {
        h2: 'Promo code, referral code, offer code: the difference',
        html: `<p>Sites and videos use the three names loosely. On Moon itself there are two things. The <strong>affiliate code</strong>, also called a referral or campaign code, is the <code>c=</code> part of a link such as <code>moon.com/?c=AFFONMOON</code>. The <strong>offer code</strong> is the <code>offer=</code> part and is what carries a deposit bonus. A link with only <code>c=</code> gives rakeback but no deposit bonus.</p>`,
      },
    ],
    faq: [
      { q: 'Does Moon.com have a promo code?', a: 'Yes. Partner codes exist in two forms, affiliate codes and offer codes. Ours are AFFONMOON and affonmoon. Together they attach 3.5% rakeback and a 100% first-deposit bonus up to $500.' },
      { q: 'Can I add a Moon.com code after signing up?', a: 'Only during the first 24 hours after registration, under Account, Profile, Offers, according to Moon\'s interface text. After that the option disappears.' },
      { q: 'Is there a Moon.com code for existing users?', a: 'No public one that we found. An account can be linked to one code or affiliate only. Existing users reach rakeback through VIP Bronze or by asking support.' },
      { q: 'Does using a code cost me anything?', a: 'No. Moon pays the partner from its own revenue. Your fees are the same with or without a code.' },
      { q: "Is there a Moon.com referral code?", a: "Yes. What other sites call a referral code is the affiliate code on Moon. Ours is AFFONMOON. It normally switches on rakeback, 3.5% of the fees you pay. The deposit bonus comes from the offer code, affonmoon. Our link carries both." },
      { q: "Where do I enter a code on Moon.com?", a: "Under Account, Profile, Offers, during the first 24 hours after registration, according to Moon's interface text. If you register through our link there is nothing to type." },
    ],
    sources: ['help-rakeback', 'vip', 'ui', 'partner-post', 'aff-how'],
  },
  {
    slug: 'leverage',
    title: 'Moon.com 1000x leverage: bust distance, holding fee, limits',
    h1: '1000x leverage on Moon.com: how far the price can move before you bust',
    description: 'Moon.com leverage runs from 1x to 1000x on all 49 markets. Bust distance at each level, the 8-hour holding fee, minimum bet and max profit per market.',
    lede: 'Leverage on Moon runs from 1x to 1000x on every one of its 49 markets. The rule is simple: your bet is closed when the loss equals your wager. That happens after a move of 100% divided by your leverage. At 1000x it is 0.1%.',
    checked: 'Checked 25 December 2026 in Moon\'s bet panel and help centre',
    keyFacts: [
      "Leverage runs from 1x to 1000x on all 49 markets.",
      "At 1000x, a 0.1% move busts the bet. At 100x, it takes 1%.",
      "The loss never exceeds the wager. The opening fee and any holding fees come on top.",
      "The minimum bet is $1. Max profit per bet goes from $12,500 to $200,000 depending on the market.",
      "Holding fees can apply to bets open for more than 8 hours.",
    ],
    updated: U,
    offer: 'bottom',
    sections: [
      {
        h2: 'Bust distance at every leverage',
        html: `<div class="table-scroll"><table>
<caption>The move against you that loses the whole wager. Dollar column: Bitcoin at $50,000.</caption>
<thead><tr><th>Leverage</th><th class="num">Move that busts the bet</th><th class="num">On Bitcoin at $50,000</th><th class="num">Position for a $100 wager</th></tr></thead>
<tbody>
<tr><th scope="row">1x</th><td class="num">100%</td><td class="num">$50,000</td><td class="num">$100</td></tr>
<tr><th scope="row">2x</th><td class="num">50%</td><td class="num">$25,000</td><td class="num">$200</td></tr>
<tr><th scope="row">5x</th><td class="num">20%</td><td class="num">$10,000</td><td class="num">$500</td></tr>
<tr><th scope="row">10x</th><td class="num">10%</td><td class="num">$5,000</td><td class="num">$1,000</td></tr>
<tr><th scope="row">25x</th><td class="num">4%</td><td class="num">$2,000</td><td class="num">$2,500</td></tr>
<tr><th scope="row">50x</th><td class="num">2%</td><td class="num">$1,000</td><td class="num">$5,000</td></tr>
<tr><th scope="row">100x</th><td class="num">1%</td><td class="num">$500</td><td class="num">$10,000</td></tr>
<tr><th scope="row">250x</th><td class="num">0.4%</td><td class="num">$200</td><td class="num">$25,000</td></tr>
<tr><th scope="row">500x</th><td class="num">0.2%</td><td class="num">$100</td><td class="num">$50,000</td></tr>
<tr><th scope="row">1000x</th><td class="num">0.1%</td><td class="num">$50</td><td class="num">$100,000</td></tr>
</tbody></table></div>
<p>We checked the rule in the bet panel. With Bitcoin at $49,357.42 and the slider on 100x, Moon showed a liquidation price of $48,863.85, exactly 1.00% lower. Moon's own example uses Bitcoin at $60,000: at 1000x a fall to $59,940 loses a $100 wager.</p>
<p>Moon states that a bet never loses more than its wager and that the balance cannot go below zero. The opening fee and any holding fees are on top of that. The terms add that a bust can execute at a worse price than the one displayed.</p>`,
      },
      {
        h2: 'The cost of holding a bet open',
        html: `<p>Moon's risk disclosure says a bet kept open for more than 8 hours may incur periodic holding fees, that they are charged from your account balance, and that bets may be closed automatically if the balance cannot cover them. The text of Moon's interface adds a figure, 2 basis points every 8 hours, and says a bet closes if its accumulated holding fees reach the wager.</p>
<p>Moon does not say what the 2 basis points are charged on. If it is the leveraged position, that is 20% of the wager every 8 hours at 1000x and 2% at 100x. If it is the wager alone, it is negligible. We could not confirm which, so do not plan to hold a high-leverage bet for days without reading the fee line on your own bet.</p>`,
      },
      {
        h2: 'Limits that come with leverage',
        html: `<ul>
<li><strong>Minimum bet:</strong> $1, as stated on Moon's market pages.</li>
<li><strong>Maximum profit:</strong> each market has a cap, from $12,500 on Hedera to $200,000 on Bitcoin, Ethereum, Solana, four stocks, the indices and the forex pairs. The <a href="/markets/">market list</a> has all 49.</li>
<li><strong>Leverage can be reduced:</strong> the terms let Moon lower available leverage at any time, and market pages mention temporary cuts around events.</li>
<li><strong>VIP credit:</strong> Moon's VIP page counts wagers placed at 1000x double.</li>
</ul>`,
      },
      {
        h2: 'What a win keeps at high leverage',
        html: `<p>A bust is all or nothing, but a win is not. Moon takes a performance fee from every winning bet and its share is largest on small moves, the kind 1000x bets live on. On Bitcoin a $100 bet at 1000x that catches a 0.10% move has a raw gain of $100 and pays out $44.58. After a 1% move it keeps 74.3%. Full figures are on the <a href="/fees/">fees page</a>.</p>
<p>Several other products advertise 1000x. Their rules differ a lot: some bust at half Moon's distance, some cap profit at a few hundred percent. See <a href="/1000x-leverage-platforms/">1000x platforms compared</a>.</p>`,
      },
    ],
    faq: [
      { q: 'What is the maximum leverage on Moon.com?', a: '1000x, on all 49 markets as of 25 December 2026, including stocks, gold and forex. The terms allow Moon to reduce it at any time.' },
      { q: 'How much can I lose with 1000x leverage on Moon?', a: 'The wager, plus the 1% opening fee you paid and any holding fees. A 0.1% move against you loses the whole wager.' },
      { q: 'What is the liquidation price on Moon?', a: 'The price at which your loss equals your wager. Moon shows it before you confirm the bet, in the open bets list and as a line on the chart.' },
      { q: 'Is there a minimum bet on Moon.com?', a: 'Moon\'s market pages state a $1 minimum.' },
    ],
    sources: ['help-leverage', 'help-firstbet', 'tos', 'risk', 'ui', 'vip', 'calc'],
  },
  {
    slug: 'how-it-works',
    title: "How Moon.com works: Bitcoin Up or Down bets at up to 1000x",
    h1: 'How Moon.com works',
    description: "How Moon.com works: house-banked Up or Down bets on Bitcoin and other live prices at 1x to 1000x. How a bet opens, closes and busts, what it costs and the tools.",
    lede: 'Moon.com is not a trading venue. You bet against the house on whether a price goes up or down, you choose a wager and a leverage from 1x to 1000x, and you own nothing. The bet stays open until you close it or the price reaches your liquidation level.',
    checked: 'Checked 25 December 2026 against Moon\'s terms, learning centre and help centre',
    keyFacts: [
      "You bet Up or Down against the house and never own the asset.",
      "49 markets, a wager from $1, leverage from 1x to 1000x.",
      "Opening a bet costs 1% of the wager. Winning bets also pay a performance fee.",
      "There is no expiry: a bet runs until you close it, it busts, or unpaid holding fees close it.",
      "Deposits and withdrawals are in crypto only.",
    ],
    updated: U,
    offer: 'bottom',
    sections: [
      {
        h2: 'One bet, four choices',
        html: `<ol>
<li><strong>The market.</strong> 49 of them: 21 cryptocurrencies, 17 stocks, 2 index futures, 5 commodities, 2 currency pairs and 2 simulated RNG coins. <a href="/markets/">See the list</a>.</li>
<li><strong>The direction.</strong> Up or Down.</li>
<li><strong>The wager.</strong> The amount you risk, from $1. It is the most you can lose.</li>
<li><strong>The leverage.</strong> 1x to 1000x. It multiplies the result and shrinks the distance to a bust. <a href="/leverage/">See the table</a>.</li>
</ol>
<p>Before you confirm, Moon shows the opening fee and the liquidation price. There is no expiry: a bet runs until you close it, it busts, or unpaid holding fees close it.</p>`,
      },
      {
        h2: 'What it costs',
        html: `<ul>
<li><strong>Opening fee:</strong> 1% of the wager, not of the leveraged position. A $1,000 wager at 10x pays $10.</li>
<li><strong>Performance fee:</strong> taken from the profit of winning bets. Moon's pages describe it four different ways, from a flat 10% to a dynamic fee tied to short-term price moves. Its calculator settles the question: the fee is far above 10% on small moves. <a href="/fees/">Read the measured figures</a>.</li>
<li><strong>Holding fee:</strong> on bets left open for more than 8 hours, taken from your balance.</li>
<li><strong>No spread</strong> on quoted prices, according to the terms.</li>
</ul>`,
      },
      {
        h2: 'Tools on the bet panel',
        html: `<ul>
<li><strong>Close</strong> and <strong>Close all</strong> exit one bet or every open bet at once.</li>
<li><strong>Partial close</strong> reduces a bet.</li>
<li><strong>Flip</strong> closes the bet and opens the opposite one. It charges the 1% opening fee again.</li>
<li><strong>Auto Profit</strong> and <strong>Auto Loss</strong> close the bet when a level you set is reached.</li>
<li><strong>Play Money</strong> switches the whole site to a simulated balance that refills to $100,000 as often as you like.</li>
</ul>
<p>Moon does not mention limit orders anywhere in its help centre. You enter at the current price.</p>`,
      },
      {
        h2: 'Where the prices come from',
        html: `<p>Moon says it prices bets from independent market data and does not create or adjust prices. It names DXFeed, Pyth Network and SEDA Protocol as providers and says several feeds are combined into one price. Stocks stay open around the clock: outside market hours the price is computed through SEDA from several inputs until the stock market reopens. The risk disclosure adds that non-crypto markets may have limited hours.</p>
<p>The two RNG coins are the exception. Orbit and Titan are simulated markets generated from a weekly seed. See <a href="/markets/rng-coins/">how to verify them</a>.</p>`,
      },
      {
        h2: 'Getting money in and out',
        html: `<p>Deposits are in crypto only, in 20 assets. Moon asks for identity documents before a first deposit and wants them approved before a withdrawal. Withdrawals go out in the asset of your last deposit. Details: <a href="/kyc/">KYC</a>, <a href="/deposit/">deposits</a>, <a href="/withdrawal/">withdrawals</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Is Moon.com a trading platform or a casino?', a: 'Its terms call the product bets against the house, and its risk disclosure calls them entertainment products offered under a gaming licence. You never own the asset. It looks like a trading screen but it is gambling.' },
      { q: 'Is Moon.com crypto only?', a: 'Deposits are crypto only. The markets are wider: stocks such as Apple and NVIDIA, the Nasdaq 100 and S&P 500, gold, silver, oil and two currency pairs.' },
      { q: 'Can I try Moon.com without money?', a: 'Yes. Play Money gives a simulated balance that can be refilled to $100,000 without limit. Moon notes that market conditions there may differ from live.' },
      { q: 'Does Moon.com have limit orders?', a: 'No mention of them in the help centre. Bets open at the current price, and Auto Profit and Auto Loss handle exits.' },
      { q: "How does a Bitcoin Up or Down bet work on Moon.com?", a: "You choose Bitcoin as the market, a direction, Up or Down, a wager from $1 and a leverage from 1x to 1000x. Before you confirm, Moon shows the opening fee, 1% of the wager, and the liquidation price. The bet runs until you close it, it busts, or unpaid holding fees close it. A winning bet pays a performance fee. The wager is the most you can lose." },
    ],
    sources: ['tos', 'risk', 'learn-how', 'help-start', 'help-firstbet', 'help-fees', 'help-glossary', 'help-playmoney', 'help-datafeed', 'markets', 'ui'],
  },
  {
    slug: 'app',
    title: 'Moon.com app: no native app yet, how to install the web app',
    h1: 'Moon.com app: there is no native app yet',
    description: 'Moon.com has no iOS or Android app in the stores. Its help centre says one is in the works and explains how to add the site to your home screen as a web app.',
    lede: 'Moon has no app in the App Store or on Google Play. Its help centre says a native app is being worked on, with no date, and that the site can be installed on a phone as a web app in the meantime.',
    checked: 'Checked 25 December 2026 against Moon\'s help centre',
    keyFacts: [
      "Moon has no app in the App Store or on Google Play.",
      "Its help centre says a native app is being worked on, with no date.",
      "The site can be added to a phone's home screen as a web app, with the same account, markets and fees.",
      "A \"Moon.com app\" found in a store is not from Moon.",
    ],
    updated: U,
    offer: 'bottom',
    sections: [
      {
        h2: 'Install the web app on your phone',
        html: `<ol>
<li>Open moon.com in your phone's browser.</li>
<li>Tap Share, or the browser menu.</li>
<li>Choose Add to Home Screen, then Add.</li>
</ol>
<p>The icon then opens Moon full screen like an app. It is the same site, with the same account, markets and fees. The interface also carries an Install App option and offers updates when a new version is out.</p>`,
      },
      {
        h2: 'Be careful with anything called a Moon app',
        html: `<p>Since Moon publishes no store app, any "Moon.com app" you find in a store or as a download file is not from Moon. Do not type your login into it. The only official route today is the website itself.</p>`,
      },
    ],
    faq: [
      { q: 'Is there a Moon.com app for iPhone or Android?', a: 'Not a native one. Moon says it is working on it. You can add moon.com to your home screen and use it as a web app.' },
      { q: 'Is the Moon web app different from the site?', a: 'No. It is the website in a full-screen window, with the same account and features.' },
    ],
    sources: ['help-app', 'ui'],
  },
];
