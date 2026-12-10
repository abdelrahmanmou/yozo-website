# 17 · Giant closer

**Source pattern:** omnisend.com — “Start free today” block
**File:** `components/closer.html`
**Modifiers:** display type, arrow circle

## Why it works

The last screen is one enormous link. No form, no feature list — just the action at 6rem with the risk reversal beside it.

## Anatomy & behaviour

- Huge two-line link with underline
- Arrow circle that shifts and recolours on hover
- Risk reversal + proof in the right column

## Adapting it for Yozo

- Make the whole lockup the link
- One destination only
- Keep the side copy under 25 words

## Accessibility

- The link text is the action
- Arrow is aria-hidden
- Underline persists, not colour-only

## Reuse

```html
<!-- paste closer.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#closer` · Isolated: `components/closer-preview.html`
