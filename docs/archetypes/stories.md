# Archetype — Customer stories + reviews

**Source:** omnisend.com/resources/customers/ and /reviews-2/
**Routes:** /stories/ · /stories/:slug · /reviews/ · **Files:** src/pages/stories.html, story-template.html, story-detail.html, reviews.html

## Job

Convert a warm buyer with evidence at depth, and let a sceptic check the third-party record. Two surfaces, one evidence ladder: metric-led index → narrative detail → aggregated reviews.

## Structure

**Stories index:** breadcrumbs, hero with honest counts, sticky vertical filter with live count and empty state, one featured story with three metrics, six metric-led cards (photo, metric, outcome headline, vertical, duration), submit-your-story card, CTA.

**Story detail:** breadcrumbs, editorial hero with a results card pinned to three numbers, verified/scope chips, long-form body with a figure, a pull quote, what-they-run list, what-they'd-tell-you, two related cards, closer. The Full Slang page is hand-written; the other five are generated from `src/story-data.json`.

**Reviews:** breadcrumbs, aggregate score with distribution bars, sticky source list (G2 / Capterra / Trustpilot / Shopify), star filter, review cards with verified badges, helpful toggles, load-more, empty state, CTA.

## Decisions

- Numbers lead, adjectives follow. Every card carries a metric and a duration.
- Reviews are ordered by recency, and two three-star reviews are included deliberately — the page says "including the ones that sting".
- The detail page has no product screenshots; it is about the operator, so the imagery is the workshop, not the dashboard.
- Filtering reuses the hub pattern, with URL state on stories (`?vertical=`) and a capped load-more on reviews (4 at a time).
- Provider counts in the sidebar are static labels; the list itself filters.

## Still missing for production

Real photography and case-study interviews, video, paging on the index, persisted helpful votes, a review submission flow, and schema markup for `Review`/`Article`.
