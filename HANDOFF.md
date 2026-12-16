# Yozo Website — Developer Handoff (English + Saudi Arabic RTL)

Production-ready static bundle for the bilingual **Yozo** website:
- **English (`/`)**: Landing A (dark prompt-first hero) + all inner pages
- **Saudi Arabic RTL (`/ar/`)**: Full RTL Saudi Arabic version built from `Yozo Saudi website (1).md` with matching design tokens (`#101116`, `#F6F3EF`, `#E0FF26`), real wordmark, official platform/channel SVGs, animated Yozo app copies, and Zena video modal
- **Pricing removed globally**: All pricing tables (`#comparison`), pricing bands (`#pricing`), currency figures (`$50`/`$150`/`$500`, `188`/`563`/`1,875 ر.س`), pricing FAQs, and `"Start for $50"` CTAs have been removed from both English and Arabic. Primary CTAs are now **Try Yozo / جرّب يوزو** and **Book a demo / احجز عرض مجاني**.

---

## 1. Quick Start & Build

### Preview the clean handoff bundle locally
```bash
npx serve dist/yozo-handoff -l 4173
# English: http://localhost:4173/
# Arabic:  http://localhost:4173/ar/
```

### Rebuild from source (`src/`)
```bash
node build.mjs
```
- Zero npm build dependencies (pure Node.js ES modules, Node 18+).
- `dist/yozo-handoff/` is completely self-contained and excludes all reference files, Section Lab files, and legacy redirects. Upload `dist/yozo-handoff/` directly to any static host (Vercel, Cloudflare Pages, Netlify, S3/CloudFront).

---

## 2. Site Map (`dist/yozo-handoff/`)

| English Route | Saudi Arabic RTL Route | Purpose |
|---|---|---|
| `/` (`index.html`) | `/ar/` (`ar/index.html`) | Main Landing (Hero A · prompt-first) |
| `/features/campaigns.html` | `/ar/features/campaigns.html` | Email campaigns deep dive + animated app copies |
| `/features/whatsapp-sms.html` | `/ar/features/whatsapp-sms.html` | WhatsApp & SMS feature page |
| `/features/inbox.html` | `/ar/features/inbox.html` | Unified inbox feature page |
| `/integrations/` | `/ar/integrations/` | 13 integrations (stores, channels, CRMs, AI · MCP) + search/filter/modal + request form |
| `/templates/` | `/ar/templates/` | 19 real Yozo library templates (12 campaigns + 7 automated flows) |
| `/stories/` | `/ar/stories/` | Customer stories + 13-brand wall |
| `/stories/peach-mint.html` | `/ar/stories/peach-mint.html` | Full Peach & Mint case study |
| `/stories/full-slang.html` | `/ar/stories/full-slang.html` | Full Slang customer story |
| `/stories/smarty-snacks.html` | `/ar/stories/smarty-snacks.html` | Smarty Snacks customer story |
| `/reviews/` | `/ar/reviews/` | 5.0/5 from 54 Shopify App Store reviews + excerpts |
| `/search/` | `/ar/search/` | Client-side instant search (`search-index.json` & `/ar/search-index.json`) |
| `/404.html` | `/ar/404.html` | Branded 404 error page |

### Assets & Styles
- `css/kit.css` — Base layout and component primitives
- `css/clean.css` — Yozo brand theme (`#101116`, `#F6F3EF`, `#E0FF26`), scroll motion, animated app copies (`.ya`), demo modal, Saudi landing sections
- `css/rtl.css` — Loaded on `/ar/` pages only; sets the Arabic font (`Zafran Arabic`, self-hosted, licensed; IBM Plex Sans Arabic fallback), disables broken Arabic `letter-spacing`, flips directional SVGs, drawer slide direction, progress bars, and RTL carousel mechanics
- `js/kit.js` — Navigation mega-menu, mobile drawer, search overlay, search page engine (bilingual), accordions, RTL-aware carousel rail, integration filters/dialog, Book-a-Demo modal
- `js/clean.js` — Scroll-linked hero recede, pinned 7-tab feature accordion, stacked stat deck, growing gradient cards, Hero A prompt chips/submit, Zena video modal
- `assets/fonts/` — Self-hosted `IBM Plex Mono`, `Lato`, `Poppins`, `Rajdhani` and `Zafran-{regular,bold,black}.woff2` for Arabic text. Arabic stat-card numbers use `Alexandria` 900 from Google Fonts.
- `assets/img/` — `yozo-wordmark.svg`, `favicon.svg`, `og-features.svg`, `shopify-plus.png`
- `assets/img/clients/` — client logos for the logo marquee and the review cards
- `l/` — the 19 template preview images used on `/templates/`
- `assets/video/` — `zena.mp4` (27s), `zena-poster.jpg`

---

## 3. Links, CTAs & Form Endpoints to Wire Before Production Launch

All links across EN and AR have been audited and verified to resolve cleanly with zero broken `#` placeholders. Before going live, wire the following interactive endpoints:

1. **Try Yozo / Log in CTAs**
   - Currently point to `https://yozo.ai/app/home`.
   - Hero A prompt form (`[data-cl-prompt-form]` in `js/clean.js`) opens `https://yozo.ai/app/home?prompt=<encoded-prompt>` in a new tab. Confirm that `/app/home` accepts `?prompt=` (or change the query param name in `js/clean.js`).
2. **Book a Demo Modal (`[data-demo-form]`)**
   - Triggered by every `"Book a demo"` / `"احجز عرض مجاني"` / `"خلّ فريقنا ينقلك"` CTA (`[data-demo-open]`).
   - Currently handles client-side validation and displays a confirmation state in `js/kit.js`.
   - **Developer action**: set the leads endpoint (see "Demo request form → leads sheet" below), or swap `[data-demo-open]` to open a Calendly/Cal.com link.
3. **Newsletter Form (`[data-newsletter-form]`)**
   - Currently shows client-side confirmation in `js/kit.js`.
   - **Developer action**: Wire `submit` in `js/kit.js` to your newsletter subscription endpoint.
4. **Integration Request & Story Submission Forms (`[data-request-form]`)**
   - Used on `/integrations/#request` (custom platform requests) and `/stories/`.
   - **Developer action**: Wire `submit` in `js/kit.js` to your backend endpoint.
5. **Template Preview Images**
   - Bundled locally in `l/` (no external image host).
6. **404 Routing**
   - Configure your web server / CDN to serve `/404.html` for missing English routes and `/ar/404.html` for missing `/ar/*` routes.

---

## 4. Content & Assets Checklist (`[NEEDS DATA]` Items from Saudi Copy Doc)

All raw `[NEEDS DATA]` tags were stripped from the rendered HTML so nothing unfinished leaks into the UI. Review and replace these items with your marketing/product team before Saudi launch:

- [ ] **Arabic Zena demo video & poster**: `/ar/index.html` currently uses the English 27s `/assets/video/zena.mp4` + `zena-poster.jpg`. Replace with an Arabic Zena demo video & poster once recorded, and confirm live Arabic Zena support across Website, WhatsApp, Instagram, and Messenger.
- [ ] **Saudi merchant logos & case study**: The Arabic marquee currently displays Yozo's 13 verified global brands and the 3 verified Shopify testimonials (`Full Slang`, `Smarty Snacks`, `Peach & Mint`). Add verified Saudi merchant logos, merchant countries/sectors, and a dedicated Saudi case study once approved by customers.
- [ ] **Peach & Mint campaign metrics**: On `/stories/peach-mint.html`, the 3 dashed result cards (`[Emails sent]`, `[Open rate]`, `[Revenue from campaigns]`) still require real figures pulled from Yozo reporting with Peach & Mint's approval. (The Arabic version displays Yozo's verified platform-wide totals `9M+`, `30%+`, `5.0/5` in the meantime.)
- [ ] **Arabic support hours**: Confirm official Saudi support hours (KSA time) to display in the Support section (`src/ar/partials/support.html`).
- [ ] **PDPL / Data Residency**: Once legal signs off on Saudi PDPL / data residency language, add a dedicated `/ar/security-pdpl.html` page and link it in the FAQ & footer.
- [ ] **Official platform logo compliance**: Salla, Shopify, WooCommerce, WhatsApp, Instagram, and Messenger SVGs are bundled in `src/logos.json` (Simple Icons CC0). Optionally do a final brand-guideline review with Salla/Meta/Shopify.

---

## 5. Phase 2 Backlog (Dedicated SEO Pages Referenced in Saudi Doc)

The original Saudi content brief referenced additional dedicated SEO landing pages that do not exist yet. Instead of shipping dead links, all navigation and footer links currently route cleanly to existing live pages/sections (`/ar/integrations/`, `/ar/#campaigns`, `/ar/features/campaigns.html`, `/ar/#migration`, `/ar/#start`).

Build these in Phase 2 when SEO copy is finalized:
- `/ar/salla.html`, `/ar/shopify.html`, `/ar/woocommerce.html`
- `/ar/abandoned-cart.html`, `/ar/whatsapp-campaigns.html`, `/ar/zena.html`
- `/ar/alternatives-klaviyo.html`, `/ar/migration.html`, `/ar/seasons-2027.html`
- `/ar/security-pdpl.html`, `/ar/blog.html`

## Demo request form → leads sheet (added Dec 15)
Every "Book a free demo" button opens the same form: store URL, platform, email, phone and role
(Media buyer / Founder / In-house marketing). On submit, `js/kit.js` posts the answers as JSON
(plus page, language and timestamp) to the URL in `<meta name="yozo-leads-endpoint" content="…">`
(or `window.YOZO_LEADS_ENDPOINT`). Nothing is sent until that endpoint exists.
Suggested setup: a Google Sheet with columns submitted_at, store, platform, email, phone, role, page, lang,
and an Apps Script web app (`doPost(e)` → `JSON.parse(e.postData.contents)` → `appendRow`), deployed
"Anyone" and pasted into the meta tag on every page. The sheet downloads as .xlsx at any time.
