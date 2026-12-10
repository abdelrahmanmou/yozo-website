# Yozo Landing Kit — an Omnisend-pattern section library

A local, dependency-free copy of the **public** UI/UX system on `omnisend.com`, rebuilt in vanilla HTML/CSS/JS, re-skinned in Yozo's brand and populated with **real Yozo product, plan and customer information** so the patterns can be lifted into Yozo landing pages without fighting a framework or a build step.

- **Showcase + spec:** `index.html` — every pattern live, with why/ anatomy / adaptation / a11y notes.
- **Assembled proof:** `demo-landing.html` — all 18 page patterns in Omnisend's original order.
- **Reusable source:** `components/` — one self-contained partial per pattern.
- **Written specs:** `docs/` — same notes as `index.html`, as markdown.
- **Animation lab (1:1):** `animations/index.html` — the eight motion mechanics with their extracted frame speeds, easings and drag physics. Spec in `docs/animations.md`, raw values in `_ref/ANIMATIONS.md`.
- **Page archetypes:** `features/index.html` and `features/campaigns.html` — hub and detail templates with breadcrumbs, filter bar, fit matrix, sticky sub-nav, annotated app frame, empty state, related module. Specs in `docs/archetypes/`.

No npm install. No Omnisend CSS or JS is vendored; every block was rebuilt from the rendered page. Fonts are self-hosted (Poppins, Lato, Rajdhani — SIL OFL). Visuals are CSS/SVG, never screenshots.

## Run it

```bash
cd omnisend-ui-kit
python3 -m http.server 4173
open http://localhost:4173/index.html
```

`file://` works for the pages, but the **Copy HTML** buttons need a server (they `fetch` the partial). Any static server is fine.

## Rebuild after editing `src/`

```bash
node build.mjs
```

`build.mjs` reads `src/manifest.json`, inlines partials, bundles CSS and regenerates `index.html`, `demo-landing.html`, `components/`, `docs/`. Edit `src/`, never the generated root files.

## Page archetypes

Two production-shaped pages extend the kit beyond the home page:

| Route | Archetype | Why it exists |
|---|---|---|
| `/features/` | Hub | Routes a buyer by job: five stages, 18 tiles, live filter, empty state, fit matrix |
| `/features/campaigns.html` | Feature detail | Proves one capability: breadcrumbs, sticky sub-nav, annotated editor, proof, FAQ, related |
| `/integrations/` | Directory | Search, category and A–Z filters, detail dialog, connect state, empty state, request form |
| `/stories/` · `/stories/full-slang.html` · `/reviews/` | Proof | Metric-led story index, six brand stories, review wall with source filters, rating breakdown, load-more, empty states |
| `/templates/` | Gallery | Category jump bar with scrollspy, masonry, hover preview, device-toggle lightbox, use/copy actions |
| `/animations/` | Motion reference | Eight mechanics replaced verbatim: 0.5px/frame marquee with 15× drag and 0.95 decay, 0.75px conveyor, header retract, mega slide, tab swap, measured accordion, video controls, billing toggle |
| `/search/` · `/404.html` | Recovery | Query echo, type tabs with counts, highlighted results, zero-result suggestions, broken-path echo, quick routes |

Both use the same tokens, chrome and footer. Build them with `node build.mjs`; sources are `src/pages/features.html` and `src/pages/feature-detail.html`.

## Content basis

The UI is Omnisend's; the content is Yozo's, not invented:

- Product, channels, audiences, stats (9M+ emails, 30%+ open rate, 1,000+ brands), 5.0/35 Shopify rating, named customers and testimonials come from `yozo.ai` and the public Shopify App Store listing.
- Plans are the published ones: Starter **$50/mo or $500/yr** (10,000 emails, $10 WA+SMS credit); Growth **$150/mo or $1,500/yr** (200,000 emails, $50 credit, 500 Zena chats); Enterprise **$500/mo or $5,000/yr** (500,000 emails, $150 credit, 2,000 chats, managed service). Annual is 17% off, billed in USD. There is no free plan.
- Reviews are verbatim public Shopify reviews and homepage quotes, attributed.
- Head office (New Cairo, Egypt), developer (YOZO AI TECH – FZCO) and terms date come from the Shopify listing and `/terms-of-service`.

| Plan | Monthly | Annual | Included |
|---|---|---|---|
| Starter | $50 | $500 (17% off) | 10,000 emails, $10 WA+SMS credit, agent, popups, reviews, inbox |
| Growth | $150 | $1,500 (17% off) | 200,000 emails, $50 credit, 500 Zena chats |
| Enterprise | $500 | $5,000 (17% off) | 500,000 emails, $150 credit, 2,000 chats, managed account, dedicated support |

All charges in USD, every 30 days, no hidden fees. Sources: the Shopify listing pricing block and `/terms-of-service` (YOZO AI TECH – FZCO, New Cairo).

**Illustrative, not published:** per-story revenue/rate figures (marked in the footer), the 31 visible directory entries out of the real catalogue, template copy, and all UI mock data. Sources and quotes are logged in `_ref/YOZO-FACTS.md`.

## What was studied

Every pattern below was observed on a public Omnisend page, rebuilt from scratch, then re-contented for Yozo (AI marketing agent for Shopify). Numbers in `manifest.json` track the order they appear on Omnisend's home page.

| # | Omnisend pattern | Where | Kit component |
|---|---|---|---|
| 01 | Dismissible top notification | home, header | `components/announce.html` |
| 02 | Sticky nav + hover mega menu | global header | `components/header.html` |
| 03 | Full-bleed hero + short punchline | home | `components/hero.html` |
| 04 | Platform logo strip | home, under hero | `components/strip.html` |
| 05 | Discount / migration panel | home | `components/promo.html` |
| 06 | Vertical feature tabs → mobile accordion | home | `components/tabs.html` |
| 07 | Infinite client-logo slider | home | `components/marquee.html` |
| 08 | Sticky "in numbers" stat stack | home | `components/stats.html` |
| 09 | Split video block, lazy autoplay | home, migration | `components/split.html` |
| 10 | Testimonial + video carousel | home | `components/testimonials.html` |
| 11 | Store-rating badge row | home | `components/ratings.html` |
| 12 | Colour price-objection band | home | `components/band.html` |
| 13 | Support promise trio | home | `components/support.html` |
| 14 | Integration icon arc | home | `components/arc.html` |
| 15 | Single-open FAQ accordion | pricing | `components/faq.html` |
| 16 | Plan table + billing toggle | pricing | `components/comparison.html` |
| 17 | Giant "Start free" closer | home | `components/closer.html` |
| 18 | Footer, newsletter, ask-AI, disclaimers | global footer | `components/footer.html` |
| 19 | Scroll progress + back to top | long pages | `components/progress.html` |
| 20 | Cursor spotlight card | hover emphasis | `components/spotlight.html` |

Also reviewed and reflected in copy/layout, not shipped as separate blocks: cookie-consent dialog (Omnisend uses Cookiebot), search overlay (part of `header.html`), mobile drawer with nested panes (same file), `Swiper` client slider (rebuilt as the dependency-free `.yk-rail`), and the “talk to a specialist” sticky promo (commented out on the live page, so logged but not rebuilt).

Full inventory with quotes and file evidence: `_ref/NOTES.md`.

## Reuse in a Yozo page

1. Copy the partial you need from `components/`.
2. Put it where the section belongs.
3. Make sure the page loads `css/kit.css` and `js/kit.js` (defer) **once**.
4. Replace copy, figures, names and links. Nothing else.
5. Delete the blocks you don't use.

```html
<link rel="stylesheet" href="/assets/kit.css">
...
<script src="/assets/kit.js" defer></script>
```

Behaviours are opt-in by data attribute, so including `kit.js` does not animate blocks you didn't ship.

### Theming

All colour, type, radius, shadow and duration values live in `src/css/tokens.css`. Re-skin by editing the variables only — no component contains a hard-coded hex except illustrative mock data (brand letter tiles).

```css
:root {
  --blue: #0032f8;      /* primary action */
  --lime: #c8ff3d;      /* highlight / success */
  --magenta: #ff1fbf;   /* attention */
  --ink: #14131a;       /* text + 2px strokes */
  --r-lg: 30px;         /* card radius */
}
```

### Rules that keep it on-brand

- 2px ink strokes and hard offset shadows; **never** blurred drop shadows.
- One highlighter word per heading, lime by default.
- Poppins 800/900 for display, Lato 400/700 for body, Rajdhani 700 for labels.
- Buttons are pills, primary is blue, secondary is a white outline.
- Max one dark block and one lime band per page.

## Motion inventory

| Behaviour | Timing / easing | Where |
|---|---|---|
| Hero stagger | 70ms steps, 600ms `cubic-bezier(.22,1,.36,1)` | hero, mega cards |
| Wave draw-in | 2.4s dash offset, then 9s drift | hero |
| Marquee | 46s linear, pause on hover/focus | logo band |
| Feature crossfade | 450ms scale+fade, 8s autoplay | feature rail |
| Accordion height | 560ms grid-rows, 180ms icon rotate | FAQ, mobile tabs |
| Stat flip | 560ms background/transform | stat stack |
| Count-up | 1.1s cubic ease-out, once | stat stack |
| Rail snap | native scroll-snap + 300ms drag release | testimonials |
| Card lift | 160ms translate + shadow growth | buttons, tiles |
| Spotlight | pointer-tracked radial gradient | dark cards |

Everything collapses under `prefers-reduced-motion: reduce`: marquee stops, counts render final values, reveals start visible, smooth scroll becomes instant.

## Accessibility contract

- Landmarks (`header`, `main`, `nav`, `footer`), one `h1` per page, skip link.
- Tabs: `role=tablist/tab/tabpanel`, roving tabindex, Arrow/Home/End, autoplay pauses on hover and focus.
- Accordion: `aria-expanded` / `aria-controls`, panel as labelled region, arrow-key navigation.
- Mega menu: button + `aria-expanded` / `aria-controls`, Escape closes, focus returns.
- Drawer: focus trap, Escape closes, `body` scroll-locked.
- Carousel: labelled region, buttons disabled at bounds, dots are labelled buttons, keyboard scrolling.
- Forms: visible labels (or visually-hidden), `role=status` success message, native validation.
- Tightest contrast pair is ink on lime (13:1) and white on blue (8.4:1); muted text is #6f6c7a on white (5.2:1).

## QA

The build is checked in a real Chrome over CDP. With the dev server running and Chrome started headless on port 9222:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --remote-debugging-port=9222 --user-data-dir=/tmp/ykqa &
npm test          # 112 interaction, motion, filter, dialog, review, gallery, search and overflow assertions
node _ref/shot.mjs http://localhost:4173/index.html _ref/qa/check.png 1440 1000 2500 0 "#hero"
```

`_ref/test.mjs` covers mega-menu keyboard/Escape, search focus, tab roving, single-open accordion, billing toggle, newsletter validation, drawer trap and mobile overflow. Screenshots of every reviewed state live in `_ref/qa/` (git-ignored).

## Browser support

Evergreen Chrome, Safari, Firefox, Edge. Uses `:has()` for tab styling, `color-mix()`, `translate`/`rotate` properties, `grid-template-rows` animation and `IntersectionObserver`. IE is not supported. Without JS the page is fully readable; tabs show the first panel, accordions stay closed, marquees still move via CSS.

## Known gaps

- Product screens inside the tabs/hero are stylised mocks, not real Yozo app captures. Swap them when captures exist.
- Video posters in the testimonial rail are gradient cards; `data-video-card` toggles a playing state but there is no `<video>` wired. Add `data-src` + a `<video>` when real clips exist.
- Newsletter posts nowhere; it validates and shows the success state.
- Story metrics and template copy are illustrative. Published plans, ratings and platform stats are real — keep the footer source note if you change them.
- The mobile drawer nests one level only, matching the current nav depth.
- The hub's 18 tiles only have one real destination (Campaigns); the rest reuse it until their pages exist.
- Directory connections are per-page only (no persistence), and request/connect endpoints are stubbed.
- Tab panels move inside the active row on mobile, so the panel sits inside the tab button in the DOM. All mock content is non-interactive; if you add links inside a tab panel, verify them with a screen reader.
- The header/footer link to `demo-landing.html#…` from the docs; the demo rewrites those to hash-only at runtime.

## Provenance

Reference screenshots and the raw public HTML/CSS fetch used for study sit in `_ref/` (not shipped). Captured 10 Nov 2026 from `omnisend.com` home, pricing, features and templates. Omnisend's typefaces (Faktum, Inter) and photography are not redistributed; the kit uses open fonts and drawn visuals. Copy is original, written for Yozo. Layout structure is the borrowed part — that is the point of the exercise.

Not legal advice. Yozo trademarks and quotes belong to YOZO AI TECH – FZCO; Omnisend's layout is the borrowed part.
