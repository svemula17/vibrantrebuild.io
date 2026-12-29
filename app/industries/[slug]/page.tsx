import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { FaqList } from "@/components/faq-list";
import { getIndustryBySlug, industries } from "@/content/industries";
import { getIndustryDepth } from "@/content/industry-depth";
import { industryProduct, productForIndustry, servicesForIndustry } from "@/content/related";
import { articleFor } from "@/content/site-content";
import { formatDay, lastModified } from "@/lib/content-dates";
import { pageMeta } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) return { title: "Industry not found" };
  return pageMeta({
    title: ind.seoTitle ?? ind.title,
    description: ind.metaDescription,
    path: `/industries/${slug}`,
    image: `/industries/${slug}/opengraph-image`
  });
}

export default async function IndustryDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  const related = servicesForIndustry(ind.slug);
  const product = productForIndustry(ind.slug);
  /* productForIndustry falls back to the products overview, so it cannot say
     whether this industry has a product of its own. The mapping can. */
  const namesProduct = ind.slug in industryProduct;
  const updated = lastModified(`/industries/${ind.slug}/`);
  /* The long-form copy (content/industry-depth.ts). An industry that has
     none yet renders the short page exactly as before. */
  const depth = getIndustryDepth(ind.slug);

  return (
    <>
      <PageHero
        eyebrow={ind.kicker}
        title={ind.seoTitle ?? ind.title}
        description={ind.summary}
        path={`/industries/${ind.slug}/`}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: ind.title }
        ]}
      />

      <section className="section">
        <div className="container max-w-3xl">
          {ind.intro.map((p, i) => (
            <p key={i} className={`text-muted leading-relaxed [text-wrap:pretty] ${i ? "mt-4" : ""}`}>
              {p}
            </p>
          ))}

          {depth && depth.pressures.length > 0 && (
            <>
              <p className="eyebrow mt-14">Risks and regulations</p>
              <h2 className="mt-3 text-2xl">What shapes the work</h2>
              <div className="mt-2">
                {depth.pressures.map((item) => (
                  <div key={item.title} className="mt-7">
                    <h3 className="text-lg font-semibold text-navy-700">{item.title}</h3>
                    <p className="mt-2 text-muted leading-relaxed [text-wrap:pretty]">{item.body}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="section-soft">
        <div className="container">
          <p className="eyebrow">What we build</p>
          <h2 className="mt-3">Capabilities</h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {ind.capabilities.map((c) => (
              <div key={c.title} className="card p-7">
                <h3 className="text-lg font-semibold text-navy-700">{c.title}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">{c.body}</p>
                {c.points && (
                  <ul className="mt-4 space-y-2">
                    {c.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {depth && depth.fit.length > 0 && (
            <div className="mb-12 max-w-3xl">
              {/* Four industries have no product mapped (content/related.ts), and
                  their paragraphs name none: the heading must not promise one. */}
              <p className="eyebrow">{namesProduct ? "Services and products" : "Services"}</p>
              <h2 className="mt-3 text-2xl">
                {namesProduct ? "Where our services and products fit" : "Where our services fit"}
              </h2>
              {depth.fit.map((para) => (
                <p key={para} className="mt-4 text-muted leading-relaxed [text-wrap:pretty]">{para}</p>
              ))}
            </div>
          )}

          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Typical stack</p>
              <h2 className="mt-3 text-2xl">What this runs on</h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {ind.stack.map((t) => (
                  <li key={t} className="chip-accent">{t}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow">Related services</p>
              <h2 className="mt-3 text-2xl">How we deliver it</h2>
              <ul className="mt-6 space-y-2">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="text-sm font-medium text-brand-700 underline underline-offset-4 decoration-brand-600/30 hover:decoration-brand-600 transition-colors"
                    >
                      {s.title} &rarr;
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="eyebrow mt-8">Related product</p>
              <p className="mt-3">
                <Link
                  href={product.href}
                  className="text-sm font-medium text-brand-700 underline underline-offset-4 decoration-brand-600/30 hover:decoration-brand-600 transition-colors"
                >
                  {product.text} &rarr;
                </Link>
              </p>
            </div>
          </div>

          {depth && depth.faqs.length > 0 && (
            <div className="mt-14 max-w-3xl">
              <p className="eyebrow">Questions buyers ask</p>
              <h2 className="mt-3 text-2xl">{ind.title}: common questions</h2>
              <FaqList items={depth.faqs} level={3} className="mt-6" />
            </div>
          )}

          <div className="mt-12 rounded-2xl border-l-4 border-brand-600 bg-neutral-100 p-7">
            <p className="text-sm font-semibold text-navy-700">Best fit</p>
            <p className="mt-2 text-muted leading-relaxed">{ind.bestFit}</p>
          </div>

          <div className="mt-10">
            <Link href="/contact" className="btn-primary">
              Talk to {articleFor(ind.title)} {ind.title.toLowerCase()} specialist &rarr;
            </Link>
          </div>

          {updated && (
            <p className="mt-8 text-xs text-muted">
              Last updated <time dateTime={updated}>{formatDay(updated)}</time>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
