/* ==========================================================================
   Yozo clean layer — scroll motion for demo-landing.html
   Yozo landing page interactions and animations:
     1. hero recedes (scale + fade) while the white sheet slides over it
     2. fade-up reveals, staggered with --d
     3. feature accordion pinned and driven by scroll position
     4. stat deck pinned; tilted cards fly in from below and stack
     5. gradient cards grow from 92% to 100% as they enter
   Runs after kit.js. Off entirely under prefers-reduced-motion: the CSS
   fallbacks (no .cl-js on body) show every block static and readable.
   ========================================================================== */

(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) return;

  const body = document.body;
  body.classList.add("cl-js");

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const desktop = window.matchMedia("(min-width: 901px)");

  /* header height → sticky offsets */
  const header = $(".yk-header");
  const setHead = () => body.style.setProperty("--cl-head", (header ? header.offsetHeight : 84) + "px");
  setHead();
  window.addEventListener("resize", setHead);

  /* ---------- 2. reveals ---------- */

  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
  );

  // give reused kit partials the same entrance without touching their markup
  $$(
    [
      ".cl-dark .yk-split__grid > *",
      ".cl-dark #testimonials .yk-head",
      ".cl-dark .yk-rail__item",
      ".cl-dark .yk-support .yk-head",
      ".cl-dark .yk-support__item",
      ".cl-dark .yk-mini",
      ".cl-warm .yk-arc__inner > *",
      ".cl-warm .yk-head",
      ".cl-warm .yk-faq__item",
      ".cl-warm .yk-compare",
      ".yk-closer__grid > *",
    ].join(","),
  ).forEach((el) => {
    if (el.classList.contains("cl-reveal")) return;
    const sibs = Array.from(el.parentElement.children).filter((c) => c.matches(el.tagName));
    el.classList.add("cl-reveal");
    if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", Math.min(sibs.indexOf(el), 6));
  });
  $$(".cl-reveal").forEach((el) => io.observe(el));

  /* ---------- scroll-linked pieces, one rAF loop ---------- */

  const jobs = [];

  /* 1. hero recedes under the sheet */
  const hero = $("[data-cl-hero]");
  const heroInner = $("[data-cl-hero-inner]");
  const heroVisual = $("[data-cl-parallax]");
  if (hero && heroInner) {
    jobs.push(() => {
      if (!desktop.matches) {
        heroInner.style.transform = heroInner.style.opacity = "";
        return;
      }
      const h = hero.offsetHeight;
      const t = clamp(window.scrollY / h);
      heroInner.style.transform = `translateY(${t * 60}px) scale(${1 - t * 0.06})`;
      heroInner.style.opacity = String(1 - t * 0.7);
      if (heroVisual) heroVisual.style.transform = `translateY(${t * -50}px)`;
    });
  }

  /* 3. feature accordion pinned to scroll */
  $$("[data-cl-scrolltabs]").forEach((sec) => {
    const root = $("[data-tabs]", sec);
    if (!root) return;
    const tabs = $$("[data-tab]", root);
    const n = tabs.length;
    sec.style.setProperty("--steps", n);
    root.setAttribute("data-cl-driven", "");
    let current = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    let syncing = false;

    const range = () => {
      const top = sec.getBoundingClientRect().top + window.scrollY;
      const travel = sec.offsetHeight - window.innerHeight;
      return { top, travel };
    };

    // a click scrolls to that step, so scroll and selection never disagree
    tabs.forEach((tab, i) =>
      tab.addEventListener("click", (e) => {
        if (syncing || !e.isTrusted || !desktop.matches) return;
        const { top, travel } = range();
        window.scrollTo({ top: top + ((i + 0.5) / n) * travel, behavior: "smooth" });
      }),
    );

    // centre the pinned panel in the space under the header
    const pinned = sec.firstElementChild;
    const centre = () => {
      const head = header ? header.offsetHeight : 84;
      const free = window.innerHeight - head;
      sec.style.setProperty("--cl-feat-top", Math.max(head + 16, head + (free - pinned.offsetHeight) / 2) + "px");
    };
    centre();
    window.addEventListener("resize", centre);

    jobs.push(() => {
      if (!desktop.matches) return;
      const { top, travel } = range();
      if (travel <= 0) return;
      const p = clamp((window.scrollY - top) / travel, 0, 0.9999);
      const idx = Math.floor(p * n);
      const local = p * n - idx;
      if (idx !== current) {
        current = idx;
        syncing = true;
        tabs[idx].click();
        syncing = false;
      }
      const item = tabs[idx].closest(".yk-feat__item");
      if (item) item.style.setProperty("--p", local.toFixed(3));
    });
  });

  /* 4. stat deck: cards fly in and stack */
  $$("[data-cl-stack]").forEach((sec) => {
    const cards = $$(".cl-card", sec);
    const n = cards.length;
    jobs.push(() => {
      const rect = sec.getBoundingClientRect();
      const travel = sec.offsetHeight - window.innerHeight;
      const p = clamp(-rect.top / Math.max(1, travel));
      const s = p * (n - 0.4); // 0 … n-0.4 : card i lands at s = i
      cards.forEach((card, i) => {
        const r = parseFloat(card.style.getPropertyValue("--r")) || 0;
        const enter = i === 0 ? 1 : ease(clamp(s - i + 1));
        const depth = clamp(s - i, 0, n); // how many cards sit on top of it
        const y = (1 - enter) * window.innerHeight * 0.9 - depth * 34;
        const x = (i % 2 ? 1 : -1) * 18 * (1 - depth * 0.15);
        const scale = 1 - depth * 0.06;
        const rot = r * (0.4 + 0.6 * enter);
        card.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${scale})`;
        card.style.zIndex = String(i + 1);
        card.style.filter = depth > 0 ? `brightness(${1 - Math.min(depth, 2) * 0.12})` : "";
      });
    });
  });

  /* 5. gradient cards grow in */
  $$("[data-cl-grow]").forEach((card) => {
    jobs.push(() => {
      const r = card.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = ease(clamp((vh - r.top) / (vh * 0.75)));
      card.style.transform = `scale(${0.92 + 0.08 * t})`;
      card.style.borderRadius = `${56 - 24 * t}px`;
    });
  });

  let ticking = false;
  const frame = () => {
    ticking = false;
    jobs.forEach((job) => job());
  };
  const request = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(frame);
  };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  frame();
})();

/* Hero A prompt box: "Try one" chips fill the prompt; submit opens Yozo app or scrolls to #start */
(() => {
  const input = document.querySelector("[data-cl-prompt]");
  document.querySelectorAll("[data-cl-try]").forEach((chip) =>
    chip.addEventListener("click", () => {
      if (!input) return;
      input.value = chip.dataset.clTry;
      input.focus();
    }),
  );
  document.querySelectorAll("[data-cl-prompt-form]").forEach((form) =>
    form.addEventListener("submit", (event) => {
      const action = form.getAttribute("action") || "";
      if (action.startsWith("http")) {
        event.preventDefault();
        const url = new URL(action);
        const q = input?.value?.trim();
        if (q) url.searchParams.set("prompt", q);
        window.open(url.toString(), "_blank", "noopener");
        return;
      }
      event.preventDefault();
      document.getElementById("start")?.scrollIntoView({ behavior: "smooth" });
    }),
  );
})();

/* "See Zena in action": open the Zena video in a modal; the links still point at the MP4 without JS */
(() => {
  const modal = document.querySelector("[data-zena-modal]");
  if (!modal || typeof modal.showModal !== "function") return;
  const video = modal.querySelector("video");
  const close = () => modal.close();
  document.querySelectorAll("[data-zena-open]").forEach((link) =>
    link.addEventListener("click", (event) => {
      event.preventDefault();
      modal.showModal();
      video.currentTime = 0;
      video.play().catch(() => {});
    }),
  );
  modal.querySelector("[data-zena-close]")?.addEventListener("click", close);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });
  modal.addEventListener("close", () => video.pause());
})();

/* real-app copies (.ya) start animating once they are on screen */
(() => {
  const apps = document.querySelectorAll(".ya");
  if (!apps.length) return;
  if (!("IntersectionObserver" in window)) return apps.forEach((a) => a.classList.add("ya-go"));
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("ya-go");
        io.unobserve(e.target);
      }),
    { threshold: 0.35 },
  );
  apps.forEach((a) => io.observe(a));
})();

/* ---------- doc round: word reveal + ask-AI copy ---------- */
(() => {
  const words = document.querySelectorAll("[data-cl-words]");
  words.forEach((el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.append(" "); return; }
            const s = document.createElement("span");
            s.className = "cl-w"; s.style.setProperty("--wi", i++); s.textContent = t;
            frag.append(s);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
      });
    };
    walk(el);
    if (!("IntersectionObserver" in window)) { el.classList.add("is-in"); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }), { threshold: 0.35 });
    io.observe(el);
  });

  let toast;
  document.querySelectorAll("[data-ask-copy]").forEach((a) => {
    a.addEventListener("click", () => {
      const text = a.getAttribute("data-ask-copy");
      const ar = document.documentElement.lang.startsWith("ar");
      const msg = ar ? "نسخنا السؤال، الصقه في Gemini" : "Prompt copied — paste it into Gemini";
      try { navigator.clipboard.writeText(text); } catch (e) {}
      if (!toast) { toast = document.createElement("div"); toast.className = "cl-toast"; toast.setAttribute("role", "status"); document.body.append(toast); }
      toast.textContent = msg; toast.classList.add("is-on");
      setTimeout(() => toast.classList.remove("is-on"), 3600);
    });
  });
})();

/* Links to a feature tab (#panel-forms, #panel-flows…): open that tab and scroll to it, also from other pages */
(() => {
  const go = (hash, smooth) => {
    if (!/^#panel-[\w-]+$/.test(hash || "")) return false;
    const tab = document.querySelector('[data-tab][aria-controls="' + hash.slice(1) + '"]');
    if (!tab) return false;
    const sec = tab.closest("[data-cl-scrolltabs]") || tab.closest("section");
    const tabs = [...sec.querySelectorAll("[data-tab]")];
    const i = tabs.indexOf(tab), n = tabs.length;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const travel = sec.offsetHeight - window.innerHeight;
    document.querySelectorAll("[data-mega-panel].is-open,[data-mega-trigger][aria-expanded='true']").forEach((el) => {
      el.classList.remove("is-open");
      if (el.hasAttribute("aria-expanded")) el.setAttribute("aria-expanded", "false");
    });
    if (travel > window.innerHeight * 0.5) {
      window.scrollTo({ top: top + ((i + 0.5) / n) * travel, behavior: smooth ? "smooth" : "auto" });
    } else {
      tab.click();
      const head = document.querySelector("[data-header]");
      window.scrollTo({ top: top - (head ? head.offsetHeight : 80), behavior: smooth ? "smooth" : "auto" });
    }
    return true;
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href*='#panel-']");
    if (!a) return;
    const u = new URL(a.getAttribute("href"), location.href);
    const same = u.pathname.replace(/index\.html$/, "") === location.pathname.replace(/index\.html$/, "");
    if (same && go(u.hash, true)) { e.preventDefault(); e.stopPropagation(); history.replaceState(null, "", u.hash); }
  }, true);
  window.addEventListener("hashchange", () => go(location.hash, true));
  if (location.hash.startsWith("#panel-")) {
    const run = () => setTimeout(() => go(location.hash, false), 300);
    if (document.readyState === "complete") run(); else window.addEventListener("load", run);
  }
})();
