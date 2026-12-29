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
 * What counts, and what does not:
 *   - Only lines of copy count. Comments, lines that are nothing but
 *     brackets, and fields a visitor never reads (a service's seoTitle and
 *     metaDescription, a product's meta title, description and keywords)
 *     are left out, so retitling a browser tab does not make a page claim
 *     its text was revised.
 *   - A change to a shared template (header, a page layout) is not counted:
 *     it alters the markup of many pages and the content of none. Nor is a
 *     change to which related links a page shows (content/related.ts).
 *   - Commits listed in .git-blame-ignore-revs are skipped, for edits that
 *     touched a line of copy without changing what it says.
 *   - Known limit: git blame cannot see a line that was deleted. Removing a
 *     paragraph without touching its neighbours leaves the date where it
 *     was, so a date can be too old, never too new.
 *
 * If a content file cannot be read the way this script expects, it stops
 * with an error rather than quietly dropping those pages' dates.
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
import { existsSync, readFileSync, writeFileSync } from "node:fs";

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

/* Commits to look through when dating a line: edits that changed a line of
   copy without changing what it says (the standard git file for this, which
   GitHub's blame view also honours). A hash that is no longer in the history,
   after a squash or a rebase, is ignored by git without a word, so say so. */
const IGNORE_REVS = ".git-blame-ignore-revs";
const ignoreRevs = existsSync(IGNORE_REVS) ? ["--ignore-revs-file", IGNORE_REVS] : [];
if (ignoreRevs.length) {
  for (const row of readFileSync(IGNORE_REVS, "utf8").split("\n")) {
    const hash = row.replace(/#.*/, "").trim();
    if (!hash) continue;
    try {
      git("cat-file", "-e", `${hash}^{commit}`);
    } catch {
      console.warn(`content-dates: ${IGNORE_REVS} lists ${hash}, which is not a commit in this history (squashed or rebased?). Update the hash, or the lines it covered will take that commit's date.`);
    }
  }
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
    rows = git("blame", "--line-porcelain", ...ignoreRevs, "--", file).split("\n");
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

/** Line index of `const <name>` (exported or not) and of the line that
    closes it. Brackets inside strings and comments are not counted. */
function exportRange(file, name) {
  const { lines } = blame(file);
  const from = lines.findIndex((l) => new RegExp(`^(?:export )?const ${name}\\b`).test(l));
  if (from < 0) throw new Error(`content-dates: no "const ${name}" in ${file}`);
  let depth = 0, quote = "", block = false;
  for (let i = from; i < lines.length; i++) {
    const line = lines[i];
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      if (block) {
        if (ch === "*" && line[c + 1] === "/") { block = false; c++; }
      } else if (quote) {
        if (ch === "\\") c++;
        else if (ch === quote) quote = "";
      } else if (ch === "/" && line[c + 1] === "*") { block = true; c++; }
      else if (ch === '"' || ch === "'" || ch === "`") quote = ch;
      else if (ch === "/" && line[c + 1] === "/") break;
      else if ("[{(".includes(ch)) depth++;
      else if ("]})".includes(ch)) depth--;
    }
    if (quote !== "`") quote = "";
    if (!block && depth === 0 && /;\s*$/.test(line)) return [from, i];
  }
  throw new Error(`content-dates: could not find the end of ${name} in ${file}`);
}

/** Newest day among lines from..to that are copy. Left out: blank lines,
    comments, lines that are only brackets and commas (appending an entry
    turns the previous one's "}" into "},", which is not a change to it),
    and the fields named in `skip`, or every field not named in `only`.
    A field is a key at the entry's own level (indented four spaces); the
    lines under it, down to the next such key, are its value. */
function copyDay(file, from, to, { skip = [], only } = {}) {
  const { lines, dates } = blame(file);
  if (from === to) return dates[from];
  const kept = [];
  let key = "", block = false;
  for (let i = from; i <= to; i++) {
    const text = lines[i].trim();
    if (block) { if (text.includes("*/")) block = false; continue; }
    if (text.startsWith("/*")) { if (!text.includes("*/")) block = true; continue; }
    if (!text || text.startsWith("//")) continue;
    const field = lines[i].match(/^ {4}"?([\w-]+)"?\s*:/);
    if (field) key = field[1];
    if (/^[\[\]{}(),;]*$/.test(text)) continue;
    if (key && (skip.includes(key) || (only && !only.includes(key)))) continue;
    if (only && !key) continue;
    kept.push(dates[i]);
  }
  return newest(kept);
}

/** The entries of an exported array of objects, or of an exported record,
    as key -> [from, to]. An array entry is keyed by its slug or id. Every
    line between entries has to be one this recognises (blank, a comment, or
    the start of an entry): a shape it does not know is an error, because
    skipping it would silently leave that page without a date. */
function entries(file, name) {
  const { lines } = blame(file);
  const [from, to] = exportRange(file, name);
  const found = new Map();
  const oops = (i, why) => new Error(`content-dates: ${file}:${i + 1} (in ${name}) ${why}`);
  let open = -1, recordKey = "", block = false;
  for (let i = from + 1; i < to; i++) {
    const line = lines[i];
    if (open >= 0) {
      if (!/^  [\]}],?$/.test(line)) continue;
      let key = recordKey;
      for (let j = open; j <= i && !key; j++) key = (lines[j].match(/^    (?:slug|id): "([^"]+)"/) || [])[1] || "";
      if (!key) throw oops(open, "is an entry with no slug or id");
      found.set(key, [open, i]);
      open = -1;
      continue;
    }
    const text = line.trim();
    if (block) { if (text.includes("*/")) block = false; continue; }
    if (text.startsWith("/*")) { if (!text.includes("*/")) block = true; continue; }
    if (!text || text.startsWith("//")) continue;
    const record = line.match(/^  "?([\w-]+)"?: (.*)$/);
    if (line === "  {") { open = i; recordKey = ""; }
    else if (record && /^[\[{]$/.test(record[2])) { open = i; recordKey = record[1]; }
    else if (record && !/[\[{(]$/.test(record[2])) found.set(record[1], [i, i]);
    else if (/^  \{.*\},?$/.test(line)) {
      const key = (line.match(/\b(?:slug|id): "([^"]+)"/) || [])[1];
      if (!key) throw oops(i, "is an entry with no slug or id");
      found.set(key, [i, i]);
    } else throw oops(i, `is not a line this script knows how to read: ${text.slice(0, 60)}`);
  }
  if (open >= 0) throw oops(open, "is an entry that never closes");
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

/* Fields of an entry that no visitor reads on the page: they feed <title>,
   the meta description, structured data or a listing filter. An industry's
   seoTitle is not here, because the industry page prints it as its heading. */
const SERVICE_META = { skip: ["seoTitle", "metaDescription", "hideFromGrid", "featured", "carouselOrder", "category"] };
const INDUSTRY_META = { skip: ["metaDescription"] };
const RESOURCE_META = { skip: ["seoTitle"] };
const PRODUCT_META = { skip: ["title", "description", "keywords"] };

/* Collections: URL prefix, and where an entry's words live. More than one
   source may describe the same page (a service card plus its longer copy). */
const COLLECTIONS = [
  { prefix: "/services/", sources: [[SITE, "serviceCards", SERVICE_META], ["content/service-depth.ts", "serviceDepth"]] },
  { prefix: "/industries/", sources: [["content/industries.ts", "industries", INDUSTRY_META], ["content/industry-depth.ts", "industryDepth"]] },
  { prefix: "/resources/", sources: [[SITE, "resourceGuides", RESOURCE_META], [SITE, "insights", RESOURCE_META], ["content/resource-depth.ts", "resourceDepth"]] },
  { prefix: "/vibrant/", sources: [["content/products.ts", "productStories"], ["content/products.ts", "productMeta"], ["content/products.ts", "productSeo", PRODUCT_META]] }
];

/* Every other page: its own file(s), plus the content it renders. The
   exports listed are the ones that page (or a component it renders) reads;
   keep them in step with its imports. */
const FLOW = [[SITE, "capabilityStages"], [SITE, "capabilityRail"]];
const PAGES = {
  "/": { paths: ["app/page.tsx", "components/home", "components/security-products.tsx", "components/capability-flow.tsx", "content/nmsdc.ts"], exports: [[SITE, "stats"], [SITE, "caseStudies"], [SITE, "aboutFacts"], ...FLOW] },
  "/services/": { paths: ["app/services/page.tsx"], exports: [[SITE, "vibrantMethod"], ...FLOW, [SITE, "serviceCards", { only: ["title", "summary", "kicker"] }]] },
  "/about/": { paths: ["app/about/page.tsx"], exports: [[SITE, "companyOverview"], [SITE, "companyExperience"], [SITE, "aboutCapabilities"], [SITE, "whyVibrantLead"], [SITE, "whyVibrantBody"], [SITE, "whyVibrantClose"], [SITE, "companyLeadership"], [SITE, "companyCommunity"], [SITE, "companyCommitment"], [SITE, "companyClosingLine"], [SITE, "visionStatement"], [SITE, "aboutFacts"], [SITE, "coreValues"]] },
  "/products/": { paths: ["app/products/page.tsx", "components/products/products-hero.tsx", "components/products/product-closing.tsx"], exports: [["content/products.ts", "productMeta"], ["content/products.ts", "productStories"], ["content/products.ts", "productSeo", PRODUCT_META]] },
  "/team/": { paths: ["app/team/page.tsx"], exports: [[SITE, "leadership"]] },
  "/resources/": { paths: ["app/resources/page.tsx"], exports: [] },
  "/resources/sap-cost-calculator/": { paths: ["app/resources/sap-cost-calculator/page.tsx", "components/sap-cost-calculator.tsx"], exports: [] },
  "/partners/": { paths: ["app/partners/page.tsx"], exports: [[SITE, "partners"], [SITE, "partnerBenefits"]] },
  "/careers/": { paths: ["app/careers/page.tsx"], exports: [[SITE, "careersBenefits"], [SITE, "careersCriteria"], [SITE, "careerOpenings"]] },
  "/contact/": { paths: ["app/contact/page.tsx", "components/callback-form.tsx"], exports: [[SITE, "offices"], [SITE, "interestOptions"]] },
  "/social-responsibility/": { paths: ["app/social-responsibility/page.tsx", "content/nmsdc.ts"], exports: [[SITE, "socialResponsibilityCommitments"]] },
  "/industries/": { paths: ["app/industries/page.tsx"], exports: [] },
  "/privacy/": { paths: ["app/privacy/page.tsx"], exports: [["content/legal.ts", "privacySections"], ["content/legal.ts", "legalLastUpdated"]] },
  "/disclaimer/": { paths: ["app/disclaimer/page.tsx"], exports: [["content/legal.ts", "disclaimerSections"], ["content/legal.ts", "legalLastUpdated"]] }
};

const exists = (file) => {
  try { readFileSync(file); return true; } catch { return false; }
};

/* A source that is there but cannot be read is a mistake to fix, not a
   page to skip: stopping here keeps the dates already committed. */
const stop = (e) => {
  console.error(String(e.message || e));
  console.error(`content-dates: stopped; ${OUT} was not changed.`);
  process.exit(1);
};

/** Day for a whole export. For a collection read with field rules (a list
    of entries of which only some fields are shown), entry by entry. */
function exportDay(file, name, rules) {
  if (!rules) return copyDay(file, ...exportRange(file, name));
  return newest([...entries(file, name).values()].map(([from, to]) => copyDay(file, from, to, rules)));
}

const urls = {};
for (const [url, { paths, exports }] of Object.entries(PAGES)) {
  const days = [lastCommit(paths)];
  for (const [file, name, rules] of exports) {
    try { days.push(exportDay(file, name, rules)); } catch (e) { stop(e); }
  }
  const d = newest(days);
  if (d) urls[url] = d;
}
for (const { prefix, sources } of COLLECTIONS) {
  const days = new Map();
  for (const [file, name, rules] of sources) {
    if (!exists(file)) continue;
    let found;
    try { found = entries(file, name); } catch (e) { stop(e); }
    for (const [key, [from, to]] of found) {
      const d = copyDay(file, from, to, rules) ?? span(file, from, to);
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
