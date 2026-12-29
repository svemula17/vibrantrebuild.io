/**
 * Writes out/.well-known/security.txt (RFC 9116): where to report a security
 * problem with this website.
 *
 * Generated rather than kept as a static file because the format requires an
 * Expires date no more than a year ahead, and a hand-written date goes stale
 * without anyone noticing. Here it is always the first day of the month
 * eleven months from the build, so the file is the same for every build in a
 * given month and can never be more than a year out.
 *
 * TODO(vibrant): the Contact below is the general address from the site
 * footer. Replace it with a mailbox that security reports should go to
 * (for example a security@ address that is actually monitored), or add a
 * second Contact line. The RFC allows mailto:, https: and tel: URIs.
 * TODO(vibrant): if Vibrant publishes a vulnerability disclosure policy, add
 * it as a "Policy:" line with its URL.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SITE = "https://vibrantinc.com";
const CONTACT = "mailto:info@vibrantinc.com";

const now = new Date();
const expires = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 11, 1)).toISOString().replace(".000Z", "Z");

const body = [
  `Contact: ${CONTACT}`,
  `Expires: ${expires}`,
  "Preferred-Languages: en",
  `Canonical: ${SITE}/.well-known/security.txt`,
  ""
].join("\n");

const dir = path.join(process.cwd(), "out", ".well-known");
await mkdir(dir, { recursive: true });
await writeFile(path.join(dir, "security.txt"), body, "utf8");
console.log(`security-txt: wrote out/.well-known/security.txt (expires ${expires.slice(0, 10)})`);
