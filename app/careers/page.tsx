import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import {
  careersBenefits,
  careersCriteria,
  careerOpenings,
  siteSettings
} from "@/content/site-content";

export const metadata: Metadata = pageMeta({
  title: "ERP, Cloud & Cybersecurity Consulting Careers",
  description:
    "Careers at Vibrant Inc: senior consulting roles across ERP, cloud, data, and AI, with real ownership, ongoing training, and clients who stay for years.",
  path: "/careers"
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build a career, not just a role."
        description="We hire experienced practitioners and get out of their way, interesting work, senior teams, and the training, benefits, and balance that make people stay."
        path="/careers/"
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link href="#openings" className="btn-primary">See open roles</Link>
          <Link href="/contact" className="btn-ghost">Talk to recruiting</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Our culture</p>
            <h2 className="mt-3">Senior, distributed, and built on trust.</h2>
            <p className="mt-5 text-muted">
              Consultants are distributed across the country and travel to client sites as required, while the company is headquartered in Princeton, New Jersey. We hire experienced practitioners and trust them to lead.
            </p>
            <p className="mt-4 text-muted">
              Our people stay because the work is interesting, the teams are senior, and the relationships, with clients and with each other, are long-term.
            </p>
          </div>
          <div className="card p-8">
            <p className="eyebrow">What we look for</p>
            <ul className="svc-list mt-4">
              {careersCriteria.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-soft">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">Benefits</p>
            <h2 className="mt-3">What we offer.</h2>
            <p className="mt-4 text-muted">
              A complete package designed to support you and your family through every stage of your career.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {careersBenefits.map((b) => (
              <li
                key={b}
                className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-sky/10 text-brand-700 shrink-0">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-sm text-navy-700">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="openings" className="section">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">Open roles</p>
            <h2 className="mt-3">Where we&apos;re hiring right now.</h2>
            <p className="mt-4 text-muted">
              If you don&apos;t see a perfect match, send us your resume anyway, we hire ahead of demand for senior practitioners.
            </p>
          </div>
          {/* Flex-wrap so the trailing row centers as roles are added or filled,
              rather than leaving dead cells (7 roles in 3 cols = 3 + 3 + 1). */}
          <div className="mt-8 flex flex-wrap justify-center gap-5">
            {/* Applications go to careers@ rather than the contact form: an
                application needs a resume attached, which the form cannot take,
                and the form has no provider configured. */}
            {careerOpenings.map((o) => (
              <a
                key={o.title}
                href={`mailto:${siteSettings.emailCareers}?subject=${encodeURIComponent(
                  `Application: ${o.title}`
                )}`}
                className="group flex flex-col rounded-2xl border border-line bg-white p-6 shadow-card hover:-translate-y-1 hover:shadow-cardHover hover:border-sky/40 transition-all basis-full md:basis-[calc(50%-0.625rem)] xl:basis-[calc(33.333%-0.834rem)]"
              >
                <p className="eyebrow text-[0.7rem]">{o.category}</p>
                <h3 className="mt-2 text-lg font-semibold text-navy-700">{o.title}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed flex-1">{o.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 group-hover:gap-2.5 transition-all">
                  Apply →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tint">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Don&apos;t see your role?</p>
            <h2 className="mt-3">Send us your resume anyway.</h2>
            <p className="mt-5 text-muted">
              We hire experienced consultants ahead of demand. If you&apos;d be a fit on a future engagement, we want to know now.
            </p>
          </div>
          <div className="card p-8 text-center">
            <h3 className="text-lg font-semibold text-navy-700">Email us your resume</h3>
            <p className="mt-2 text-sm text-muted">A senior recruiter will reach out within one business day.</p>
            {/* As on the partners page: with enlarged text the label may
                use part of the card's padding and wrap, so the button stays
                inside its card. */}
            <a href={`mailto:${siteSettings.emailCareers}`} className="btn-ghost mt-5 -mx-4 max-w-[calc(100%+2rem)] [overflow-wrap:anywhere]">
              Email your resume
            </a>
            <p className="mt-2 text-xs text-muted break-all">{siteSettings.emailCareers}</p>
          </div>
        </div>
      </section>
    </>
  );
}
