# 09 · Split proof block with player

**Source pattern:** omnisend.com — Migration split block (lazy video)
**File:** `components/split.html`
**Modifiers:** 16:11 frame, lazy play, play/pause, checklist

## Why it works

A loop of the thing working beats a paragraph about the thing working. The frame autoplays muted on entry and gives control back with a real play/pause button.

## Anatomy & behaviour

- 16:11 bordered frame with a CSS scene
- Play/pause toggle with aria-pressed
- 24s progress track and duration
- Three proof points, 420px measure
- Media flips to the top on mobile

## Adapting it for Yozo

- Show the moment of value, not a dashboard tour
- Muted, looped, under 30s
- Never autoplay before the block is in view

## Accessibility

- Toggle exposes playback state
- Pausing is one click and keyboard reachable
- Scene has a text alternative in the adjacent copy

## Reuse

```html
<!-- paste split.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#split` · Isolated: `components/split-preview.html`
