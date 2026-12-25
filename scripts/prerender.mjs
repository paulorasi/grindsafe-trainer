import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE_URL,
  SITE_NAME,
  OG_IMAGE,
  pageList,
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

function renderFallback(page) {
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
