/**
 * Checks the built site (out/) the way a crawler would meet it: every URL in
 * the sitemap, read from the exported files. Run after `npm run build`:
 *
 *   npm run verify
 *
 * For each sitemap URL:
 *   - the page exists (the static host would answer 200)
 *   - exactly one <h1>
 *   - a <title> and a meta description, each unique across the site and
 *     within the length a search result shows
 *   - one canonical link, and it points at the page itself
 *   - no "noindex" or "none" in any robots or googlebot tag
 *   - every JSON-LD block parses and has an @type
 *   - og:image and twitter:image point at a file that is in the build
 * And for the site: the 404 page says noindex, robots.txt names the sitemap.
 *
 * Exits 1 and lists every failure, so it can gate a deploy. OUT_DIR
 * overrides the folder (default: out).
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.env.OUT_DIR || "out");
const SITE = "https://vibrantinc.com";
const TITLE = { min: 15, max: 65 };
const DESCRIPTION = { min: 70, max: 160 };

const failures = [];
const fail = (url, message) => failures.push(`${url}  ${message}`);

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attr = (tag, name) => (tag.match(new RegExp(`\\b${name}="([^"]*)"`)) || [])[1];
const metas = (html) => html.match(/<meta\b[^>]*>/g) || [];
const metaContent = (html, key, value) => {
  const tag = metas(html).find((m) => attr(m, key) === value);
  return tag ? decode(attr(tag, "content") ?? "") : undefined;
};

/** The file a static host serves for a site path, or undefined. */
function fileFor(sitePath) {
  const clean = decodeURIComponent(sitePath.split("?")[0].split("#")[0]);
  const direct = path.join(OUT, clean);
  if (existsSync(direct) && statSync(direct).isFile()) return direct;
  const index = path.join(OUT, clean, "index.html");
  if (existsSync(index)) return index;
  return undefined;
}

if (!existsSync(path.join(OUT, "sitemap.xml"))) {
  console.error(`verify-build: no sitemap.xml in ${OUT}. Run "npm run build" first.`);
  process.exit(1);
}

const sitemap = readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
if (!urls.length) fail("sitemap.xml", "lists no URLs");
if (new Set(urls).size !== urls.length) fail("sitemap.xml", "lists a URL twice");

const titles = new Map();
const descriptions = new Map();

for (const url of urls) {
  if (!url.startsWith(`${SITE}/`) || !url.endsWith("/")) {
    fail(url, `is not of the form ${SITE}/…/`);
    continue;
  }
  const file = fileFor(url.slice(SITE.length));
  if (!file || !file.endsWith(".html")) {
    fail(url, "has no page in the build (would be a 404)");
    continue;
  }
  const html = readFileSync(file, "utf8");

  const h1 = (html.match(/<h1\b/g) || []).length;
  if (h1 !== 1) fail(url, `has ${h1} <h1> elements, expected 1`);

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] ?? "");
  if (!title) fail(url, "has no <title>");
  else {
    if (title.length < TITLE.min || title.length > TITLE.max)
      fail(url, `title is ${title.length} characters (${TITLE.min}-${TITLE.max} expected): "${title}"`);
    if (titles.has(title)) fail(url, `shares its title with ${titles.get(title)}: "${title}"`);
    titles.set(title, url);
  }

  const description = metaContent(html, "name", "description");
  if (!description) fail(url, "has no meta description");
  else {
    if (description.length < DESCRIPTION.min || description.length > DESCRIPTION.max)
      fail(url, `description is ${description.length} characters (${DESCRIPTION.min}-${DESCRIPTION.max} expected)`);
    if (descriptions.has(description)) fail(url, `shares its description with ${descriptions.get(description)}`);
    descriptions.set(description, url);
  }

  /* All of them, not the first: a second, conflicting tag is the fault. */
  const canonicalTags = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/g) || [];
  const canonical = canonicalTags.length ? decode(attr(canonicalTags[0], "href") ?? "") : "";
  if (canonical !== url) fail(url, `canonical is "${canonical}", expected the page's own URL`);
  if (canonicalTags.length > 1) fail(url, `has ${canonicalTags.length} canonical links, expected 1`);

  /* Every robots tag, and googlebot's own (what Next writes for
     robots.googleBot). Directives are separated by commas or spaces. A
     "name: value" rule is taken out first, so "max-image-preview:none" on
     an indexable page is not mistaken for "none". */
  for (const tag of metas(html)) {
    if (!/^(robots|googlebot)$/i.test(attr(tag, "name") ?? "")) continue;
    const content = decode(attr(tag, "content") ?? "");
    const words = content.replace(/[\w-]+\s*:\s*[^,\s]+/g, " ").split(/[\s,;]+/);
    if (words.some((d) => /^(noindex|none)$/i.test(d)))
      fail(url, `is in the sitemap but a ${attr(tag, "name")} tag says "${content}"`);
  }

  /* The type attribute wherever it sits in the tag, in either kind of quote. */
  const blocks = [...html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/g)];
  if (!blocks.length) fail(url, "has no JSON-LD");
  for (const [, raw] of blocks) {
    try {
      const data = JSON.parse(raw);
      const nodes = Array.isArray(data) ? data : data["@graph"] ?? [data];
      if (!nodes.every((n) => n && n["@type"])) fail(url, "has a JSON-LD node with no @type");
    } catch (e) {
      fail(url, `has JSON-LD that does not parse: ${e.message}`);
    }
  }

  for (const [key, value] of [["property", "og:image"], ["name", "twitter:image"]]) {
    const image = metaContent(html, key, value);
    if (!image) { fail(url, `has no ${value}`); continue; }
    if (!image.startsWith(`${SITE}/`)) { fail(url, `${value} is not an absolute URL on this site: ${image}`); continue; }
    const imageFile = fileFor(image.slice(SITE.length));
    if (!imageFile) { fail(url, `${value} points at a file that is not in the build: ${image}`); continue; }
    const head = readFileSync(imageFile).subarray(0, 4).toString("latin1");
    if (head !== "\x89PNG" && !head.startsWith("\xff\xd8")) fail(url, `${value} is not a PNG or JPEG: ${image}`);
  }
}

const notFound = path.join(OUT, "404.html");
if (!existsSync(notFound)) fail("/404.html", "is missing");
else if (!/noindex/i.test(metaContent(readFileSync(notFound, "utf8"), "name", "robots") ?? "")) fail("/404.html", "does not say noindex");

const robotsTxt = existsSync(path.join(OUT, "robots.txt")) ? readFileSync(path.join(OUT, "robots.txt"), "utf8") : "";
if (!robotsTxt.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail("/robots.txt", "does not name the sitemap");

if (failures.length) {
  console.error(`verify-build: ${failures.length} problem(s) across ${urls.length} sitemap URLs\n`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log(`verify-build: ${urls.length} sitemap URLs checked, all pass`);
