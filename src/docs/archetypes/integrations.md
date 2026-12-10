# Archetype — Integrations directory

**Source:** omnisend.com/integration/ (search, categories, connect states)
**Route:** /integrations/ · **File:** src/pages/integrations.html

## Job

Let a buyer confirm their stack fits in under ten seconds, and give the ones who fail a route out. Browsing an ecosystem is a trust exercise, so the page has to be fast, honest about scopes and unfussy.

## Structure

1. Breadcrumb (Home / Integrations).
2. Hero with the count, two-way promise and median setup time.
3. Sticky tool bar: search field, live result count, nine category chips, A–Z rail (moved out of the sticky bar, unavailable letters disabled).
4. 4-up directory of 31 visible cards, each with mark, category, one-line, availability state and occasional Popular/New flag.
5. Empty state that names the query and routes to the request form.
6. Request card (tool + email) with a success state.
7. Three-question FAQ on scopes, retention and building your own.
8. CTA band.

## Decisions

- Search, category and letter are combinable, and all three persist in the URL (`?q=&cat=&letter=`) via `replaceState`.
- Letters disable themselves when the current query leaves them empty, so the rail never dead-ends.
- Cards are buttons that open a native `<dialog>` — free focus trap, Escape and backdrop dismissal — with scopes shown before connecting.
- Connecting toggles the card and dialog to a green “Connected” state and toasts; the state is per page, not persisted.
- The empty state is a route, not a shrug: it names the query and links to the request form.

## Still missing for production

Persistence of connections, a category landing view per vertical, real brand marks, and a real request endpoint. Scopes copy is illustrative.
