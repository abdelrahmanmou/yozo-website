/* Loads the tracking tools that have an ID in js/config.js and sends them these events:

     generate_lead        demo form saved (Meta: Lead)
     newsletter_signup    newsletter form saved
     integration_request  integration form saved
     story_request        customer story form saved
     partner_request      agency partner form saved
     demo_open            a "Book a demo" button opened the form
     signup_click         click to https://yozo.ai/signup
     login_click          click to https://yozo.ai/login

   Events carry the page language and path only, never what people type in the forms. */
(() => {
  "use strict";
  const ids = window.YOZO_TRACKING || {};
  const id = (key) => String(ids[key] || "").trim();
  const load = (src) => {
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    document.head.append(script);
  };

  const gtm = id("googleTagManager");
  const ga = id("googleAnalytics");
  const meta = id("metaPixel");
  const clarityId = id("clarity");
  const linkedIn = id("linkedIn");

  if (gtm || ga) window.dataLayer = window.dataLayer || [];

  if (gtm) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    load("https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(gtm));
  }

  if (ga) {
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ga);
    load("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga));
  }

  if (meta && !window.fbq) {
    const fbq = (window.fbq = function () {
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    });
    window._fbq = window._fbq || fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    load("https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", meta);
    fbq("track", "PageView");
  }

  if (clarityId) {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    load("https://www.clarity.ms/tag/" + encodeURIComponent(clarityId));
  }

  if (linkedIn) {
    window._linkedin_partner_id = linkedIn;
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(linkedIn);
    window.lintrk = window.lintrk || function (a, b) { window.lintrk.q.push([a, b]); };
    window.lintrk.q = window.lintrk.q || [];
    load("https://snap.licdn.com/li.lms-analytics/insight.min.js");
  }

  const track = (name, metaEvent) => {
    const details = { site_language: document.documentElement.lang || "en", page_path: location.pathname };
    if (gtm) window.dataLayer.push({ event: name, ...details });
    if (ga) window.gtag("event", name, { ...details, send_to: ga });
    if (meta) window.fbq(metaEvent ? "track" : "trackCustom", metaEvent || name, details);
    if (clarityId) window.clarity("event", name);
  };

  // js/kit.js sends this after a form is saved
  const FORM_EVENTS = {
    demo: ["generate_lead", "Lead"],
    newsletter: ["newsletter_signup"],
    integration: ["integration_request"],
    story: ["story_request"],
    partner: ["partner_request"],
  };
  document.addEventListener("yozo:form-saved", (event) => {
    const found = FORM_EVENTS[event.detail];
    if (found) track(...found);
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a, button");
    if (!link) return;
    if (link.hasAttribute("data-demo-open")) track("demo_open");
    else if (link.href?.startsWith("https://yozo.ai/signup")) track("signup_click");
    else if (link.href?.startsWith("https://yozo.ai/login")) track("login_click");
  }, true);
})();
