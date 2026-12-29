/**
 * Product diagrams, checked on the built site.
 *
 *   npm run build && npm test
 *
 * A diagram named <name>.<8 hex digits>.webp is sent with a cache lifetime
 * of one year (scripts/htaccess.mjs), which is only safe if a changed
 * drawing gets a new name. The digits are the start of the SHA-256 of the
 * file, so this recomputes them: saving a new export over an old name fails
 * here instead of leaving returning visitors with the old drawing.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT = process.env.OUT_DIR || "out"; // OUT_DIR lets the test be pointed at a copy
const DIR = join(OUT, "media", "diagrams");

test("a diagram's name carries the hash of its content", () => {
  assert.ok(existsSync(DIR), `${DIR} not found. Run npm run build first.`);
  const named = readdirSync(DIR).filter((name) => /\.[0-9a-f]{8}\.webp$/.test(name));
  assert.ok(named.length > 0, `no hashed diagram in ${DIR}`);
  const failures = [];
  for (const name of named) {
    const digits = name.match(/\.([0-9a-f]{8})\.webp$/)[1];
    const actual = createHash("sha256").update(readFileSync(join(DIR, name))).digest("hex").slice(0, 8);
    if (actual !== digits) failures.push(`${name}: content hashes to ${actual}; rename the file and update content/product-diagrams.json`);
  }
  assert.deepEqual(failures, []);
});
