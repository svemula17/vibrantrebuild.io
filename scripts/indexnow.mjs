/**
 * IndexNow: tells Bing, Yandex, Seznam, Naver and the other engines behind
 * api.indexnow.org which pages changed, so they recrawl them without waiting
 * to rediscover the sitemap. Google does not use IndexNow.
 *
 *   npm run indexnow                   print what would be sent; contacts
 *                                      nobody
 *   npm run indexnow:submit            submit the pages that changed since
 *                                      the last successful submission
 *   npm run indexnow:submit -- --all   submit every page in the sitemap
 *
 * Sending has to be asked for by name: the script sends only when it is
 * given --submit, which is what the indexnow:submit script passes. Run any
 * other way it prints what it would send and stops. A flag this script
 * does not know stops it. So does a flag npm kept for itself that looks like
 * a mistyped --dry-run (npm keeps any flag typed without the "--"
 * separator). To see what would be sent, use `npm run indexnow`, which
 * cannot send, in preference to a flag on the command that can.
 *
 * Run it after a deploy, never before: it reads out/sitemap.xml (the build
 * that was just uploaded), and the engines fetch the key file from the live
 * site to prove the request came from the site's owner.
 *
 * The key is INDEXNOW_KEY (8 to 128 characters: letters, digits, dashes). It
 * is not a secret, since the same value is published at the site root, but it
 * must be set both when building (so the key file is in out/) and when
 * running this.
 *
 *   node scripts/indexnow.mjs --write-key   part of `npm run build`: writes
 *                                           out/<key>.txt, or does nothing
 *                                           when INDEXNOW_KEY is not set
 *
 * "Changed" means the page's lastmod in the sitemap differs from the one
 * recorded in .indexnow-state.json at the last successful submission (the
 * file is local state and is not committed). The first run submits everything.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const SITE = "https://vibrantinc.com";
const HOST = new URL(SITE).host;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const STATE = ".indexnow-state.json";
const SITEMAP = "out/sitemap.xml";

const args = new Set(process.argv.slice(2));
const key = (process.env.INDEXNOW_KEY || "").trim();
const validKey = /^[A-Za-z0-9-]{8,128}$/.test(key);

if (args.has("--write-key")) {
  if (!key) {
    console.log("indexnow: INDEXNOW_KEY not set, no key file written");
  } else if (!validKey) {
    console.error("indexnow: INDEXNOW_KEY must be 8 to 128 letters, digits or dashes; no key file written");
    process.exit(1);
  } else if (!existsSync("out")) {
    console.error("indexnow: no out/ directory to write the key file into");
    process.exit(1);
  } else {
    writeFileSync(`out/${key}.txt`, key);
    console.log(`indexnow: wrote out/${key}.txt`);
  }
  process.exit(0);
}

/* A flag this script does not know stops it, so a typo is never read as
   "no flag". */
const unknown = [...args].filter((a) => !["--write-key", "--submit", "--all", "--dry-run"].includes(a));
if (unknown.length) {
  console.error(`indexnow: unknown argument ${unknown.join(" ")} (use --submit, --all or --dry-run). Nothing was sent.`);
  process.exit(1);
}
/* `npm run indexnow:submit --dry-run`, without "--", never reaches this
   script: npm keeps the flag and records it in the environment instead. Its
   own spelling is honoured. A near miss stops the run: a name with "dry" in
   it ("--dryrun"), or one within two slips of the keyboard of "dry-run"
   ("--dy-run", "--try-run"). None of npm's own settings is that close. */
const npmFlag = (name) => process.env[`npm_config_${name}`] === "true";
const slips = (a, b) => {
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return m[a.length][b.length];
};
const stray = Object.keys(process.env).find((k) => {
  if (!/^npm_config_/i.test(k) || k.toLowerCase() === "npm_config_dry_run") return false;
  const name = k.slice(11).toLowerCase().replace(/_/g, "");
  return name.includes("dry") || slips(name, "dryrun") <= 2;
});
if (stray) {
  console.error(`indexnow: npm was given a flag this script does not know (--${stray.slice(11).replace(/_/g, "-")}). Nothing was sent.`);
  process.exit(1);
}
const all = args.has("--all") || npmFlag("all");
const dryRun = !args.has("--submit") || args.has("--dry-run") || npmFlag("dry_run");
if (!validKey && !dryRun) {
  console.error("indexnow: set INDEXNOW_KEY (8 to 128 letters, digits or dashes) and rebuild before running this.");
  process.exit(1);
}
if (!existsSync(SITEMAP)) {
  console.error(`indexnow: ${SITEMAP} not found. Run npm run build first.`);
  process.exit(1);
}

/* url -> lastmod ("" when the sitemap gives none) */
const pages = new Map();
for (const [, block] of readFileSync(SITEMAP, "utf8").matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const loc = (block.match(/<loc>([^<]+)<\/loc>/) || [])[1];
  const lastmod = (block.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || "";
  if (loc && new URL(loc).host === HOST) pages.set(loc.trim(), lastmod.trim());
}

let submitted = {};
try { submitted = JSON.parse(readFileSync(STATE, "utf8")); } catch {}

const changed = [...pages].filter(([url, lastmod]) => all || submitted[url] !== lastmod).map(([url]) => url);

if (!changed.length) {
  console.log(`indexnow: nothing changed since the last submission (${pages.size} pages in the sitemap).`);
  process.exit(0);
}

const keyLocation = `${SITE}/${key || "<INDEXNOW_KEY>"}.txt`;
const body = { host: HOST, key: key || "<INDEXNOW_KEY>", keyLocation, urlList: changed };

if (dryRun) {
  console.log(`indexnow (dry run): would POST ${changed.length} of ${pages.size} URLs to ${ENDPOINT}`);
  console.log(JSON.stringify(body, null, 2));
  console.log("indexnow: nothing was sent. To send, after a deploy: npm run indexnow:submit");
  process.exit(0);
}

/* The engines reject the request unless the key file is already live. */
try {
  const res = await fetch(`${keyLocation}?v=${Date.now()}`, { redirect: "manual" });
  const text = res.ok ? (await res.text()).trim() : "";
  if (text !== key) {
    console.error(`indexnow: ${keyLocation} does not serve the key (HTTP ${res.status}). Build with INDEXNOW_KEY set, deploy, then run this again.`);
    process.exit(1);
  }
} catch (e) {
  console.error(`indexnow: could not read ${keyLocation}: ${e.message}`);
  process.exit(1);
}

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body)
});

/* 200 = accepted, 202 = accepted, key validation pending. */
if (res.status === 200 || res.status === 202) {
  for (const url of changed) submitted[url] = pages.get(url);
  for (const url of Object.keys(submitted)) if (!pages.has(url)) delete submitted[url];
  writeFileSync(STATE, JSON.stringify(submitted, null, 2) + "\n");
  console.log(`indexnow: submitted ${changed.length} URL(s), HTTP ${res.status}.`);
} else {
  const why = { 400: "the request was malformed", 403: "the key was not accepted (is the key file live?)", 422: "a URL does not belong to the host, or the key does not match", 429: "too many requests; try again later" }[res.status] || "unexpected answer";
  console.error(`indexnow: HTTP ${res.status}: ${why}. Nothing was recorded as submitted.`);
  process.exit(1);
}
