# 15 · FAQ accordion

**Source pattern:** omnisend.com — Pricing FAQ
**File:** `components/faq.html`
**Modifiers:** one open, grid-rows animation, deep links

## Why it works

Objection handling that costs one line when closed. Single-open keeps the page short; the open row turns lime so position is never ambiguous.

## Anatomy & behaviour

- Bordered rows, 20px padding
- Question button with rotating plus icon
- grid-template-rows 0fr → 1fr animation
- Open row gets lime background and a hard shadow

## Adapting it for Yozo

- Answer the real objection, not the polite one
- Six to eight questions maximum
- Deep-link each row with an id

## Accessibility

- Button with aria-expanded + aria-controls
- Panel is a labelled region
- Animation respects reduced motion

## Reuse

```html
<!-- paste faq.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#faq` · Isolated: `components/faq-preview.html`
