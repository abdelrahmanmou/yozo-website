# 16 · Plan comparison table

**Source pattern:** omnisend.com — Pricing plan table
**File:** `components/comparison.html`
**Modifiers:** billing toggle, highlight column, sticky first col

## Why it works

Three plans, one recommended. The middle column is inverted so the decision is half-made, and a billing toggle reframes price without a second page.

## Anatomy & behaviour

- Monthly/annual toggle updating every price
- Recommended column inverted + tinted rows
- Feature rows with yes/no marks
- Horizontal scroll on narrow screens

## Adapting it for Yozo

- Recommend exactly one column
- Annual saves 20%, stated on the toggle
- Keep exclusions visible — dashes, not blanks

## Accessibility

- Real table with th scope
- Toggle buttons use aria-pressed
- Caption for screen readers

## Reuse

```html
<!-- paste comparison.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#comparison` · Isolated: `components/comparison-preview.html`
