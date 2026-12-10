# 11 · Third-party rating row

**Source pattern:** omnisend.com — Store rating badges
**File:** `components/ratings.html`
**Modifiers:** small print, factual

## Why it works

Scores from platforms you do not control are harder to dismiss than your own claim. Kept small and factual, they close the proof section without shouting.

## Anatomy & behaviour

- Dashed rule above
- Three scores with source names
- Stars as text, not images

## Adapting it for Yozo

- Only list platforms with a public profile
- Update the numbers quarterly
- Link the score to the listing

## Accessibility

- Score and source in one readable string
- Stars duplicated with aria-label, not exposed three times

## Reuse

```html
<!-- paste ratings.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#ratings` · Isolated: `components/ratings-preview.html`
