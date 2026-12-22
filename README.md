# Yozo website

Static site in English (`/`) and Arabic (`/ar/`). Plain HTML, CSS and JS, with no build step.

Upload the site to any static host. To preview it locally:

    python3 -m http.server 8000

Then open http://localhost:8000

## Forms

The forms (book a demo, newsletter, integration request, customer story) save to the
"Yozo website leads" Google Sheet, one tab per form. The connection is the URL in `js/config.js`.

After the site goes live, send a test from each form and check the sheet.

To use a different sheet, follow the setup steps at the top of `google-apps-script/Code.gs`.
That folder is only for setup and does not need to be uploaded with the site.

## Links to the Yozo app

- Log in: https://yozo.ai/login
- Try Yozo, Start free and all template buttons: https://yozo.ai/signup
- Book a demo: opens the popup form
