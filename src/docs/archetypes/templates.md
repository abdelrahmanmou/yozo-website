# Archetype — Template gallery

**Source:** omnisend.com/templates/ (category jump bar, card grid, hover preview)
**Route:** /templates/ · **File:** src/pages/templates.html

## Job

Get a nervous first-time sender from "blank screen" to a structurally sound message. The gallery sells output, not features: you should be able to judge a template from the card and inspect it without leaving the page.

## Structure

1. Breadcrumb, hero with count, Meta-ready/editable/device chips, exit to the composer docs.
2. Sticky category jump bar with scrollspy (Welcome / Cart & recovery / Win-back & care / Opt-in & pages) plus a standing CTA.
3. Four category sections, each a masonry of preview cards. Cards vary in aspect ratio; hover (or focus) raises a Preview scrim.
4. Click opens a native `<dialog>` lightbox with a Phone/Desktop device toggle, tone and Meta-category metadata, “Use this template” and “Copy the copy”.
5. Closing block: “every template is a starting point”, then the CTA band.

## Decisions

- Cards are the preview: no duplicate mock library. Opening clones the card's frame into the dialog, stripped of the hover scrim.
- The device toggle is the point of the lightbox — it exposes line-length problems before Meta does. Desktop centres the thread at 520px rather than stretching it.
- Metadata states tone and Meta category, because those are the two things a template can get rejected for.
- Jump bar filters nothing; categories are real sections, so the bar navigates rather than hides. Scrollspy doubles as progress.
- Empty state is unnecessary while every section has templates; the composer card is the exit.

## Still missing for production

Real template assets and a live "use" handoff, per-template Meta approval status, a search field for 100+ templates, pagination per category, and saved/favourited state.
