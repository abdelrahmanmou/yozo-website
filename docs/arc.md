# 14 · Integration arc

**Source pattern:** omnisend.com — 335+ integrations cluster
**File:** `components/arc.html`
**Modifiers:** size hierarchy, hover lift, dark field

## Why it works

Instead of 335 logos, eleven tiles arranged on an arc imply the long tail. Size carries hierarchy and the hover lift makes the wall feel touchable.

## Anatomy & behaviour

- Eleven tiles, 44–112px, lifted on a curve
- Brand colour per tile via a custom property
- Centre tile largest and darkest
- Single CTA and a plain-language sync note

## Adapting it for Yozo

- Keep 9–11 tiles, never full logos
- Curve the lift, never the row
- Hover lift 8px + 3° rotate maximum

## Accessibility

- Tiles are decorative, the count is in text
- Hover states also apply on focus
- Row wraps to a grid on mobile

## Reuse

```html
<!-- paste arc.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#arc` · Isolated: `components/arc-preview.html`
