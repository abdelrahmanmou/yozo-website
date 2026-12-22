# Yozo website

## IDs to add

Paste these into `YOZO_TRACKING` in `js/config.js`. A tool with no ID does not load.

| Tool | Field in `js/config.js` | Format | Status |
| --- | --- | --- | --- |
| Google Tag Manager | `googleTagManager` | `GTM-XXXXXXX` | To add |
| Google Analytics 4 | `googleAnalytics` | `G-XXXXXXXXXX` | To add |
| Meta Pixel | `metaPixel` | Numbers only | To add |
| Microsoft Clarity | `clarity` | Clarity project ID | To add |
| LinkedIn Insight Tag | `linkedIn` | Partner ID, numbers only | To add |

Add these inside Google Tag Manager. They have no field in the code:

| Tool | What is needed | Status |
| --- | --- | --- |
| Google Ads | Conversion ID (`AW-XXXXXXXXX`) and conversion label | To add |
| Factors.ai | The tracking script or token from the Factors.ai account | To add |

- The current yozo.ai already uses all of these tools, so reuse the same IDs.
- If Tag Manager already loads the others, fill in only `googleTagManager`. Otherwise visits count twice.
- The site has no cookie banner. Add one first if your markets need consent before tracking.
- The events are listed at the top of `js/tracking.js`.

## Forms

| Setting | Where | Status |
| --- | --- | --- |
| Google Apps Script URL | `YOZO_LEADS_ENDPOINT` in `js/config.js` | Already added |
| Email that gets demo request alerts | `NOTIFY_EMAIL` in `google-apps-script/Code.gs` | Optional, empty |

All forms save to the "Yozo website leads" Google Sheet, one tab per form. To use a different sheet or
turn on the alerts, follow the steps at the top of `google-apps-script/Code.gs`.

## API keys

None. The site does not use any secret API key. Everything in `js/config.js` is visible to visitors, so never
put a secret key there.

## Link previews and icons

- `assets/img/share-en.png` and `share-ar.png` show when a page is shared. Their addresses in each
  page must be full URLs and use `https://yozo.ai/`. If the site goes live elsewhere, replace that
  address in the `canonical`, `alternate` and `og:` tags of every page, in the `ld+json` block on both
  homepages, and in `sitemap.xml`.
- Icons: `favicon.ico`, `assets/img/favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`
  and `site.webmanifest`. Keep `favicon.ico` in the site's top folder.

## Yozo MCP page

`mcp/` and `ar/mcp/`, with their own `css/mcp.css` and `js/mcp.js`. The flows panel is the homepage's
feature panel, so these two pages also load `js/clean.js`. Page pictures are in `mcp/img/`. The email examples are standalone
HTML emails in `mcp/emails/`, shown on the page in frames. If the server sends `X-Frame-Options` or
`frame-ancestors`, allow frames from the same site.

## Links to the Yozo app

- Log in: https://yozo.ai/login
- Try Yozo, Start free and all template buttons: https://yozo.ai/signup
- Book a demo: opens the popup form
