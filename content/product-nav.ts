/**
 * The three security products, in the order the site shows them everywhere:
 * Aegis, kaveo, Vectasec. One list, so the header menu, the product bar, the
 * home band, the sitemap and the pages themselves cannot drift apart.
 *
 * Kept apart from content/products.ts on purpose: the header and the home
 * band are client components, and importing the full product copy there
 * would ship all of it to the browser.
 */
export type ProductNavItem = {
  /** Internal key: ids, art, copy and diagrams are looked up by it. */
  slug: "aegis" | "kaveo" | "vectasec";
  /** As written everywhere. kaveo is always lowercase. */
  name: string;
  /** Three or four words: what kind of product it is. */
  label: string;
  /** The product's own page. No trailing slash; next/link adds it. */
  href: string;
};

export const productNav: ProductNavItem[] = [
  { slug: "aegis", name: "Aegis", label: "AI agent security", href: "/vibrant/aegis" },
  { slug: "kaveo", name: "kaveo", label: "Cloud security posture", href: "/vibrant/kaveo" },
  { slug: "vectasec", name: "Vectasec", label: "Integration security", href: "/vibrant/vectasec" }
];

export const productHref = (slug: string) =>
  productNav.find((p) => p.slug === slug)?.href ?? "/products";

/** True for a product's own page, so the header can light "Products" there. */
export const isProductPath = (pathname: string) => pathname.startsWith("/vibrant");
