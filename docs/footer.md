# 18 · Footer with newsletter

**Source pattern:** omnisend.com — Global footer
**File:** `components/footer.html`
**Modifiers:** newsletter, 5 columns, ask-AI, legal

## Why it works

The footer is the second navigation for people who scrolled past the first. It also carries the newsletter, the AI-discovery row and the legal weight that keeps claims honest.

## Anatomy & behaviour

- Brand + pitch + newsletter card
- Five link columns
- Ask-an-AI row with four engines
- Numbered disclaimers
- Legal + social bar

## Adapting it for Yozo

- Newsletter needs a frequency promise
- Disclaimers numbered to match footnote markers
- Keep social to four networks

## Accessibility

- Labelled nav landmark
- Email field has a visible-adjacent label
- Success message announced with role=status

## Reuse

```html
<!-- paste footer.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
```

Live demo: `index.html#footer` · Isolated: `components/footer-preview.html`
