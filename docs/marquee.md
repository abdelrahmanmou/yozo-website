# 07 · Client logo marquee

**Source pattern:** omnisend.com — Customer logo slider
**File:** `components/marquee.html`
**Modifiers:** infinite, pause on hover, mask

## Why it works

Momentum reads as scale. A moving band of names is more convincing than a static grid, and the edge mask keeps it from looking cropped.

## Anatomy & behaviour

- Duplicated track, translated -50% for a seamless loop
- 46s linear, pauses on hover and focus
- Edge mask instead of hard cuts
- Card per brand: mark, name, category

## Adapting it for Yozo

- Duplicate exactly one set — never loop with JS
- Pause on hover is mandatory
- Keep the card copy to a name and a category

## Accessibility

- Duplicate set is aria-hidden
- Animation stops under reduced motion
- Focus pause so keyboard users can read

## Reuse

```html
<!-- paste marquee.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#marquee` · Isolated: `components/marquee-preview.html`
