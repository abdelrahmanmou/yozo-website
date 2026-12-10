# 20 · Cursor spotlight

**Source pattern:** omnisend.com — Hover emphasis (extended)
**File:** `components/spotlight.html`
**Modifiers:** pointermove, custom properties, isolated

## Why it works

A soft radial light tracks the pointer across a dark card. It costs one listener and makes a static panel feel alive without a single loop animation.

## Anatomy & behaviour

- Radial gradient on ::before
- --mx/--my written on pointermove
- Clamped to the card bounds, removed on leave
- Dark field so the light reads

## Adapting it for Yozo

- Use on one dark block per page
- Radius 220px, 28% opacity maximum
- Skip on touch via pointer: fine

## Accessibility

- No motion when reduced motion is set
- Content contrast unaffected
- Pointer-only, so no focus trap

## Reuse

```html
<!-- paste spotlight.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#spotlight` · Isolated: `components/spotlight-preview.html`
