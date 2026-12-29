import type { MetadataRoute } from "next";
import { siteSettings } from "@/content/site-content";

export const dynamic = "force-static";

/* Web app manifest: the name and icons a browser or phone uses when the
   site is pinned, bookmarked or added to a home screen. Exported as
   /manifest.webmanifest and linked from every page by Next. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteSettings.brandName,
    short_name: "Vibrant",
    description: siteSettings.defaultDescription,
    start_url: "/",
    display: "browser",
    background_color: "#FFFFFF",
    theme_color: "#C8401A",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ]
  };
}
