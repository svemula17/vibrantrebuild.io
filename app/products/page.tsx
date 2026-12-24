import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbSchema } from "@/components/structured-data";
import { ProductBar } from "@/components/products/product-bar";
import { ProductsHero } from "@/components/products/products-hero";
import { ProductSection } from "@/components/products/product-section";
import { getProductStory, productMeta } from "@/content/products";

export const metadata: Metadata = pageMeta({
  // 60 characters with the " | Vibrant Inc" suffix, so the brand is not cut.
  title: "Cloud & AI Security: kaveo, Vectasec and Aegis",
  description:
    "Cloud and AI security products built by Vibrant: kaveo for cloud posture, Vectasec for integration security, Aegis for AI agents. Evidence behind every finding.",
  path: "/products"
});

/* The short label under each name in the product bar. Same wording as the
   header menu, so the two never disagree. */
const BAR_LABELS: Record<string, string> = {
  kaveo: "Cloud security posture",
  vectasec: "Integration security",
  aegis: "AI agent security"
};

export default function ProductsPage() {
  const products = productMeta.map((meta) => ({ meta, story: getProductStory(meta.slug)! }));

  // Every question and answer is in the HTML (inside <details>), so it can
  // honestly be declared as an FAQ.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: products.flatMap(({ story }) =>
      story.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    )
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" }
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      <ProductsHero products={productMeta} />

      {/* The bar and the three products share one wrapper, so the bar stays
          on screen for exactly as long as a product is, and lets go before
          the closing band. */}
      <div className="pd-stack">
        <ProductBar
          items={productMeta.map((m) => ({ slug: m.slug, name: m.name, label: BAR_LABELS[m.slug] }))}
        />
        {products.map(({ meta, story }, i) => (
          <ProductSection
            key={meta.slug}
            meta={meta}
            story={story}
            soft={i % 2 === 0}
            index={i}
            total={products.length}
            next={products[i + 1]?.meta}
          />
        ))}
      </div>

      <section className="section-tint sec-tight">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">See them running</p>
            <h2 className="mt-3">A walkthrough on your own estate, not a canned demo.</h2>
            <p className="mt-4 text-muted">
              We would rather show you kaveo reading a read-only role in your account than play a
              recording. Thirty minutes with the engineers who build these, and you keep whatever
              findings come out of it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/contact" className="btn-primary">Request a walkthrough&nbsp;&rarr;</Link>
            <Link href="/services/cybersecurity" className="btn-ghost">See the security practice</Link>
          </div>
        </div>
      </section>
    </>
  );
}
