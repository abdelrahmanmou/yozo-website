/* Yozo MCP page: email previews, scroll-synced notes and the capabilities tabs */
(() => {
  "use strict";

  document.querySelectorAll("[data-mx-mail]").forEach((mail) => {
    const frame = mail.querySelector(".mx-mail__frame");
    const iframe = frame.querySelector("iframe");
    // the email is 600px wide; scale it to fit its card
    const fit = () => frame.style.setProperty("--s", frame.clientWidth / 600);
    new ResizeObserver(fit).observe(frame);
    fit();

    // match the card to the email's real height once it has loaded (fonts can shift it a little)
    const measure = () => {
      const page = iframe.contentDocument?.documentElement;
      const height = page?.querySelector("table")?.offsetHeight;
      if (!height || height < 500) return;
      iframe.height = height;
      frame.style.setProperty("--h", height);
    };
    iframe.addEventListener("load", () => {
      measure();
      iframe.contentDocument?.fonts?.ready.then(measure);
    });
    if (iframe.contentDocument?.readyState === "complete") measure();

    // light up the note for the part of the email in the middle of the screen
    const notes = [...mail.querySelectorAll(".mx-why li")];
    const sync = () => {
      const box = frame.getBoundingClientRect();
      const at = ((innerHeight * 0.45 - box.top) / box.height) * 100;
      let on = notes[0];
      for (const note of notes) if (at >= Number(note.dataset.at)) on = note;
      notes.forEach((note) => note.classList.toggle("is-on", note === on));
    };
    addEventListener("scroll", sync, { passive: true });
    sync();
  });

  document.querySelectorAll("[data-mx-tabs]").forEach((box) => {
    const tabs = [...box.querySelectorAll('[role="tab"]')];
    const panes = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    const show = (index, focus) => {
      tabs.forEach((tab, i) => {
        tab.setAttribute("aria-selected", String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panes[i].hidden = i !== index;
      });
      const tab = tabs[index];
      const row = tab.parentElement;
      if (row.scrollWidth > row.clientWidth) {
        const from = row.getBoundingClientRect();
        const to = tab.getBoundingClientRect();
        row.scrollBy({ left: to.left + to.width / 2 - (from.left + from.width / 2), behavior: "smooth" });
      }
      if (focus) tab.focus({ preventScroll: true });
    };
    box.classList.add("mx-tabs-on");
    show(0);
    const rtl = document.documentElement.dir === "rtl";
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => show(i));
      tab.addEventListener("keydown", (event) => {
        const next = { ArrowDown: 1, ArrowUp: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[event.key];
        const to = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : next ? (i + next + tabs.length) % tabs.length : -1;
        if (to < 0) return;
        event.preventDefault();
        show(to, true);
      });
    });
  });
})();
