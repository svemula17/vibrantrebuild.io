/**
 * Writes content/lastmod.json: for every page in the sitemap, the day its own
 * content last changed, read from git history.
 *
 * Why: the sitemap used one hand-bumped date for 44 of its 48 URLs, so a
 * crawler could not tell a page that changed from one that did not. A build
 * timestamp would be worse (every deploy would claim a full-site update).
 * What a page says lives in a handful of large content files, so "the file's
 * last commit" would also give every service the same date. Instead each
 * entry is dated by `git blame`: the newest commit among the lines of that
 * one entry.
 *
 *   services, industries, resources, products   blame of the entry itself
 *   every other page                            last commit of its page file,
 *                                               or blame of the content it
 *                                               renders, whichever is newer
 *
 * A change to a shared template (header, a page layout) is deliberately not
 * counted: it alters the markup of many pages and the content of none.
 *
 * Lines with uncommitted edits are dated today, which is the day they will be
 * committed if the build is made from a clean tree the same day. That is the
 * only use of the clock here.
 *
 * The file is committed, and is only rewritten when the full history is
 * available. A shallow clone (the GitHub Pages workflow) or a copy with no
 * git at all keeps the committed dates rather than replacing them with wrong
 * ones.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const OUT = "content/lastmod.json";
const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 256e6, stdio: ["ignore", "pipe", "ignore"] });

function historyAvailable() {
  try {
    return (
      git("rev-parse", "--is-inside-work-tree").trim() === "true" &&
      git("rev-parse", "--is-shallow-repository").trim() === "false"
    );
  } catch {
    return false;
  }
}

if (!historyAvailable()) {
  console.log(`content-dates: no full git history here, keeping the committed ${OUT}`);
  process.exit(0);
}

const pad = (n) => String(n).padStart(2, "0");
const today = (() => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
})();

/** Calendar day of a commit, in the timezone the commit was made in. */
function day(epoch, tz) {
  const sign = tz[0] === "-" ? -1 : 1;
  const offset = sign * (Number(tz.slice(1, 3)) * 60 + Number(tz.slice(3, 5)));
  const d = new Date((Number(epoch) + offset * 60) * 1000);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** file -> { lines: string[], dates: string[] } (dates[i] is the day line i+1 last changed). */
const blamed = new Map();
function blame(file) {
  if (blamed.has(file)) return blamed.get(file);
  const lines = readFileSync(file, "utf8").split("\n");
  const dates = [];
  let time = "0", tz = "+0000", uncommitted = false;
  let rows;
  try {
    rows = git("blame", "--line-porcelain", "--", file).split("\n");
  } catch {
    /* A file git has never seen (new, not committed yet) cannot be blamed.
       Every line of it is new, so every line is dated today, the same as an
       uncommitted edit to a tracked file. */
    const result = { lines, dates: lines.map(() => today) };
    blamed.set(file, result);
    return result;
  }
  for (const row of rows) {
    if (/^[0-9a-f]{40} /.test(row)) uncommitted = /^0{40} /.test(row);
    else if (row.startsWith("committer-time ")) time = row.slice(15);
    else if (row.startsWith("committer-tz ")) tz = row.slice(13);
    else if (row.startsWith("\t")) dates.push(uncommitted ? today : day(time, tz));
  }
  const result = { lines, dates };
  blamed.set(file, result);
  return result;
}

const newest = (dates) => dates.filter(Boolean).sort().pop();
const span = (file, from, to) => newest(blame(file).dates.slice(from, to + 1));

/** Line index of `export const <name>` and of the line that closes it. */
function exportRange(file, name) {
  const { lines } = blame(file);
  const from = lines.findIndex((l) => new RegExp(`^export const ${name}\\b`).test(l));
  if (from < 0) throw new Error(`content-dates: no "export const ${name}" in ${file}`);
  let depth = 0, quote = "";
  for (let i = from; i < lines.length; i++) {
    const line = lines[i];
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      if (quote) {
        if (ch === "\\") c++;
        else if (ch === quote) quote = "";
      } else if (ch === '"' || ch === "'" || ch === "`") quote = ch;
      else if (ch === "/" && line[c + 1] === "/") break;
      else if ("[{(".includes(ch)) depth++;
      else if ("]})".includes(ch)) depth--;
    }
    if (quote !== "`") quote = "";
    if (depth === 0 && /;\s*$/.test(line)) return [from, i];
  }
  throw new Error(`content-dates: could not find the end of ${name} in ${file}`);
}

/** The entries of an exported array of objects, or of an exported record of
    objects, as key -> [from, to]. An array entry is keyed by its slug or id. */
function entries(file, name) {
  const { lines } = blame(file);
  const [from, to] = exportRange(file, name);
  const found = new Map();
  let open = -1, recordKey = "";
  for (let i = from + 1; i < to; i++) {
    const record = lines[i].match(/^  "?([\w-]+)"?: \{$/);
    if (lines[i] === "  {") { open = i; recordKey = ""; }
    else if (record) { open = i; recordKey = record[1]; }
    else if (/^  \},?$/.test(lines[i]) && open >= 0) {
      let key = recordKey;
      if (!key) {
        for (let j = open; j <= i && !key; j++) key = (lines[j].match(/^    (?:slug|id): "([^"]+)"/) || [])[1] || "";
      }
      if (key) found.set(key, [open, i]);
      open = -1;
    }
  }
  return found;
}

/** Newest day among: whole files/folders (last commit), named exports, and
    one entry of a collection. Anything missing is skipped, not guessed. */
function lastCommit(paths) {
  if (!paths.length) return undefined;
  const dirty = git("status", "--porcelain", "--", ...paths).trim();
  if (dirty) return today;
  const out = git("log", "-1", "--format=%ct %cd", "--date=format:%z", "--", ...paths).trim();
  if (!out) return undefined;
  const [epoch, tz] = out.split(" ");
  return day(epoch, tz);
}

const SITE = "content/site-content.ts";

/* Collections: URL prefix, and where an entry's words live. More than one
   source may describe the same page (a service card plus its longer copy). */
const COLLECTIONS = [
  { prefix: "/services/", sources: [[SITE, "serviceCards"], ["content/service-depth.ts", "serviceDepth"]] },
  { prefix: "/industries/", sources: [["content/industries.ts", "industries"], ["content/industry-depth.ts", "industryDepth"]] },
  { prefix: "/resources/", sources: [[SITE, "resourceGuides"], [SITE, "insights"], ["content/resource-depth.ts", "resourceDepth"]] },
  { prefix: "/vibrant/", sources: [["content/products.ts", "productStories"], ["content/products.ts", "productMeta"], ["content/products.ts", "productSeo"]] }
];

/* Every other page: its own file(s), plus the content it renders. */
const PAGES = {
  "/": { paths: ["app/page.tsx", "components/home", "components/security-products.tsx", "components/capability-flow.tsx"], exports: [[SITE, "stats"], [SITE, "caseStudies"], [SITE, "trustBadges"]] },
  "/services/": { paths: ["app/services/page.tsx"], exports: [[SITE, "servicesProcess"], [SITE, "deliverySteps"]] },
  "/about/": { paths: ["app/about/page.tsx"], exports: [[SITE, "companyOverview"], [SITE, "companyExperience"], [SITE, "aboutCapabilities"], [SITE, "whyVibrantBody"], [SITE, "companyLeadership"], [SITE, "companyCommunity"], [SITE, "companyCommitment"], [SITE, "aboutFacts"], [SITE, "coreValues"]] },
  "/products/": { paths: ["app/products/page.tsx", "components/products/products-hero.tsx", "components/products/product-closing.tsx"], exports: [["content/products.ts", "productMeta"]] },
  "/team/": { paths: ["app/team/page.tsx"], exports: [[SITE, "leadership"]] },
  "/resources/": { paths: ["app/resources/page.tsx"], exports: [] },
  "/resources/sap-cost-calculator/": { paths: ["app/resources/sap-cost-calculator/page.tsx", "components/sap-cost-calculator.tsx"], exports: [] },
  "/partners/": { paths: ["app/partners/page.tsx"], exports: [[SITE, "partners"], [SITE, "partnerBenefits"]] },
  "/careers/": { paths: ["app/careers/page.tsx"], exports: [[SITE, "careersBenefits"], [SITE, "careersCriteria"], [SITE, "careerOpenings"]] },
  "/contact/": { paths: ["app/contact/page.tsx", "components/callback-form.tsx"], exports: [[SITE, "contactDetails"], [SITE, "interestOptions"]] },
  "/social-responsibility/": { paths: ["app/social-responsibility/page.tsx"], exports: [[SITE, "socialResponsibilityCommitments"]] },
  "/industries/": { paths: ["app/industries/page.tsx"], exports: [] },
  "/privacy/": { paths: ["app/privacy/page.tsx", "content/legal.ts"], exports: [] },
  "/disclaimer/": { paths: ["app/disclaimer/page.tsx", "content/legal.ts"], exports: [] }
};

const exists = (file) => {
  try { readFileSync(file); return true; } catch { return false; }
};

const urls = {};
for (const [url, { paths, exports }] of Object.entries(PAGES)) {
  const days = [lastCommit(paths)];
  for (const [file, name] of exports) {
    try { days.push(span(file, ...exportRange(file, name))); } catch (e) { console.warn(String(e.message || e)); }
  }
  const d = newest(days);
  if (d) urls[url] = d;
}
for (const { prefix, sources } of COLLECTIONS) {
  const days = new Map();
  for (const [file, name] of sources) {
    if (!exists(file)) continue;
    let found;
    try { found = entries(file, name); } catch { continue; }
    for (const [key, [from, to]] of found) {
      const d = span(file, from, to);
      if (d) days.set(key, newest([days.get(key), d]));
    }
  }
  for (const [key, d] of days) urls[`${prefix}${key}/`] = d;
}

const sorted = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));
const next = JSON.stringify({ urls: sorted(urls) }, null, 2) + "\n";
let prev = "";
try { prev = readFileSync(OUT, "utf8"); } catch {}
if (next !== prev) writeFileSync(OUT, next);
console.log(`content-dates: ${Object.keys(urls).length} pages dated${next !== prev ? `, ${OUT} updated` : ""}`);
