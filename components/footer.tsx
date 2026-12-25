import Link from "next/link";
import Image from "next/image";
import { contactDetails, navigationItems, serviceCards, siteSettings, withBasePath } from "@/content/site-content";
import { SocialLinks } from "@/components/social-links";
import { MotionToggle } from "@/components/motion-toggle";
import { CopyrightYear } from "@/components/copyright-year";
import logoSrc  from "@/vibrant-logo-header.png";
import amphenol   from "@/clients/amphenol.svg";
import teksystems from "@/clients/teksystems.svg";
import vaco       from "@/clients/vaco.svg";
import radiant    from "@/clients/radiant-systems.png";
import mouri      from "@/clients/mouri-tech.png";

const clientLogos = [
  { src: amphenol,   alt: "Amphenol"        },
  { src: teksystems, alt: "TEKsystems"      },
  { src: vaco,       alt: "Vaco"            },
  { src: radiant,    alt: "Radiant Systems" },
  { src: mouri,      alt: "MOURI Tech"      },
];

/* navigationItems now carries Industries itself, so appending it here produced
   two children with the same /industries key. The Company dropdown's sub-links
   have no top-level entry, so they are added explicitly instead. */
const footerNav = [
  ...navigationItems.filter((n) => n.href !== "/" && n.href !== "/about"),
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/team" },
  { label: "Careers", href: "/careers" },
  { label: "Partners", href: "/partners" },
  { label: "Social Responsibility", href: "/social-responsibility" }
];

// Footer shows only top-level services, not the full 18-item catalog.
// Exclude carousel-only umbrella entries and individual SAP detail pages.
const footerSlugs = [
  "cybersecurity",
  "zero-trust-architecture",
  "managed-detection-response",
  "compliance-readiness",
  "ai-readiness",
  "erp-optimization",
  "ai-digital-experience",
  "cloud-modernization",
  "managed-it",
  "data-analytics"
];
const footerServices = footerSlugs
  .map((slug) => serviceCards.find((s) => s.slug === slug))
  .filter((s): s is NonNullable<typeof s> => Boolean(s));

export function Footer() {
  return (
    // Brand gradient, same treatment as ai-shield-band and stats-band. On this
    // ground the brand-400/600 accents vanish, so every accent runs on white.
    <footer className="relative text-white overflow-hidden bg-brand-gradient">
      {/* ── Brand radial glow, mirrors ai-shield-band ── */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            /* The 135deg brand gradient ends lightest at bottom-right (#E05A1F),
               where white text measures 3.7:1. The bottom-right wash pulls that
               corner back over 4.5:1 without shifting the brand hue. There was
               a pale glow at top right as well; it lightened the ground under
               the contact column until even pure white fell short there. */
            "radial-gradient(circle at 5% 95%, rgba(60,10,0,0.28) 0%, transparent 55%), radial-gradient(ellipse at 100% 100%, rgba(90,25,4,0.42) 0%, transparent 62%)"
        }}
      />

      {/* ── Top accent bar ── */}
      <div className="w-full h-1 bg-white/30" />

      {/* ── Main 4-col grid ── */}
      <div className="container relative py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">

        {/* Brand + tagline + social */}
        <div>
          {/* The mark is solid brand orange and red, so on the brand gradient it
              measures 1.1:1–2.1:1 — invisible. Dropping the invert (per the
              handoff) means it needs a ground of its own; this is the same
              white-plate treatment the client-logo strip below already uses. */}
          <span className="inline-flex rounded-xl bg-white px-4 py-3 shadow-card">
            <Image
              src={logoSrc}
              alt="Vibrant Inc"
              width={240}
              height={203}
              className="h-16 w-auto object-contain"
            />
          </span>
          <p className="mt-4 text-sm leading-relaxed text-white">
            {siteSettings.tagline} Established in 2000,
            Vibrant delivers cloud, data, ERP, and managed IT solutions across North America.
          </p>

          {/* Address */}
          <p className="mt-4 text-xs text-white flex items-start gap-1.5">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 mt-0.5 shrink-0 text-white/70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            <span>
              {siteSettings.address}
              <span className="block mt-0.5">Delivery center: Gachibowli, Hyderabad, India</span>
            </span>
          </p>

          {/* Social icons, hidden if no real URLs configured */}
          <div className="mt-6">
            <SocialLinks variant="on-brand" />
          </div>

          {/* Stops every looping animation on the site. It lives in the footer
              because that is the one place every page has; the heaviest bands
              carry the same switch in their own corner. Not in the copyright
              bar: that row is already full and one more item squeezed its
              text onto two lines. Renders nothing until script has run. */}
          <div className="mt-5 empty:hidden">
            <MotionToggle variant="footer" />
          </div>
        </div>

        {/* Sitemap */}
        <div>
          <h4
            className="text-eyebrow uppercase text-white"
          >
            Sitemap
          </h4>
          <div className="mt-2 mb-4 h-px w-8 bg-white/45" />
          <ul className="text-sm">
            {footerNav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="text-white transition-colors flex items-center gap-1.5 group py-1.5"
                >
                  <span
                    className="h-1 w-1 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                  />
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4
            className="text-eyebrow uppercase text-white"
          >
            Services
          </h4>
          <div className="mt-2 mb-4 h-px w-8 bg-white/45" />
          <ul className="text-sm">
            {footerServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-white transition-colors flex items-center gap-1.5 group py-1.5"
                >
                  <span
                    className="h-1 w-1 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                  />
                  {s.title}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-white text-xs font-semibold underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
              >
                View all services →
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4
            className="text-eyebrow uppercase text-white"
          >
            Contact Us
          </h4>
          <div className="mt-2 mb-4 h-px w-8 bg-white/45" />
          <ul className="space-y-4 text-sm">
            {contactDetails.map((c) => (
              <li key={c.label} className="flex flex-col gap-0.5">
                <span className="text-[11px] uppercase tracking-[0.14em] text-white">{c.label}</span>
                <span className="text-white">{c.value}</span>
              </li>
            ))}
          </ul>

          {/* Solid white CTA, the brand-gradient btn-primary would vanish here */}
          <Link
            href="/contact"
            className="mt-6 btn bg-white text-brand-700 shadow-card hover:bg-neutral-100 hover:-translate-y-0.5 hover:shadow-cardHover px-5 py-2.5"
          >
            Request a call →
          </Link>
        </div>
      </div>

      {/* ── Client logos, solid white strip so logos are always visible ── */}
      <div className="relative bg-white">
        <div className="container py-8">
          {/* The left padding equals the tracking: the last letter carries
              its spacing too, which otherwise sets the words a pixel left of
              the centre of the logo row below. */}
          <p className="text-center text-[0.6875rem] font-bold uppercase tracking-[0.22em] pl-[0.22em] mb-7 text-muted">
            Clients we&apos;ve served
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-6">
            {clientLogos.map((c) => (
              <div
                key={c.alt}
                className="flex items-center justify-center rounded-xl border border-line px-4 py-3 transition-all hover:shadow-card hover:border-sky/30 hover:scale-105 basis-[calc(50%-0.375rem)] sm:basis-[calc(33.333%-0.5rem)] md:basis-[calc(20%-1.2rem)]"
              >
                <Image
                  src={c.src}
                  alt={c.alt}
                  height={36}
                  width={110}
                  className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Copyright bar ──
          The copyright line carries text-xs itself, because the base `p` rule
          sets body size and that beats the size this row passes down. The row
          and the left group wrap by whole items, so the two groups share a
          line only where both fit and no phrase breaks in the middle. */}
      <div className="relative border-t border-white/15">
        <div className="container py-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 text-xs">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:whitespace-nowrap">
            {/* new Date() here runs at build time; CopyrightYear takes that
                year and keeps it current in the browser. */}
            <p className="text-xs text-white">© <CopyrightYear built={new Date().getFullYear()} /> {siteSettings.brandName}. All rights reserved.</p>
            <span className="flex items-center gap-3">
              <Link href="/privacy" className="text-white underline underline-offset-4 decoration-white/35 hover:decoration-white transition-colors">
                Privacy Policy
              </Link>
              <span className="font-bold text-white/55" aria-hidden="true">·</span>
              <Link href="/disclaimer" className="text-white underline underline-offset-4 decoration-white/35 hover:decoration-white transition-colors">
                Disclaimer
              </Link>
            </span>
            <a
              href={withBasePath("/Vibrant-Company-Brochure.pdf")}
              download
              className="btn border border-white/35 bg-white/10 text-white hover:bg-white hover:text-brand-700 gap-1.5 px-3 py-1.5 text-xs"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Download Brochure
            </a>
          </div>
          {/* A list whose dots belong to the item after them (.ft-sep in
              globals.css): the wrapper clips the dot of whichever item starts
              a line, so a wrapped row never begins or ends on a stray dot.
              The padding, cancelled by the margins, keeps the clip edge away
              from the letters: a browser minimum font size makes them taller
              than this row's fixed line. A row-start dot sits further out
              than the side padding, so it stays clipped. */}
          <div className="overflow-hidden py-2 -my-2 px-1 -mx-1">
            <ul className="-ml-[2.25em] flex flex-wrap gap-y-1 text-white">
              {["E-Verify Partner", "NMSDC Certified MBE", "Oracle Partner", "Wrike Solution Partner"].map((c) => (
                <li key={c} className="ft-sep relative min-w-0 pl-[2.25em]">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
