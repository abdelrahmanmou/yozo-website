# Yozo Website (EN + Saudi Arabic RTL)

Bilingual static website for Yozo — English (`/`) and Saudi Arabic RTL (`/ar/`).

## Pages

### English (`/`)
- `/` — Landing page (`index.html`)
- `/features/campaigns.html` — Email campaigns & AI studio
- `/integrations/` — Integrations directory
- `/templates/` — Email & flow templates gallery
- `/stories/` — Customer stories
- `/stories/peach-mint.html` — Case study: Peach & Mint
- `/stories/full-slang.html` — Customer story: Full Slang
- `/stories/smarty-snacks.html` — Customer story: Smarty Snacks
- `/reviews/` — Customer reviews
- `/search/` — Site search
- `/404.html` — 404 page

### Saudi Arabic RTL (`/ar/`)
- `/ar/` — Landing page (`ar/index.html`)
- `/ar/features/campaigns.html` — حملات البريد الإلكتروني والذكاء الاصطناعي
- `/ar/integrations/` — التكاملات
- `/ar/templates/` — مكتبة القوالب
- `/ar/stories/` — قصص العملاء
- `/ar/stories/peach-mint.html` — دراسة حالة: Peach & Mint
- `/ar/stories/full-slang.html` — قصة عميل: Full Slang
- `/ar/stories/smarty-snacks.html` — قصة عميل: Smarty Snacks
- `/ar/reviews/` — تقييمات العملاء
- `/ar/search/` — البحث
- `/ar/404.html` — صفحة 404

## Build & Handoff

- Production handoff bundle: `dist/yozo-handoff/` (see `HANDOFF.md`)
- Rebuild from `src/`:
  ```bash
  node build.mjs
  ```
