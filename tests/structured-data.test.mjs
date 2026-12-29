/**
 * Structured data, checked on the built site.
 *
 *   npm run build && npm test
 *
 * Loads every HTML page in out/, parses every JSON-LD block, and fails on:
 *   - JSON that does not parse
 *   - a node with no @type (a bare { "@id": ... } reference is fine)
 *   - a URL that is not absolute, anywhere a URL belongs
 * and, per page type, on a block that should be there and is not.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = process.env.OUT_DIR || "out"; // OUT_DIR lets the test be pointed at a copy
const SITE = "https://vibrantinc.com";

/* Properties whose value is a URL (or a node standing for one). */
const URL_KEYS = new Set([
  "@id", "url", "item", "image", "logo", "sameAs", "mainEntityOfPage", "contentUrl",
  "thumbnailUrl", "target", "urlTemplate", "embedUrl", "installUrl", "downloadUrl", "screenshot"
]);

function htmlFiles(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) found.push(...htmlFiles(full));
    else if (name.endsWith(".html")) found.push(full);
  }
  return found;
}

/* The type attribute wherever it sits in the tag, in either kind of quote
   (the same pattern as scripts/verify-build.mjs). */
const blocksOf = (html) =>
  [...html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);

/** Every node in a parsed block: the block itself, @graph members, nested objects. */
function* nodes(value, key = "") {
  if (Array.isArray(value)) {
    for (const v of value) yield* nodes(v, key);
  } else if (value && typeof value === "object") {
    yield { node: value, key };
    for (const [k, v] of Object.entries(value)) yield* nodes(v, k);
  }
}

function problems(block) {
  const found = [];
  for (const { node } of nodes(block)) {
    const keys = Object.keys(node);
    const reference = keys.length === 1 && keys[0] === "@id";
    const graph = "@graph" in node;
    if (!reference && !graph && !node["@type"]) found.push(`node without @type: ${JSON.stringify(node).slice(0, 120)}`);
    for (const [k, v] of Object.entries(node)) {
      const values = Array.isArray(v) ? v : [v];
      for (const one of values) {
        if (typeof one !== "string") continue;
        if (URL_KEYS.has(k) && !/^https?:\/\/[^\s/]+/.test(one)) found.push(`${k} is not an absolute URL: ${one}`);
        else if (/^\/[^/]/.test(one)) found.push(`${k} looks like a relative path: ${one}`);
      }
    }
  }
  return found;
}

/* Types of the blocks themselves (and of each member of an @graph), not of
   what is nested inside them. The site-wide Organization block nests a
   Service (its offer catalogue), so "does this page have a Service?" has to
   mean a Service block of the page's own, or the check can never fail. */
const topTypesIn = (blocks) => {
  const types = new Set();
  for (const b of blocks) for (const n of b["@graph"] ?? [b]) for (const t of [].concat(n["@type"] ?? [])) types.add(t);
  return types;
};

assert.ok(existsSync(OUT), "out/ not found: run `npm run build` first");

const pages = htmlFiles(OUT).map((file) => {
  const html = readFileSync(file, "utf8");
  const rel = relative(OUT, file).split(sep).join("/");
  const path = rel === "index.html" ? "/" : `/${rel.replace(/index\.html$/, "")}`;
  return { file, path, html };
});

/* Pages a visitor is meant to land on: not redirect stubs, not noindex. */
const indexable = pages.filter(
  (p) => p.path.endsWith("/") && !/http-equiv="refresh"/i.test(p.html) && !/<meta name="robots" content="[^"]*noindex/i.test(p.html)
);

test("the build has pages to check", () => {
  assert.ok(pages.length > 40, `only ${pages.length} HTML files in out/`);
  assert.ok(indexable.length >= 48, `only ${indexable.length} indexable pages`);
});

test("every JSON-LD block parses, has @type, and uses absolute URLs", () => {
  const failures = [];
  let count = 0;
  for (const { path, html } of pages) {
    for (const raw of blocksOf(html)) {
      count++;
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch (e) {
        failures.push(`${path}: invalid JSON (${e.message})`);
        continue;
      }
      if (!parsed["@context"]) failures.push(`${path}: block without @context`);
      for (const p of problems(parsed)) failures.push(`${path}: ${p}`);
    }
  }
  assert.ok(count > 0, "no JSON-LD blocks found at all");
  assert.deepEqual(failures, []);
});

test("every indexable page carries the organization and the site", () => {
  const failures = [];
  for (const { path, html } of indexable) {
    /* A block of the page's own, with a name. /team/ also has a nameless
       node of the organization's type inside its graph (it only adds the
       founder), which must not be able to stand in for the real block. */
    const blocks = blocksOf(html).map((b) => JSON.parse(b));
    for (const t of ["ProfessionalService", "WebSite"]) {
      if (!blocks.some((b) => [].concat(b["@type"] ?? []).includes(t) && b.name)) failures.push(`${path}: no ${t}`);
    }
  }
  assert.deepEqual(failures, []);
});

test("every indexable page but the home page has a breadcrumb trail ending at itself", () => {
  const failures = [];
  for (const { path, html } of indexable) {
    if (path === "/") continue;
    const trail = blocksOf(html).map((b) => JSON.parse(b)).find((b) => b["@type"] === "BreadcrumbList");
    if (!trail) {
      failures.push(`${path}: no BreadcrumbList`);
      continue;
    }
    const items = trail.itemListElement;
    if (items[0].item !== `${SITE}/`) failures.push(`${path}: trail does not start at the home page`);
    if (items[items.length - 1].item !== `${SITE}${path}`) failures.push(`${path}: trail ends at ${items[items.length - 1].item}`);
    items.forEach((it, i) => {
      if (it.position !== i + 1) failures.push(`${path}: position ${it.position} at index ${i}`);
      if (!it.name) failures.push(`${path}: unnamed crumb at ${i + 1}`);
      /* a crumb is a link: it has to lead to a page of this build, and not
         to one of the old addresses that only redirect */
      if (!pages.some((p) => `${SITE}${p.path}` === it.item && !/http-equiv="refresh"/i.test(p.html))) {
        failures.push(`${path}: crumb ${i + 1} points at ${it.item}, which is not a page in the build`);
      }
    });
  }
  assert.deepEqual(failures, []);
});

test("page types carry the blocks they should", () => {
  const failures = [];
  const expect = (path, types, wanted) => {
    for (const t of wanted) if (!types.has(t)) failures.push(`${path}: no ${t}`);
  };
  for (const { path, html } of indexable) {
    const types = topTypesIn(blocksOf(html).map((b) => JSON.parse(b)));
    if (/^\/services\/[^/]+\/$/.test(path)) expect(path, types, ["Service"]);
    if (/^\/vibrant\/[^/]+\/$/.test(path)) expect(path, types, ["SoftwareApplication", "FAQPage"]);
    if (path === "/products/") expect(path, types, ["ItemList"]);
    if (path === "/team/") expect(path, types, ["Person"]);
    if (path === "/resources/sap-cost-calculator/") expect(path, types, ["WebApplication"]);
    else if (/^\/resources\/[^/]+\/$/.test(path)) {
      if (!types.has("Article") && !types.has("TechArticle")) failures.push(`${path}: no Article or TechArticle`);
    }
  }
  assert.deepEqual(failures, []);
});

test("a FAQPage only declares questions the page shows", () => {
  const failures = [];
  const text = (html) =>
    html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ");
  for (const { path, html } of indexable) {
    const visible = text(html);
    for (const b of blocksOf(html).map((x) => JSON.parse(x))) {
      if (b["@type"] !== "FAQPage") continue;
      for (const q of b.mainEntity) {
        if (!visible.includes(q.name.replace(/\s+/g, " "))) failures.push(`${path}: question not on the page: ${q.name}`);
      }
    }
  }
  assert.deepEqual(failures, []);
});
