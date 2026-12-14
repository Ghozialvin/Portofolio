// Runs after `vite build` (see the "build" script in package.json).
//
// GitHub Pages only serves real files, so every public page gets its own dist/<page>/index.html
// with the right <title>, description and canonical URL. Without these files, /projects/ would answer
// "404 Not Found" and Google would never index it. Also writes sitemap.xml, robots.txt, 404.html
// (SPA fallback, e.g. for /admin) and .nojekyll.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PAGES, SITE_URL, pageUrl } from "../src/lib/seo.js";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const replaceTag = (html, pattern, value, label) => {
  if (!pattern.test(html)) throw new Error(`generate-seo: ${label} not found in dist/index.html`);
  return html.replace(pattern, (_, open, close) => `${open}${value}${close}`);
};

const renderPage = (page, extraHead = "") => {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = pageUrl(page.path);

  let html = template;
  html = replaceTag(html, /(<title>)[^<]*(<\/title>)/, title, "<title>");
  html = replaceTag(html, /(<meta name="description" content=")[^"]*(")/, description, "meta description");
  html = replaceTag(html, /(<link rel="canonical" href=")[^"]*(")/, url, "canonical");
  html = replaceTag(html, /(<meta property="og:url" content=")[^"]*(")/, url, "og:url");
  html = replaceTag(html, /(<meta property="og:title" content=")[^"]*(")/, title, "og:title");
  html = replaceTag(html, /(<meta property="og:description" content=")[^"]*(")/, description, "og:description");
  html = replaceTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, title, "twitter:title");
  html = replaceTag(html, /(<meta name="twitter:description" content=")[^"]*(")/, description, "twitter:description");
  return extraHead ? html.replace("</head>", `    ${extraHead}\n</head>`) : html;
};

const write = (relativePath, content) => {
  const file = join(dist, relativePath);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  console.log(`  ✓ dist/${relativePath.replace(/\\/g, "/")}`);
};

console.log("generate-seo:");

// 1. One HTML file per public page
for (const page of Object.values(PAGES)) {
  const out = page.path === "/" ? "index.html" : join(page.path.replace(/^\/|\/$/g, ""), "index.html");
  write(out, renderPage(page));
}

// 2. Fallback for any other URL (admin pages, old links): loads the app but is never indexed
write(
  "404.html",
  renderPage(
    { ...PAGES.home, title: "Page not found | Ghozi Alvin Karim - Portfolio" },
    '<meta name="robots" content="noindex" />'
  )
);

// 3. Sitemap
const today = new Date().toISOString().slice(0, 10);
const urls = Object.values(PAGES)
  .map(
    (page) =>
      `  <url>\n    <loc>${pageUrl(page.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${page.path === "/" ? "1.0" : "0.8"}</priority>\n  </url>`
  )
  .join("\n");
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

// 4. robots.txt (valid because the site is at the root of the domain)
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// 5. Tell GitHub Pages not to run Jekyll on the build output
write(".nojekyll", "");
