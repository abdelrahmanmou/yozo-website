# 04 · Platform trust strip

**Source pattern:** omnisend.com — Under-hero platform logos
**File:** `components/strip.html`
**Modifiers:** adjacency, six marks

## Why it works

Borrowed credibility directly under the hero. Seeing Shopify next to the promise removes the first objection — “will this even work with my store?” — before it is spoken.

## Anatomy & behaviour

- Centred row of bordered pills
- One letter-mark per platform, no logo files
- Caption confirming a one-click install

## Adapting it for Yozo

- Six marks maximum
- Only list platforms with a real app listing
- Keep pill height at 40px+ for touch

## Accessibility

- Real links, each with an accessible name
- Marks are decorative text, not image-only

## Reuse

```html
<!-- paste strip.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#strip` · Isolated: `components/strip-preview.html`
