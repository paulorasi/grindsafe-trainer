import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE_URL,
  SITE_NAME,
  OG_IMAGE,
  pageList,
  featureMenu,
  buildStructuredData,
} from "../src/app/seoContent.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, "..", "dist");
const originalHtml = readFileSync(join(distDir, "index.html"), "utf8");

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeJson(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function renderHead(page, { noindex = false } = {}) {
  const title = page.title;
  const description = page.description;
  const canonical = page.canonical;
  const robots = noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large";

  const lines = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" data-rh="true" />`,
    `<meta name="robots" content="${robots}" data-rh="true" />`,
  ];

  if (!noindex && canonical) {
    lines.push(`<link rel="canonical" href="${escapeHtml(canonical)}" data-rh="true" />`);
    lines.push(`<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" data-rh="true" />`);
    lines.push(`<meta property="og:type" content="website" data-rh="true" />`);
    lines.push(`<meta property="og:title" content="${escapeHtml(title)}" data-rh="true" />`);
    lines.push(`<meta property="og:description" content="${escapeHtml(description)}" data-rh="true" />`);
    lines.push(`<meta property="og:url" content="${escapeHtml(canonical)}" data-rh="true" />`);
    lines.push(`<meta property="og:image" content="${escapeHtml(OG_IMAGE)}" data-rh="true" />`);
    lines.push(`<meta name="twitter:card" content="summary_large_image" data-rh="true" />`);
    lines.push(`<meta name="twitter:title" content="${escapeHtml(title)}" data-rh="true" />`);
    lines.push(`<meta name="twitter:description" content="${escapeHtml(description)}" data-rh="true" />`);
    lines.push(`<meta name="twitter:image" content="${escapeHtml(OG_IMAGE)}" data-rh="true" />`);
    lines.push(`<meta name="twitter:url" content="${escapeHtml(canonical)}" data-rh="true" />`);
    lines.push(
      `<script type="application/ld+json" data-rh="true">${escapeJson(buildStructuredData(page))}</script>`
    );
  }

  return lines.join("\n    ");
}

function renderNav(currentPath) {
  return pageList
    .map((page) => {
      const active = page.routePath === currentPath ? ' aria-current="page"' : "";
      return `<a href="${escapeHtml(page.routePath)}"${active}>${escapeHtml(page.navLabel)}</a>`;
    })
    .join("\n        ");
}

function renderFeatureFallback(page) {
  const stats = page.stats
    ? `<div class="seo-fallback-stats">
          ${page.stats
            .map(
              (stat) =>
                `<p><strong>${escapeHtml(stat.value)}</strong> ${escapeHtml(stat.label)}</p>`
            )
            .join("\n          ")}
        </div>`
    : "";

  const cta = page.cta
    ? `<p class="seo-fallback-cta"><a href="${escapeHtml(page.cta.href)}"><strong>${escapeHtml(page.cta.label)}</strong></a>${page.cta.description ? ` — ${escapeHtml(page.cta.description)}` : ""}</p>`
    : "";

  const snapshot = page.snapshot
    ? `<section id="overview">
          <h2>${escapeHtml(page.snapshot.title)}</h2>
          <p>${escapeHtml(page.snapshot.paragraph)}</p>
          <p>${page.snapshot.chips.map((chip) => escapeHtml(chip)).join(" · ")}</p>
          ${
            page.visual
              ? `<p><strong>${escapeHtml(page.visual.label)}</strong> — ${escapeHtml(page.visual.caption)}</p>`
              : ""
          }
        </section>`
    : "";

  const featureCards =
    page.featureLinks && page.featureLinks.length > 0
      ? `<section id="feature-links">
          <h2>Explore the features</h2>
          <ul>
            ${page.featureLinks
              .map(
                (item) =>
                  `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a> — ${escapeHtml(item.description)}${
                    item.toolHref
                      ? ` <a href="${escapeHtml(item.toolHref)}">${escapeHtml(item.toolLabel)}</a>`
                      : ""
                  }</li>`
              )
              .join("\n            ")}
          </ul>
        </section>`
      : "";

  const steps = page.steps
    ? `<section id="how-it-works">
          <h2>${escapeHtml(page.steps.title)}</h2>
          <p>${escapeHtml(page.steps.subtitle)}</p>
          <ol>
            ${page.steps.items
              .map(
                (item) =>
                  `<li><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></li>`
              )
              .join("\n            ")}
          </ol>
        </section>`
    : "";

  const highlights = page.highlights
    ? `<section id="highlights">
          <h2>${escapeHtml(page.highlights.title)}</h2>
          <p>${escapeHtml(page.highlights.subtitle)}</p>
          <ul>
            ${page.highlights.items
              .map(
                (item) =>
                  `<li><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></li>`
              )
              .join("\n            ")}
          </ul>
        </section>`
    : "";

  const workflow = page.workflow
    ? `<section id="workflow">
          <h2>${escapeHtml(page.workflow.title)}</h2>
          <p>${escapeHtml(page.workflow.paragraph)}</p>
          <ul>
            ${page.workflow.bullets
              .map((bullet) => `<li>${escapeHtml(bullet)}</li>`)
              .join("\n            ")}
          </ul>
        </section>`
    : "";

  const faqs =
    page.faqs && page.faqs.length > 0
      ? `<section id="faq">
          <h2>Frequently asked questions</h2>
          ${page.faqs
            .map(
              (faq) =>
                `<div><h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p></div>`
            )
            .join("\n          ")}
        </section>`
      : "";

  const related = !page.isFeatureHub
    ? `<section id="related-features">
          <h2>Explore the other features</h2>
          <ul>
            ${featureMenu
              .filter((item) => item.routePath !== page.routePath)
              .map(
                (item) =>
                  `<li><a href="${escapeHtml(item.routePath)}">${escapeHtml(item.navLabel)}</a> — ${escapeHtml(item.cardDescription || item.description)}</li>`
              )
              .join("\n            ")}
          </ul>
        </section>`
    : "";

  return `
      <div class="seo-fallback">
        <header class="seo-fallback-header">
          <a class="seo-fallback-brand" href="/">GrindSafe</a>
          <nav class="seo-fallback-nav" aria-label="Primary">
            ${renderNav(page.routePath)}
          </nav>
        </header>
        <main class="seo-fallback-main">
          <p class="seo-fallback-eyebrow">${escapeHtml(page.eyebrow || "Free & open-source preflop poker trainer")}</p>
          <h1>${escapeHtml(page.h1)}</h1>
          <p class="seo-fallback-intro">${escapeHtml(page.intro)}</p>
          ${stats}
          ${cta}
          ${snapshot}
          ${featureCards}
          ${steps}
          ${highlights}
          ${workflow}
          ${faqs}
          ${related}
        </main>
        <footer class="seo-fallback-footer">
          <p>GrindSafe is a free, open-source poker range trainer. <a href="https://github.com/grindsafes/preflop-trainer">View source on GitHub</a>.</p>
        </footer>
      </div>
    `;
}

function renderHomeFallback(page) {
  const builtBy = page.builtBy
    ? `<p class="seo-fallback-built-by"><a href="${escapeHtml(page.builtBy.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(page.builtBy.prefix)} <img src="${escapeHtml(page.builtBy.image)}" alt="${escapeHtml(page.builtBy.name)}" width="22" height="22" referrerpolicy="no-referrer" /> ${escapeHtml(page.builtBy.name)}</a></p>`
    : "";

  const trustPoints =
    page.trustPoints && page.trustPoints.length > 0
      ? `<ul class="seo-fallback-trust">${page.trustPoints
          .map((point) => `<li>${escapeHtml(point)}</li>`)
          .join("")}</ul>`
      : "";

  const ctas = `<p class="seo-fallback-cta"><a href="/trainer/"><strong>Start Training</strong></a> or <a href="/charts/">Build a Range Chart</a></p>`;

  const featureOverview =
    page.featureLinks && page.featureLinks.length > 0
      ? `<section id="feature-overview">
          <p>${escapeHtml(page.featureOverview.kicker)}</p>
          <h2>${escapeHtml(page.featureOverview.title)}</h2>
          <p>${escapeHtml(page.featureOverview.subtitle)}</p>
          <ul>
            ${page.featureLinks
              .map(
                (item) =>
                  `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a> — ${escapeHtml(item.description)}${
                    item.tags && item.tags.length > 0
                      ? ` (${item.tags.map((tag) => escapeHtml(tag)).join(", ")})`
                      : ""
                  } <a href="${escapeHtml(item.toolHref)}">${escapeHtml(item.toolLabel)}</a></li>`
              )
              .join("\n            ")}
          </ul>
          <p><a href="${escapeHtml(page.featureOverview.allHref)}">${escapeHtml(page.featureOverview.allLabel)}</a></p>
        </section>`
      : "";

  const steps = page.steps
    ? `<section id="how-it-works">
          <h2>${escapeHtml(page.steps.title)}</h2>
          <p>${escapeHtml(page.steps.subtitle)}</p>
          <ol>
            ${page.steps.items
              .map(
                (item) =>
                  `<li><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></li>`
              )
              .join("\n            ")}
          </ol>
        </section>`
    : "";

  const workflow = page.workflow
    ? `<section id="workflow">
          <h2>${escapeHtml(page.workflow.title)}</h2>
          <p>${escapeHtml(page.workflow.paragraph)}</p>
          <ul>
            ${page.workflow.bullets
              .map((bullet) => `<li>${escapeHtml(bullet)}</li>`)
              .join("\n            ")}
          </ul>
        </section>`
    : "";

  const faqs =
    page.faqs && page.faqs.length > 0
      ? `<section id="faq">
          <h2>Frequently asked questions</h2>
          ${page.faqs
            .map(
              (faq) =>
                `<div><h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p></div>`
            )
            .join("\n          ")}
        </section>`
      : "";

  return `
      <div class="seo-fallback">
        <header class="seo-fallback-header">
          <a class="seo-fallback-brand" href="/">GrindSafe</a>
          <nav class="seo-fallback-nav" aria-label="Primary">
            ${renderNav(page.routePath)}
          </nav>
        </header>
        <main class="seo-fallback-main">
          ${builtBy}
          <p class="seo-fallback-eyebrow">Free &amp; open-source preflop poker trainer</p>
          <h1>${escapeHtml(page.h1)}</h1>
          <p class="seo-fallback-intro">${escapeHtml(page.intro)}</p>
          ${trustPoints}
          ${ctas}
          ${featureOverview}
          ${steps}
          ${workflow}
          ${faqs}
        </main>
        <footer class="seo-fallback-footer">
          <p>GrindSafe is a free, open-source poker range trainer. <a href="https://github.com/grindsafes/preflop-trainer">View source on GitHub</a>.</p>
        </footer>
      </div>
    `;
}

function renderFallback(page) {
  if (page.homeLanding) return renderHomeFallback(page);
  if (page.featureLanding) return renderFeatureFallback(page);

  const sections = page.sections
    .map((section) => {
      const paragraphs = (section.paragraphs ?? [])
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join("\n          ");
      const bullets =
        section.bullets && section.bullets.length > 0
          ? `<ul>\n${section.bullets
              .map((bullet) => `<li>${escapeHtml(bullet)}</li>`)
              .join("\n")}\n          </ul>`
          : "";
      return `<section id="${escapeHtml(section.id)}">
          <h2>${escapeHtml(section.title)}</h2>
          ${paragraphs}
          ${bullets}
        </section>`;
    })
    .join("\n        ");

  const faqs =
    page.faqs && page.faqs.length > 0
      ? `<section id="faq">
          <h2>Frequently asked questions</h2>
          ${page.faqs
            .map(
              (faq) =>
                `<div><h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p></div>`
            )
            .join("\n          ")}
        </section>`
      : "";

  const cta = page.cta
    ? `<p class="seo-fallback-cta"><a href="${escapeHtml(page.cta.href)}"><strong>${escapeHtml(page.cta.label)}</strong></a>${page.cta.description ? ` — ${escapeHtml(page.cta.description)}` : ""}</p>`
    : "";

  const featureLinks =
    page.featureLinks && page.featureLinks.length > 0
      ? `<section id="feature-links">
          <h2>Explore the features</h2>
          <ul>
            ${page.featureLinks
              .map(
                (item) =>
                  `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a> — ${escapeHtml(item.description)}</li>`
              )
              .join("\n            ")}
          </ul>
        </section>`
      : "";

  const guideLink = page.guideLink
    ? `<p class="seo-fallback-cta"><a href="${escapeHtml(page.guideLink.to)}">${escapeHtml(page.guideLink.label)}</a></p>`
    : "";

  return `
      <div class="seo-fallback">
        <header class="seo-fallback-header">
          <a class="seo-fallback-brand" href="/">GrindSafe</a>
          <nav class="seo-fallback-nav" aria-label="Primary">
            ${renderNav(page.routePath)}
          </nav>
        </header>
        <main class="seo-fallback-main">
          <p class="seo-fallback-eyebrow">Free &amp; open-source preflop poker trainer</p>
          <h1>${escapeHtml(page.h1)}</h1>
          <p class="seo-fallback-intro">${escapeHtml(page.intro)}</p>
          ${cta}
          ${featureLinks}
          ${sections}
          ${faqs}
          ${guideLink}
        </main>
        <footer class="seo-fallback-footer">
          <p>GrindSafe is a free, open-source poker range trainer. <a href="https://github.com/grindsafes/preflop-trainer">View source on GitHub</a>.</p>
        </footer>
      </div>
    `;
}

function renderNotFoundFallback() {
  return `
      <div class="seo-fallback">
        <header class="seo-fallback-header">
          <a class="seo-fallback-brand" href="/">GrindSafe</a>
          <nav class="seo-fallback-nav" aria-label="Primary">
            ${renderNav("")}
          </nav>
        </header>
        <main class="seo-fallback-main seo-fallback-404">
          <p class="seo-fallback-eyebrow">404</p>
          <h1>Page not found</h1>
          <p class="seo-fallback-intro">The page you are looking for does not exist. Head back to the GrindSafe homepage to keep training your preflop ranges.</p>
          <p><a href="/">Return to GrindSafe</a></p>
        </main>
      </div>
    `;
}

function injectPage(baseHtml, head, bodyContent) {
  let html = baseHtml.replace(
    /<!--seo-start-->[\s\S]*?<!--seo-end-->/,
    `<!--seo-start-->\n    ${head}\n    <!--seo-end-->`
  );

  const rootPattern = /<div id="root"><\/div>/;
  if (!rootPattern.test(html)) {
    throw new Error("Could not find empty <div id=\"root\"></div> in dist/index.html");
  }
  html = html.replace(rootPattern, `<div id="root">${bodyContent}\n    </div>`);
  return html;
}

for (const page of pageList) {
  const html = injectPage(
    originalHtml,
    renderHead(page),
    renderFallback(page)
  );
  const slug = page.routePath.replace(/^\/|\/$/g, "");
  const target = slug
    ? join(distDir, slug, "index.html")
    : join(distDir, "index.html");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html, "utf8");
  console.log(`Prerendered ${page.routePath} -> ${target}`);
}

const notFoundPage = {
  title: "Page Not Found | GrindSafe",
  description: "The page you are looking for could not be found on GrindSafe.",
  canonical: `${SITE_URL}/`,
};

const notFoundHtml = injectPage(
  originalHtml,
  renderHead(notFoundPage, { noindex: true }),
  renderNotFoundFallback()
);
writeFileSync(join(distDir, "404.html"), notFoundHtml, "utf8");
console.log("Generated 404.html");
