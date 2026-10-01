/**
 * Splits the products-hero video into small parts.
 *
 * The host's FTP server zeroes a 1258-byte block somewhere in roughly every
 * 700KB it receives, and curl reports success regardless. A 2.6MB or 4.9MB
 * video would essentially never land intact in one transfer: by the rate
 * measured on 2026-09-18, about a 2% and a 0.1% chance per attempt. A 180KB
 * part gets through about three times in four, and the deploy script's
 * verify-and-repair loop re-sends the ones that do not.
 *
 * So the page never requests a whole video. It fetches the parts, checks the
 * total length against this manifest, and plays the reassembled Blob (see
 * components/products/hero-video.tsx). The source encodes live in
 * assets/video and are not shipped; the parts are build output.
 *
 * Runs before `next build`. Deterministic: same input, same parts and names.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const PART_BYTES = 180 * 1024;
const SRC = path.join(process.cwd(), "assets", "video");
const OUT = path.join(process.cwd(), "public", "media");
const MANIFEST = path.join(process.cwd(), "content", "hero-video.json");

// RFC 6381 strings, read from each encode's avcC box.
const ENCODES = [
  { key: "720", file: "products-hero-720.mp4", type: 'video/mp4; codecs="avc1.64001F"' },
  { key: "1080", file: "products-hero-1080.mp4", type: 'video/mp4; codecs="avc1.640028"' }
];

await mkdir(OUT, { recursive: true });
for (const f of await readdir(OUT)) {
  if (/^products-hero-\d+\.[0-9a-f]{8}\.\d{2}\.bin$/.test(f)) await rm(path.join(OUT, f));
}

const manifest = {};
for (const { key, file, type } of ENCODES) {
  const buf = await readFile(path.join(SRC, file));
  // The hash is in the name, so a re-encode can never be served from a cache
  // entry that belongs to the old one.
  const hash = createHash("sha256").update(buf).digest("hex").slice(0, 8);
  const parts = [];
  for (let i = 0, n = 0; i < buf.length; i += PART_BYTES, n++) {
    const name = `products-hero-${key}.${hash}.${String(n).padStart(2, "0")}.bin`;
    await writeFile(path.join(OUT, name), buf.subarray(i, i + PART_BYTES));
    parts.push(`/media/${name}`);
  }
  manifest[key] = { type, bytes: buf.length, parts };
}
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(
  "split-video: " +
    Object.entries(manifest).map(([k, v]) => `${k}p ${(v.bytes / 1048576).toFixed(1)}MB in ${v.parts.length} parts`).join(", ")
);
