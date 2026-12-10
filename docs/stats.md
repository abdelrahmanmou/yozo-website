# 08 · Scroll-driven stat stack

**Source pattern:** omnisend.com — “Omnisend in numbers” block
**File:** `components/stats.html`
**Modifiers:** sticky, IntersectionObserver, count-up

## Why it works

The heading pins while numbers pass it, so each claim gets the full width of attention. The card that crosses the reading line flips to lime — the page appears to react to the scroll.

## Anatomy & behaviour

- Sticky left column with heading and method note
- Four stacked stat cards, right
- IntersectionObserver flips the card nearest the middle
- Values count up once from zero

## Adapting it for Yozo

- Every number needs a footnote
- One live accent colour only
- Never fake the count-up on numbers under 10

## Accessibility

- Final value is the text content, so it is readable unanimated
- Reduced motion renders final values immediately
- Method note uses plain language

## Reuse

```html
<!-- paste stats.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#stats` · Isolated: `components/stats-preview.html`
