# Archetype — Search results + 404

**Routes:** /search/ · /404.html · **Files:** src/pages/search.html, src/pages/404.html

## Job

Recover the visitor who arrived without a path: either they typed something into the overlay or followed a dead link. Both surfaces exist to get them to a real page in one action.

## Structure

**Search:** breadcrumb, query headline with the term echoed, persistent search form, type tabs with live counts, result list with type chip, highlighted terms and the destination path, a zero-result state with four suggested queries, support band.

**404:** oversized 404, the failed path echoed back, the same search form prefilled sidebar, six quick routes, three “most wanted” pages, support link.

## Decisions

- Search is client-side over a generated JSON index. No backend, but real ranking rules: all query words must match title, description or keywords.
- Tabs filter by type and carry counts, so a visitor can see the other buckets even from inside a narrow one.
- The empty state suggests plausible queries rather than apologising, and always offers a human.
- 404 reuses the search field, not a decorative illustration, and echoes the broken path so the mistake is visible.
- Both pages are `noindex, follow`.

## Still missing for production

Real relevance ranking and stemming, synonym mapping, analytics on zero-result queries, a server-side 404 mapping (nginx `error_page`), and locale-aware indexing.
