# Yozo website

Static site in English (`/`) and Arabic (`/ar/`). Plain HTML, CSS and JS, with no build step.

Upload the site to any static host. To preview it locally:

    python3 -m http.server 8000

Then open http://localhost:8000

## Forms

The forms (book a demo, newsletter, integration request, customer story, agency partners) save to the
"Yozo website leads" Google Sheet, one tab per form. The connection is the URL in `js/config.js`.

After the site goes live, send a test from each form and check the sheet.

To use a different sheet, follow the setup steps at the top of `google-apps-script/Code.gs`.
That folder is only for setup and does not need to be uploaded with the site.

## Visitor tracking

Paste the IDs into `YOZO_TRACKING` in `js/config.js`. Tools without an ID do not load.
The code and the list of events are in `js/tracking.js`.

- The current yozo.ai already uses Google Tag Manager, Google Analytics, Google Ads, Meta Pixel,
  Microsoft Clarity, LinkedIn and Factors.ai, so reuse those IDs.
- If Tag Manager already loads the others, fill in only `googleTagManager`. Otherwise visits count twice.
- Google Ads and Factors.ai have no field here. Add them through Tag Manager.
- The site has no cookie banner. Add one first if your markets need consent before tracking.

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
