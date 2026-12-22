/* ==========================================================================
   Yozo Landing Kit — behaviour
   Vanilla, guarded, no dependencies. Every block is opt-in by data attribute
   so partials can be dropped into a page without pulling in the rest.
   ========================================================================== */

(() => {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isAr = document.documentElement.lang?.startsWith("ar");
  const isRtl = document.documentElement.dir === "rtl";
  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

  /* ---------- toast ---------- */

  let toastTimer;
  function toast(message) {
    let el = $(".yk-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "yk-toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-on"), 2200);
  }

  /* ---------- announcement ---------- */

  const announce = $("[data-announce]");
  if (announce) {
    const key = "yk-announce-dismissed";
    if (localStorage.getItem(key) === "1") announce.hidden = true;
    $("[data-announce-close]", announce)?.addEventListener("click", () => {
      announce.hidden = true;
      localStorage.setItem(key, "1");
    });
  }

  /* ---------- header shadow ---------- */

  const header = $("[data-header]");
  if (header) {
    const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- mega menu ---------- */

  const megaTriggers = $$("[data-mega-trigger]");
  let megaTimer;
  let lastTrigger = null;

  function closeMega(returnFocus = false) {
    megaTriggers.forEach((trigger) => {
      const panel = document.getElementById(trigger.getAttribute("aria-controls"));
      trigger.setAttribute("aria-expanded", "false");
      panel?.classList.remove("is-open");
    });
    if (returnFocus && lastTrigger) lastTrigger.focus();
  }

  function openMega(trigger) {
    clearTimeout(megaTimer);
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    if (!panel) return;
    megaTriggers.forEach((other) => {
      if (other === trigger) return;
      other.setAttribute("aria-expanded", "false");
      document.getElementById(other.getAttribute("aria-controls"))?.classList.remove("is-open");
    });
    trigger.setAttribute("aria-expanded", "true");
    panel.classList.add("is-open");
    lastTrigger = trigger;
  }

  megaTriggers.forEach((trigger) => {
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    const item = trigger.closest("li");

    trigger.addEventListener("click", () => {
      if (trigger.getAttribute("aria-expanded") === "true") closeMega(true);
      else openMega(trigger);
    });

    item?.addEventListener("pointerenter", () => {
      if (window.matchMedia("(hover: hover)").matches) openMega(trigger);
    });

    item?.addEventListener("pointerleave", () => {
      if (!window.matchMedia("(hover: hover)").matches) return;
      megaTimer = setTimeout(() => {
        if (!panel?.contains(document.activeElement)) closeMega();
      }, 160);
    });

    panel?.addEventListener("pointerenter", () => clearTimeout(megaTimer));
    panel?.addEventListener("pointerleave", () => (megaTimer = setTimeout(() => closeMega(), 160)));

    panel?.addEventListener("focusout", (event) => {
      if (!panel.contains(event.relatedTarget)) {
        megaTimer = setTimeout(() => {
          if (!item?.contains(document.activeElement)) closeMega();
        }, 10);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (megaTriggers.some((t) => t.getAttribute("aria-expanded") === "true")) {
        closeMega(true);
      }
    }
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-mega-panel], [data-mega-trigger]")) closeMega();
  });

  /* ---------- rolling AI stack ---------- */

  $$("[data-roll]").forEach((roll) => {
    const track = roll.querySelector(".yk-roll__track");
    const measure = () => {
      if (!track) return;
      roll.style.setProperty("--roll-h", Math.max(0, track.scrollHeight - roll.clientHeight) + "px");
    };
    measure();
    window.addEventListener("resize", measure);
    roll.addEventListener("focusin", measure);
  });

  /* ---------- search ---------- */

  const search = $("[data-search]");
  if (search) {
    const input = $("[data-search-input]", search);
    const openers = $$("[data-search-open]");

    const openSearch = () => {
      search.classList.add("is-open");
      document.body.classList.add("is-locked");
      setTimeout(() => input?.focus(), 120);
    };
    const closeSearch = () => {
      search.classList.remove("is-open");
      document.body.classList.remove("is-locked");
    };

    openers.forEach((btn) => btn.addEventListener("click", openSearch));
    $("[data-search-close]", search)?.addEventListener("click", closeSearch);
    search.addEventListener("click", (event) => {
      if (event.target === search) closeSearch();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && search.classList.contains("is-open")) closeSearch();
    });
  }

  /* ---------- drawer ---------- */

  const drawer = $("[data-drawer]");
  if (drawer) {
    const opener = $("[data-drawer-open]");
    const close = () => {
      drawer.classList.remove("is-open", "is-nested");
      drawer.setAttribute("aria-hidden", "true");
      opener?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
      opener?.focus();
    };
    const open = () => {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      opener?.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-locked");
      setTimeout(() => $("[data-drawer-close]", drawer)?.focus(), 60);
    };

    opener?.addEventListener("click", open);
    $$("[data-drawer-close]", drawer).forEach((b) => b.addEventListener("click", close));
    $("[data-drawer-nest]", drawer)?.addEventListener("click", () => {
      drawer.classList.add("is-nested");
      setTimeout(() => $("[data-drawer-back]", drawer)?.focus(), 220);
    });
    $("[data-drawer-back]", drawer)?.addEventListener("click", () => {
      drawer.classList.remove("is-nested");
      setTimeout(() => $("[data-drawer-nest]", drawer)?.focus(), 220);
    });
    $$("a", drawer).forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) close();
      if (event.key !== "Tab" || !drawer.classList.contains("is-open")) return;
      const focusables = $$("a, button, input", drawer).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- reveal on scroll ---------- */

  const revealTargets = $$("[data-reveal], [data-stagger]");
  if (revealTargets.length && "IntersectionObserver" in window) {
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealIO.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    revealTargets.forEach((el) => revealIO.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- feature tabs ---------- */

  $$("[data-tabs]").forEach((root) => {
    const tabs = $$("[data-tab]", root);
    const panels = $$("[data-panel]", root);
    const stage = $("[data-stage]", root);
    const slots = $$("[data-slot]", root);
    const mobile = window.matchMedia("(max-width: 900px)");
    const duration = Number(root.dataset.autoplay) || 8000;
    let index = Math.max(0, tabs.findIndex((t) => t.getAttribute("aria-selected") === "true"));
    let timer;
    let paused = false;

    root.style.setProperty("--tab-dur", duration + "ms");

    const placePanel = (panel) => {
      if (!panel || !stage) return;
      if (mobile.matches) {
        const slot = slots[index];
        if (slot && panel.parentElement !== slot) slot.appendChild(panel);
      } else if (panel.parentElement !== stage) {
        stage.appendChild(panel);
      }
    };

    const select = (next, focus = false) => {
      index = (next + tabs.length) % tabs.length;
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        const panel = panels[i];
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
        if (active) {
          // restart the progress animation
          const bar = $(".yk-feat__progress i", tab.closest(".yk-feat__item"));
          if (bar) {
            bar.style.animation = "none";
            void bar.offsetWidth;
            bar.style.animation = "";
          }
          placePanel(panel);
        }
      });
      if (focus) tabs[index].focus();
      restart();
    };

    const restart = () => {
      clearInterval(timer);
      if (reduce.matches || paused) return;
      timer = setInterval(() => {
        if (paused || document.hidden) return;
        select(index + 1);
      }, duration);
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i));
      tab.addEventListener("keydown", (event) => {
        const map = {
          ArrowDown: i + 1,
          ArrowRight: i + 1,
          ArrowUp: i - 1,
          ArrowLeft: i - 1,
          Home: 0,
          End: tabs.length - 1,
        };
        if (map[event.key] === undefined) return;
        event.preventDefault();
        select(map[event.key], true);
      });
    });

    const pause = () => {
      paused = true;
      root.classList.add("is-paused");
    };
    const resume = () => {
      paused = false;
      root.classList.remove("is-paused");
      restart();
    };

    root.addEventListener("pointerenter", pause);
    root.addEventListener("pointerleave", resume);
    root.addEventListener("focusin", pause);
    root.addEventListener("focusout", (event) => {
      if (!root.contains(event.relatedTarget)) resume();
    });

    const syncMode = () => {
      if (mobile.matches) {
        panels.forEach((panel, i) => {
          if (i === index) placePanel(panel);
          else if (panel.parentElement !== stage) stage.appendChild(panel);
        });
      } else {
        panels.forEach((panel) => {
          if (panel.parentElement !== stage) stage.appendChild(panel);
        });
      }
    };

    mobile.addEventListener("change", syncMode);
    select(index);
    syncMode();
  });

  /* ---------- stat stack ---------- */

  $$("[data-stat-stack]").forEach((stack) => {
    const cards = $$(".yk-stat", stack);

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle("is-live", entry.isIntersecting && entry.intersectionRatio > 0.4);
          });
        },
        { rootMargin: "-30% 0px -35% 0px", threshold: [0.2, 0.6] },
      );
      cards.forEach((card) => io.observe(card));
    }

    const counts = $$("[data-count]", stack);
    if (!counts.length || reduce.matches) return;

    const run = (el) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const target = Number(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const dur = 1100;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.firstChild.nodeValue = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(tick);
        else el.firstChild.nodeValue = target.toFixed(decimals);
      };
      el.firstChild.nodeValue = (0).toFixed(decimals);
      requestAnimationFrame(tick);
      el.setAttribute("aria-label", target + suffix);
    };

    const countIO = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && run(entry.target)),
      { threshold: 0.6 },
    );
    counts.forEach((c) => countIO.observe(c));
  });

  /* ---------- media player ---------- */

  $$("[data-player]").forEach((player) => {
    const toggle = $("[data-player-toggle]", player);
    const play = $("[data-icon-play]", player);
    const pause = $("[data-icon-pause]", player);
    if (!toggle) return;

    const set = (on) => {
      player.classList.toggle("is-playing", on);
      toggle.setAttribute("aria-pressed", String(on));
      toggle.setAttribute("aria-label", on ? "Pause flow preview" : "Play flow preview");
      play.hidden = on;
      pause.hidden = !on;
    };

    toggle.addEventListener("click", () => set(!player.classList.contains("is-playing")));

    if ("IntersectionObserver" in window && !reduce.matches) {
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => set(e.isIntersecting)),
        { threshold: 0.45 },
      );
      io.observe(player);
    }
  });

  /* ---------- carousel rail ---------- */

  $$("[data-rail]").forEach((rail) => {
    const viewport = $("[data-rail-viewport]", rail);
    const items = $$(".yk-rail__item", rail);
    const prev = $("[data-rail-prev]", document);
    const next = $("[data-rail-next]", document);
    const dotsBox = $("[data-rail-dots]", rail);
    if (!viewport || !items.length) return;

    let step = () => items[0].getBoundingClientRect().width + 16;
    const max = () => Math.max(0, viewport.scrollWidth - viewport.clientWidth - 2);
    const pos = () => Math.abs(viewport.scrollLeft);

    const update = () => {
      if (prev) prev.disabled = pos() <= 2;
      if (next) next.disabled = pos() >= max();
      if (dotsBox) {
        const active = Math.min(items.length - 1, Math.round(pos() / step()));
        $$("button", dotsBox).forEach((dot, i) => dot.setAttribute("aria-current", String(i === active)));
      }
    };

    const go = (dir) => viewport.scrollBy({ left: (isRtl ? -dir : dir) * step(), behavior: reduce.matches ? "auto" : "smooth" });

    prev?.addEventListener("click", () => go(-1));
    next?.addEventListener("click", () => go(1));

    if (dotsBox) {
      items.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", isAr ? `الانتقال إلى البطاقة ${i + 1}` : `Go to card ${i + 1}`);
        dot.addEventListener("click", () => viewport.scrollTo({ left: (isRtl ? -1 : 1) * i * step(), behavior: "smooth" }));
        dotsBox.appendChild(dot);
      });
    }

    viewport.addEventListener("scroll", update, { passive: true });
    viewport.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(isRtl ? -1 : 1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(isRtl ? 1 : -1);
      }
    });

    // pointer drag
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = false;

    viewport.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      down = true;
      moved = false;
      startX = event.clientX;
      startLeft = viewport.scrollLeft;
      rail.classList.add("is-dragging");
      viewport.setPointerCapture(event.pointerId);
    });

    viewport.addEventListener("pointermove", (event) => {
      if (!down) return;
      const dx = event.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      viewport.scrollLeft = startLeft - dx;
    });

    const end = () => {
      if (!down) return;
      down = false;
      rail.classList.remove("is-dragging");
      if (moved) {
        const index = Math.round(pos() / step());
        viewport.scrollTo({ left: (isRtl ? -1 : 1) * index * step(), behavior: reduce.matches ? "auto" : "smooth" });
      }
      update();
    };

    viewport.addEventListener("pointerup", end);
    viewport.addEventListener("pointercancel", end);
    viewport.addEventListener("pointerleave", end);

    window.addEventListener("resize", () => {
      step = () => items[0].getBoundingClientRect().width + 16;
      update();
    });

    update();
  });

  /* ---------- video cards ---------- */

  $$("[data-video-card]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".yk-vcard");
      const on = !card.classList.contains("is-playing");
      card.classList.toggle("is-playing", on);
      btn.setAttribute("aria-label", on ? "Pause video" : `Play ${card.querySelector(".yk-vcard__meta b")?.textContent || "video"}`);
    });
  });

  /* ---------- accordion ---------- */

  $$("[data-accordion]").forEach((group) => {
    const buttons = $$("[data-acc-btn]", group);

    const set = (btn, open) => {
      const item = btn.closest(".yk-faq__item");
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", String(open));
      item.classList.toggle("is-open", open);
      if (panel) panel.style.visibility = open ? "visible" : "";
    };

    buttons.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        buttons.forEach((other) => set(other, false));
        if (!isOpen) set(btn, true);
      });

      btn.addEventListener("keydown", (event) => {
        if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const next =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? buttons.length - 1
              : (i + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
        buttons[next].focus();
      });
    });

    // deep link: open the targeted row
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target?.classList?.contains("yk-faq__item")) {
      const btn = $("[data-acc-btn]", target);
      if (btn) {
        set(btn, true);
        setTimeout(() => target.scrollIntoView({ block: "center" }), 60);
      }
    }
  });

  /* ---------- billing toggle ---------- */

  $$("[data-compare]").forEach((table) => {
    const buttons = $$("[data-billing]", table);
    const prices = $$("[data-price]", table);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.billing;
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        prices.forEach((price) => {
          const value = price.dataset[mode] || price.dataset.monthly;
          price.innerHTML = `${value}<small> /mo</small>`;
        });
      });
    });
  });

  /* ---------- forms: save to the Google Sheet (URL is set in js/config.js) ---------- */

  const saveLead = async (type, form) => {
    const endpoint = window.YOZO_LEADS_ENDPOINT;
    if (!endpoint) {
      console.warn("Forms are not connected yet: set YOZO_LEADS_ENDPOINT in js/config.js");
      return false;
    }
    const lead = Object.fromEntries(new FormData(form).entries());
    lead.form = type;
    lead.page = location.pathname;
    lead.lang = document.documentElement.lang || "en";
    try {
      // text/plain avoids a preflight request, which Apps Script does not answer
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(lead),
      });
      return (await res.json()).ok === true;
    } catch (error) {
      return false;
    }
  };

  const connectForm = (form, type, box) => {
    if (!form) return;
    const trap = document.createElement("input");
    trap.name = "website";
    trap.tabIndex = -1;
    trap.autocomplete = "off";
    trap.hidden = true;
    form.append(trap);

    const error = document.createElement("p");
    error.className = "yk-form-error";
    error.setAttribute("role", "alert");
    error.hidden = true;
    form.after(error);

    const button = $("button[type=submit]", form);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (button?.disabled) return;
      error.hidden = true;
      if (button) button.disabled = true;
      form.setAttribute("aria-busy", "true");
      const saved = await saveLead(type, form);
      form.removeAttribute("aria-busy");
      if (button) button.disabled = false;
      if (saved) {
        document.dispatchEvent(new CustomEvent("yozo:form-saved", { detail: type }));
        box?.classList.add("is-done");
        form.reset();
        return;
      }
      error.textContent = document.documentElement.lang.startsWith("ar")
        ? "ما قدرنا نرسل طلبك. جرّب مرة ثانية بعد شوي."
        : "We couldn’t send that. Please try again in a moment.";
      error.hidden = false;
    });
  };

  /* ---------- newsletter ---------- */

  $$("[data-newsletter]").forEach((box) => connectForm($("form", box), "newsletter", box));

  /* ---------- progress + back to top + scrollspy ---------- */

  const progress = $("[data-progress] i");
  const totop = $("[data-totop]");
  const tocLinks = $$("[data-toc]");
  const docs = $$("[data-doc]");
  let ticking = false;

  const paint = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
    totop?.classList.toggle("is-visible", window.scrollY > 600);

    if (tocLinks.length) {
      let current = null;
      for (const doc of docs) {
        if (doc.getBoundingClientRect().top <= 160) current = doc.id;
      }
      tocLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + current));
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(paint);
    },
    { passive: true },
  );
  paint();

  /* ---------- mini page progress demo ---------- */

  const minipage = $("[data-minipage]");
  if (minipage) {
    const bar = $("[data-minipage-bar]", minipage);
    const runBar = () => {
      if (!bar) return;
      bar.style.transition = "width 4s linear";
      bar.style.width = "18%";
      setTimeout(() => {
        bar.style.width = "86%";
        setTimeout(() => (bar.style.width = "18%"), 200);
      }, 4200);
    };
    setInterval(() => minipage.isConnected && runBar(), 8400);
    runBar();
  }

  /* ---------- feature hub filters ---------- */

  const hub = $("[data-hub]");
  if (hub) {
    const buttons = $$("[data-filter]", document);
    const groups = $$("[data-group]", hub);
    const tiles = $$("[data-stage]", hub);
    const empty = $("[data-empty]", document);
    const label = $("[data-count-label]");

    const apply = (filter) => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === filter)));
      let shown = 0;
      tiles.forEach((tile) => {
        const on = filter === "all" || tile.dataset.stage === filter;
        tile.hidden = !on;
        if (on) shown++;
      });
      groups.forEach((group) => {
        group.hidden = !$$("[data-stage]", group).some((t) => !t.hidden);
      });
      empty?.classList.toggle("is-on", shown === 0);
      if (label) label.textContent = isAr ? `${shown} ميزة` : shown + (shown === 1 ? " feature" : " features");
    };

    buttons.forEach((btn) => btn.addEventListener("click", () => apply(btn.dataset.filter)));
    $("[data-filter-reset]")?.addEventListener("click", () => apply("all"));
    apply("all");
  }

  /* ---------- on-page sub-nav scrollspy ---------- */

  const subnav = $("[data-subnav]");
  if (subnav) {
    const links = $$("[data-subnav]");
    const targets = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const spy = () => {
      let current = null;
      targets.forEach((t) => {
        if (t.getBoundingClientRect().top <= 180) current = t.id;
      });
      links.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + current));
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
  }

  /* ---------- audience toggle ---------- */

  $$("[data-aud]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.aud;
      $$("[data-aud]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const count = $("[data-aud-count]");
      const note = $("[data-aud-note]");
      if (count) count.textContent = mode === "all" ? "12,480" : "1,842";
      if (note)
        note.textContent =
          mode === "all"
            ? "Everyone who opted in. Cheapest per send, lowest reply rate, more unsubscribes."
            : "Bought or opened in the last 60 days. Smaller list, higher reply rate, fewer blocks.";
    });
  });

  /* ---------- integrations directory ---------- */

  const intGrid = $("[data-int-grid]");
  if (intGrid) {
    const cards = $$(".yk-int-card", intGrid);
    const qInput = $("[data-q]");
    const qBox = $("[data-searchbox]");
    const catsBox = $(".yk-cats");
    const catBtns = $$("[data-cat]");
    const az = $("[data-az]");
    const empty = $("[data-int-empty]");
    const emptyQ = $("[data-empty-q]");
    const count = $("[data-int-count]");
    const params = new URLSearchParams(location.search);

    const state = {
      q: (params.get("q") || "").toLowerCase(),
      cat: params.get("cat") || "all",
      letter: params.get("letter") || "",
    };

    const matches = (card, ignoreLetter = false) => {
      const hay = (card.dataset.name + " " + card.dataset.desc + " " + card.dataset.cat).toLowerCase();
      if (state.q && !hay.includes(state.q)) return false;
      if (state.cat !== "all" && card.dataset.cat !== state.cat) return false;
      if (!ignoreLetter && state.letter && card.dataset.letter !== state.letter) return false;
      return true;
    };

    let letterBtns = [];
    if (az) {
      const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
      az.innerHTML = letters
        .map((l) => `<button type="button" data-letter="${l}" aria-pressed="false" aria-label="Filter by ${l}">${l}</button>`)
        .join("");
      letterBtns = $$("[data-letter]", az);
    }

    const paint = () => {
      let shown = 0;
      cards.forEach((card) => {
        const on = matches(card);
        card.hidden = !on;
        if (on) shown++;
      });

      catBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat)));
      letterBtns.forEach((b) => {
        const available = cards.some((c) => matches(c, true) && c.dataset.letter === b.dataset.letter);
        b.disabled = !available;
        b.setAttribute("aria-pressed", String(b.dataset.letter === state.letter));
      });

      empty?.classList.toggle("is-on", shown === 0);
      if (emptyQ) emptyQ.textContent = state.q || (isAr ? "هذا البحث" : "that");
      if (count) count.textContent = isAr ? `${shown.toLocaleString("ar-EG")} متاح` : shown + " shown";
      qBox?.classList.toggle("has-value", Boolean(qInput?.value));

      const next = new URLSearchParams();
      if (state.q) next.set("q", state.q);
      if (state.cat !== "all") next.set("cat", state.cat);
      if (state.letter) next.set("letter", state.letter);
      const search = next.toString();
      history.replaceState(null, "", location.pathname + (search ? "?" + search : ""));
    };

    qInput?.addEventListener("input", () => {
      state.q = qInput.value.trim().toLowerCase();
      paint();
    });

    $("[data-q-clear]")?.addEventListener("click", () => {
      qInput.value = "";
      state.q = "";
      qInput.focus();
      paint();
    });

    catBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        state.cat = btn.dataset.cat;
        paint();
      }),
    );

    letterBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        state.letter = state.letter === btn.dataset.letter ? "" : btn.dataset.letter;
        paint();
      }),
    );

    if (qInput && state.q) qInput.value = state.q;
    paint();

    /* detail dialog */
    const dlg = $("[data-intdlg]");
    let activeCard = null;

    const openDlg = (card) => {
      activeCard = card;
      $("[data-dlg-name]").textContent = card.dataset.name;
      $("[data-dlg-cat]").textContent = card.querySelector(".yk-int-card__cat").textContent;
      $("[data-dlg-desc]").textContent = card.dataset.desc;
      $("[data-dlg-mark]").textContent = card.dataset.mark;
      $("[data-dlg-mark]").style.setProperty("--bc", card.dataset.bc);
      $("[data-dlg-syncs]").innerHTML = card.dataset.syncs.split(";").map((x) => `<li>${x}</li>`).join("");
      $("[data-dlg-scopes]").innerHTML = card.dataset.scopes
        .split("·")
        .map((x) => `<span>${x.trim()}</span>`)
        .join("");
      const connect = $("[data-dlg-connect]");
      connect.textContent = card.classList.contains("is-connected") ? "Connected" : "Connect";
      connect.classList.toggle("is-done", card.classList.contains("is-connected"));
      dlg.showModal();
    };

    cards.forEach((card) =>
      card.addEventListener("click", () => {
        openDlg(card);
      }),
    );

    $("[data-dlg-close]")?.addEventListener("click", () => dlg.close());
    dlg?.addEventListener("click", (event) => {
      if (event.target === dlg) dlg.close();
    });

    $("[data-dlg-connect]")?.addEventListener("click", (event) => {
      if (!activeCard) return;
      const on = !activeCard.classList.contains("is-connected");
      activeCard.classList.toggle("is-connected", on);
      activeCard.querySelector(".yk-int-card__state").lastChild.textContent = on ? "Connected" : "Available";
      event.currentTarget.textContent = on ? "Connected" : "Connect";
      event.currentTarget.classList.toggle("is-done", on);
      toast(on ? activeCard.dataset.name + " connected" : "Connection removed");
    });
  }

  /* ---------- integration, customer story + agency partner requests ---------- */

  $$("[data-request]").forEach((box) => {
    const form = $("[data-request-form]", box);
    connectForm(form, form?.dataset.requestForm || "integration", box);
  });

  /* ---------- customer stories filter ---------- */

  const storyGrid = $("[data-story-grid]");
  if (storyGrid) {
    const buttons = $$("[data-story-cat]");
    const cards = $$("[data-cat]", storyGrid);
    const feature = $(".yk-feature-story");
    const empty = $("[data-story-empty]");
    const count = $("[data-story-count]");
    const params = new URLSearchParams(location.search);
    const state = { cat: params.get("vertical") || "all" };

    const paint = () => {
      let shown = 0;
      cards.forEach((card) => {
        const on = state.cat === "all" || card.dataset.cat === state.cat;
        card.hidden = !on;
        if (on) shown++;
      });
      if (feature) feature.hidden = !(state.cat === "all" || state.cat === "homeware");
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.storyCat === state.cat)));
      empty?.classList.toggle("is-on", shown === 0);
      if (count) count.textContent = shown + (shown === 1 ? " story" : " stories");
      history.replaceState(null, "", location.pathname + (state.cat === "all" ? "" : "?vertical=" + state.cat));
    };

    buttons.forEach((btn) =>
      btn.addEventListener("click", () => {
        state.cat = btn.dataset.storyCat;
        paint();
      }),
    );
    $("[data-story-reset]")?.addEventListener("click", () => {
      state.cat = "all";
      paint();
    });
    paint();
  }

  /* ---------- reviews wall ---------- */

  const revList = $("[data-revlist]");
  if (revList) {
    const provBtns = $$("[data-prov]");
    const starBtns = $$("[data-stars]");
    const reviews = $$(".yk-review", revList);
    const count = $("[data-rev-count]");
    const empty = $("[data-rev-empty]");
    const more = $("[data-rev-more]");
    const state = { prov: "all", stars: "all", limit: 4 };

    const match = (rev) =>
      (state.prov === "all" || rev.dataset.prov === state.prov) &&
      (state.stars === "all" || rev.dataset.stars === state.stars);

    const paint = () => {
      const hits = reviews.filter(match);
      reviews.forEach((rev) => (rev.hidden = true));
      hits.slice(0, state.limit).forEach((rev) => (rev.hidden = false));

      provBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.prov === state.prov)));
      starBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.stars === state.stars)));
      empty?.classList.toggle("is-on", hits.length === 0);
      if (count) count.textContent = Math.min(state.limit, hits.length) + " of " + hits.length;
      if (more) more.hidden = hits.length <= state.limit;
    };

    provBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        state.prov = btn.dataset.prov;
        state.limit = 4;
        paint();
      }),
    );
    starBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        state.stars = btn.dataset.stars;
        state.limit = 4;
        paint();
      }),
    );
    $("[data-rev-reset]")?.addEventListener("click", () => {
      state.prov = "all";
      state.stars = "all";
      state.limit = 4;
      paint();
    });
    more?.addEventListener("click", () => {
      state.limit += 4;
      paint();
    });

    $$(".yk-helpful", revList).forEach((btn) => {
      btn.addEventListener("click", () => {
        const on = btn.getAttribute("aria-pressed") !== "true";
        btn.setAttribute("aria-pressed", String(on));
        const base = Number(btn.textContent.split("·")[1] || 0);
        btn.textContent = "Helpful · " + (base + (on ? 1 : -1));
      });
    });

    paint();
  }

  /* ---------- template gallery ---------- */

  const gal = $(".yk-masonry");
  if (gal) {
    const dlg = $("[data-tpldlg]");
    const preview = $("[data-tpl-preview]");
    const deviceBtns = $$("[data-device]");
    let activeTitle = "";

    const openTpl = (card) => {
      const frame = card.querySelector(".yk-tpl__frame");
      const clone = frame.cloneNode(true);
      clone.querySelector(".yk-tpl__zoom")?.remove();
      preview.innerHTML = `<div class="tpl-stage">${clone.innerHTML}</div>`;
      activeTitle = card.dataset.title;
      $("[data-tpl-title]").textContent = card.dataset.title;
      $("[data-tpl-cat]").textContent = card.dataset.cat;
      $("[data-tpl-tone]").textContent = card.dataset.tone;
      $("[data-tpl-meta]").textContent = card.dataset.meta;
      preview.dataset.device = "phone";
      deviceBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.device === "phone")));
      dlg.showModal();
    };

    $$(".yk-tpl", gal).forEach((card) =>
      card.addEventListener("click", () => {
        openTpl(card);
      }),
    );

    deviceBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        preview.dataset.device = btn.dataset.device;
        deviceBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      }),
    );

    $("[data-tpl-close]")?.addEventListener("click", () => dlg.close());
    dlg?.addEventListener("click", (event) => {
      if (event.target === dlg) dlg.close();
    });

    $("[data-tpl-use]")?.addEventListener("click", () => {
      toast(activeTitle + " sent to the composer");
      dlg.close();
    });

    $("[data-tpl-copy]")?.addEventListener("click", async () => {
      const card = $$(".yk-tpl").find((c) => c.dataset.title === activeTitle);
      const text = card?.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(text);
        toast("Template copy copied");
      } catch {
        toast("Copy blocked — select the text manually");
      }
    });

    // jump scrollspy
    const jumps = $$("[data-jump]");
    const sections = jumps.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const spy = () => {
      let current = null;
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top <= 190) current = sec.id;
      });
      jumps.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + current));
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
  }

  /* ---------- site search results ---------- */

  const srchForm = $("[data-srch-form]");
  if (srchForm) {
    const input = $("[data-srch-input]");
    const results = $("[data-results]");
    const meta = $("[data-srch-meta]");
    const empty = $("[data-srch-empty]");
    const emptyQ = $("[data-empty-q]");
    const title = $("[data-srch-title]");
    const tabs = $$("[data-type]");
    const params = new URLSearchParams(location.search);
    // The site root, from wherever kit.css is linked, so search works at any address.
    const kitCss = document.querySelector('link[rel="stylesheet"][href*="css/kit.css"]');
    const siteRoot = new URL("../", kitCss ? kitCss.href : location.origin + "/css/kit.css");
    const siteUrl = (url) => new URL(url.replace(/^\//, ""), siteRoot).href;
    let carried = "";
    try {
      carried = sessionStorage.getItem("yk-search-q") || "";
      sessionStorage.removeItem("yk-search-q");
    } catch (error) {}
    const state = { q: (params.get("q") || carried).trim(), type: params.get("type") || "all" };
    let index = [];
    let timer;

    const esc = (str) =>
      str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

    const mark = (str) => {
      if (!state.q) return esc(str);
      const words = state.q.split(/\s+/).filter(Boolean).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      const pattern = isAr ? `([^\\s]*(?:${words.join("|")})[^\\s]*)` : `(${words.join("|")})`;
      return esc(str).replace(new RegExp(pattern, "gi"), "<mark>$1</mark>");
    };

    const matches = (item) => {
      const hay = (item.title + " " + item.desc + " " + item.kw).toLowerCase();
      const qOk = !state.q || state.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
      const tOk = state.type === "all" || item.type === state.type;
      return qOk && tOk;
    };

    const counts = () => {
      const base = index.filter((item) => {
        const hay = (item.title + " " + item.desc + " " + item.kw).toLowerCase();
        return !state.q || state.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
      });
      const by = (t) => base.filter((i) => i.type === t).length;
      $("[data-c-all]").textContent = base.length;
      ["feature", "template", "integration", "story", "page"].forEach((t) => {
        const el = $("[data-c-" + t + "]");
        if (el) el.textContent = by(t);
      });
    };

    const typeLabel = (t) =>
      isAr ? { feature: "ميزة", template: "قالب", integration: "منصة", story: "قصة عميل", page: "صفحة" }[t] || t : t;

    const paint = () => {
      const hits = index.filter(matches);
      const shown = state.q ? hits : hits.slice(0, 6);

      results.innerHTML = shown
        .map(
          (item) => `<a class="yk-result" role="listitem" href="${siteUrl(item.url)}">
            <span class="yk-result__type">${typeLabel(item.type)}</span>
            <h3>${mark(item.title)}</h3>
            <p>${mark(item.desc)}</p>
            <span class="yk-result__url">${item.url}</span>
          </a>`,
        )
        .join("");

      counts();
      tabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.type === state.type)));
      empty.classList.toggle("is-on", Boolean(state.q) && hits.length === 0);
      if (emptyQ) emptyQ.textContent = state.q;

      if (meta) {
        meta.innerHTML = state.q
          ? isAr
            ? `<b>${hits.length}</b> نتيجة عن «${esc(state.q)}»`
            : `<b>${hits.length}</b> ${hits.length === 1 ? "result" : "results"} for “${esc(state.q)}”`
          : isAr
            ? "<span>الأكثر بحثًا الآن</span>"
            : "<span>Popular right now</span>";
      }
      if (title) {
        title.innerHTML = state.q
          ? isAr
            ? `نتائج البحث عن <em>«${esc(state.q)}»</em>`
            : `Results for <em>“${esc(state.q)}”</em>`
          : isAr
            ? "وش تدوّر عليه في يوزو؟"
            : "What are you trying to do?";
      }

      const next = new URLSearchParams();
      if (state.q) next.set("q", state.q);
      if (state.type !== "all") next.set("type", state.type);
      try {
        history.replaceState(null, "", location.pathname + (next.toString() ? "?" + next : ""));
      } catch (error) {}
    };

    const indexPath = srchForm.dataset.searchIndex || "search-index.json";
    fetch(new URL(indexPath.replace(/^\//, ""), siteRoot))
      .then((res) => res.json())
      .then((data) => {
        index = data;
        if (input) input.value = state.q;
        paint();
      })
      .catch(() => {
        results.innerHTML = isAr
          ? `<p class="lede">تعذّر تحميل فهرس البحث. شغّل السيرفر المحلي للتجربة.</p>`
          : `<p class="lede">Search index failed to load. Run the local server (see README).</p>`;
      });

    srchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      state.q = input.value.trim();
      paint();
    });

    input?.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        state.q = input.value.trim();
        paint();
      }, 160);
    });

    tabs.forEach((tab) =>
      tab.addEventListener("click", () => {
        state.type = tab.dataset.type;
        paint();
      }),
    );

    $$("[data-suggest]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.q = btn.dataset.suggest;
        if (input) input.value = state.q;
        paint();
      }),
    );
  }

  /* ---------- 404 path echo ---------- */

  const pathEl = $("[data-404-path]");
  if (pathEl) {
    const referrer = document.referrer ? new URL(document.referrer).pathname : "";
    const path = referrer && referrer !== location.pathname ? referrer : "/that-page/";
    pathEl.textContent = path.length > 60 ? path.slice(0, 57) + "…" : path;
  }

  /* ---------- animation lab ---------- */

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  $$("[data-anim-marquee]").forEach((box) => {
    const track = $("[data-anim-track]", box);
    if (!track) return;
    const gap = 20;
    const GAP = gap;
    const SPEED = 0.5;

    Array.from(track.children).forEach((el) => track.appendChild(el.cloneNode(true)));

    let x = 0;
    let paused = false;
    let hover = false;
    let video = false;
    let dragging = false;
    let startX = 0;
    let startTrack = 0;
    let velocity = 0;
    let lastX = 0;
    let lastT = 0;
    let snapRaf = null;

    const total = () => {
      let w = 0;
      Array.from(track.children).forEach((el) => (w += el.offsetWidth + GAP));
      return w;
    };

    const apply = () => {
      const t = total();
      if (x > 0) x -= t;
      if (Math.abs(x) >= t) x += t;
      track.style.transform = "translateX(" + x + "px)";
    };

    const frame = () => {
      if (!dragging && !paused && !reduced) {
        x -= SPEED;
        apply();
      }
      requestAnimationFrame(frame);
    };

    const snap = () => {
      if (reduced) return;
      const target = Math.round(-x / (track.children[0].offsetWidth + GAP)) * (track.children[0].offsetWidth + GAP);
      const step = () => {
        const d = -target - x;
        if (Math.abs(d) < 0.5) {
          x = -target;
          apply();
          snapRaf = null;
          return;
        }
        x += 0.07 * d;
        apply();
        snapRaf = requestAnimationFrame(step);
      };
      snapRaf = requestAnimationFrame(step);
    };

    box.addEventListener("pointerenter", () => (hover = true), { passive: true });
    box.addEventListener("pointerleave", () => (hover = false));
    $$(".anim-mcard", track).forEach((card) => {
      card.addEventListener("mouseenter", () => (paused = true));
      card.addEventListener("mouseleave", () => (paused = hover || video));
    });

    box.addEventListener("dragstart", (e) => e.preventDefault());
    box.addEventListener("pointerdown", (e) => {
      dragging = true;
      paused = true;
      startX = e.clientX;
      startTrack = x;
      lastX = e.clientX;
      lastT = performance.now();
      velocity = 0;
      box.classList.add("is-drag");
      box.setPointerCapture(e.pointerId);
      if (snapRaf) cancelAnimationFrame(snapRaf);
    });

    box.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const now = performance.now();
      const dt = now - lastT;
      if (dt > 0) velocity = (e.clientX - lastX) / dt;
      lastX = e.clientX;
      lastT = now;
      x = startTrack + (e.clientX - startX);
      apply();
    });

    const end = () => {
      if (!dragging) return;
      dragging = false;
      box.classList.remove("is-drag");
      let v = velocity * 15;
      const fling = () => {
        if (Math.abs(v) < 0.1) {
          paused = hover || video;
          snap();
          return;
        }
        x += v;
        v *= 0.95;
        apply();
        requestAnimationFrame(fling);
      };
      fling();
    };

    box.addEventListener("pointerup", end);
    box.addEventListener("pointercancel", end);

    box.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      x += e.key === "ArrowRight" ? -300 : 300;
      apply();
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            requestAnimationFrame(frame);
            io.disconnect();
          }
        });
      });
      io.observe(box);
    } else {
      requestAnimationFrame(frame);
    }
  });

  $$("[data-anim-strip]").forEach((strip) => {
    const track = $("[data-anim-strip-track]", strip);
    if (!track) return;
    Array.from(track.children).forEach((el) => track.appendChild(el.cloneNode(true)));
    let x = 0;
    const frame = () => {
      if (!reduced) {
        x -= 0.75;
        const w = track.children[0].offsetWidth + 20;
        const total = track.children.length * w;
        if (Math.abs(x) >= total) x = 0;
        track.style.transform = "translateX(" + x + "px)";
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });

  $$("[data-anim-head]").forEach((head) => {
    const scroller = $("[data-anim-scroll]", head);
    if (!scroller) return;
    let prev = 0;
    scroller.addEventListener(
      "scroll",
      () => {
        const y = scroller.scrollTop;
        if (y >= 110 && y > prev) head.classList.add("is-off");
        else if (y < prev) head.classList.remove("is-off");
        prev = y;
      },
      { passive: true },
    );
  });

  $$("[data-anim-mega]").forEach((box) => {
    const btn = $("[data-anim-mega-btn]", box);
    const panel = $("[data-anim-mega-panel]", box);
    const set = (on) => {
      box.classList.toggle("is-open", on);
      btn.setAttribute("aria-expanded", String(on));
    };
    box.addEventListener("pointerenter", () => set(true));
    box.addEventListener("pointerleave", () => set(false));
    btn.addEventListener("focus", () => set(true));
    btn.addEventListener("click", () => set(!box.classList.contains("is-open")));
    panel.addEventListener("focusout", (e) => {
      if (!box.contains(e.relatedTarget)) set(false);
    });
    box.addEventListener("keydown", (e) => e.key === "Escape" && set(false));
  });

  $$(".anim-tabs").forEach((tabs) => {
    const btns = $$(".anim-tab", tabs);
    const panes = $$(".anim-tabs__pane", tabs);
    btns.forEach((btn, i) =>
      btn.addEventListener("click", () => {
        btns.forEach((b, j) => b.classList.toggle("is-active", i === j));
        panes.forEach((p, j) => p.classList.toggle("is-active", i === j));
      }),
    );
  });

  $$("[data-anim-acc]").forEach((acc) => {
    $$(".anim-acc__btn", acc).forEach((btn) => {
      const content = btn.nextElementSibling;
      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        btn.querySelector("span").textContent = open ? "+" : "−";
        content.style.maxHeight = open ? null : content.scrollHeight + "px";
      });
    });
  });

  $$("[data-anim-video]").forEach((video) => {
    const toggle = () => {
      const on = !video.classList.contains("is-playing");
      $$("[data-anim-video]").forEach((v) => {
        if (v !== video) v.classList.remove("is-playing");
      });
      video.classList.toggle("is-playing", on);
      video.setAttribute("aria-label", on ? "Pause video" : "Play video");
    };
    video.addEventListener("click", toggle);
    video.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });

  $$("[data-anim-bill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.animBill;
      $$("[data-anim-bill]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const price = $("[data-anim-price]");
      if (price) price.innerHTML = (mode === "annual" ? "$125" : "$150") + '<span style="font-size:.4em">/mo</span>';
    });
  });

  /* ---------- spotlight ---------- */

  $$("[data-spotlight]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "50%");
    });
  });

  /* ---------- copy ---------- */

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  };

  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const file = btn.dataset.copy;
      try {
        const res = await fetch(file);
        if (!res.ok) throw new Error("fetch failed");
        const text = await res.text();
        await copyText(text);
        btn.classList.add("is-done");
        btn.textContent = "Copied";
        toast("Markup copied — paste it into your page");
        setTimeout(() => {
          btn.classList.remove("is-done");
          btn.textContent = "Copy HTML";
        }, 2400);
      } catch {
        toast(`Open ${file} and copy from there (run a local server)`);
      }
    });
  });

  $$("[data-copy-self]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const raw = await fetch(location.pathname.replace("-preview.html", ".html"));
      const text = raw.ok ? await raw.text() : document.querySelector("main").innerHTML;
      await copyText(text);
      toast("Markup copied");
    });
  });

  /* ---------- QA helper: open the mega menu with ?mega=1 ---------- */

  if (new URLSearchParams(location.search).has("drawer")) {
    $("[data-drawer-open]")?.click();
  }

  if (new URLSearchParams(location.search).has("mega")) {
    const trigger = $("[data-mega-trigger]");
    if (trigger) setTimeout(() => openMega(trigger), 120);
  }

  /* ---------- book a demo modal ---------- */

  const demoModal = $("[data-demo-modal]");
  if (demoModal && typeof demoModal.showModal === "function") {
    const demoBox = $("[data-demo-box]", demoModal);
    const demoForm = $("[data-demo-form]", demoModal);
    const closeDemo = () => demoModal.close();

    $$("[data-demo-open]").forEach((trigger) =>
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        demoBox?.classList.remove("is-done");
        demoModal.showModal();
        setTimeout(() => $("input", demoModal)?.focus({ preventScroll: true }), 60);
      }),
    );

    $("[data-demo-close]", demoModal)?.addEventListener("click", closeDemo);
    demoModal.addEventListener("click", (event) => {
      if (event.target === demoModal) closeDemo();
    });
    connectForm(demoForm, "demo", demoBox);
  }

  /* ---------- on the landing pages, keep same-page #x links hash-only ---------- */

  $$("a[href*='#']").forEach((a) => {
    const raw = a.getAttribute("href");
    if (!raw || raw.startsWith("#") || raw.startsWith("http")) return;
    try {
      const u = new URL(raw, location.href);
      const norm = (p) => p.replace(/\/index\.html$/, "/");
      if (u.origin === location.origin && norm(u.pathname) === norm(location.pathname) && u.hash) {
        a.setAttribute("href", u.hash);
      }
    } catch (error) {}
  });

  /* ---------- smooth anchors under sticky nav ---------- */

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || link.hasAttribute("data-demo-open") || link.hasAttribute("data-zena-open")) return;
    const id = link.getAttribute("href");
    if (id === "#" || id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", id);
  });
})();

/* Header search: remember the query for the search page (some hosts drop query strings) */
document.querySelectorAll('form[role="search"]:not([data-srch-form])').forEach((form) =>
  form.addEventListener("submit", () => {
    const q = form.querySelector('input[type="search"]')?.value.trim();
    try {
      if (q) sessionStorage.setItem("yk-search-q", q);
    } catch (error) {}
  }),
);
