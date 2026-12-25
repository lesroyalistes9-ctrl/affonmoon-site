const U = '2026-12-25';

export default [
  {
    slug: 'vs/papertrade',
    crumb: 'Moon vs Papertrade',
    title: 'Moon.com vs Papertrade: fees, bust distance, access compared',
    h1: 'Moon.com vs Papertrade: two 1000x products, different rules',
    description: 'Moon.com and Papertrade both offer 1000x. Papertrade keeps more of a win and asks no documents; Moon busts twice as far away and lists 49 markets. Side by side.',
    lede: 'Both let you take 1000x on Bitcoin. Papertrade keeps more of each win and its documentation mentions no identity check. Moon gives the price twice as much room before a bust, lists 49 markets instead of four, and pays a deposit bonus. Which one suits you depends on which of those you care about.',
    checked: 'Checked 25 December 2026: Moon\'s calculator and pages, Papertrade\'s documentation and app',
    keyFacts: [
      "On a 0.10% Bitcoin win, 44.6% of the raw gain is left on Moon and 72.4% on Papertrade.",
      "At 1000x, Moon busts after a 0.10% move and Papertrade after about 0.052%.",
      "Moon lists 49 markets, Papertrade 4 in its app.",
      "Moon asks for documents before the first deposit. Papertrade's docs mention no identity check.",
    ],
    updated: U,
    offer: 'bottom',
    sections: [
      {
        h2: 'Side by side',
        html: `<div class="table-scroll words"><table>
<thead><tr><th></th><th>Moon.com</th><th>Papertrade</th></tr></thead>
<tbody>
<tr><th scope="row">What it is</th><td>Bets against the house, under a gaming licence</td><td>Synthetic perpetuals on HyperEVM against a liquidity pool</td></tr>
<tr><th scope="row">Markets</th><td>49: crypto, stocks, indices, metals, oil, forex, RNG coins</td><td>4 in the app: BTC, ETH, and daily markets on SP500 and ANT</td></tr>
<tr><th scope="row">Top leverage</th><td>1000x</td><td>1000x</td></tr>
<tr><th scope="row">Cost to open</th><td>1% of the wager</td><td>No fee on size, no spread, no funding, per its docs</td></tr>
<tr><th scope="row">Cost of a win</th><td>Performance fee, heavy on small moves</td><td>Price-impact haircut, then a 2% win fee</td></tr>
<tr><th scope="row">Bust at 1000x</th><td>After a 0.10% move against you</td><td>After about 0.052%</td></tr>
<tr><th scope="row">Who pays a win</th><td>The house</td><td>The pool, with a payout queue if it runs short</td></tr>
<tr><th scope="row">For the losers</th><td>3.5% rakeback on fees</td><td>PAPER points on lost margin, staked for a share of USDC</td></tr>
<tr><th scope="row">Identity check</th><td>Documents before the first deposit</td><td>None mentioned in the docs we read</td></tr>
<tr><th scope="row">Blocked countries</th><td>42 listed in the terms</td><td>No list in the docs we read</td></tr>
<tr><th scope="row">Money in</th><td>20 crypto assets</td><td>USDC, 10 minimum, plus a one-time 1 USDC activation</td></tr>
</tbody></table></div>`,
      },
      {
        h2: 'What a winning Bitcoin bet keeps',
        html: `<div class="table-scroll"><table>
<caption>Share of the raw gain (stake x leverage x move) left after each product's charges on the win.</caption>
<thead><tr><th>Price move in your favour</th><th class="num">Moon.com</th><th class="num">Papertrade</th></tr></thead>
<tbody>
<tr><th scope="row">0.10%</th><td class="num hl">44.6%</td><td class="num">72.4%</td></tr>
<tr><th scope="row">0.50%</th><td class="num hl">68.0%</td><td class="num">84.6%</td></tr>
<tr><th scope="row">1.00%</th><td class="num hl">74.3%</td><td class="num">86.4%</td></tr>
<tr><th scope="row">2.00%</th><td class="num hl">78.5%</td><td class="num">87.3%</td></tr>
<tr><th scope="row">5.00%</th><td class="num hl">81.8%</td><td class="num">87.8%</td></tr>
</tbody></table></div>
<p>Moon's column is read from its fee calculator. Papertrade's is computed from the formula in its documentation, including the win fee. Moon's figures leave out its 1% opening fee, which is charged on the wager whatever happens.</p>`,
      },
      {
        h2: 'Which fits what',
        html: `<ul>
<li><strong>You scalp tiny Bitcoin moves:</strong> Papertrade keeps far more of a 0.10% win. Its bust also sits at half the distance, so you are stopped out more often.</li>
<li><strong>You want something other than BTC and ETH:</strong> Moon. Stocks, gold, oil and indices at the same leverage, around the clock.</li>
<li><strong>You will not send identity documents:</strong> Moon is out. It asks for them before a first deposit.</li>
<li><strong>You want a bonus on your first deposit:</strong> Moon, through a partner link. <a href="/bonus/">Conditions here</a>.</li>
</ul>
<p>Neither is a safe product. At 1000x a move of 0.05% to 0.10% against you ends the bet.</p>`,
      },
    ],
    faq: [
      { q: 'Is Moon.com cheaper than Papertrade?', a: 'On winning bets, no. Papertrade keeps 72% of a 0.10% Bitcoin win where Moon keeps 45%. Moon charges 1% of the wager to open; Papertrade\'s docs state no opening fee.' },
      { q: 'Which busts first at 1000x, Moon or Papertrade?', a: 'Papertrade, after about 0.052% against you. Moon busts at 0.10%.' },
    ],
    sources: ['calc', 'tos', 'help-account', 'markets', 'papertrade-docs'],
  },
  {
    slug: 'partners',
    title: "Moon.com affiliate program: 25% of NGR for life with AffOnMoon",
    h1: 'Promote Moon.com at 25% of NGR, for life',
    description: "Moon.com affiliate program: 10% by default. Creators who join through the AffOnMoon desk get 25% of NGR (net gaming revenue) for life, and a bonus for their players.",
    lede: 'Moon\'s public affiliate page pays 10% by default. Creators who come through our desk get 25% of the net gaming revenue of the players they bring, for as long as those players bet. Their audience gets the first-deposit bonus. We pay nothing upfront: it is all performance, with no ceiling.',
    checked: 'Moon\'s public rate checked 25 December 2026 on its affiliate page',
    keyFacts: [
      "Creators who join through our desk get 25% of net gaming revenue, for life.",
      "Moon's public affiliate page pays 10% by default.",
      "Your players get a 100% first-deposit bonus up to $500 and 3.5% rakeback.",
      "Nothing is paid upfront, and there is no cap.",
    ],
    updated: U,
    offer: false,
    sections: [
      {
        h2: 'Default link or our desk',
        html: `<div class="table-scroll words"><table>
<thead><tr><th></th><th>Moon's public programme</th><th>Through AffOnMoon</th></tr></thead>
<tbody>
<tr><th scope="row">Your rate</th><td>10% of your referrals' theoretical profit</td><td>25% of their net gaming revenue</td></tr>
<tr><th scope="row">How long</th><td>Lifetime</td><td>Lifetime</td></tr>
<tr><th scope="row">What your players get</th><td>Normally 3.5% rakeback, per Moon's help centre</td><td>The same rakeback plus a 100% first-deposit bonus up to $500</td></tr>
<tr><th scope="row">Upfront payment</th><td>None</td><td>None. Performance only, no cap</td></tr>
</tbody></table></div>
<p>Moon's own worked example for the default plan: $10,000 wagered produces a $100 fee, half is set aside for expected bonuses, and the affiliate receives $5.</p>
<p>Net gaming revenue is what your players lose, minus the bonuses and rakeback they receive. If they lose $10,000 net in a month, you earn $2,500. A month in which your players win counts against you.</p>`,
      },
      {
        h2: 'How to join',
        html: `<ol>
<li><strong>New to Moon:</strong> create your account through <a href="/go/moon/" rel="sponsored nofollow noopener">our link</a>. You get the player offer yourself. Then create a campaign in your Moon affiliate dashboard and send us its name.</li>
<li><strong>Already on Moon:</strong> create a new campaign in your affiliate dashboard and send us its name.</li>
<li>We get your rate set on that campaign and confirm it to you. Share your link only once we have confirmed.</li>
</ol>
<p>Write to us on <a href="https://t.me/AffOnMoon">Telegram</a> or by direct message on <a href="https://x.com/AffOnMoon">X</a>. Everything is handled in writing. Tell us where your audience is and roughly how large.</p>`,
      },
      {
        h2: 'Who it suits',
        html: `<ul>
<li>Streamers and video creators who already show leverage, memecoins or casino play.</li>
<li>X and Telegram accounts with a trading or betting audience, small ones included.</li>
<li>Site owners who already list Moon with a rakeback-only code.</li>
</ul>
<p>Moon accepts promotion everywhere except its <a href="/countries/">prohibited jurisdictions</a>. An audience mostly in the United States, the United Kingdom or France is not a fit.</p>`,
      },
      {
        h2: 'What we will not do',
        html: `<p>No retainers, no paid posts, no fixed fees. We do not ask you to hide that the link is an affiliate link, and you should not promise your audience profits. Facts you can quote, with their sources, are on this site: <a href="/fees/">fees</a>, <a href="/bonus/">bonus conditions</a>, <a href="/countries/">countries</a>.</p>`,
      },
    ],
    faq: [
      { q: 'How much does the Moon.com affiliate programme pay?', a: 'By default 10% of your referrals\' theoretical profit, according to Moon\'s affiliate page, whose example gives $5 of commission on $10,000 wagered. Moon\'s FAQ words it as 10% of the fees referrals incur, which would be more. The worked example is the safer guide. Larger audiences can ask for a custom plan.' },
      { q: 'How are Moon affiliates paid?', a: 'Inside the Moon account. Moon\'s FAQ says default-plan commission can be claimed at once to the Moon wallet, and that the revenue-share plan pays in the first week of each month.' },
      { q: 'Do my players lose anything if I earn 25%?', a: 'No. They keep the deposit bonus and the 3.5% rakeback. Your commission comes from Moon\'s revenue.' },
      { q: 'I already have a Moon affiliate account. Can I still join?', a: 'Yes. Create a new campaign and send us its name.' },
    ],
    sources: ['aff-how', 'aff-faq', 'tos'],
  },
  {
    slug: 'about',
    title: 'About AffOnMoon: who we are, how we check, how we are paid',
    h1: 'About AffOnMoon',
    description: 'AffOnMoon is an independent Moon.com partner desk. How we read Moon\'s pages and calculator, how often, how we handle errors, and how we are paid.',
    lede: 'AffOnMoon is an independent partner desk for Moon.com, run by Raphael, a Moon partner since August 2026. We are not Moon and we do not speak for it. We earn a commission when someone signs up through our link, and we would rather they sign up knowing exactly what they are getting.',
    keyFacts: [
      "We are an independent partner desk, not Moon.",
      "A script compares Moon's public pages every day with the previous day.",
      "Every figure has a source, listed on its page.",
      "Moon pays us a commission when someone signs up through our link.",
    ],
    updated: U,
    offer: false,
    sections: [
      {
        h2: 'How we check',
        html: `<ul>
<li><strong>Moon's pages.</strong> A script reads Moon's terms, risk disclosure, market list, VIP page, affiliate pages, learning centre and help centre every day and compares them with the previous day. A difference becomes an entry in the <a href="/changelog/">change log</a>.</li>
<li><strong>Moon's calculator.</strong> We read the fee calculator in a logged-in account with the same bet on every market. The date of the last reading is printed on the <a href="/fees/">fees page</a>.</li>
<li><strong>Every figure has a source.</strong> Each page lists the Moon pages it relies on. When we could not verify something we say so in the text.</li>
</ul>`,
      },
      {
        h2: 'How we are paid',
        html: `<p>Links to Moon.com on this site are affiliate links. Moon pays us a share of its revenue from players who sign up through them. Moon does not pay for our pages, does not review them and cannot buy changes to them. Creators who promote Moon through our desk are paid by the same mechanism. See <a href="/partners/">the partner page</a>.</p>`,
      },
      {
        h2: 'Corrections',
        html: `<p>If a figure here no longer matches Moon's page, tell us on <a href="https://t.me/AffOnMoon">Telegram</a> or <a href="https://x.com/AffOnMoon">X</a> with the link. We fix it and log the change. The site's source and data are public: <a href="/data/moon.json">open data</a>.</p>`,
      },
    ],
    faq: [],
    sources: [],
  },
  {
    slug: 'responsible-gambling',
    title: 'Responsible gambling on Moon.com: limits, breaks, self-exclusion',
    h1: 'Keeping control on Moon.com',
    description: 'Moon.com has loss and wager limits, breaks from 24 hours to 3 months and self-exclusion from 6 months to indefinite. How they work and where to get help.',
    lede: 'Leveraged bets resolve in seconds, which makes it easy to lose more than you planned. Moon has tools to slow that down. Set them before you need them.',
    checked: 'Checked 25 December 2026 against Moon\'s responsible play guide and terms',
    keyFacts: [
      "Loss and wager limits can be daily, weekly or monthly.",
      "Breaks from 24 hours to 3 months are available.",
      "Self-exclusion runs from 6 months to indefinite and cannot be reversed during the period.",
      "The tools sit under Account, Responsible Gaming.",
    ],
    updated: U,
    offer: false,
    sections: [
      {
        h2: 'Moon\'s tools',
        html: `<div class="table-scroll"><table>
<thead><tr><th>Tool</th><th>What it does</th></tr></thead>
<tbody>
<tr><th scope="row">Loss and wager limits</th><td>Daily, weekly or monthly. A limit can be lowered at once. Removing one takes 24 hours</td></tr>
<tr><th scope="row">Break in play</th><td>24 hours, 48 hours, 7 days, 30 days, 2 or 3 months. The guide says you can still log in and withdraw</td></tr>
<tr><th scope="row">Self-exclusion</th><td>6 months, 1 to 5 years, 10 years or indefinite. It cannot be reversed during the period</td></tr>
</tbody></table></div>
<p>They sit under Account, Responsible Gaming. Moon's terms describe the break slightly differently from its guide, so check the wording on the screen when you set one.</p>`,
      },
      {
        h2: 'Signs it is time to stop',
        html: `<ul>
<li>You raise leverage to win back a loss.</li>
<li>You deposit again within minutes of a bust.</li>
<li>You bet money meant for rent, food or debts.</li>
<li>You hide how much you bet.</li>
</ul>
<p>Free, confidential help exists in many languages at <a href="https://www.gamblingtherapy.org" rel="noopener">Gambling Therapy</a>, the helpline Moon itself links to.</p>`,
      },
    ],
    faq: [
      { q: 'Can I set a loss limit on Moon.com?', a: 'Yes, daily, weekly or monthly, under Account, Responsible Gaming.' },
      { q: 'Can I self-exclude from Moon.com?', a: 'Yes, from 6 months to indefinitely. Moon says the exclusion cannot be undone during the period.' },
    ],
    sources: ['learn-responsible', 'tos', 'risk'],
  },
  {
    slug: 'legal',
    title: 'Legal: terms of use and privacy of affonmoon.com',
    h1: 'Legal',
    description: 'Terms of use and privacy notice of affonmoon.com, an independent Moon.com partner site. No cookies, no analytics scripts, affiliate links disclosed.',
    lede: 'Short version: this is an information site with affiliate links, for adults in places where Moon.com accepts customers. It sets no cookies and runs no analytics scripts.',
    keyFacts: [
      "This is an independent information site with affiliate links, for adults.",
      "It sets no cookies and runs no analytics scripts.",
      "Figures are read on the dates shown. Check them on Moon before you bet.",
    ],
    updated: U,
    offer: false,
    noindex: false,
    sections: [
      {
        h2: 'Terms of use',
        html: `<ul>
<li>AffOnMoon is independent of Moon.com. Nothing here is financial, legal or tax advice.</li>
<li>Figures are read on Moon's pages and calculator on the dates shown. Moon can change them at any time. Check the figure on Moon before you bet.</li>
<li>Gambling is for adults only and is restricted or illegal in many places. You are responsible for knowing the rules where you live. We do not help anyone get around Moon's country restrictions.</li>
<li>We earn a commission from Moon when you sign up through our links.</li>
<li>We accept no liability for losses from betting.</li>
</ul>`,
      },
      {
        h2: 'Privacy',
        html: `<ul>
<li>No account, no form, no cookies, no advertising or analytics scripts on this site.</li>
<li>Our host, Netlify, keeps standard server logs.</li>
<li>The link to Moon passes through <code>/go/moon/</code>. That step looks at the country of your connection only to avoid sending visitors from barred countries to Moon. We do not store it.</li>
<li>Calculators run in your browser. What you type stays there.</li>
<li>Once you are on Moon.com, Moon's own privacy policy applies.</li>
</ul>`,
      },
    ],
    faq: [],
    sources: [],
  },
];
