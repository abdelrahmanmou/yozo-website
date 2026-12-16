# Yozo Website

Design source of truth is **Figma** (for the Webflow build). This repo holds the reference static HTML/CSS/JS and assets (`dist/yozo-handoff/`).

## Pages

**English (`/`)**
- `/` — Landing
- `/features/campaigns.html` — Email campaigns
- `/integrations/` — Integrations
- `/templates/` — Templates
- `/stories/` — Stories (`/stories/peach-mint.html`, `/stories/full-slang.html`, `/stories/smarty-snacks.html`)
- `/reviews/` — Reviews
- `/search/` — Search
- `/404.html` — 404

**Saudi Arabic RTL (`/ar/`)**
- `/ar/` — Landing
- `/ar/features/campaigns.html` — Email campaigns
- `/ar/integrations/` — Integrations
- `/ar/templates/` — Templates
- `/ar/stories/` — Stories (`/ar/stories/peach-mint.html`, `/ar/stories/full-slang.html`, `/ar/stories/smarty-snacks.html`)
- `/ar/reviews/` — Reviews
- `/ar/search/` — Search
- `/ar/404.html` — 404

## Current build

`dist/yozo-handoff/` is the up-to-date site (Dec 16, 2026): Inbox and WhatsApp & SMS pages, Zafran Arabic font, new stat cards, client logos, 13 integrations. It was edited directly, so `src/` and `node build.mjs` are behind it. Running the build would overwrite these changes, so treat `dist/yozo-handoff/` as the source.
