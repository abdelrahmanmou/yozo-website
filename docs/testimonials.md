# 10 · Testimonial / video rail

**Source pattern:** omnisend.com — “Trusted, tested, talked about” slider
**File:** `components/testimonials.html`
**Modifiers:** drag, snap, arrows, dots, video cards

## Why it works

Social proof at a glance, with enough friction to feel browsed rather than dumped. Quotes alternate with video posters so the eye changes register every two cards.

## Anatomy & behaviour

- Scroll-snap viewport with pointer drag
- Arrow buttons disabled at each end
- Dots generated from card count
- Video cards with play state and scan overlay
- Third-party rating row underneath

## Adapting it for Yozo

- Mix quote and video 2:1
- Use real names and roles
- Cap at eight cards before paginating

## Accessibility

- aria-roledescription=carousel, labelled region
- Arrow keys scroll, arrows have labels
- Video play buttons state the person's name

## Reuse

```html
<!-- paste testimonials.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#testimonials` · Isolated: `components/testimonials-preview.html`
