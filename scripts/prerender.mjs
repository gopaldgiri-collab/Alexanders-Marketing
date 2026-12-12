import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { Route, Routes, StaticRouter } from "react-router-dom";
import { createServer, loadEnv } from "vite";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const CITY_SLUGS = ["pune", "mumbai", "dubai", "london"];
const INTEREST_SLUGS = [
  "cricket", "travel", "coffee", "books", "movies", "music",
  "football", "photography", "food", "fitness", "gaming", "running",
];
const ENV = loadEnv("production", ROOT, "VITE_");
const CANONICAL_SITE_URL = "https://alexanders.life";
const configuredSiteURL = (ENV.VITE_SITE_URL || process.env.VITE_SITE_URL || CANONICAL_SITE_URL).replace(/\/+$/, "");
if (configuredSiteURL !== CANONICAL_SITE_URL) {
  throw new Error(`VITE_SITE_URL must be ${CANONICAL_SITE_URL} for canonical marketing URLs.`);
}
const SITE_URL = CANONICAL_SITE_URL;

const esc = (value) => String(value ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");
const jsonForScript = (value) => JSON.stringify(value).replace(/</g, "\\u003c");

function stripHead(template) {
  return template
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+(name|property)="(description|robots|og:[^"]+|twitter:[^"]+)"[^>]*>/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>/gi, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");
}

function headTags(head, dynamicCanonical = false) {
  const tags = [`<title>${esc(head.title)}</title>`];
  head.meta.forEach(([attribute, key, value]) => {
    tags.push(`<meta ${attribute}="${key}" content="${esc(value)}">`);
  });
  if (head.canonical) {
    tags.push(`<link rel="canonical" href="${esc(head.canonical)}">`);
  }
  if (dynamicCanonical) {
    tags.push(`<script>(function(){var p=location.pathname.replace(/\\/+$/,"")||"/";var u=${JSON.stringify(SITE_URL)}+(p==="/"?"/":p);var l=document.querySelector('link[rel="canonical"]');if(!l){l=document.createElement("link");l.rel="canonical";document.head.appendChild(l);}l.href=u;var m=document.querySelector('meta[property="og:url"]');if(!m){m=document.createElement("meta");m.setAttribute("property","og:url");document.head.appendChild(m);}m.content=u;})();</script>`);
  }
  head.jsonLd.forEach((data) => tags.push(`<script type="application/ld+json">${jsonForScript(data)}</script>`));
  return tags.join("");
}

function routeHtml(template, head, content, isRoot) {
  const html = stripHead(template).replace("</head>", `${headTags(head, isRoot)}</head>`);
  const guard = isRoot
    ? `<script>(function(){var p=location.pathname.replace(/\\/+$/,"")||"/";if(p!=="/"){var m=document.querySelector('meta[name="robots"]');if(m)m.setAttribute("content","noindex, nofollow");var r=document.getElementById("root");if(r)r.innerHTML="";}})();</script>`
    : "";
  return html.replace(/<div id="root"><\/div>/, `<div id="root">${content}</div>${guard}`);
}

async function writeRoute(route, html) {
  if (route === "/") {
    await fs.writeFile(path.join(DIST, "index.html"), html);
    return;
  }
  const relative = route.slice(1);
  const routeDirectory = path.join(DIST, relative);
  await fs.mkdir(routeDirectory, { recursive: true });
  await Promise.all([
    fs.writeFile(path.join(DIST, `${relative}.html`), html),
    fs.writeFile(path.join(routeDirectory, "index.html"), html),
  ]);
}

async function main() {
  const template = await fs.readFile(path.join(DIST, "index.html"), "utf8");
  const vite = await createServer({
    configFile: path.join(ROOT, "vite.config.js"),
    mode: "production",
    root: ROOT,
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "error",
  });

  try {
    const [
      { default: Home },
      { default: HowItWorks },
      { default: Properties },
      { default: Economy },
      { default: Life },
      { default: About },
      { default: Faq },
      { default: Contact },
      { default: FeaturePage },
      { default: World },
      { default: Business },
      { default: Citizens },
      { default: LegalPage },
      { SeoLanding, CityHub, InterestHub },
    ] = await Promise.all([
      vite.ssrLoadModule("/src/pages/marketing/Home.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/HowItWorks.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/Properties.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/Economy.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/Life.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/About.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/Faq.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/Contact.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/FeaturePage.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/WorldPublic.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/BusinessPublic.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/CitizensPublic.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/LegalPage.jsx"),
      vite.ssrLoadModule("/src/pages/marketing/SeoPages.jsx"),
    ]);

    const routes = [
      { path: "/", match: "/", element: React.createElement(Home) },
      { path: "/how-it-works", element: React.createElement(HowItWorks) },
      { path: "/properties", element: React.createElement(Properties) },
      { path: "/economy", element: React.createElement(Economy) },
      { path: "/life", element: React.createElement(Life) },
      { path: "/about", element: React.createElement(About) },
      { path: "/faq", element: React.createElement(Faq) },
      { path: "/contact", indexable: false, element: React.createElement(Contact) },
      { path: "/world", element: React.createElement(World) },
      { path: "/business", element: React.createElement(Business) },
      { path: "/citizens", element: React.createElement(Citizens) },
      { path: "/discover", element: React.createElement(FeaturePage, { page: "discover" }) },
      { path: "/dating", element: React.createElement(FeaturePage, { page: "dating" }) },
      { path: "/friendship", element: React.createElement(FeaturePage, { page: "friendship" }) },
      { path: "/experiences", element: React.createElement(FeaturePage, { page: "experiences" }) },
      { path: "/terms", indexable: false, element: React.createElement(LegalPage, { page: "terms" }) },
      { path: "/privacy", indexable: false, element: React.createElement(LegalPage, { page: "privacy" }) },
      { path: "/digital-economy-disclaimer", element: React.createElement(LegalPage, { page: "disclaimer" }) },
      ...[
        "meet-people", "make-friends", "travel-friends", "activity-partners", "social-discovery",
      ].map((page) => ({ path: `/${page}`, element: React.createElement(SeoLanding, { page }) })),
      ...CITY_SLUGS.flatMap((city) => [
        { path: `/people/${city}`, match: "/people/:city", element: React.createElement(CityHub) },
        { path: `/dating/${city}`, match: "/dating/:city", element: React.createElement(CityHub, { dating: true }) },
      ]),
      ...INTEREST_SLUGS.map((slug) => ({
        path: `/interests/${slug}`,
        match: "/interests/:slug",
        element: React.createElement(InterestHub),
      })),
    ];

    for (const route of routes) {
      let head;
      globalThis.__ALEX_SEO__ = (value) => { head = value; };
      const content = renderToString(
        React.createElement(StaticRouter, { location: route.path },
          React.createElement(Routes, null,
            React.createElement(Route, { path: route.match || route.path, element: route.element }))),
      );
      if (!head) throw new Error(`Marketing route did not declare SEO metadata: ${route.path}`);
      if (!/<h1[\s>]/.test(content)) throw new Error(`Marketing route rendered no heading: ${route.path}`);
      await writeRoute(route.path, routeHtml(template, head, content, route.path === "/"));
    }

    const sitemap = routes.filter(({ indexable }) => indexable !== false).map(({ path: route }) =>
      `  <url><loc>${esc(`${SITE_URL}${route === "/" ? "/" : route}`)}</loc><changefreq>weekly</changefreq><priority>${route === "/" ? "1.0" : route.split("/").length === 2 ? "0.8" : "0.6"}</priority></url>`,
    );
    await Promise.all([
      fs.writeFile(path.join(DIST, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.join("\n")}\n</urlset>\n`),
      fs.writeFile(path.join(DIST, "robots.txt"),
        `User-agent: *\nAllow: /\nDisallow: /login\nDisallow: /register\nDisallow: /forgot-password\nDisallow: /reset-password\nDisallow: /onboarding\nDisallow: /dashboard\nDisallow: /profile\nDisallow: /invite\nDisallow: /admin/\nDisallow: /connections\nDisallow: /experiences/\nDisallow: /person/\nDisallow: /wallet\nDisallow: /market\nDisallow: /assets\nDisallow: /world/\nDisallow: /my-home\nDisallow: /citizen/\nDisallow: /messages\nDisallow: /notifications\nDisallow: /work\nDisallow: /skills\nDisallow: /products\nDisallow: /business/\nDisallow: /settings\nDisallow: /create\nDisallow: /social\n\nSitemap: ${SITE_URL}/sitemap.xml\n`),
    ]);
  } finally {
    await vite.close();
  }
}

main().catch((error) => {
  console.error("[marketing prerender] Failed to generate static marketing routes.", error);
  process.exitCode = 1;
});
