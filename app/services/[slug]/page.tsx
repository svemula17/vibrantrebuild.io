import Link from "next/link";
import { productNav } from "@/content/product-nav";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import {
  articleFor,
  getCaseStudyForService,
  getServiceBySlug,
  serviceCards,
  serviceInterestMap,
  siteSettings,
  yearsInBusiness
} from "@/content/site-content";
import { CaseStudyCard } from "@/components/case-study-card";
import { pageMeta } from "@/lib/seo";
import { formatDay, lastModified } from "@/lib/content-dates";
import { industriesForService, industryLink, resourcesForService, servicesForService } from "@/content/related";
import { getServiceDepth } from "@/content/service-depth";
import { FaqList } from "@/components/faq-list";
import { ServiceSchema } from "@/components/structured-data";
import { SecurityProductSections } from "@/components/security-products";
import { ServiceAccordion } from "@/components/service-accordion";
import { ServiceReveal } from "@/components/service-reveal";
import { AttackLifecycle } from "@/components/attack-lifecycle";

type Params = { slug: string };

/* Which hero motif each practice gets. Anything not listed falls back to the
   flow motif, which is the most neutral of the five. */
const MOTIFS: Record<string, "scan" | "pulse" | "stack" | "flow" | "chart"> = {
  cybersecurity: "scan",
  "zero-trust-architecture": "scan",
  "managed-detection-response": "pulse",
  "compliance-readiness": "stack",
  "ai-readiness": "pulse",
  "ai-digital-experience": "pulse",
  "erp-optimization": "stack",
  "cloud-modernization": "stack",
  "managed-it": "flow",
  "data-analytics": "chart"
};

export function generateStaticParams() {
  return serviceCards.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };
  return pageMeta({
    title: service.seoTitle ?? service.title,
    description: service.metaDescription ?? service.summary,
    path: `/services/${slug}`,
    image: `/services/${slug}/opengraph-image`,
    keywords:
      slug === "cybersecurity"
        ? [
            "cybersecurity consulting",
            "cybersecurity services",
            "zero trust security",
            "SOC operations",
            "SOC 2 readiness",
            "cloud security",
            "AI security",
            "cybersecurity products"
          ]
        : undefined
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const others = serviceCards.filter((s) => s.slug !== service.slug).slice(0, 3);
  const relatedResources = resourcesForService(service.slug);
  const relatedServices = servicesForService(service.slug);
  const relatedIndustries = industriesForService(service.slug).map(industryLink);
  const updated = lastModified(`/services/${service.slug}/`);
  const proof = getCaseStudyForService(service.slug);
  /* The long-form copy (content/service-depth.ts). A service that has none
     yet renders the short page exactly as before. */
  const depth = getServiceDepth(service.slug);

  const outcomes = (
    <>
      <h3 className="mt-12 text-xl">Outcomes you can expect</h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {service.outcomes.map((o, i) => (
          <div key={o} className="svc-outcome rounded-2xl border border-line bg-white p-5 shadow-card">
            <div className="text-sm font-semibold text-brand-700">{`0${i + 1}`}</div>
            <p className="mt-2 text-sm text-ink/80 leading-relaxed">{o}</p>
          </div>
        ))}
      </div>
    </>
  );

  /* Item 14: on the cybersecurity page the products and the lifecycle are the
     argument, so they run first and the overview follows them. Every other
     service keeps the overview directly under the hero. */
  const isCyber = service.slug === "cybersecurity";
  const overview = (
    <section className={`section ${isCyber ? "bg-white" : ""}`}>
          <div className="container">
            <div className="svc-body">
              <p className="eyebrow">Overview</p>
              <h2 className="mt-3">What we deliver.</h2>
              <p className="mt-5 text-muted">{service.longDescription}</p>

              {/* With the long-form copy, the page follows a buyer's order of
                  questions: is this for me, what problem is it, how is it
                  done, what do I get, how does it run, what changes. */}
              {depth ? (
                /* A section whose list is empty (nothing on record yet) is
                   left out whole, heading included. */
                <>
                  {depth.audience.length > 0 && (
                    <>
                      <h3 className="mt-12 text-xl">Who this is for</h3>
                      {depth.audience.map((para) => (
                        <p key={para} className="mt-3 text-muted">{para}</p>
                      ))}
                    </>
                  )}

                  {depth.problem.length > 0 && (
                    <>
                      <h3 className="mt-12 text-xl">The problem it solves</h3>
                      {depth.problem.map((para) => (
                        <p key={para} className="mt-3 text-muted">{para}</p>
                      ))}
                    </>
                  )}

                  {depth.steps.length > 0 && (
                    <>
                      <h3 className="mt-12 text-xl">How we deliver it</h3>
                      <ol className="mt-5 space-y-6">
                        {depth.steps.map((step, i) => (
                          <li key={step.title} className="flex gap-4">
                            <span aria-hidden="true" className="w-6 shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-brand-700">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <h4 className="text-base font-semibold leading-snug text-navy-700">{step.title}</h4>
                              <p className="mt-1.5 text-[16px] leading-relaxed text-muted">{step.body}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </>
                  )}
                </>
              ) : (
                outcomes
              )}

              <h3 className="mt-12 text-xl">What we do, specifically</h3>
              <ul className="svc-list mt-5">
                {service.capabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>

              {/* Absorbed sub-practices (SAP disciplines, ERP platforms, AI Shield) */}
              {service.capabilityGroups && service.capabilityGroups.length > 0 && (
                <div className="mt-10 grid gap-5 sm:grid-cols-2 items-start">
                  {service.capabilityGroups.map((g, gi) => (
                    <ServiceAccordion key={g.label} label={g.label} defaultOpen={gi === 0}>
                      <ul className="svc-list">
                        {g.items.map((i) => (
                          <li key={i} className="text-[13px]">{i}</li>
                        ))}
                      </ul>
                    </ServiceAccordion>
                  ))}
                </div>
              )}

              {depth && (
                <>
                  {depth.deliverables.length > 0 && (
                    <>
                      <h3 className="mt-12 text-xl">What you get</h3>
                      <ul className="svc-list mt-5">
                        {depth.deliverables.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  {depth.engagement.length > 0 && (
                    <>
                      <h3 className="mt-12 text-xl">How an engagement runs</h3>
                      {depth.engagement.map((para) => (
                        <p key={para} className="mt-3 text-muted">{para}</p>
                      ))}
                    </>
                  )}

                  {outcomes}
                </>
              )}

              <h3 className="mt-12 text-xl">Best fit</h3>
              <p className="mt-3 text-muted">{service.bestFit}</p>

              {proof && (
                <>
                  <h3 className="mt-12 text-xl">Proof: client outcome</h3>
                  <div className="mt-5 max-w-md">
                    <CaseStudyCard cs={proof} currentSlug={service.slug} />
                  </div>
                </>
              )}

              {depth && depth.faqs.length > 0 && (
                <>
                  <h3 className="mt-12 text-xl">Questions buyers ask</h3>
                  <FaqList items={depth.faqs} level={4} className="mt-5" />
                </>
              )}

              {relatedResources.length > 0 && (
                <>
                  <h3 className="mt-12 text-xl">Steal our playbooks</h3>
                  <p className="mt-2 text-sm text-muted">
                    The guides and checklists our architects use on real engagements, free,
                    ungated, and specific to this kind of work.
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {relatedResources.map((r) => (
                      <Link
                        key={r.href}
                        href={r.href}
                        className="group rounded-2xl border border-line bg-white p-5 shadow-card hover:-translate-y-0.5 hover:shadow-cardHover hover:border-sky/40 transition-all"
                      >
                        <span className="chip-accent text-[11px]">{r.category}</span>
                        <p className="mt-3 text-sm font-semibold text-navy-700 leading-snug">{r.title}</p>
                        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 group-hover:gap-2.5 transition-all">
                          {r.readTime ? `Read the guide · ${r.readTime}` : "Open"} →
                        </span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Replaces the sticky rail: same two actions, full reading width. */}
            <div className="svc-cta mt-12">
              <div>
                <p className="eyebrow">Talk to an expert</p>
                <p className="svc-ctatitle">{`Talk to ${articleFor(service.kicker)} ${service.kicker} expert.`}</p>
                <p className="mt-1.5 text-sm text-muted">
                  A 30-minute senior-led call to understand your situation and share what
                  we&apos;d typically recommend.
                </p>
              </div>
              <div className="svc-ctabtns">
                <Link
                  href={`/contact/?interest=${encodeURIComponent(serviceInterestMap[service.slug] ?? "")}`}
                  className="btn-primary"
                >
                  Book a Call
                </Link>
                {/* The free assessment is the security practice's lead magnet,
                    so it only appears where it is actually being offered. */}
                {service.slug === "cybersecurity" && (
                  <Link
                    href={`/contact/?interest=${encodeURIComponent(serviceInterestMap[service.slug] ?? "")}&topic=assessment`}
                    className="btn-ghost"
                  >
                    Free security assessment
                  </Link>
                )}
                <a href={`tel:${siteSettings.phonePrimary}`} className="btn-ghost">
                  {siteSettings.phonePrimary}
                </a>
              </div>
            </div>

            <div className="svc-related mt-10">
              <p className="eyebrow">Related capabilities</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {relatedServices.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-navy-700 font-medium hover:text-brand-700">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {relatedIndustries.length > 0 && (
              <div className="svc-related mt-8">
                <p className="eyebrow">Industries we do this for</p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {relatedIndustries.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-navy-700 font-medium hover:text-brand-700">
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {updated && (
              <p className="mt-8 text-xs text-muted">
                Last updated <time dateTime={updated}>{formatDay(updated)}</time>
              </p>
            )}
          </div>
        </section>
  );

  return (
    <>
      <ServiceSchema
        name={service.title}
        description={service.metaDescription ?? service.summary}
        slug={service.slug}
      />
      <ServiceReveal />
      <PageHero
        motif={MOTIFS[service.slug] ?? "flow"}
        eyebrow={service.kicker}
        /* Cybersecurity leads with the promise, not the category name. The
           category still shows as the eyebrow, so the H1 can do real work. */
        title={service.slug === "cybersecurity" && service.heroTagline ? service.heroTagline : service.title}
        description={service.summary}
        path={`/services/${service.slug}/`}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title }
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {service.metaTags.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full bg-white border border-line px-3 py-1.5 text-xs font-medium text-navy-700"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Cybersecurity leads with its own tooling and the numbers that make
            the "nothing leaves your account" claim concrete. Per the canvas.
            That claim is kaveo's alone: Vectasec's control plane is hosted. */}
        {service.slug === "cybersecurity" && (
          <>
            <div className="cy-prodstrip mt-8">
              <span className="cy-prodlabel">Our own tools</span>
              {/* Site order (Aegis, kaveo, Vectasec). These land on the
                  product's section further down this page; each section
                  links on to the product's own page. */}
              {productNav.map(({ slug, name, label }) => (
                <Link key={slug} href={`#product-${slug}`} className="cy-prod">
                  <b>{name}</b>
                  {label}
                </Link>
              ))}
            </div>

            <dl className="cy-band mt-10">
              {[
                ["24\u00d77", "Managed SOC coverage, not business hours"],
                ["4", "Frameworks we carry clients through: SOC 2, HIPAA, PCI, CMMC"],
                [`${yearsInBusiness}+`, "Years delivering under change control, founder-led"],
                ["0", "Bytes of configuration or log data kaveo sends to a vendor by default"]
              ].map(([n, label]) => (
                <div key={label}>
                  <dt>{n}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </PageHero>

      {!isCyber && overview}

      {/* Products and the lifecycle live only on the cybersecurity parent page. */}
      {isCyber && (
        <>
          <SecurityProductSections />
          <AttackLifecycle dark />
          {overview}
        </>
      )}

      <section className={isCyber ? "section is-dark bg-navy-700" : "section-soft"}>
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">Other services</p>
            <h2 className="mt-3">Pair this with the rest of our practice.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="svc-othercard group rounded-2xl border border-line bg-white p-6 shadow-card hover:-translate-y-0.5 hover:shadow-cardHover hover:border-sky/40 transition-all"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-sky/10 text-brand-700">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={o.iconPath} />
                  </svg>
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy-700">{o.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{o.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 group-hover:gap-2.5 transition-all">
                  See what&apos;s included →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
