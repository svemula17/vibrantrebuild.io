import type { MetadataRoute } from "next";
import { insights, resourceGuides, serviceCards, siteSettings } from "@/content/site-content";
import { industries } from "@/content/industries";
import { productNav } from "@/content/product-nav";
import { lastModified } from "@/lib/content-dates";

export const dynamic = "force-static";

/* lastmod is the day each page's own content last changed, read from git
   history by scripts/content-dates.mjs (see that file for how). A page with
   no recorded date gets no lastmod at all; a build-time date would make
   every deploy look like a full-site update. */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/services/",
    "/about/",
    "/products/",
    "/team/",
    "/resources/",
    "/resources/sap-cost-calculator/",
    "/partners/",
    "/careers/",
    "/contact/",
    "/social-responsibility/",
    "/industries/",
    "/privacy/",
    "/disclaimer/",
    // One page per product, from the same list the header menu uses.
    ...productNav.map((p) => `${p.href}/`),
    ...industries.map((ind) => `/industries/${ind.slug}/`),
    ...serviceCards.map((service) => `/services/${service.slug}/`),
    ...[...resourceGuides, ...insights].map((resource) => `/resources/${resource.slug}/`)
  ];

  // trailingSlash: true, so sitemap URLs must match the served form.
  return routes.map((path) => {
    const day = lastModified(path);
    return {
      url: `${siteSettings.siteUrl}${path}`,
      ...(day ? { lastModified: day } : {})
    };
  });
}
