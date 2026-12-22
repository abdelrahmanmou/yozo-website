/* Yozo MCP page: small app screens scale to their card; each email scrolls through its frame with the page */
(() => {
  "use strict";
  const watch = (el, fit) => {
    new ResizeObserver(fit).observe(el);
    fit();
  };

  // app screens are 640px wide
  document.querySelectorAll("[data-mx-fit]").forEach((el) => watch(el, () => el.style.setProperty("--s", Math.max(el.clientWidth / 640, 0.52))));

  document.querySelectorAll("[data-mx-mail]").forEach((card) => {
    const media = card.querySelector(".mx-media");
    const box = card.querySelector(".mx-mailbox");
    const iframe = box.querySelector("iframe");
    const notes = [...card.querySelectorAll(".mx-why li")];

    const sync = () => {
      const view = media.getBoundingClientRect();
      const gap = 32;
      const travel = box.offsetHeight + gap * 2 - view.height;
      // starts once the frame is almost fully in view, ends before it leaves
      const start = innerHeight * 0.42;
      const end = 90 - view.height * 0.42;
      const p = Math.min(1, Math.max(0, (start - view.top) / (start - end)));
      box.style.setProperty("--y", `${gap - Math.max(0, travel) * p}px`);
      const at = ((p * travel + view.height * 0.4 * p) / box.offsetHeight) * 100;
      let on = notes[0];
      for (const note of notes) if (at >= Number(note.dataset.at)) on = note;
      notes.forEach((note) => note.classList.toggle("is-on", note === on));
    };
    watch(box, () => {
      box.style.setProperty("--s", box.clientWidth / 600);
      sync();
    });

    // use the email's real height once it has loaded
    const measure = () => {
      const height = iframe.contentDocument?.querySelector("table")?.offsetHeight;
      if (!height || height < 500) return;
      iframe.height = height;
      box.style.setProperty("--h", height);
      sync();
    };
    iframe.addEventListener("load", () => {
      measure();
      iframe.contentDocument?.fonts?.ready.then(measure);
    });
    if (iframe.contentDocument?.readyState === "complete") measure();
    addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
  });
})();
