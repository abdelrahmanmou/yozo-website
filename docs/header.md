# 02 · Sticky header + mega menu

**Source pattern:** omnisend.com — Primary navigation, all pages
**File:** `components/header.html`
**Modifiers:** sticky, hover intent, keyboard, mobile panes

## Why it works

It hides product depth behind a familiar word. Hover intent opens a full-width sheet of linked cards, a rolling AI stack and a standing CTA — so the top nav can stay five items long.

## Anatomy & behaviour

- Utility row (help, search, log in) above a 76px nav
- 120ms hover intent so pass-through doesn't flash panels
- Four-column panel: three link sets, one dark feature slab
- Mobile: full-screen two-pane drawer with Back, Escape and focus return

## Adapting it for Yozo

- Cap at three columns; the fourth is the CTA
- Use the rolling stack only for AI capabilities
- Keep 'Start free' visible at every breakpoint

## Accessibility

- Trigger is a button with aria-expanded + aria-controls
- Arrow keys move between top-level items, Escape closes
- Focus restores to the trigger; drawer traps focus

## Reuse

```html
<!-- paste header.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#header` · Isolated: `components/header-preview.html`
