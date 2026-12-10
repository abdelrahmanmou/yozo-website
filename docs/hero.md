# 03 · Hero with kinetic highlight

**Source pattern:** omnisend.com — Home hero
**File:** `components/hero.html`
**Modifiers:** stagger, drawn waves, device mock, proof row

## Why it works

Five words, one promise, two exits. The product is shown in the first viewport so the copy can stay short, and the highlighter does the emotional work a subhead usually carries.

## Anatomy & behaviour

- Eyebrow, 2-line headline, one highlight per page
- Primary + secondary CTA side by side
- Microcopy under the buttons (risk reversal)
- Avatar stack + star rating as proof
- Tilted phone with a looping conversation

## Adapting it for Yozo

- Highlight the outcome, never the noun
- Keep the phone above the fold on mobile
- One highlighter colour — lime here, cyan for alternate pages

## Accessibility

- Single h1, decorative waves aria-hidden
- Highlight keeps ink contrast above 7:1
- Both CTAs are 62px tall on touch

## Reuse

```html
<!-- paste hero.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#hero` · Isolated: `components/hero-preview.html`
