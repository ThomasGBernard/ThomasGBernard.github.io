/*
 * Post-build step for GitHub Pages.
 *
 * The site is a single-page React app. Without this script, GitHub Pages
 * has no file for /services, /about, etc., answers with its 404 page and
 * the spa-github-pages trick redirects the browser. Visitors see the page,
 * but crawlers and link previews (LinkedIn, Google) get an HTTP 404.
 *
 * This script writes one copy of build/index.html per route
 * (build/services.html, build/about.html, ...). GitHub Pages serves
 * /services from services.html with HTTP 200, and React Router renders the
 * right page. Each copy gets its own title, description and og:url, so
 * link previews show the page that was shared.
 */
const fs = require("fs");
const path = require("path");

const SITE = "https://thomasgbernard.github.io";
const BUILD = path.join(__dirname, "..", "build");

const routes = require("./routes").slice();

// Old URLs that React Router redirects to a current page: same file content,
// og:url pointing to the target page.
const aliases = {
  terms: "legal",
  privacy: "legal",
  experience: "about",
  education: "about",
  publications: "portfolio",
  outreach: "portfolio",
};
for (const [alias, target] of Object.entries(aliases)) {
  const page = routes.find((r) => r.route === target);
  routes.push({ ...page, route: alias, canonical: target });
}

const escapeHtml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) {
    throw new Error(`meta ${attr}="${key}" not found in build/index.html`);
  }
  return html.replace(re, `$1${escapeHtml(value)}$2`);
}

const indexPath = path.join(BUILD, "index.html");
const index = fs.readFileSync(indexPath, "utf8");

// Italian pages go to build/it/, with the translations of src/i18n/it.json
const italian = require("../src/i18n/it.json");
fs.mkdirSync(path.join(BUILD, "it"), { recursive: true });

function writePage(page, lang, file) {
  const t = (text) => (lang === "it" ? italian[text] || text : text);
  const url = (l) =>
    `${SITE}${l === "it" ? "/it" : ""}/${page.canonical || page.route}`;
  let html = index
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(
      /<title>[^<]*<\/title>/,
      `<title>${escapeHtml(t(page.title))}</title>`
    )
    .replace(
      "</head>",
      `<link rel="alternate" hreflang="en" href="${url("en")}">` +
        `<link rel="alternate" hreflang="it" href="${url("it")}">` +
        `<link rel="alternate" hreflang="x-default" href="${url("en")}"></head>`
    );
  html = setMeta(html, "property", "og:title", t(page.title));
  html = setMeta(html, "property", "og:url", url(lang));
  if (page.description) {
    html = setMeta(html, "name", "description", t(page.description));
    html = setMeta(html, "property", "og:description", t(page.description));
  }
  fs.writeFileSync(path.join(BUILD, file), html);
  console.log(`static page: ${file}`);
}

for (const page of routes) {
  writePage(page, "en", `${page.route}.html`);
  writePage(page, "it", `it/${page.route}.html`);
}
// /it/ itself
const home = routes.find((r) => r.route === "home");
writePage({ ...home, canonical: "" }, "it", "it/index.html");
