# AffOnMoon brand and design rules (26 December 2026)

This file is the contract for anything visual: the site, the share images, the X account, the videos.
Every rule below is tied to a source. Do not add decoration that no rule asks for.

## What the design has to do

A visitor arrives from a search ("moon.com fees", "moon.com promo code", "is moon.com legit") or from an X post.
Within one screen they must (1) see the answer to their question, (2) see why they can believe it (date, source),
(3) see one clear next step: the link to Moon.com that carries the bonus.

## Rules and where they come from

1. **Light page by default, dark when the visitor's system asks for it, and a manual switch.**
   Nielsen Norman Group's review of the research: for people with normal vision, dark text on a light
   background gives better reading performance most of the time, and designers should still let users switch
   to dark mode. https://www.nngroup.com/articles/dark-mode/
2. **Low visual complexity, familiar layout.** Google/University of Basel study (Tuch et al., 2012): people
   judge a site's look within 17 to 50 ms; simple and familiar-looking sites are rated more beautiful, and a
   complex look is penalised even when the layout is familiar.
   https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/
   So: logo top left, nav on one line, one content column, ruled tables, no gradients, no card grids,
   no decorative imagery, at most two type families and three colours plus neutrals.
3. **Credibility comes from verifiability and restraint.** Stanford Guidelines for Web Credibility: make it
   easy to verify accuracy, show who is behind the site, look professional, be easy to use, show the content
   was reviewed recently, use restraint with promotional content, avoid errors of any size.
   https://credibility.stanford.edu/guidelines
   So: every figure keeps its date and source next to it; the affiliate disclosure sits next to every offer
   button; ONE offer block per page (plus the mobile bar), never more; zero typos, zero broken links.
4. **People scan; the first lines get the attention.** Nielsen Norman Group eyetracking (F-shaped pattern,
   confirmed on mobile): the first lines and the left edge get most fixations.
   https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
   So: answer in the first sentence under the H1, a short "key facts" list right after it, descriptive
   headings that start with the information-carrying words, numbers in tables rather than in paragraphs.
5. **Information-carrying images only.** Real screenshots of Moon (src/assets/moon, see manifest.json) are
   evidence for a figure we publish. They always carry a caption that says what the screen shows, where and
   when it was taken. They are never edited to change a number and never used as decoration.
6. **Search and share appearance.** Google: favicon of at least 48 px, site name declared in WebSite
   structured data on the home page. https://developers.google.com/search/docs/appearance/favicon-in-search
   X shows link cards as the image with the page title laid over its bottom edge, so share images carry
   their own message in large type and keep the bottom 110 px free of text.

## Tokens

Light (default)
- ink `#0e1220` (text, dark surfaces)
- paper `#ffffff` (page)
- mist `#f3f4f8` (panels, table header)
- line `#dfe2ea` (rules)
- muted `#586078` (secondary text)
- violet `#5140d9` (brand, links, focus ring, logo field). Never used for the offer button.
- amber `#f6b40a` (the offer button and nothing else interactive; text on amber is ink)
- up `#0f8a5f`, down `#c2334d` (only for signed numbers in tables, never for decoration)

Dark (prefers-color-scheme: dark, or data-theme="dark")
- paper `#0c0f1a`, mist `#151a2b`, line `#262d44`, ink `#eceaf4`, muted `#a2a9c0`, violet `#a79bff`, amber `#f6b40a`

Type
- Headings: Bricolage Grotesque Variable, weight 700 to 800, tight tracking (-0.02em), line-height 1.05 to 1.15.
  Package `@fontsource-variable/bricolage-grotesque` (installed).
- Body and UI: Hanken Grotesk Variable 400/500/700, 17 to 18 px, line-height 1.55, lines under 72 characters.
- Numbers in tables: `font-variant-numeric: tabular-nums`.
- No monospace, no all-caps labels, no eyebrow labels, no emoji, no em dashes anywhere.

Logo
- Mark: `public/favicon.svg` (white moon with three craters under an amber crown, on a violet rounded square).
  The crown continues the owner's "Royaliste" identity. Do not redraw it, recolour it, tilt it or animate it.
- Wordmark: "AffOnMoon" in Bricolage Grotesque 800, tracking -0.03em, ink on light, white on dark.
- Header lockup: mark at 28 px + wordmark at about 21 px. Clear space: half the mark's width.
- Never place the mark next to Moon.com's own logo, and never present AffOnMoon as Moon or as "official".

Offer button
- Label stays "Open Moon.com with the bonus". Amber fill, ink text, 700, radius 10 px, min height 48 px.
- Directly under it, in muted 14 px: the affiliate disclosure and the link to the conditions.
- The button always points to `/go/moon/` with `rel="sponsored nofollow noopener"`. Never a raw moon.com link.

Motion
- Nothing moves on load or on scroll. Motion only answers an action (open, copy, switch) and lasts under 200 ms.
- `prefers-reduced-motion` removes it.

Voice
- Plain verbs, sentence case, the fact first. "Bet", never "trade" or "invest". No promise of gain.

## X posts (@AffOnMoon), added 26 December 2026

The account has one job: make a reader trust the desk enough to open the profile, where the banner, the bio and
the pinned post carry the offer and the link. Two kinds of post, two kinds of card, never mixed.

1. **Fact posts (white cards).** One fact from the site, its source and date in the footer, the page address at the
   bottom right. No offer, no "link in bio", no amber. Series name at the top right: Fees, Markets (or the market
   class), Rules, How it works. The signature device is the split bar: the violet part is what a win keeps, the
   grey part is Moon's fee. Posted every day at 20:00 Bangkok by the scheduled task, through Buffer, with the page
   link in a reply under the post.
2. **Offer posts (ink cards).** The bonus, the codes, rakeback, the creator deal. The only cards with the amber
   button. X's Paid Partnerships Policy requires its "Paid Partnership" disclosure on posts that earn a commission
   through affiliate links or codes (https://help.x.com/en/rules-and-policies/paid-partnerships-policy), and Buffer
   cannot set it. So these are written in X's own composer with Content Disclosures > Paid Partnership on, and
   scheduled there. Their words and dates are in `src/data/x-offer-posts.json`; the daily post skips those dates.

Rules for both: 1080 x 1350 px (4:5, shown whole in the timeline), the site's two type families, no em dashes,
no emoji, "bet" never "trade", no winnings promised, nothing about a VPN, no big-win screenshots. In the post text
write "Moon", not "Moon.com": X turns the bare domain into a link that does not carry the code.

Cards are drawn by `node scripts/xcards.mjs` from `src/lib/xcards.js` into `public/x/cards/`. The file name ends
with a hash of the card's words, and `/x/plan.json` only names a card whose file exists, so a card whose figures
have changed is never posted: draw it again, commit, deploy.
