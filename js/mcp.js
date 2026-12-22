/* Yozo MCP page: small app screens scale to their card; each email card holds the page until the email has scrolled to its end */
(() => {
  "use strict";
  const watch = (el, fit) => {
    new ResizeObserver(fit).observe(el);
    fit();
  };

  // app screens are 640px wide
  document.querySelectorAll("[data-mx-fit]").forEach((el) => watch(el, () => el.style.setProperty("--s", Math.max(el.clientWidth / 640, 0.52))));

  // emails: the card is sticky, so the page holds still while the email scrolls to its end, then moves on
  const GAP = 32;
  const header = document.querySelector(".yk-header");
  const mails = [...document.querySelectorAll("[data-mx-pin]")].map((pin) => {
    const box = pin.querySelector(".mx-mailbox");
    return {
      pin,
      box,
      card: pin.querySelector("[data-mx-mail]"),
      media: pin.querySelector(".mx-media"),
      iframe: box.querySelector("iframe"),
      notes: [...pin.querySelectorAll(".mx-why li")],
    };
  });
  let pinTop = 90;

  const sync = () => {
    for (const { pin, box, media, notes, own, travel } of mails) {
      const p = travel ? Math.min(1, Math.max(0, (pinTop - pin.getBoundingClientRect().top) / travel)) : 0;
      box.style.setProperty("--y", `${GAP - own * p}px`);
      const at = ((p * own + media.clientHeight * 0.4 * p) / box.offsetHeight) * 100;
      let on = null;
      if (p < 1) for (const note of notes) if (at >= Number(note.dataset.at)) on = note;
      notes.forEach((note) => note.classList.toggle("is-on", note === on));
    }
  };

  const layout = () => {
    pinTop = (header ? header.offsetHeight : 74) + 16;
    document.documentElement.style.setProperty("--pin-top", `${pinTop}px`);
    for (const mail of mails) {
      mail.box.style.setProperty("--s", mail.box.clientWidth / 600);
      mail.own = Math.max(0, mail.box.offsetHeight + GAP * 2 - mail.media.clientHeight);
    }
    // side by side, both emails finish together
    const row = mails.length > 1 && mails[0].pin.offsetTop === mails[1].pin.offsetTop;
    const longest = Math.max(...mails.map((mail) => mail.own));
    for (const mail of mails) {
      mail.travel = row ? longest : mail.own;
      mail.pin.style.setProperty("--travel", mail.travel);
    }
    sync();
  };

  // use each email's real height once it has loaded
  for (const { iframe, box } of mails) {
    const measure = () => {
      const height = iframe.contentDocument?.querySelector("table")?.offsetHeight;
      if (!height || height < 500) return;
      iframe.height = height;
      box.style.setProperty("--h", height);
      layout();
    };
    iframe.addEventListener("load", () => {
      measure();
      iframe.contentDocument?.fonts?.ready.then(measure);
    });
    if (iframe.contentDocument?.readyState === "complete") measure();
  }
  if (mails.length) {
    const resized = new ResizeObserver(layout);
    mails.forEach((mail) => resized.observe(mail.media));
    if (header) resized.observe(header);
    layout();
    addEventListener("scroll", sync, { passive: true });
  }
})();
