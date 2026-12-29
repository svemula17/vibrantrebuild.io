import { industries, type Industry } from "@/content/industries";
import { productNav, type ProductNavItem } from "@/content/product-nav";
import {
  getInsightBySlug,
  getResourceGuideBySlug,
  getServiceBySlug,
  serviceCards,
  type ServiceCard
} from "@/content/site-content";

/**
 * What links to what.
 *
 * Every "related" block on a service, an industry or a resource page is
 * drawn from this file, so the site's internal links are decided in one
 * place: add a page, add its links here.
 *
 * Two rules:
 *   - Link only where the two pages are about the same work. A related link
 *     is a recommendation, not decoration.
 *   - The link text says what the reader will find ("Vibrant kaveo: cloud
 *     security posture management for AWS"), never "learn more". The text
 *     builders are at the bottom of this file.
 */

/* ── Services ─────────────────────────────────────────────────────────── */

export type ResourceRef = { slug: string; type: "guide" | "insight" | "tool" };

/* Service -> the guides, articles and tools worth reading with it. The
   "tool" type is the S/4HANA cost calculator. */
export const serviceResources: Record<string, ResourceRef[]> = {
  "erp-optimization": [
    { slug: "erp-modernization-roadmap", type: "guide" },
    { slug: "five-signs-your-erp-is-costing-too-much", type: "insight" }
  ],
  "sap-solutions": [
    { slug: "sap-s4hana-migration-guide", type: "guide" },
    { slug: "sap-cost-calculator", type: "tool" }
  ],
  "cybersecurity": [
    { slug: "zero-trust-is-a-roadmap", type: "insight" },
    { slug: "vibrant-method-white-paper", type: "guide" }
  ],
  "zero-trust-architecture": [{ slug: "zero-trust-is-a-roadmap", type: "insight" }],
  "managed-detection-response": [{ slug: "zero-trust-is-a-roadmap", type: "insight" }],
  "cloud-modernization": [{ slug: "cloud-migration-checklist", type: "guide" }],
  "ai-readiness": [
    { slug: "ai-readiness-checklist", type: "guide" },
    { slug: "genai-start-with-the-workflow", type: "insight" }
  ],
  "ai-digital-experience": [{ slug: "genai-start-with-the-workflow", type: "insight" }],
  "data-analytics": [{ slug: "ai-readiness-checklist", type: "guide" }],
  "managed-it": [{ slug: "five-signs-your-erp-is-costing-too-much", type: "insight" }]
};

/* Service -> the services most often delivered alongside it. A slug not
   listed falls back to the same category, then to the featured cards. */
export const serviceServices: Record<string, string[]> = {
  "erp-optimization": ["sap-solutions", "managed-it", "cloud-modernization", "data-analytics"],
  "sap-solutions": ["erp-optimization", "cloud-modernization", "managed-it", "data-analytics"],
  "cloud-modernization": ["managed-it", "cybersecurity", "data-analytics", "sap-solutions"],
  /* Cybersecurity is the parent of the three depth pages, so it lists them
     first. They carry hideFromGrid, which keeps them out of the seven-card
     grid, and until this was here the ONLY link to them was the desktop
     mega-menu. That panel is hidden below lg, so all three were unreachable
     on mobile despite being in the sitemap. */
  "cybersecurity": [
    "zero-trust-architecture",
    "managed-detection-response",
    "compliance-readiness",
    "managed-it",
    "cloud-modernization"
  ],
  "zero-trust-architecture": ["cybersecurity", "managed-detection-response", "compliance-readiness", "managed-it"],
  "managed-detection-response": ["cybersecurity", "zero-trust-architecture", "compliance-readiness", "managed-it"],
  "compliance-readiness": ["cybersecurity", "zero-trust-architecture", "managed-detection-response", "data-analytics"],
  "ai-readiness": ["data-analytics", "cloud-modernization", "erp-optimization"],
  "data-analytics": ["ai-readiness", "cloud-modernization", "sap-solutions"],
  "managed-it": ["cybersecurity", "cloud-modernization", "erp-optimization", "sap-solutions"]
};

/* Service -> industries, only where it cannot be worked out. By default a
   service lists the industries that list it (see industryServices below).
   These four are named by no industry, so they borrow from the practice
   they belong to. */
export const serviceIndustries: Record<string, string[]> = {
  "sap-solutions": ["manufacturing", "logistics", "retail", "energy"],
  "zero-trust-architecture": ["financial-services", "technology", "healthcare", "government"],
  "managed-detection-response": ["financial-services", "technology", "healthcare", "government"],
  "compliance-readiness": ["financial-services", "technology", "healthcare", "government"]
};

/* ── Resources ────────────────────────────────────────────────────────── */

/* Guide or article -> the services where that work gets done. */
export const resourceServices: Record<string, string[]> = {
  "sap-s4hana-migration-guide": ["sap-solutions", "erp-optimization", "cloud-modernization"],
  "ai-readiness-checklist": ["ai-readiness", "data-analytics"],
  "erp-modernization-roadmap": ["erp-optimization", "sap-solutions", "managed-it"],
  "cloud-migration-checklist": ["cloud-modernization", "managed-it", "cybersecurity"],
  "vibrant-method-white-paper": ["erp-optimization", "cloud-modernization", "ai-readiness"],
  "five-signs-your-erp-is-costing-too-much": ["erp-optimization", "sap-solutions", "managed-it"],
  "genai-start-with-the-workflow": ["ai-readiness", "ai-digital-experience"],
  "zero-trust-is-a-roadmap": ["zero-trust-architecture", "cybersecurity", "managed-detection-response"],
  "clean-core-discipline": ["sap-solutions", "erp-optimization"]
};

/* ── Industries ───────────────────────────────────────────────────────── */

/* Industry -> the services it leans on, in the order the page lists them. */
export const industryServices: Record<string, string[]> = {
  "financial-services": ["cybersecurity", "cloud-modernization", "data-analytics", "managed-it"],
  "technology": ["cybersecurity", "cloud-modernization", "ai-readiness"],
  "logistics": ["erp-optimization", "data-analytics", "managed-it"],
  "healthcare": ["cloud-modernization", "data-analytics", "cybersecurity", "ai-readiness"],
  "insurance": ["ai-readiness", "data-analytics", "cloud-modernization", "managed-it"],
  "manufacturing": ["erp-optimization", "managed-it", "data-analytics", "cybersecurity"],
  "retail": ["ai-digital-experience", "erp-optimization", "data-analytics", "managed-it"],
  "energy": ["erp-optimization", "data-analytics", "cybersecurity", "managed-it"],
  "education": ["erp-optimization", "ai-digital-experience", "managed-it", "cybersecurity"],
  "government": ["cybersecurity", "cloud-modernization", "managed-it", "ai-digital-experience"],
  "professional-services": ["erp-optimization", "ai-readiness", "data-analytics", "managed-it"]
};

/* Industry -> the one security product its page has most to do with: kaveo
   where the page is about controls on AWS, Aegis where it is about putting
   AI to work. An industry not listed here links to the products overview
   instead of having a product forced on it. */
export const industryProduct: Record<string, ProductNavItem["slug"]> = {
  "financial-services": "kaveo",
  "government": "kaveo",
  "technology": "aegis",
  "insurance": "aegis",
  "education": "aegis",
  "professional-services": "aegis",
  "retail": "aegis"
};

/* ── Lookups ──────────────────────────────────────────────────────────── */

export type RelatedLink = { href: string; text: string };

export type RelatedResource = {
  href: string;
  title: string;
  category: string;
  readTime?: string;
};

const present = <T,>(value: T | undefined | null): value is T => value != null;
const unique = (slugs: string[]) => [...new Set(slugs)];
const services = (slugs: string[]): ServiceCard[] => unique(slugs).map((s) => getServiceBySlug(s)).filter(present);

export function resourcesForService(slug: string): RelatedResource[] {
  return (serviceResources[slug] ?? []).flatMap((ref): RelatedResource[] => {
    if (ref.type === "tool") {
      return [{ href: "/resources/sap-cost-calculator", title: "SAP S/4HANA Cost Calculator", category: "Interactive tool" }];
    }
    if (ref.type === "guide") {
      const g = getResourceGuideBySlug(ref.slug);
      return g ? [{ href: `/resources/${g.slug}`, title: g.title, category: g.category, readTime: g.readTime }] : [];
    }
    const i = getInsightBySlug(ref.slug);
    return i ? [{ href: `/resources/${i.slug}`, title: i.title, category: i.tag }] : [];
  });
}

export function servicesForService(slug: string, count = 5): ServiceCard[] {
  const curated = serviceServices[slug];
  if (curated) return services(curated).slice(0, count);
  const self = getServiceBySlug(slug);
  const sameCategory = serviceCards.filter((c) => c.slug !== slug && c.category && c.category === self?.category);
  const pool = sameCategory.length ? sameCategory : serviceCards.filter((c) => c.featured && c.slug !== slug);
  return pool.slice(0, count);
}

/** The industries a service page links to: the ones named for it above, or
    else every industry that lists the service, in the site's own order. */
export function industriesForService(slug: string, count = 4): Industry[] {
  const named = serviceIndustries[slug];
  const found = named
    ? named.map((s) => industries.find((i) => i.slug === s)).filter(present)
    : industries.filter((i) => (industryServices[i.slug] ?? []).includes(slug));
  return found.slice(0, count);
}

export const servicesForResource = (slug: string) => services(resourceServices[slug] ?? []);
export const servicesForIndustry = (slug: string) => services(industryServices[slug] ?? []);

/* ── Link text ────────────────────────────────────────────────────────── */

/* What each product is, in the words its own page uses. Kept beside the
   mapping so a product link never claims more than the product page does. */
const PRODUCT_TEXT: Record<ProductNavItem["slug"], string> = {
  aegis: "Vibrant Aegis: security for AI agents and the tools they call",
  kaveo: "Vibrant kaveo: cloud security posture management for AWS",
  vectasec: "Vibrant Vectasec: security posture for message brokers, API gateways and service meshes"
};

/** The security product an industry page points to, or the overview. */
export function productForIndustry(slug: string): RelatedLink {
  const product = productNav.find((p) => p.slug === industryProduct[slug]);
  return product
    ? { href: product.href, text: PRODUCT_TEXT[product.slug] }
    : { href: "/products", text: "Vibrant's security products for AI agents, cloud and integrations" };
}

/** An industry, named by what its page offers rather than by one word. */
export const industryLink = (industry: Industry): RelatedLink => ({
  href: `/industries/${industry.slug}`,
  text: industry.seoTitle ?? `${industry.title} technology services`
});
