# Yozo Website

Design source of truth is **Figma** (for the Webflow build). This repo holds the reference static HTML/CSS/JS and assets (`dist/yozo-handoff/`).

## Pages

**English (`/`)**
- `/` — Landing
- `/features/campaigns.html` — Email campaigns
- `/integrations/` — Integrations
- `/templates/` — Templates
- `/stories/` — Stories (`/stories/more-cottons.html`, `/stories/zeperfume.html`)
- `/reviews/` — Reviews
- `/search/` — Search
- `/404.html` — 404

**Saudi Arabic RTL (`/ar/`)**
- `/ar/` — Landing
- `/ar/features/campaigns.html` — Email campaigns
- `/ar/integrations/` — Integrations
- `/ar/templates/` — Templates
- `/ar/stories/` — Stories (`/ar/stories/more-cottons.html`, `/ar/stories/zeperfume.html`)
- `/ar/reviews/` — Reviews
- `/ar/search/` — Search
- `/ar/404.html` — 404

## Current build

`dist/yozo-handoff/` is the up-to-date site (Dec 16, 2026): Inbox and WhatsApp & SMS pages, Zafran Arabic font, new stat cards, client logos, 13 integrations. It was edited directly, so `src/` and `node build.mjs` are behind it. Running the build would overwrite these changes, so treat `dist/yozo-handoff/` as the source.
