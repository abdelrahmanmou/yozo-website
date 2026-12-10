# 06 · Feature rail → mobile accordion

**Source pattern:** omnisend.com — “Same power. Smaller bill.” feature tabs
**File:** `components/tabs.html`
**Modifiers:** roving tabindex, autoplay, crossfade, accordion

## Why it works

Seven features fit in one screen-height instead of seven sections. The rail keeps titles scannable, the stage carries the proof, and on mobile the same data becomes an accordion — no duplicated markup.

## Anatomy & behaviour

- Vertical tablist, 42px icon, title, description on the active row
- Sticky proof stage with a 450ms crossfade
- 8s autoplay with a 3px progress bar, paused on hover/focus
- Arrow/Home/End keys, roving tabindex
- JS relocates the active panel into the row under 900px

## Adapting it for Yozo

- One verb per tab title
- Screenshots must be CSS-drawn, never baked
- Autoplay only when four or more tabs exist

## Accessibility

- role=tablist/tab/tabpanel with aria-selected
- Autoplay pauses on hover, focus and reduced motion
- Panel is focusable and labelled by its tab

## Reuse

```html
<!-- paste tabs.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#tabs` · Isolated: `components/tabs-preview.html`
