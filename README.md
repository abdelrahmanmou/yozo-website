# Yozo website

Static site in English (`/`) and Arabic (`/ar/`). Plain HTML, CSS and JS, with no build step.

Upload the site to any static host. To preview it locally:

    python3 -m http.server 8000

Then open http://localhost:8000

## Before launch: connect the forms

The forms (book a demo, newsletter, integration request, customer story) save to a Google Sheet.
**They show an error until this is done:**

1. Follow the setup steps at the top of `google-apps-script/Code.gs`.
2. Paste the web app URL into `js/config.js`.
3. Send a test from each form and check the sheet.

`google-apps-script/` is only for setup and does not need to be uploaded with the site.

## Links to the Yozo app

- Log in: https://yozo.ai/login
- Try Yozo, Start free and all template buttons: https://yozo.ai/signup
- Book a demo: opens the popup form
