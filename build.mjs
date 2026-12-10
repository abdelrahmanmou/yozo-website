/**
 * Zero-dependency build:
 *   - Emits CSS bundles (kit.css, lab.css, clean.css, rtl.css)
 *   - Builds English site (Landing A/B + inner pages, pricing removed)
 *   - Builds Saudi Arabic RTL site under /ar/ (Landing A + all inner pages, pricing removed)
 *   - Emits a clean, production-ready developer handoff bundle in dist/yozo-handoff/
 *
 *   node build.mjs
 */

import { readFile, writeFile, mkdir, rm, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = path.dirname(new URL(import.meta.url).pathname);
const src = path.join(root, "src");
const partials = path.join(src, "partials");
const arDir = path.join(src, "ar");
const arPartials = path.join(arDir, "partials");
const arPages = path.join(arDir, "pages");

// Empty a generated folder before rebuilding it. Where deleting is not allowed
// (some sandboxes), files are simply overwritten in place instead.
const clearDir = async (dir) => {
  try {
    await rm(dir, { recursive: true, force: true });
  } catch (error) {
    if (error.code !== "EPERM" && error.code !== "EACCES") throw error;
  }
};

const copyTree = async (from, to) => {
  await mkdir(to, { recursive: true });
  for (const entry of await readdir(from, { withFileTypes: true })) {
    if (entry.name === ".DS_Store") continue;
    const a = path.join(from, entry.name);
    const b = path.join(to, entry.name);
    if (entry.isDirectory()) await copyTree(a, b);
    else await writeFile(b, await readFile(a));
  }
};

const manifest = JSON.parse(await readFile(path.join(src, "manifest.json"), "utf8"));
manifest.forEach((entry, i) => (entry.n = i + 1));

const cssOrder = [
  "tokens.css",
  "base.css",
  "patterns/chrome.css",
  "patterns/hero.css",
  "patterns/sections.css",
  "patterns/feature-tabs.css",
  "patterns/social-proof.css",
  "patterns/media.css",
  "patterns/cta.css",
  "patterns/faq-compare.css",
  "patterns/footer.css",
  "patterns/utility.css",
  "pages/feature-pages.css",
  "pages/integrations.css",
  "pages/proof.css",
  "pages/templates.css",
  "pages/search.css",
  "pages/animations.css",
];

const bundle = [];
for (const file of cssOrder) {
  bundle.push(`/* ---- ${file} ---- */\n` + (await readFile(path.join(src, "css", file), "utf8")));
}
const kitCss = bundle.join("\n");
const labCss = kitCss + "\n" + (await readFile(path.join(src, "css", "lab.css"), "utf8"));
const componentCss = await readFile(path.join(src, "css", "component-page.css"), "utf8");
const cleanCss = await readFile(path.join(src, "css", "clean.css"), "utf8");
const rtlCss = await readFile(path.join(src, "css", "rtl.css"), "utf8");

await mkdir(path.join(root, "css"), { recursive: true });
await writeFile(path.join(root, "css", "kit.css"), kitCss);
await writeFile(path.join(root, "css", "lab.css"), labCss);
await writeFile(path.join(root, "css", "clean.css"), cleanCss);
await writeFile(path.join(root, "css", "rtl.css"), rtlCss);

/* ---------- components: isolated, copy-ready (Section Lab) ---------- */

await clearDir(path.join(root, "components"));
await mkdir(path.join(root, "components"), { recursive: true });
await writeFile(path.join(root, "components", "component.css"), componentCss);

for (const entry of manifest) {
  const markup = await readFile(path.join(partials, entry.include), "utf8");
  const header = `<!-- ${entry.title}\n     Pattern ${entry.n} — adapted from omnisend.com (public UI), re-skinned for Yozo.\n     Docs: ../docs/${entry.id}.md  ·  Lives in the page as: .yk-${entry.id}\n-->\n`;
  await writeFile(path.join(root, "components", entry.id + ".html"), header + markup);

  const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${entry.title} — Yozo kit</title>
<link rel="stylesheet" href="../css/kit.css">
<link rel="stylesheet" href="component.css">
</head>
<body class="component-page">
<header class="component-bar">
  <a href="../index.html#${entry.id}">← All patterns</a>
  <strong>${String(entry.n).padStart(2, "0")} · ${entry.title}</strong>
  <button type="button" data-copy-self>Copy markup</button>
</header>
<main>
${markup}
</main>
<script src="../js/kit.js"></script>
</body>
</html>`;
  await writeFile(path.join(root, "components", entry.id + "-preview.html"), page);
}

/* ---------- docs markdown ---------- */

await clearDir(path.join(root, "docs"));
await mkdir(path.join(root, "docs"), { recursive: true });

const list = (arr) => arr.map((x) => `- ${x}`).join("\n");

for (const entry of manifest) {
  const md = `# ${String(entry.n).padStart(2, "0")} · ${entry.title}

**Source pattern:** omnisend.com — ${entry.omnisend}
**File:** \`components/${entry.id}.html\`
**Modifiers:** ${entry.chips.join(", ")}

## Why it works

${entry.why}

## Anatomy & behaviour

${list(entry.anatomy)}

## Adapting it for Yozo

${list(entry.yozo)}

## Accessibility

${list(entry.a11y)}

## Reuse

\`\`\`html
<!-- paste ${entry.id}.html where the section belongs, then -->
<link rel="stylesheet" href="css/kit.css">
<script src="js/kit.js" defer></script>
\`\`\`

Live demo: \`index.html#${entry.id}\` · Isolated: \`components/${entry.id}-preview.html\`
`;
  await writeFile(path.join(root, "docs", entry.id + ".md"), md);
}

const docIndex = `# Pattern specs

Every card in the Section Lab, with its source pattern, anatomy, Yozo adaptation notes and accessibility contract.

| # | Pattern | Spec |
|---|---|---|
${manifest.map((e) => `| ${String(e.n).padStart(2, "0")} | ${e.title} | [read](${e.id}.md) · [preview](../components/${e.id}-preview.html) |`).join("\n")}

## Page archetypes

- [Features hub](archetypes/features-hub.md) — /features/
- [Feature detail](archetypes/feature-detail.md) — /features/campaigns.html
- [Integrations directory](archetypes/integrations.md) — /integrations/
- [Customer stories + reviews](archetypes/stories.md) — /stories/ · /reviews/
- [Template gallery](archetypes/templates.md) — /templates/
- [Search + 404](archetypes/search-and-404.md) — /search/ · /404.html
- [Motion extraction, 1:1](animations.md) — /animations/

See \`../README.md\` for setup, tokens and reuse rules.
`;
await writeFile(path.join(root, "docs", "README.md"), docIndex);

/* ---------- brandify helpers ---------- */

const wordmark = (await readFile(path.join(root, "assets", "img", "yozo-wordmark.svg"), "utf8"))
  .trim()
  .replace(/<metadata[\s\S]*?<\/metadata>/g, "")
  .replace(/\s+xmlns:c2pa="[^"]*"/g, "")
  .replace("<svg ", '<svg class="cl-wordmark" aria-hidden="true" focusable="false" ');

const logos = JSON.parse(await readFile(path.join(src, "logos.json"), "utf8"));
const logoSvg = (key) => {
  const logo = logos[key];
  if (!logo) throw new Error("Unknown logo: " + key);
  return `<svg class="cl-logo" viewBox="0 0 24 24" role="img" aria-label="${logo.title}" style="color:${logo.color}">${logo.svg}</svg>`;
};

const yaIcons = {
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z"/>',
  chat: '<path d="M4 12a8 8 0 1 1 3.3 6.5L4 20l1.3-3.6A8 8 0 0 1 4 12Z"/>',
  brand: '<circle cx="12" cy="12" r="8"/><circle cx="9" cy="10" r="1.2"/><circle cx="14" cy="9" r="1.2"/><circle cx="15.5" cy="13" r="1.2"/>',
  send: '<path d="m3 11 18-7-7 18-3-8-8-3Z"/>',
  perf: '<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
  audience: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.6M18 19a5 5 0 0 0-2.5-4.3"/>',
  popups: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 9h17"/>',
  inbox: '<path d="M3.5 13.5 6 5h12l2.5 8.5V19h-17v-5.5Z"/><path d="M3.5 13.5H8l1.5 2.5h5l1.5-2.5h4.5"/>',
  zena: '<path d="M12 3c.6 4.4 4.6 8.4 9 9-4.4.6-8.4 4.6-9 9-.6-4.4-4.6-8.4-9-9 4.4-.6 8.4-4.6 9-9Z"/>',
  reviews: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z"/>',
};
const yaRail = (active) =>
  `<div class="ya__rail" aria-hidden="true"><span class="ya__logo">${wordmark}</span>` +
  Object.entries(yaIcons)
    .map(([k, d]) => `<i class="ya__ico${k === active ? " is-on" : ""}"><svg viewBox="0 0 24 24">${d}</svg>${k === "inbox" ? "<b></b>" : ""}</i>`)
    .join("") +
  `</div>`;

const brandify = (html) =>
  html
    .replace(/\{\{YA_RAIL:([a-z]+)\}\}/g, (_, key) => yaRail(key))
    .replace(/\{\{LOGO:([a-z]+)\}\}/g, (_, key) => logoSvg(key))
    .replace(
      /<span class="yk-brand__mark" aria-hidden="true">Y<\/span>\s*<span class="yk-brand__word">yozo<\/span>/g,
      wordmark + '<span class="visually-hidden">Yozo</span>',
    )
    .replaceAll("{{WORDMARK}}", wordmark);

const esc = (x) => x.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const plain = (t) => t.replaceAll("“", "").replaceAll("”", "").replaceAll("«", "").replaceAll("»", "");

/* ---------- showcase page (Section Lab) ---------- */

const enChrome = (await readFile(path.join(partials, "announce.html"), "utf8")) + "\n" + (await readFile(path.join(partials, "header.html"), "utf8"));
const toc = manifest
  .map((e) => `<li><a href="#${e.id}" data-toc><span>${String(e.n).padStart(2, "0")}</span>${e.title}</a></li>`)
  .join("\n        ");

const sections = [];
for (const entry of manifest) {
  const markup = await readFile(path.join(partials, entry.include), "utf8");
  const stageClass = [
    "doc__stage",
    ["hero", "stats", "arc", "band", "closer", "marquee", "promo", "testimonials"].includes(entry.id)
      ? "doc__stage--flush"
      : "",
    ["spotlight", "stats"].includes(entry.id) ? "doc__stage--dark" : "",
  ]
    .filter(Boolean)
    .join(" ");

  sections.push(`<section class="doc" id="${entry.id}" data-doc>
  <header class="doc__head">
    <span class="doc__num" aria-hidden="true">${String(entry.n).padStart(2, "0")}</span>
    <div class="doc__title">
      <h2>${entry.title}</h2>
      <p class="doc__src">Omnisend → <b>${entry.omnisend}</b></p>
    </div>
    <div class="doc__chips">${entry.chips.map((c) => `<span class="chip">${c}</span>`).join("")}</div>
  </header>

  <div class="${stageClass}">
    ${markup}
  </div>

  <div class="doc__meta">
    <div><h3>Why it works</h3><p>${entry.why}</p></div>
    <div><h3>Anatomy &amp; behaviour</h3><ul>${entry.anatomy.map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div><h3>Adapting it for Yozo</h3><ul>${entry.yozo.map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div><h3>Accessibility</h3><ul>${entry.a11y.map((x) => `<li>${x}</li>`).join("")}</ul></div>
  </div>

  <footer class="doc__foot">
    <p>Pattern ${String(entry.n).padStart(2, "0")} of ${manifest.length} · <code>components/${entry.id}.html</code></p>
    <div class="doc__tools">
      <button class="doc__tool" type="button" data-copy="components/${entry.id}.html">Copy HTML</button>
      <a class="doc__tool" href="components/${entry.id}-preview.html" target="_blank" rel="noopener">Open isolated ↗</a>
      <a class="doc__tool" href="docs/${entry.id}.md" target="_blank" rel="noopener">Spec ↗</a>
    </div>
  </footer>
</section>`);
}

const indexTpl = await readFile(path.join(src, "pages", "index.html"), "utf8");
await writeFile(
  path.join(root, "index.html"),
  indexTpl
    .replace("{{CHROME}}", enChrome)
    .replaceAll("{{HOME_URL}}", "/demo-landing-a.html")
    .replaceAll("{{LANG_SWITCH_URL}}", "/ar/")
    .replace("{{TOC}}", toc)
    .replace("{{DOCS}}", sections.join("\n\n")),
);

/* ---------- shared site builders (English + Saudi Arabic RTL) ---------- */

const cleanDir = path.join(partials, "clean");
const readEnPart = async (id) => {
  const entry = manifest.find((e) => e.id === id);
  const override = path.join(cleanDir, entry.include);
  return readFile(existsSync(override) ? override : path.join(partials, entry.include), "utf8");
};
const readArPart = (file) => readFile(path.join(arPartials, file), "utf8");

// Pricing table ("comparison") intentionally removed from both EN and AR landings.
const enLandingParts = async (heroHtml) => {
  const parts = [heroHtml, '<div class="cl-after">', '<div class="cl-sheet">'];
  for (const id of ["strip", "promo", "tabs"]) parts.push(await readEnPart(id));
  parts.push("</div>", '<div class="cl-dark">');
  for (const id of ["marquee", "stats", "split", "testimonials", "ratings", "band", "support"]) parts.push(await readEnPart(id));
  parts.push('<div class="cl-warm">');
  for (const id of ["arc", "faq"]) parts.push(await readEnPart(id));
  parts.push("</div>");
  for (const id of ["closer", "footer"]) parts.push(await readEnPart(id));
  parts.push("</div>", "</div>");
  return parts;
};

const arLandingParts = async () => {
  const parts = [await readArPart("hero-a.html"), '<div class="cl-after">', '<div class="cl-sheet">'];
  for (const file of ["strip.html", "pains.html", "promo.html", "feature-tabs.html", "onboard.html"]) parts.push(await readArPart(file));
  parts.push("</div>", '<div class="cl-dark">');
  for (const file of ["marquee.html", "stats.html", "split.html", "sizes.html", "testimonials.html", "ratings.html", "band.html", "support.html"]) parts.push(await readArPart(file));
  parts.push('<div class="cl-warm">');
  for (const file of ["arc.html", "faq.html"]) parts.push(await readArPart(file));
  parts.push("</div>");
  for (const file of ["closer.html", "footer.html"]) parts.push(await readArPart(file));
  parts.push("</div>", "</div>");
  return parts;
};

const demoTpl = await readFile(path.join(src, "pages", "demo.html"), "utf8");
const arLandingTpl = await readFile(path.join(arPages, "landing.html"), "utf8");
const enCleanFooter = await readFile(path.join(cleanDir, "footer.html"), "utf8");
const enKitFooter = await readFile(path.join(partials, "footer.html"), "utf8");
const arChrome = (await readArPart("announce.html")) + "\n" + (await readArPart("header.html"));
const arFooter = await readArPart("footer.html");

const enStories = JSON.parse(await readFile(path.join(src, "story-data.json"), "utf8"));
const arStories = JSON.parse(await readFile(path.join(arDir, "story-data.json"), "utf8"));

const makeStoryCards = (stories, basePath, labels) =>
  stories
    .map((r) => {
      const label = r.page ? labels.caseStudy : labels.story;
      return `<a class="yk-story-card" href="${basePath}/${r.slug}.html"><div class="cl-quote-card"><span class="cl-review__mono" aria-hidden="true">${r.initials}</span><p>${esc(r.quote[0])}</p></div><div class="yk-story-card__body"><h3>${esc(r.title)}</h3><div class="yk-story-card__foot">${esc(r.brand)} · ${label}</div></div></a>`;
    })
    .join("\n        ");

const enStoryCards = makeStoryCards(enStories, "/stories", { caseStudy: "read the case study", story: "read the story" });
const arStoryCards = makeStoryCards(arStories, "/ar/stories", { caseStudy: "اقرأ دراسة الحالة", story: "اقرأ القصة" });

const enPageJobs = [
  ["features.html", "features/index.html", "/ar/features/"],
  ["feature-detail.html", "features/campaigns.html", "/ar/features/campaigns.html"],
  ["integrations.html", "integrations/index.html", "/ar/integrations/"],
  ["stories.html", "stories/index.html", "/ar/stories/"],
  ["reviews.html", "reviews/index.html", "/ar/reviews/"],
  ["templates.html", "templates/index.html", "/ar/templates/"],
  ["search.html", "search/index.html", "/ar/search/"],
  ["404.html", "404.html", "/ar/404.html"],
];

const arPageJobs = [
  ["features.html", "ar/features/index.html", "/features/"],
  ["feature-detail.html", "ar/features/campaigns.html", "/features/campaigns.html"],
  ["integrations.html", "ar/integrations/index.html", "/integrations/"],
  ["stories.html", "ar/stories/index.html", "/stories/"],
  ["reviews.html", "ar/reviews/index.html", "/reviews/"],
  ["templates.html", "ar/templates/index.html", "/templates/"],
  ["search.html", "ar/search/index.html", "/search/"],
  ["404.html", "ar/404.html", "/404.html"],
];

const emitSite = async (outDir, { isHandoff }) => {
  const enHomeUrl = isHandoff ? "/" : "/demo-landing-a.html";
  const labRibbon = isHandoff ? "" : '<a class="lab-ribbon" href="/index.html">← Back to the Section Lab</a>';

  // English landings
  if (isHandoff) {
    const heroA = await readFile(path.join(cleanDir, "hero-a.html"), "utf8");
    const htmlA = brandify(
      demoTpl
        .replace("{{CHROME}}", enChrome)
        .replace("{{SEQUENCE}}", (await enLandingParts(heroA)).join("\n"))
        .replace("{{LAB_RIBBON}}", labRibbon)
        .replaceAll("{{HOME_URL}}", enHomeUrl)
        .replaceAll("{{LANG_SWITCH_URL}}", "/ar/"),
    );
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, "index.html"), htmlA);
  } else {
    for (const [heroFile, out] of [
      ["hero.html", "demo-landing.html"],
      ["hero-a.html", "demo-landing-a.html"],
      ["hero-b.html", "demo-landing-b.html"],
    ]) {
      const hero = await readFile(path.join(cleanDir, heroFile), "utf8");
      const html = brandify(
        demoTpl
          .replace("{{CHROME}}", enChrome)
          .replace("{{SEQUENCE}}", (await enLandingParts(hero)).join("\n"))
          .replace("{{LAB_RIBBON}}", labRibbon)
          .replaceAll("{{HOME_URL}}", `/${out}`)
          .replaceAll("{{LANG_SWITCH_URL}}", "/ar/"),
      );
      await writeFile(path.join(outDir, out), html);
    }
  }

  // Arabic landing (/ar/index.html)
  const arHomeHtml = brandify(
    arLandingTpl
      .replace("{{CHROME}}", arChrome)
      .replace("{{SEQUENCE}}", (await arLandingParts()).join("\n"))
      .replaceAll("{{LANG_SWITCH_URL}}", enHomeUrl),
  );
  await mkdir(path.join(outDir, "ar"), { recursive: true });
  await writeFile(path.join(outDir, "ar", "index.html"), arHomeHtml);

  // English inner pages
  for (const [tpl, out, arCounterpart] of enPageJobs) {
    const raw = await readFile(path.join(src, "pages", tpl), "utf8");
    const html = brandify(
      raw
        .replace("{{CHROME}}", enChrome)
        .replace("{{FOOTER}}", enCleanFooter)
        .replace("{{STORY_CARDS}}", enStoryCards)
        .replaceAll("{{HOME_URL}}", enHomeUrl)
        .replaceAll("{{LANG_SWITCH_URL}}", arCounterpart),
    );
    const abs = path.join(outDir, out);
    await mkdir(path.dirname(abs), { recursive: true });
    await writeFile(abs, html);
  }

  // Animations lab page (root workspace only, not in production handoff)
  if (!isHandoff) {
    const animRaw = await readFile(path.join(src, "pages", "animations.html"), "utf8");
    const animHtml = animRaw
      .replace("{{CHROME}}", enChrome)
      .replace("{{FOOTER}}", enKitFooter)
      .replaceAll("{{HOME_URL}}", enHomeUrl)
      .replaceAll("{{LANG_SWITCH_URL}}", "/ar/");
    await mkdir(path.join(outDir, "animations"), { recursive: true });
    await writeFile(path.join(outDir, "animations", "index.html"), animHtml);
  }

  // Arabic inner pages
  for (const [tpl, out, enCounterpart] of arPageJobs) {
    const raw = await readFile(path.join(arPages, tpl), "utf8");
    const html = brandify(
      raw
        .replace("{{CHROME}}", arChrome)
        .replace("{{FOOTER}}", arFooter)
        .replace("{{STORY_CARDS}}", arStoryCards)
        .replaceAll("{{LANG_SWITCH_URL}}", enCounterpart),
    );
    const abs = path.join(outDir, out);
    await mkdir(path.dirname(abs), { recursive: true });
    await writeFile(abs, html);
  }

  // Search indexes
  await writeFile(path.join(outDir, "search-index.json"), await readFile(path.join(src, "search-index.json"), "utf8"));
  await writeFile(path.join(outDir, "ar", "search-index.json"), await readFile(path.join(arDir, "search-index.json"), "utf8"));

  // English story detail pages
  const enBySlug = Object.fromEntries(enStories.map((x) => [x.slug, x]));
  const enStoryTpl = await readFile(path.join(src, "pages", "story-template.html"), "utf8");
  for (const story of enStories) {
    const quote = story.quote.map((p) => `<p>${esc(p)}</p>`).join("\n          ");
    const mentions = story.mentions.map((x) => `<li>${esc(x)}</li>`).join("");
    const related = story.related
      .map((slug) => {
        const r = enBySlug[slug];
        return `<a class="yk-story-card" href="/stories/${r.slug}.html"><div class="cl-quote-card"><span class="cl-review__mono" aria-hidden="true">${r.initials}</span><p>${esc(r.quote[0])}</p></div><div class="yk-story-card__body"><h3>${esc(r.title)}</h3><div class="yk-story-card__foot">${esc(r.brand)} · read the story</div></div></a>`;
      })
      .join("\n        ");
    const tpl = story.page ? await readFile(path.join(src, "pages", story.page), "utf8") : enStoryTpl;
    const html = brandify(
      tpl
        .replaceAll("{{CHROME}}", enChrome)
        .replaceAll("{{FOOTER}}", enCleanFooter)
        .replaceAll("{{HOME_URL}}", enHomeUrl)
        .replaceAll("{{LANG_SWITCH_URL}}", `/ar/stories/${story.slug}.html`)
        .replaceAll("{{BRAND}}", esc(story.brand))
        .replaceAll("{{TITLE}}", esc(story.title))
        .replaceAll("{{TITLE_PLAIN}}", esc(plain(story.title)))
        .replaceAll("{{QUOTE}}", quote)
        .replaceAll("{{MENTIONS}}", mentions)
        .replaceAll("{{INITIALS}}", story.initials)
        .replaceAll("{{SLUG}}", story.slug)
        .replaceAll("{{RELATED}}", related),
    );
    const abs = path.join(outDir, "stories", story.slug + ".html");
    await mkdir(path.dirname(abs), { recursive: true });
    await writeFile(abs, html);
  }

  // Arabic story detail pages
  const arBySlug = Object.fromEntries(arStories.map((x) => [x.slug, x]));
  const arStoryTpl = await readFile(path.join(arPages, "story-template.html"), "utf8");
  for (const story of arStories) {
    const quote = story.quote.map((p) => `<p>${esc(p)}</p>`).join("\n          ");
    const mentions = story.mentions.map((x) => `<li>${esc(x)}</li>`).join("");
    const related = story.related
      .map((slug) => {
        const r = arBySlug[slug];
        return `<a class="yk-story-card" href="/ar/stories/${r.slug}.html"><div class="cl-quote-card"><span class="cl-review__mono" aria-hidden="true">${r.initials}</span><p>${esc(r.quote[0])}</p></div><div class="yk-story-card__body"><h3>${esc(r.title)}</h3><div class="yk-story-card__foot">${esc(r.brand)} · اقرأ القصة</div></div></a>`;
      })
      .join("\n        ");
    const tpl = story.page ? await readFile(path.join(arPages, story.page), "utf8") : arStoryTpl;
    const html = brandify(
      tpl
        .replaceAll("{{CHROME}}", arChrome)
        .replaceAll("{{FOOTER}}", arFooter)
        .replaceAll("{{LANG_SWITCH_URL}}", `/stories/${story.slug}.html`)
        .replaceAll("{{BRAND}}", esc(story.brand))
        .replaceAll("{{TITLE}}", esc(story.title))
        .replaceAll("{{TITLE_PLAIN}}", esc(plain(story.title)))
        .replaceAll("{{QUOTE}}", quote)
        .replaceAll("{{MENTIONS}}", mentions)
        .replaceAll("{{INITIALS}}", story.initials)
        .replaceAll("{{SLUG}}", story.slug)
        .replaceAll("{{RELATED}}", related),
    );
    const abs = path.join(outDir, "ar", "stories", story.slug + ".html");
    await mkdir(path.dirname(abs), { recursive: true });
    await writeFile(abs, html);
  }
};

// 1. Emit into workspace root (for local preview + Section Lab)
await emitSite(root, { isHandoff: false });

// Legacy retired story redirects in workspace root only
for (const slug of ["koay-silver", "breathe", "nora-elbatran", "zee"]) {
  await writeFile(
    path.join(root, "stories", slug + ".html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Customer stories | Yozo</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=/stories/"><link rel="canonical" href="/stories/"></head><body><p><a href="/stories/">Customer stories</a></p></body></html>\n`,
  );
}

// 2. Emit clean production developer handoff bundle in dist/yozo-handoff/ (root-relative '/')
//    and optional subpath build in dist/gh-pages/ when BASE_PATH is set (e.g. '/yozo-website').
const basePath = (process.env.BASE_PATH || "").replace(/\/+$/, "");
const applyBase = (html, base) =>
  base
    ? html
        .replaceAll('href="/', `href="${base}/`)
        .replaceAll('src="/', `src="${base}/`)
        .replaceAll('action="/', `action="${base}/`)
        .replaceAll('data-search-index="/', `data-search-index="${base}/`)
    : html;

const buildBundle = async (targetDir, base) => {
  await clearDir(targetDir);
  await emitSite(targetDir, { isHandoff: true });

  if (base) {
    const walk = async (dir) => {
      for (const entry of await readdir(dir, { withFileTypes: true })) {
        const p = path.join(dir, entry.name);
        if (entry.isDirectory()) await walk(p);
        else if (entry.name.endsWith(".html")) {
          await writeFile(p, applyBase(await readFile(p, "utf8"), base));
        }
      }
    };
    await walk(targetDir);
  }

  await mkdir(path.join(targetDir, "css"), { recursive: true });
  await writeFile(path.join(targetDir, "css", "kit.css"), kitCss);
  await writeFile(path.join(targetDir, "css", "clean.css"), cleanCss);
  await writeFile(path.join(targetDir, "css", "rtl.css"), rtlCss);

  await mkdir(path.join(targetDir, "js"), { recursive: true });
  await writeFile(path.join(targetDir, "js", "kit.js"), await readFile(path.join(root, "js", "kit.js")));
  await writeFile(path.join(targetDir, "js", "clean.js"), await readFile(path.join(root, "js", "clean.js")));

  await copyTree(path.join(root, "assets"), path.join(targetDir, "assets"));
  await writeFile(path.join(targetDir, "robots.txt"), "User-agent: *\nAllow: /\n");
};

const handoffDir = path.join(root, "dist", "yozo-handoff");
await buildBundle(handoffDir, "");
if (basePath) {
  await buildBundle(path.join(root, "dist", "gh-pages"), basePath);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://yozo.ai/</loc></url>
  <url><loc>https://yozo.ai/features/</loc></url>
  <url><loc>https://yozo.ai/features/campaigns.html</loc></url>
  <url><loc>https://yozo.ai/integrations/</loc></url>
  <url><loc>https://yozo.ai/templates/</loc></url>
  <url><loc>https://yozo.ai/stories/</loc></url>
  <url><loc>https://yozo.ai/stories/peach-mint.html</loc></url>
  <url><loc>https://yozo.ai/stories/full-slang.html</loc></url>
  <url><loc>https://yozo.ai/stories/smarty-snacks.html</loc></url>
  <url><loc>https://yozo.ai/reviews/</loc></url>
  <url><loc>https://yozo.ai/ar/</loc></url>
  <url><loc>https://yozo.ai/ar/features/</loc></url>
  <url><loc>https://yozo.ai/ar/features/campaigns.html</loc></url>
  <url><loc>https://yozo.ai/ar/integrations/</loc></url>
  <url><loc>https://yozo.ai/ar/templates/</loc></url>
  <url><loc>https://yozo.ai/ar/stories/</loc></url>
  <url><loc>https://yozo.ai/ar/stories/peach-mint.html</loc></url>
  <url><loc>https://yozo.ai/ar/stories/full-slang.html</loc></url>
  <url><loc>https://yozo.ai/ar/stories/smarty-snacks.html</loc></url>
  <url><loc>https://yozo.ai/ar/reviews/</loc></url>
</urlset>
`;
await writeFile(path.join(root, "sitemap.xml"), sitemap);
await writeFile(path.join(handoffDir, "sitemap.xml"), sitemap);

if (existsSync(path.join(root, "HANDOFF.md"))) {
  await writeFile(path.join(handoffDir, "HANDOFF.md"), await readFile(path.join(root, "HANDOFF.md")));
}

// Copy hand-written docs into root docs/
await copyTree(path.join(src, "docs"), path.join(root, "docs"));

console.log(`built EN + AR RTL sites (${manifest.length} kit patterns) → root + dist/yozo-handoff/`);
