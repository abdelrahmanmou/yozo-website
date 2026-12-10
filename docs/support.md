# 13 · Support proof trio

**Source pattern:** omnisend.com — Award-winning support section
**File:** `components/support.html`
**Modifiers:** three promises, chat strip

## Why it works

Support is a switching objection. Three concrete promises — response time, coverage, credentials — plus a strip of real-looking threads answer it without a testimonial.

## Anatomy & behaviour

- Split header: claim left, three bordered promises right
- Circular line icons
- Three chat cards in a bordered strip
- Response-time tag per card

## Adapting it for Yozo

- Promise only what you staff
- Show channel and timestamp
- Keep promises to one line each

## Accessibility

- Icons aria-hidden, text carries meaning
- Strip is decorative but reads linearly
- Contrast on muted body copy checked

## Reuse

```html
<!-- paste support.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#support` · Isolated: `components/support-preview.html`
