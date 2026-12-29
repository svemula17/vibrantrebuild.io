import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { YearsRail } from "@/components/home/years-rail";
import { aboutFacts, foundedYear, withBasePath, yearsInBusiness } from "@/content/site-content";
import anniversary from "@/assets/anniversary.webp";

/* Compact homepage About section, the full story lives on /about */
export function AboutIntro() {
  return (
    <section className="section">
      <div className="container grid gap-10 lg:grid-cols-[1fr,auto] lg:items-center">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow">About Vibrant</p>
            <h2 className="mt-3">Built on integrity since 2000.</h2>
            <p className="mt-5 text-muted leading-relaxed">
              Founder-led for 26 years, senior practitioners modernizing ERP, cloud,
              data, and security for companies that can&apos;t afford downtime.
            </p>
            {/* Two columns, as grid-cols-2 gave, for as long as each is at
                least 6.5rem wide; narrower than that (a phone with enlarged
                text) the facts stack, so a figure such as "Global" is never
                wider than its cell. The figures themselves do not break. */}
            <dl className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(max(6.5rem,calc(50%-0.8rem)),1fr))] gap-x-6 gap-y-5 border-t border-line pt-6">
              {aboutFacts.map((f) => (
                <div key={f.label} className="pl-4 border-l-2 border-brand-600">
                  <dt className="text-2xl font-semibold tracking-tight text-navy-700 [overflow-wrap:normal]">{f.value}</dt>
                  <dd className="mt-1 text-xs text-muted leading-snug">{f.label}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-muted leading-relaxed">
              From Princeton and Hyderabad, our teams take ownership from the first
              blueprint to the first quiet month after go-live. Most of our work
              comes from clients who came back.
            </p>

            <YearsRail foundedYear={foundedYear} currentYear={foundedYear + yearsInBusiness} />

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:gap-3 transition-all"
              >
                More about us
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <a
                href={withBasePath("/Vibrant-Company-Brochure.pdf")}
                download
                className="btn-ghost inline-flex items-center gap-2 text-sm"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download brochure
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto lg:mx-0 ab-medal">
          <Image
            src={anniversary}
            alt={`Vibrant Inc. Celebrating ${yearsInBusiness} Years in Business`}
            className="w-52 md:w-60 h-auto rounded-2xl shadow-card"
          />
        </Reveal>
      </div>
    </section>
  );
}
