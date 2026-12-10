# 01 · Announcement bar

**Source pattern:** omnisend.com — Top notification, home page
**File:** `components/announce.html`
**Modifiers:** dismissible, localStorage, layout-aware

## Why it works

One line at the very top sets the agenda before the logo loads. Omnisend reserves it for launches and keeps the exit obvious, so it reads as news rather than an ad.

## Anatomy & behaviour

- 44px lime strip with a black NEW tag
- One inline link, one idea
- 30px close control, remembered per browser
- Collapses the header offset when dismissed

## Adapting it for Yozo

- Run one at a time and tie it to a dated launch
- Keep it under 90 characters on mobile
- Pair with a real destination — no dead # links

## Accessibility

- Labelled region, not a div soup
- Close button has a spoken label
- 4.7:1 contrast for ink on lime

## Reuse

```html
<!-- paste announce.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#announce` · Isolated: `components/announce-preview.html`
