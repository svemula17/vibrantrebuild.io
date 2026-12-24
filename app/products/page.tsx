import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbSchema } from "@/components/structured-data";
import { ProductsHeroVideo } from "@/components/products/hero-video";
import { ProductSection } from "@/components/products/product-section";
import { getProductStory, productMeta } from "@/content/products";

export const metadata: Metadata = pageMeta({
  // 60 characters with the " | Vibrant Inc" suffix, so the brand is not cut.
  title: "Cloud & AI Security: kaveo, Vectasec and Aegis",
  description:
    "Cloud and AI security products built by Vibrant: kaveo for cloud posture, Vectasec for integration security, Aegis for AI agents. Evidence behind every finding.",
  path: "/products"
});

/* Each line is that product's own headline, so the link reads the same as the
   section it lands on, and claims no more than the product copy does. */
const LINES: Record<string, string> = {
  kaveo: "Cloud posture that stays inside your perimeter.",
  vectasec: "Posture for the systems between your services.",
  aegis: "Every MCP tool call, checked before it runs."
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

      <ProductsHeroVideo>
        <h1 id="products-heading" className="pv-hero-heading">
          Cloud &amp; AI security <span>you can prove.</span>
        </h1>
      </ProductsHeroVideo>

      {/* What these are, and the way in to each one. */}
      <section className="section sec-tight">
        <div className="container grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,24rem)_1fr] lg:items-start">
          <div>
            <p className="eyebrow">Cloud &amp; AI Security</p>
            <h2 className="mt-3">One spine, three tools.</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Request a walkthrough&nbsp;&rarr;</Link>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-lg font-medium leading-relaxed text-navy-700 [text-wrap:pretty]">
              A suite of security products for your cloud, the integrations that connect it, and
              the AI agents that act on it. Every finding and every decision comes with evidence
              you can check.
            </p>
            {/* Deployment is stated per product on purpose. kaveo and Aegis are
                self-hosted; Vectasec's control plane is hosted (its own FAQ
                below says so), so "all three run inside your environment"
                would be false. */}
            <p className="text-muted [text-wrap:pretty]">
              Most security vendors ask you to ship configuration, logs and telemetry to their
              cloud. kaveo and Aegis do not: they deploy inside your own environment. Vectasec has
              a hosted control plane; it reads your integration layer with read-only calls, and an
              optional Collector keeps credentials inside your network. All three products are
              built by our own engineers.
            </p>
            <p className="text-muted [text-wrap:pretty]">
              Each product sits at a different layer: the cloud, the integrations between your
              services, and the AI agents calling your tools. They are useful on their own and
              they compose, so you can start at the layer that hurts most rather than buying a
              platform up front.
            </p>
            <ol className="pd-spine">
              {products.map(({ meta }, i) => (
                <li key={meta.slug}>
                  <Link href={`#${meta.slug}`}>
                    <span className="pd-spine-n">{`0${i + 1}`}</span>
                    <span className="pd-spine-stage">{meta.stage}</span>
                    <b>{meta.name}</b>
                    <span className="pd-spine-line">{LINES[meta.slug]}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {products.map(({ meta, story }, i) => (
        <ProductSection key={meta.slug} meta={meta} story={story} soft={i % 2 === 0} />
      ))}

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
