import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbSchema, ProductListSchema } from "@/components/structured-data";
import { ProductsHero } from "@/components/products/products-hero";
import { ProductSection } from "@/components/products/product-section";
import { ProductClosing } from "@/components/products/product-closing";
import { getProductStory, productMeta, productSeo } from "@/content/products";

/* The overview. Each product has its own page under /vibrant/ (see
   content/product-nav.ts); this page is the list of the three, in site order:
   Aegis, kaveo, Vectasec. It carries the opening of each brief and links
   through, so the full copy lives at one address per product.

   "Cybersecurity products" is the phrase a buyer types; "cloud and AI
   security" is what the three actually secure. The title uses the first and
   the page's own heading keeps the second. */
export const metadata: Metadata = pageMeta({
  // 57 characters with the " | Vibrant Inc" suffix.
  title: "Cybersecurity Products for AI Agents & Cloud",
  description:
    "Cybersecurity products built by Vibrant: Aegis for AI agent security, kaveo for cloud security posture management (CSPM), Vectasec for integration security.",
  path: "/products",
  keywords: [
    "cybersecurity products",
    "AI security products",
    "cloud security products",
    "AI agent security",
    "cloud security posture management",
    "integration security"
  ]
});

export default function ProductsPage() {
  const products = productMeta.map((meta) => ({ meta, story: getProductStory(meta.slug)! }));

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" }
        ]}
      />
      <ProductListSchema />

      <ProductsHero products={productMeta} />

      {/* The ids (aegis, kaveo, vectasec) are the ones the old one-page
          layout used, so a saved link such as /products/#kaveo still lands
          on the right product. */}
      {products.map(({ meta, story }, i) => (
        <ProductSection
          key={meta.slug}
          meta={meta}
          story={story}
          short={productSeo[meta.slug].short}
          mode="summary"
          soft={i % 2 === 0}
          index={i}
          total={products.length}
        />
      ))}

      <ProductClosing />
    </>
  );
}
