/* Website settings.
   The forms save to a Google Sheet through this Google Apps Script web app.
   To use a different sheet, follow the steps in google-apps-script/Code.gs and paste the new URL here. */
window.YOZO_LEADS_ENDPOINT = "https://script.google.com/macros/s/AKfycbzPyVfvJsO5O7Ywj3W4aPvxZH2UUJJ_6XHF1By_cfOJGqXURIIyA-SnEaf2nLgpppdhew/exec";

/* Visitor tracking. Paste an ID to turn that tool on; empty ones load nothing.
   If Google Tag Manager already loads the other tools, fill in only googleTagManager,
   otherwise every visit is counted twice. */
window.YOZO_TRACKING = {
  googleTagManager: "", // GTM-XXXXXXX
  googleAnalytics: "",  // G-XXXXXXXXXX
  metaPixel: "",        // numbers only
  clarity: "",          // Microsoft Clarity project ID
  linkedIn: "",         // LinkedIn partner ID, numbers only
};
