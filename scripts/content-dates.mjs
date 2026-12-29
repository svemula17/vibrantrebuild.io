/**
 * Writes content/lastmod.json: for every page in the sitemap, the day its own
 * content last changed, read from git history.
 *
 * Why: the sitemap used one hand-bumped date for 44 of its 48 URLs, so a
 * crawler could not tell a page that changed from one that did not. A build
 * timestamp would be worse (every deploy would claim a full-site update).
 * What a page says lives in a handful of large content files, so "the file's
 * last commit" would also give every service the same date.
 *
 * How: a page is described by a few pieces of text (one entry of a content
 * list, a named constant, the page's own file). For each piece the script
 * takes the text as it is now, walks back through the commits that touched
 * its file, and stops at the first commit where the text was different. The
 * date is the day of the oldest commit that already had today's text. A
 * page's date is the newest among its pieces.
 *
 * Comparing text, not lines, is what makes the date honest. Moving an entry
 * up or down a list, adding a comma because a neighbour was added, or
 * removing a field nobody reads changes lines and leaves the text alone.
 *
 * What is compared:
 *   - For content, only copy. Comments, lines that are nothing but brackets,
 *     trailing commas, and fields a visitor never reads (a service's seoTitle
 *     and metaDescription, a product's meta title and keywords, which related
 *     links are listed) are left out, so retitling a browser tab does not
 *     make a page claim its text was revised.
 *   - For a page's own file, its code without comments and without its
 *     `metadata` block. A change to its markup does count: this script
 *     cannot tell markup that alters what a visitor sees from markup that
 *     does not.
 *   - A shared template (header, footer, a page layout) is not looked at: a
 *     change to it alters the markup of many pages and the content of none.
 *
 * Limits, so nobody reads more into a date than is there:
 *   - History is followed along the branch's own line (git's first parent).
 *     Text that arrived through a merge commit is dated by the merge.
 *   - In a folder (components/home), the files that are there now are looked
 *     at. Removing a file from it does not move the date.
 *   - An old version of a file that this script cannot read is looked past,
 *     not treated as a change.
 *   - On an index page, the few words of each card are compared (title,
 *     summary and the like), not everything the card could draw on.
 *
 * Text that is in no commit yet is dated today, which is the day it will be
 * committed if the build is made from a clean tree the same day. That is the
 * only use of the clock here.
 *
 * If the current files cannot be read the way this script expects, it stops
 * with an error naming the file and line, and leaves the dates as they were.
 *
 * The file is committed, and is only rewritten when the full history is
 * available. A shallow clone (the GitHub Pages workflow) or a copy with no
 * git at all keeps the committed dates rather than replacing them with wrong
 * ones.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";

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

const newest = (dates) => dates.filter(Boolean).sort().pop();

/* ── Reading a file, now and at a commit ─────────────────────────────── */

const NOW = "";

/** The lines of a file as it is on disk (rev NOW) or as it was at a commit;
    undefined if it was not there. */
const versions = new Map();
function linesAt(rev, file) {
  const id = `${rev}:${file}`;
  if (!versions.has(id)) {
    let text;
    try {
      text = rev === NOW ? readFileSync(file, "utf8") : git("show", `${rev}:${file}`);
    } catch {
      text = undefined;
    }
    versions.set(id, text === undefined ? undefined : text.split("\n"));
  }
  return versions.get(id);
}

/** The commits that changed a file, newest first, each with its day. */
const histories = new Map();
function history(file) {
  if (!histories.has(file)) {
    const rows = git("log", "--first-parent", "--format=%H %ct %cd", "--date=format:%z", "--", file).trim();
    histories.set(
      file,
      rows ? rows.split("\n").map((row) => {
        const [rev, epoch, tz] = row.split(" ");
        return { rev, day: day(epoch, tz) };
      }) : []
    );
  }
  return histories.get(file);
}

/* ── Finding a piece of text in a content file ───────────────────────── */

/** Reads source a line at a time. For each line it returns `code`, the line
    with its comments removed, and `bare`, the same with the contents of its
    strings removed as well, so that brackets and semicolons can be counted.
    `inside` says the line began within a block comment or a template string
    left open by an earlier line; `open` says it ended within one. */
function reader() {
  let quote = "", block = false;
  return (line) => {
    const inside = block || quote !== "";
    let code = "", bare = "";
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      if (block) {
        if (ch === "*" && line[c + 1] === "/") { block = false; c++; }
        continue;
      }
      if (quote) {
        code += ch;
        if (ch === "\\") { code += line[c + 1] ?? ""; c++; }
        else if (ch === quote) { quote = ""; bare += ch; }
        continue;
      }
      if (ch === "/" && line[c + 1] === "*") { block = true; c++; continue; }
      if (ch === "/" && line[c + 1] === "/") break;
      if (ch === '"' || ch === "'" || ch === "`") quote = ch;
      code += ch;
      bare += ch;
    }
    if (quote !== "`") quote = "";
    return { code: code.trimEnd(), bare: bare.trimEnd(), inside, open: block || quote !== "" };
  };
}

/** Line index of `const <name>` (exported or not) and of the line that ends
    it, or undefined if the file has no such constant. `where` names the
    file in an error. */
function constRange(lines, name, where) {
  const from = lines.findIndex((l) => new RegExp(`^(?:export )?const ${name}\\b`).test(l));
  if (from < 0) return undefined;
  const read = reader();
  let depth = 0, open = false;
  for (let i = from; i < lines.length; i++) {
    if (i > from && depth === 0 && !open &&
        /^(?:export |const |let |var |function |async |type |interface |import |class |enum |declare )/.test(lines[i])) {
      throw new Error(`content-dates: ${where}:${i + 1} starts a new statement before ${name} has ended (is a semicolon missing?)`);
    }
    const line = read(lines[i]);
    open = line.open;
    for (const ch of line.bare) {
      if ("[{(".includes(ch)) depth++;
      else if ("]})".includes(ch)) depth--;
    }
    if (!open && depth === 0 && line.bare.endsWith(";")) return [from, i];
  }
  throw new Error(`content-dates: ${where}: could not find the end of ${name}`);
}

/** The entries of an array of objects, or of a record, as key -> [from, to].
    An array entry is keyed by its slug or id. Every line at the entries' own
    indent has to be one this recognises (the start or the end of an entry, a
    comment, a one-line entry): a shape it does not know is an error, because
    skipping it would silently leave a page without a date, or run two
    entries together. Undefined if the file has no such constant. */
function entries(lines, name, where) {
  const range = constRange(lines, name, where);
  if (!range) return undefined;
  const [from, to] = range;
  const found = new Map();
  const oops = (i, why) => new Error(`content-dates: ${where}:${i + 1} (in ${name}) ${why}`);
  const unread = (i) => oops(i, `is not a line this script knows how to read: ${lines[i].trim().slice(0, 60)}`);
  const read = reader();
  read(lines[from]);
  let open = -1, recordKey = "";
  for (let i = from + 1; i < to; i++) {
    const { code: line, inside } = read(lines[i]);
    if (inside || !line.trim()) continue; // within a comment or a template string, or nothing but a comment
    if (open >= 0) {
      if (!/^  [\]}],?$/.test(line)) {
        if (/^  \S/.test(line)) throw unread(i);
        continue;
      }
      let key = recordKey;
      for (let j = open; j <= i && !key; j++) key = (lines[j].match(/^    (?:slug|id): "([^"]+)"/) || [])[1] || "";
      if (!key) throw oops(open, "is an entry with no slug or id");
      found.set(key, [open, i]);
      open = -1;
      continue;
    }
    const record = line.match(/^  "?([\w-]+)"?: (.*)$/);
    if (line === "  {") { open = i; recordKey = ""; }
    else if (record && /^[\[{]$/.test(record[2])) { open = i; recordKey = record[1]; }
    else if (record && !/[\[{(]$/.test(record[2])) found.set(record[1], [i, i]);
    else if (/^  \{.*\},?$/.test(line)) {
      const key = (line.match(/\b(?:slug|id): "([^"]+)"/) || [])[1];
      if (!key) throw oops(i, "is an entry with no slug or id");
      found.set(key, [i, i]);
    } else throw unread(i);
  }
  if (open >= 0) throw oops(open, "is an entry that never closes");
  return found;
}

/** Lines from..to reduced to their copy, as one string. Left out: blank
    lines, comments (whole lines and the ends of lines), lines that are only
    brackets and commas, the comma that ends a line, and the fields named in
    `skip`, or every field not named in `only`. A field is a key at the
    entry's own level (indented four spaces); the lines under it, down to
    the next such key, are its value. */
function copy(lines, from, to, { skip = [], only } = {}) {
  const kept = [];
  const read = reader();
  let key = "";
  for (let i = from; i <= to; i++) {
    const { code, inside } = read(lines[i]);
    const text = code.trim();
    const field = !inside && code.match(/^ {4}"?([\w-]+)"?\s*:/);
    if (field) key = field[1];
    if (!text || /^[\[\]{}(),;]*$/.test(text)) continue;
    if (key && (skip.includes(key) || (only && !only.includes(key)))) continue;
    if (only && !key) continue;
    kept.push(text.replace(/,$/, ""));
  }
  return kept.join("\n");
}

/* ── The pieces a page is made of ────────────────────────────────────────
   Each returns a function from a file's lines to that piece's text, or to
   undefined when the piece is not in that version of the file. */

/** A whole named constant. */
const constant = (name) => (lines, where) => {
  const range = constRange(lines, name, where);
  return range && copy(lines, range[0], range[1]);
};

/** One entry of a list or record. `rules` may depend on the entry's key. */
const entry = (name, key, rules) => (lines, where) => {
  const range = entries(lines, name, where)?.get(key);
  return range && copy(lines, range[0], range[1], rules);
};

/** Some fields of every entry of a list, or of the entries named in
    `rules.keys`, in the order the page shows them: the cards of an index
    page. Reordering the cards is a change to that page, so order counts. */
const cards = (name, rules) => (lines, where) => {
  const found = entries(lines, name, where);
  if (!found) return undefined;
  const keys = rules.keys ?? [...found.keys()];
  if (keys.some((k) => !found.has(k))) return undefined;
  return keys.map((k) => `${k}\n${copy(lines, ...found.get(k), rules)}`).join("\n\n");
};

/** A page's or component's own file: its code, without comments and without
    its `metadata` block (title and description tags, not page content). */
const code = () => (lines, where) => {
  const meta = constRange(lines, "metadata", where);
  if (!meta) return copy(lines, 0, lines.length - 1);
  return [copy(lines, 0, meta[0] - 1), copy(lines, meta[1] + 1, lines.length - 1)].join("\n");
};

/* ── Dating a piece ──────────────────────────────────────────────────── */

/** The day a piece of text became what it is now. */
function changed(file, piece, what) {
  const lines = linesAt(NOW, file);
  if (!lines) throw new Error(`content-dates: ${file} is listed in this script but does not exist`);
  const now = piece(lines, file);
  if (now === undefined) throw new Error(`content-dates: ${what} was not found in ${file}`);
  let since = today;
  for (const { rev, day: d } of history(file)) {
    const old = linesAt(rev, file);
    if (!old) break;
    let then;
    try {
      then = piece(old, `${file} at ${rev.slice(0, 7)}`);
    } catch {
      continue; // an older layout of the file: look past it
    }
    if (then !== now) break;
    since = d;
  }
  return since;
}

/** Files under a path: the file itself, or every file git tracks or would
    track in that folder. */
function filesUnder(path) {
  if (!existsSync(path)) throw new Error(`content-dates: ${path} is listed in this script but does not exist`);
  if (!statSync(path).isDirectory()) return [path];
  return git("ls-files", "--cached", "--others", "--exclude-standard", "--", path)
    .split("\n")
    .filter((f) => f && existsSync(f));
}

/* ── What each page is made of ───────────────────────────────────────── */

const SITE = "content/site-content.ts";
const INDUSTRIES = "content/industries.ts";
const PRODUCTS = "content/products.ts";
const LEGAL = "content/legal.ts";

/* Fields of an entry that no visitor reads on the entry's own page: they
   feed <title>, the meta description, structured data, a listing filter or
   another page's card. `relatedServices` is here for the history: the field
   was moved to content/related.ts, and which links a page lists is not its
   copy. An industry's seoTitle is not skipped, because the industry page
   prints it as its heading. A service's heroTagline is printed on one page
   only, cybersecurity. */
const SERVICE_SKIP = ["seoTitle", "metaDescription", "hideFromGrid", "featured", "carouselOrder", "category", "heroTeaser", "heroHighlights", "iconPath"];
const serviceRules = (slug) => ({ skip: slug === "cybersecurity" ? SERVICE_SKIP : [...SERVICE_SKIP, "heroTagline"] });
const INDUSTRY_RULES = { skip: ["metaDescription", "relatedServices"] };
const RESOURCE_RULES = { skip: ["seoTitle", "relatedServices"] };
/* productSeo: title, description and keywords are meta tags. `short` is on
   both the product's page and the products index; `deploy` is on the index
   only. */
const PRODUCT_SEO_OWN_PAGE = { skip: ["title", "description", "keywords", "deploy"] };
const PRODUCT_SEO_INDEX = { skip: ["title", "description", "keywords"] };

/* Collections: URL prefix, and where an entry's words live. More than one
   source may describe the same page (a service card plus its longer copy).
   Each is [file, constant, rules]; rules may be a function of the key. */
const COLLECTIONS = [
  { prefix: "/services/", sources: [[SITE, "serviceCards", serviceRules], ["content/service-depth.ts", "serviceDepth"]] },
  { prefix: "/industries/", sources: [[INDUSTRIES, "industries", INDUSTRY_RULES], ["content/industry-depth.ts", "industryDepth"]] },
  { prefix: "/resources/", sources: [[SITE, "resourceGuides", RESOURCE_RULES], [SITE, "insights", RESOURCE_RULES], ["content/resource-depth.ts", "resourceDepth"]] },
  { prefix: "/vibrant/", sources: [[PRODUCTS, "productStories"], [PRODUCTS, "productMeta"], [PRODUCTS, "productSeo", PRODUCT_SEO_OWN_PAGE]] }
];

/** The slugs /services/ lists, in its order, read from the page itself so
    this script cannot fall out of step with it. */
function servicesOnIndex() {
  const file = "app/services/page.tsx";
  const lines = linesAt(NOW, file);
  const range = lines && constRange(lines, "ORDER", file);
  const slugs = range ? [...lines.slice(range[0], range[1] + 1).join("\n").matchAll(/"([\w-]+)"/g)].map((m) => m[1]) : [];
  if (!slugs.length) throw new Error(`content-dates: could not read the ORDER list in ${file}`);
  return slugs;
}

/* Every other page.
     code     its own files and folders (not shared templates)
     consts   named constants it prints whole: [file, name]
     cards    lists of which it prints a few fields per entry: [file, name, rules]
   Keep these in step with what the page and its components import. */
const FLOW = [[SITE, "capabilityStages"], [SITE, "capabilityRail"]];
/* The capability flow (home and /services/) prints each service's title. */
const flowTitles = () => [SITE, "serviceCards", { only: ["title"], keys: servicesOnIndex() }];
/* The contact form is on the home page and on /contact/. */
const FORM = { code: ["components/callback-form.tsx"], consts: [[SITE, "interestOptions"]] };
const PAGES = {
  "/": {
    code: ["app/page.tsx", "components/home", "components/security-products.tsx", "components/capability-flow.tsx", "content/nmsdc.ts", ...FORM.code],
    consts: [[SITE, "stats"], [SITE, "caseStudies"], [SITE, "aboutFacts"], ...FLOW, ...FORM.consts],
    cards: [flowTitles]
  },
  "/services/": {
    code: ["app/services/page.tsx", "components/vibrant-method.tsx", "components/capability-flow.tsx"],
    consts: [[SITE, "vibrantMethod"], ...FLOW],
    /* The chips on a card are its capability group labels, or its first
       five capabilities; all of both fields are compared, which is more than
       the card shows. */
    cards: [() => [SITE, "serviceCards", { only: ["title", "summary", "kicker", "capabilityGroups", "capabilities"], keys: servicesOnIndex() }]]
  },
  "/about/": {
    code: ["app/about/page.tsx"],
    consts: ["companyOverview", "companyExperience", "aboutCapabilities", "whyVibrantLead", "whyVibrantBody", "whyVibrantClose", "companyLeadership", "companyCommunity", "companyCommitment", "companyClosingLine", "visionStatement", "aboutFacts", "coreValues"].map((name) => [SITE, name])
  },
  "/products/": {
    code: ["app/products/page.tsx", "components/products/products-hero.tsx", "components/products/product-closing.tsx"],
    consts: [[PRODUCTS, "productMeta"]],
    /* The index shows each product's summary; the rest of its story is on
       the product's own page. */
    cards: [[PRODUCTS, "productStories", { only: ["headline", "subhead", "ctaNote"] }], [PRODUCTS, "productSeo", PRODUCT_SEO_INDEX]]
  },
  "/team/": { code: ["app/team/page.tsx"], consts: [[SITE, "leadership"]] },
  "/resources/": {
    code: ["app/resources/page.tsx"],
    cards: [[SITE, "resourceGuides", { only: ["category", "title", "description", "readTime"] }], [SITE, "insights", { only: ["title", "date", "tag", "summary"] }]]
  },
  "/resources/sap-cost-calculator/": { code: ["app/resources/sap-cost-calculator/page.tsx", "components/sap-cost-calculator.tsx"] },
  "/partners/": { code: ["app/partners/page.tsx"], consts: [[SITE, "partners"], [SITE, "partnerBenefits"]] },
  "/careers/": { code: ["app/careers/page.tsx"], consts: [[SITE, "careersBenefits"], [SITE, "careersCriteria"], [SITE, "careerOpenings"]] },
  "/contact/": { code: ["app/contact/page.tsx", ...FORM.code], consts: [[SITE, "offices"], ...FORM.consts] },
  "/social-responsibility/": { code: ["app/social-responsibility/page.tsx", "content/nmsdc.ts"], consts: [[SITE, "socialResponsibilityCommitments"]] },
  /* Each card also shows the industry's first four capability titles, which
     sit too deep in the entry for a field rule and are not compared. */
  "/industries/": { code: ["app/industries/page.tsx"], cards: [[INDUSTRIES, "industries", { only: ["kicker", "title", "summary"] }]] },
  /* The two legal pages print their own "last updated" month, and their
     page files hold no text of their own. Only the legal text dates them, so
     the sitemap and the page cannot disagree. */
  "/privacy/": { consts: [[LEGAL, "privacySections"], [LEGAL, "legalLastUpdated"]] },
  "/disclaimer/": { consts: [[LEGAL, "disclaimerSections"], [LEGAL, "legalLastUpdated"]] }
};

/* ── Run ─────────────────────────────────────────────────────────────── */

/* Something listed here that is missing or cannot be read is a mistake to
   fix, not a page to skip: stopping keeps the dates already committed. */
const stop = (e) => {
  console.error(String(e.message || e));
  console.error(`content-dates: stopped; ${OUT} was not changed.`);
  process.exit(1);
};

const urls = {};
try {
  for (const [url, page] of Object.entries(PAGES)) {
    const days = [];
    for (const path of page.code ?? []) {
      for (const file of filesUnder(path)) days.push(changed(file, code(), "the file"));
    }
    for (const [file, name] of page.consts ?? []) days.push(changed(file, constant(name), `const ${name}`));
    for (const source of page.cards ?? []) {
      const [file, name, rules] = typeof source === "function" ? source() : source;
      days.push(changed(file, cards(name, rules), `the entries of ${name}`));
    }
    urls[url] = newest(days);
  }
  for (const { prefix, sources } of COLLECTIONS) {
    const days = new Map();
    for (const [file, name, rules] of sources) {
      if (!existsSync(file)) continue;
      const found = entries(linesAt(NOW, file), name, file);
      if (!found) throw new Error(`content-dates: const ${name} was not found in ${file}`);
      for (const key of found.keys()) {
        const d = changed(file, entry(name, key, typeof rules === "function" ? rules(key) : rules), `${name} entry ${key}`);
        days.set(key, newest([days.get(key), d]));
      }
    }
    for (const [key, d] of days) urls[`${prefix}${key}/`] = d;
  }
} catch (e) {
  stop(e);
}

const sorted = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));
const next = JSON.stringify({ urls: sorted(urls) }, null, 2) + "\n";
let prev = "";
try { prev = readFileSync(OUT, "utf8"); } catch {}
if (next !== prev) writeFileSync(OUT, next);
console.log(`content-dates: ${Object.keys(urls).length} pages dated${next !== prev ? `, ${OUT} updated` : ""}`);
