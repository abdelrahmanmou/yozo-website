# 19 · Scroll progress + back to top

**Source pattern:** omnisend.com — Reading-position affordance
**File:** `components/progress.html`
**Modifiers:** scroll-linked, back to top, throttled

## Why it works

A 3px bar tells the reader where they are in a long page and doubles as a promise that more exists. The back-to-top pill appears only after one viewport.

## Anatomy & behaviour

- Fixed 3px bar, width = scroll fraction
- rAF-throttled scroll listener
- Back-to-top pill after 600px
- Pill is a real anchor to #top

## Adapting it for Yozo

- One bar per page, top edge only
- Never animate the width with a transition
- Pill appears after 600px, not on load

## Accessibility

- Bar is aria-hidden (decorative)
- Pill has an accessible name
- Anchor works without JS

## Reuse

```html
<!-- paste progress.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#progress` · Isolated: `components/progress-preview.html`
