import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/* Social preview images (Open Graph and X/Twitter cards), one per page,
   drawn at build time so the static export ships them as plain PNG files.

   Each segment's opengraph-image.tsx calls ogImage() with the page's own
   title and what kind of page it is, and the page's metadata points at the
   result through pageMeta({ image }) in lib/seo.ts. Pages without one of
   those files keep the site-wide /og-image.png.

   The X/Twitter card uses the same file rather than a twitter-image.tsx of
   its own: that would be a second, byte-identical PNG per page to build and
   upload, and X reads the one URL either way.

   The export writes each image as a file named "opengraph-image", with no
   extension, so scripts/htaccess.mjs tells Apache to serve it as image/png.

   The typeface is the one bundled with next/og (Noto Sans). The site's own
   font is loaded by next/font and is not available here as a file; adding a
   font file to the repository was not worth a new asset for a preview card. */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

export type OgKind = "Service" | "Industry" | "Product" | "Resource";

let logo: Promise<string> | undefined;
const logoDataUrl = () =>
  (logo ??= readFile(join(process.cwd(), "public/vibrant-logo-full.png")).then(
    (bytes) => `data:image/png;base64,${bytes.toString("base64")}`
  ));

/** Type size that keeps a title inside three lines of the card. */
const titleSize = (title: string) => (title.length > 64 ? 54 : title.length > 40 ? 64 : 78);

export async function ogImage({ kind, title, detail }: { kind: OgKind; title: string; detail?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          // Flat colours on purpose: a gradient makes each PNG three to four
          // times larger, and there is one of these per page to upload.
          backgroundColor: "#FDF3EC",
          color: "#1A1512"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, padding: "56px 80px 0 80px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={await logoDataUrl()} alt="" width={142} height={120} />
          <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
            <div
              style={{
                display: "flex",
                fontSize: 26,
                letterSpacing: 6,
                textTransform: "uppercase",
                color: "#A33315"
              }}
            >
              {kind}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 18,
                fontSize: titleSize(title),
                lineHeight: 1.12,
                letterSpacing: -1.5,
                maxWidth: 1000
              }}
            >
              {title}
            </div>
            {detail && (
              <div style={{ display: "flex", marginTop: 20, fontSize: 30, color: "#57534E", maxWidth: 960 }}>
                {detail}
              </div>
            )}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: 92,
            padding: "0 80px",
            backgroundColor: "#A33315",
            color: "#FFFFFF",
            fontSize: 30
          }}
        >
          <div style={{ display: "flex" }}>Vibrant Inc</div>
          <div style={{ display: "flex" }}>vibrantinc.com</div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
