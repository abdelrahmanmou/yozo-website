# Archetype — Features hub

**Source:** omnisend.com/features/ (45 feature pages, grouped in a hub)
**Route:** /features/ · **File:** src/pages/features.html

## Job

Let a buyer self-select by the job they need done before they meet 45 detail pages. The hub is a router, not a brochure.

## Structure

1. Breadcrumb (Home / Features) — establishes depth.
2. Hero with a six-stage jump panel on the right, so the page is navigable without scrolling.
3. Sticky filter bar: All / Create / Send / Capture / Convert / Support / Measure, live count, empty state with reset.
4. Five grouped grids of tiles (19 features), 3-up, each tile a link with icon, title, one-line and arrow.
5. Fit matrix: six real situations × five surfaces, check marks are links.
6. Three-question FAQ.
7. Price band, footer.

## Decisions

- **Jobs, not product categories.** "Acquire" beats "Forms & popups" because it is how the buyer thinks.
- The filter is client-side and instant; it hides groups as well as tiles, and reports the visible count in a live region.
- The recommended next step is always a link, never a dead tile.
- All 18 tiles share one card; only Campaigns carries a "Page" tag because it is the only detail page built.

## Still missing for production

Per-feature icons should ship as a sprite, not inline paths ×18. Filters need URL state (`?stage=retain`) for shareability, and the matrix should collapse to a card stack under 700px rather than scroll sideways.
