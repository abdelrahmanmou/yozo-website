# 05 · Offer panel with live checklist

**Source pattern:** omnisend.com — “Save 35% / migrate in 5 days” panel
**File:** `components/promo.html`
**Modifiers:** stat-led, dark panel, checklist

## Why it works

A price argument without a pricing table. The number lands first, the checklist proves it, and the struck-through items make progress feel visible.

## Anatomy & behaviour

- Oversized stat with a small unit
- Two CTAs, one high-contrast
- Paper card offset against a dark field
- Checklist with two completed states

## Adapting it for Yozo

- Use one number you can defend in a footnote
- Keep the card slightly rotated (±2°)
- Never put more than four checklist rows

## Accessibility

- Strike-through is backed by colour and line
- Checklist is a real ul
- CTA contrast checked against the dark field

## Reuse

```html
<!-- paste promo.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#promo` · Isolated: `components/promo-preview.html`
