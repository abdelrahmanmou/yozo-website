# 12 · Price objection band

**Source pattern:** omnisend.com — “Why pay more for the same emails?”
**File:** `components/band.html`
**Modifiers:** full-bleed, lime, two CTAs

## Why it works

A full-bleed colour change interrupts the scroll exactly where price doubt peaks. The question in the headline is the one in the reader's head.

## Anatomy & behaviour

- Full-width lime field
- Question headline, one-line proof
- Compare + see pricing buttons
- Two rotated shapes bleeding off-canvas

## Adapting it for Yozo

- Use once per page
- Ask the objection verbatim
- Both CTAs land on real pricing surfaces

## Accessibility

- Ink on lime is 13:1
- Shapes are decorative and aria-hidden
- Buttons are ≥ 52px

## Reuse

```html
<!-- paste band.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#band` · Isolated: `components/band-preview.html`
