const U = '2026-12-25';

export default [
  {
    slug: 'kyc',
    title: 'Moon.com KYC: documents, timing and what gets refused',
    h1: 'Moon.com KYC: what you must send and when',
    description: 'Moon.com asks for identity documents before a first deposit and wants them approved before a withdrawal. Accepted ID, proof of address and common refusals.',
    lede: 'Moon is not a no-KYC site. Its help centre says identity documents must be submitted before you can deposit and approved before you can withdraw. Here is what it accepts.',
    checked: 'Checked 25 December 2026 against Moon\'s help centre',
    keyFacts: [
      "Moon wants documents before the first deposit and approves them before a withdrawal.",
      "Accepted ID: passport, national identity card or driving licence, in colour.",
      "The ID must be valid for at least three more months.",
      "Proof of address must be issued within the last six months.",
      "Moon gives no review time.",
    ],
    updated: U,
    offer: 'bottom',
    sections: [
      {
        h2: 'When each step is required',
        html: `<div class="table-scroll"><table>
<thead><tr><th>To do this</th><th>You need</th></tr></thead>
<tbody>
<tr><th scope="row">Use Play Money</th><td>An account</td></tr>
<tr><th scope="row">Deposit</th><td>Verified email and KYC documents submitted</td></tr>
<tr><th scope="row">Withdraw</th><td>Verified email and KYC approved. The withdrawal guide names level 1 and level 2</td></tr>
<tr><th scope="row">Larger or unusual activity</th><td>Possibly proof of source of income. Moon says compliance can ask for documents at any time</td></tr>
</tbody></table></div>
<p>Moon gives no review time. It says it depends on demand and on the quality of what you send.</p>`,
      },
      {
        h2: 'Proof of identity',
        html: `<ul>
<li>Accepted: passport, national identity card or driving licence. Both sides for cards and licences. Nothing else.</li>
<li>An original colour photo of the document. No screenshots and no digital versions of a document.</li>
<li>Readable, no flash glare or blur, undamaged, flat, all of it in frame.</li>
<li>Valid for at least three more months, in Latin characters.</li>
</ul>`,
      },
      {
        h2: 'Proof of address',
        html: `<ul>
<li>Accepted: a utility bill (electricity, gas, water, internet, TV), a bank or credit card statement, a council or government tax letter, a stamped and signed letter from an employer or school, a tenancy agreement, or a bank reference letter in English.</li>
<li>Not accepted: mobile phone bills, purchase receipts, medical bills.</li>
<li>Issued within the last six months, with your full name, address, the issuer and the date visible. A photo or a PDF, not a screenshot.</li>
</ul>`,
      },
      {
        h2: 'Proof of source of income',
        html: `<p>Asked case by case. Moon lists bank statements covering three to six months, pay slips, tax returns and investment statements, and for one-off money a document that explains it: a gift statement, a will, a property deed, a loan agreement, a company sale letter, or for mining a ledger with wallet address and transaction hash.</p>`,
      },
      {
        h2: 'Before you send anything',
        html: `<p>Check that Moon accepts your country first. Its terms list <a href="/countries/">42 prohibited jurisdictions</a>, and documents from one of them will not pass. Using a VPN or a false address to get around the list is a breach of the terms that can close the account.</p>`,
      },
    ],
    faq: [
      { q: 'Does Moon.com require KYC?', a: 'Yes. Documents must be submitted before a first deposit and approved before a withdrawal, according to its help centre.' },
      { q: 'Can I use Moon.com without KYC?', a: 'Only Play Money. Real deposits need documents submitted.' },
      { q: 'How long does Moon.com verification take?', a: 'Moon publishes no figure. It says the time varies with demand and document quality.' },
      { q: 'Which ID does Moon.com accept?', a: 'A passport, a national identity card or a driving licence, photographed in colour.' },
    ],
    sources: ['help-account', 'help-poi', 'help-poa', 'help-soi', 'learn-withdraw', 'tos'],
  },
  {
    slug: 'deposit',
    title: 'Moon.com deposits: 20 crypto assets, networks, fees, delays',
    h1: 'How to deposit on Moon.com',
    description: 'Moon.com takes crypto deposits only, in 20 assets across Bitcoin, Ethereum, BSC, Polygon, Solana, TRON and more. No Moon fee, 1 to 2 confirmations.',
    lede: 'Moon takes deposits in crypto only. Its guide lists 20 assets, charges no deposit fee of its own and credits after one or two network confirmations. Your balance is kept in US dollars.',
    checked: 'Checked 25 December 2026 against Moon\'s deposit guide',
    keyFacts: [
      "Deposits are in crypto only, in 20 assets.",
      "Moon charges no deposit fee. You pay the network fee.",
      "The amount is credited in US dollars after one or two confirmations.",
      "KYC documents must be submitted before a first deposit.",
      "Moon gives no figure for its minimum deposit.",
    ],
    updated: U,
    offer: 'bottom',
    assetsTable: true,
    sections: [
      {
        h2: 'Steps',
        html: `<ol>
<li>Verify your email and submit your <a href="/kyc/">KYC documents</a>. Moon requires both before a first deposit.</li>
<li>If you are claiming the <a href="/bonus/">first-deposit bonus</a>, close any open bet first.</li>
<li>Open Wallet, choose the asset, and copy the deposit address.</li>
<li>Send from your own wallet on the same network. The wrong network can lose the funds.</li>
<li>Wait for one or two confirmations. The amount is credited in US dollars.</li>
</ol>
<p>No crypto yet? Moon's guide points to a card purchase through a third party, Swapped.com. That provider sets its own fees and checks.</p>`,
      },
      {
        h2: 'If the deposit does not show up',
        html: `<p>Moon's support will ask for the transaction hash. Find it in your wallet's history, or open the transaction in a block explorer and copy the long string or the link.</p>`,
      },
      {
        h2: 'What Moon does not publish',
        html: `<p>Moon's guide says a minimum deposit applies but gives no figure, and we found no maximum. One thing to know before you send money: the interface says you must wager an amount equal to your deposit before you can withdraw it, and withdrawals leave in the asset of your last deposit. See <a href="/withdrawal/">withdrawals</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Can I deposit by card or bank transfer on Moon.com?', a: 'Not directly. Deposits are crypto only. Moon links to Swapped.com for buying crypto by card.' },
      { q: 'Does Moon.com charge deposit fees?', a: 'Moon says it charges none. You pay the network fee of the chain you use.' },
      { q: 'Which stablecoins does Moon.com accept?', a: 'USDT on Ethereum, BSC, Polygon, Solana and TRON, USDC on Ethereum, BSC, Polygon and Solana, and DAI on Ethereum, BSC and Polygon.' },
    ],
    sources: ['learn-deposit', 'help-account', 'ui'],
  },
  {
    slug: 'withdrawal',
    title: 'Moon.com withdrawals: rules, KYC, the 1x wagering condition',
    h1: 'How to withdraw from Moon.com',
    description: 'Moon.com withdrawals are crypto only, need KYC level 1 and 2 approved, leave in the asset of your last deposit, and require the deposit to be wagered once first.',
    lede: 'Withdrawals from Moon are in crypto only. You need your identity checks approved, the money leaves in the asset of your last deposit, and Moon wants the deposit wagered once before it goes out.',
    checked: 'Checked 25 December 2026 against Moon\'s withdrawal guide, terms and interface text',
    keyFacts: [
      "Withdrawals are in crypto only, in the asset of your last deposit.",
      "KYC level 1 and level 2 must be approved first.",
      "The deposit must be wagered once before it can leave: deposit $100, wager $100.",
      "With a deposit bonus running, the balance is locked until the profit target is met.",
      "Moon publishes no processing time and no figures for its limits.",
    ],
    updated: U,
    offer: false,
    sections: [
      {
        h2: 'The rules, one by one',
        html: `<div class="table-scroll"><table>
<thead><tr><th>Rule</th><th>What Moon says</th></tr></thead>
<tbody>
<tr><th scope="row">Identity</th><td>Verified email plus KYC level 1 and level 2 approved</td></tr>
<tr><th scope="row">Asset</th><td>Only the asset of your last deposit can be withdrawn</td></tr>
<tr><th scope="row">Wagering first</th><td>You must wager an amount equal to your deposit before withdrawing. Deposit $100, wager $100. Moon presents it as an anti-money-laundering rule</td></tr>
<tr><th scope="row">Two-factor code</th><td>Asked on each withdrawal if 2FA is on</td></tr>
<tr><th scope="row">Limits and fees</th><td>The terms say minimums, maximums, network fees and processing times apply. No figures are published</td></tr>
<tr><th scope="row">Large amounts</th><td>Above a threshold the terms do not disclose, a withdrawal is screened and can be reviewed by hand or refused</td></tr>
<tr><th scope="row">Active bonus</th><td>With a deposit bonus running, the balance is locked until the profit target is met</td></tr>
</tbody></table></div>`,
      },
      {
        h2: 'Steps',
        html: `<ol>
<li>Close the bets you want to cash. Money in open bets is not part of your available balance.</li>
<li>Open Wallet, choose Withdraw, and add your withdrawal address on the right network.</li>
<li>Enter the amount. The interface refuses amounts under the minimum for that currency and tells you so.</li>
<li>Confirm with your authenticator code if you use 2FA.</li>
</ol>`,
      },
      {
        h2: 'Gaps in what Moon publishes',
        html: `<p>The withdrawal guide gives a shorter list of assets than the deposit guide, introduced with "including", so it may not be complete. No processing time appears anywhere we read. If timing matters to you, ask live support for the current figure before you deposit a large amount.</p>`,
      },
    ],
    faq: [
      { q: 'How long do Moon.com withdrawals take?', a: 'Moon publishes no time. Its terms say processing times apply and that larger withdrawals can go to manual review.' },
      { q: 'Why can\'t I withdraw from Moon.com?', a: 'The usual reasons are KYC not yet approved, the deposit not yet wagered once, an active deposit bonus, or an amount under the minimum for the currency.' },
      { q: 'Can I withdraw in a different coin than I deposited?', a: 'No. The guide says only the asset of your last deposit can be withdrawn.' },
    ],
    sources: ['learn-withdraw', 'tos', 'ui', 'help-2fa', 'help-glossary'],
  },
  {
    slug: 'vip',
    title: 'Moon.com VIP levels and rakeback: thresholds and benefits',
    h1: 'Moon.com VIP levels and rakeback',
    description: 'Moon.com VIP runs from Bronze at $10K wagered to Diamond at $1B. Rakeback returns 3.5% of fees. How to get it from your first bet, and what each tier adds.',
    lede: 'Moon\'s VIP ladder starts at Bronze, $10K wagered, and ends at Diamond V, $1B. Rakeback is the part most players ask about: 3.5% of the fees you pay, returned whether the bet won or lost.',
    checked: 'Checked 25 December 2026 against Moon\'s VIP page and help centre',
    keyFacts: [
      "The ladder starts at Bronze, $10K wagered, and ends at Diamond V, $1B.",
      "Rakeback returns 3.5% of the fees you pay, on winning and losing bets.",
      "It starts with a partner link, or at Bronze without one.",
      "Wagers placed at 1000x count double toward your level.",
    ],
    updated: U,
    offer: 'bottom',
    vipTable: true,
    sections: [
      {
        h2: 'Rakeback: 3.5% of fees, two ways to get it',
        html: `<p>Rakeback pays back 3.5% of your fees, not 3.5% of your wagers. The fees counted are the opening fee and the performance fee on profitable bets. You find it under Account, VIP, Rakeback.</p>
<ol>
<li><strong>Through a partner link.</strong> Moon's help centre says accounts created through a cooperating streamer or affiliate normally get rakeback automatically, and that support can switch it on if it did not happen. <a href="/go/moon/" rel="sponsored nofollow noopener">Our link</a> is one of those.</li>
<li><strong>At Bronze.</strong> Without a partner, a VIP manager enables it once you reach Bronze.</li>
</ol>
<p>In money: a $1,000 wager pays a $10 opening fee, so 35 cents come back. Rakeback softens the cost. It does not turn a losing bet into a winning one.</p>`,
      },
      {
        h2: 'How wagering is counted',
        html: `<p>Moon's VIP page says wagers placed at 1000x leverage count double toward your level. It gives no rakeback rate per tier and no bonus amounts. Weekly boosts are announced in the VIP Telegram channel and based on the week's play. Monthly bonuses arrive by email at a random moment.</p>`,
      },
    ],
    faq: [
      { q: 'How much is Moon.com rakeback?', a: '3.5% of the fees you pay, according to Moon\'s help centre.' },
      { q: 'How do I get rakeback on Moon.com?', a: 'Sign up through a partner link, or reach Bronze VIP at $10K wagered. If you came through a partner and do not see it, ask live support.' },
      { q: 'What is the first VIP level on Moon.com?', a: 'Bronze, at $10K wagered. It brings a level-up bonus, rakeback, weekly and monthly bonuses and access to the VIP Telegram channel.' },
    ],
    sources: ['vip', 'help-rakeback', 'help-start'],
  },
  {
    slug: 'review',
    title: "Is Moon.com legit or a scam? Company, licence, who is behind it",
    h1: 'Is Moon.com legit? What its own documents say',
    description: "Is Moon.com legit or a scam? The company is Moon International Limited, Comoros, with an Anjouan gaming licence. Who is behind it, what protects you, gaps we found.",
    lede: 'Moon.com is a real, operating gambling site with a named company and a named licence. It is also a young offshore operator selling bets at very high leverage, with a fee on every one. Both things are true, and the details below let you weigh them.',
    checked: 'Checked 25 December 2026 against Moon\'s terms, risk disclosure and help centre',
    bar: true,
    keyFacts: [
      "The operator is Moon International Limited, company number 16151, Union of the Comoros.",
      "Its risk disclosure states a gaming licence from the Gaming Board of Anjouan.",
      "The loss on a bet is capped at the wager.",
      "42 jurisdictions are barred, including the United States and the United Kingdom.",
      "Withdrawal limits and times are not published, and funds are not insured.",
    ],
    updated: U,
    offer: 'bottom',
    sections: [
      {
        h2: 'Who runs it',
        html: `<div class="table-scroll"><table>
<tbody>
<tr><th scope="row">Operator</th><td>Moon International Limited</td></tr>
<tr><th scope="row">Registered in</th><td>Union of the Comoros, company number 16151</td></tr>
<tr><th scope="row">Registered office</th><td>Hamchako, Mutsamudu, Autonomous Island of Anjouan</td></tr>
<tr><th scope="row">Licence</th><td>Gaming licence no. ALSI-202601063-F12063 FI2, Gaming Board of Anjouan, as stated in the risk disclosure</td></tr>
<tr><th scope="row">Launched</th><td>August 2026, according to press coverage</td></tr>
<tr><th scope="row">Disputes</th><td>Complaint to Moon, then arbitration under UNCITRAL rules seated in Moroni, in English</td></tr>
</tbody></table></div>
<p>The licence appears in the risk disclosure, not in the terms of service. The same paragraph says the bets are entertainment products and are not covered by any financial regulation, investor protection or compensation scheme.</p>`,
      },
      {
        h2: 'Is Moon.com owned by Stake?',
        html: `<p>Moon's terms, risk disclosure and help centre do not mention Stake. Gambling.com reported on 30 September 2026 that Moon.com sits within the same group as Stake and Kick. We could not confirm that from Moon's own documents, so we report it as press coverage and nothing more.</p>`,
      },
      {
        h2: 'What works in your favour',
        html: `<ul>
<li>You cannot lose more than your wager, at any leverage.</li>
<li>The opening fee is charged on the wager, not on the leveraged position.</li>
<li>A fee calculator on the site shows what a bet would pay before you place it.</li>
<li>The two simulated coins publish their seed after each week, so their price path can be recomputed.</li>
<li>Two-factor login, passkeys, session control, and limits, breaks and self-exclusion tools exist.</li>
</ul>`,
      },
      {
        h2: 'What to weigh against it',
        html: `<ul>
<li><strong>The performance fee is described four different ways.</strong> One page says 10% of profit, another says at least 10%, the terms tie it to short-term price moves, and the affiliate page calls it dynamic. The calculator shows the truth: on a 0.10% move a Bitcoin bet keeps 44.6% of its raw gain. <a href="/fees/">See the figures</a>.</li>
<li><strong>Identity documents come before the first deposit.</strong> <a href="/kyc/">Details</a>.</li>
<li><strong>42 jurisdictions are barred,</strong> including the United States, the United Kingdom and much of the European Union, and a VPN is a breach that can cost promotional funds. <a href="/countries/">The list</a>.</li>
<li><strong>Withdrawal limits and times are not published,</strong> and the deposit must be wagered once before it can leave.</li>
<li><strong>The fee schedule can change at any time</strong> by posting a new one, and no public fee schedule page exists.</li>
<li><strong>Your funds are not insured</strong> and the terms say Moon is not a licensed custodian.</li>
<li><strong>Liability is capped</strong> at the fees you paid in the previous three months or $100, whichever is greater.</li>
<li><strong>It is a few months old.</strong> There is little track record to judge.</li>
</ul>`,
      },
      {
        h2: 'Our reading',
        html: `<p>Moon tells you who operates it, under which licence, and what a bet will pay before you place it. That is more than many offshore sites do. An Anjouan licence gives a player limited recourse, and the fee takes a large share of small wins while a bust takes the whole wager. Treat it as entertainment with money you can lose, check your country, and try Play Money first.</p>`,
      },
    ],
    faq: [
      { q: 'Is Moon.com a scam?', a: 'We found no sign of one. A named company operates it under a named gaming licence and its rules are published. It is still high-risk gambling under an offshore licence.' },
      { q: 'Is Moon.com licensed?', a: 'Its risk disclosure states a gaming licence from the Gaming Board of Anjouan, Union of the Comoros. The same document says the bets are not covered by any financial-services regulation.' },
      { q: 'Who owns Moon.com?', a: 'The operator named in the terms is Moon International Limited. Press has linked it to the group behind Stake and Kick. Moon\'s documents do not say so.' },
      { q: 'Is Moon.com safe?', a: 'Your loss per bet is capped at the wager and the account has 2FA and passkeys. Funds are not insured and disputes go to arbitration in the Comoros.' },
      { q: "Is Moon.com owned by Stake?", a: "Moon's terms, risk disclosure and help centre do not mention Stake. Gambling.com reported on 30 September 2026 that Moon.com sits within the same group as Stake and Kick. We could not confirm that from Moon's own documents, so we report it as press coverage and nothing more." },
    ],
    sources: ['tos', 'risk', 'help-fees', 'learn-how', 'help-rng', 'help-security', 'learn-responsible', 'gambling-com', 'win-gg', 'calc'],
  },
];
