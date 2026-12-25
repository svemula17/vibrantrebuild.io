/**
 * Static-export redirect stubs.
 *
 * `output: "export"` ignores next.config redirects(), so retired service URLs
 * would 404 after the 19 → 7 consolidation. This writes a tiny HTML file at
 * each old path that canonicals + meta-refreshes to its parent service, so
 * search equity and old links survive.
 *
 * Run after `next build` (see package.json "build").
 */
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const SITE_URL = "https://vibrantinc.com";

/** retired slug -> surviving parent slug */
const REDIRECTS = {
  "sap-s4hana-implementation": "sap-solutions",
  "sap-ams": "sap-solutions",
  "sap-supply-chain": "sap-solutions",
  "sap-btp": "sap-solutions",
  "sap-integration": "sap-solutions",
  "sap-fiori-ux": "sap-solutions",
  "sap-clean-core": "sap-solutions",
  "sap-abap": "sap-solutions",
  "jd-edwards-cnc": "erp-optimization",
  "peoplesoft-implementation": "erp-optimization",
  "ai-shield": "cybersecurity",
  automation: "ai-readiness"
};

const stub = (target, canonical) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<link rel="canonical" href="${canonical}">
<meta name="robots" content="noindex,follow">
<meta http-equiv="refresh" content="0; url=${target}">
<script>window.location.replace(${JSON.stringify(target)});</script>
</head>
<body>Redirecting to <a href="${target}">${target}</a>…</body>
</html>
`;

const out = path.join(process.cwd(), "out", "services");
let written = 0;

for (const [from, to] of Object.entries(REDIRECTS)) {
  const dir = path.join(out, from);
  const target = `${BASE_PATH}/services/${to}/`;
  const canonical = `${SITE_URL}/services/${to}/`;
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), stub(target, canonical), "utf8");
  written += 1;
}

console.log(`legacy-redirects: wrote ${written} redirect stubs into out/services/`);

/**
 * The old WordPress site's own pages.
 *
 * Google still holds these from before the rebuild and shows several of them
 * as sitelinks under the homepage result ("ABOUT US" -> /about-us/,
 * "SOCIAL RESPONSIBILITY" -> /corporate/). 21 of the 26 published WordPress
 * URLs 404ed on the new site, so a searcher who clicked one hit the 404 page.
 * Source: vibrantinc.WordPress.2026-08-21.xml, every published page and post.
 * The five that share a path with the new site (/, /careers/, /disclaimer/,
 * /partners/, /services/) need nothing and are left alone.
 */
const SITE_REDIRECTS = {
  "about-us": "/about/",
  benefits: "/careers/",
  "contact-us": "/contact/",
  corporate: "/social-responsibility/",          // WP title: "Social Responsibility"
  culture: "/careers/",
  "data-2": "/services/data-analytics/",          // "Big Data / Analytics"
  downloads: "/resources/",
  erp: "/services/erp-optimization/",             // "ERP Implementations"
  "healthcare-appointment-scheduling": "/industries/healthcare/",
  "healthcare-solution-consulting": "/industries/healthcare/",
  "hello-world": "/",                             // WordPress default post
  "join-us": "/careers/#openings",
  "sample-page": "/",                             // WordPress default page
  "service-delivery-model": "/services/",         // the Vibrant Method lives there now
  "service-delivery-model/our-process": "/services/",
  sitemap: "/",
  "solutions-insurance": "/industries/insurance/",
  strategic: "/services/erp-optimization/",       // "NetSuite ERP, CRM & Accounting"
  "transform-2": "/services/ai-digital-experience/", // "Digital Transformation"
  value: "/about/#values",
  vision: "/about/#vision",
  // Each product has its own page under /vibrant/. The folder itself has no
  // page, so a trimmed address goes to the overview, and the addresses a
  // visitor is most likely to guess go to the product.
  vibrant: "/products/",
  "products/aegis": "/vibrant/aegis/",
  "products/kaveo": "/vibrant/kaveo/",
  "products/vectasec": "/vibrant/vectasec/"
};

const root = path.join(process.cwd(), "out");
let siteWritten = 0;
const skipped = [];

for (const [from, to] of Object.entries(SITE_REDIRECTS)) {
  const dir = path.join(root, from);
  const file = path.join(dir, "index.html");
  // Never overwrite a real page. If the new site ever grows a page at one of
  // these paths, the real page wins and this stub is simply not written.
  if (existsSync(file)) {
    skipped.push(from);
    continue;
  }
  const target = `${BASE_PATH}${to}`;
  const canonical = `${SITE_URL}${to.split("#")[0]}`;
  await mkdir(dir, { recursive: true });
  await writeFile(file, stub(target, canonical), "utf8");
  siteWritten += 1;
}

console.log(
  `legacy-redirects: wrote ${siteWritten} site redirect stubs (WordPress-era paths and product shortcuts)` +
    (skipped.length ? ` (skipped, real page exists: ${skipped.join(", ")})` : "")
);
