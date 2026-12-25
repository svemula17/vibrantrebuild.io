"use client";

import Link from "next/link";
import { productHref } from "@/content/product-nav";
import { useEffect, useRef } from "react";
import { MotionToggle } from "@/components/motion-toggle";
/* Three product cards: illustration, then heading, then two lines.
   The illustrations are inline SVG rather than screenshots, because there are no
   product screenshots to use and a placeholder image would be worse than a
   diagram that actually explains the shape of the thing. kaveo's and Aegis's
   draw the product inside the client's own boundary; Vectasec's draws the layer
   it audits, because its control plane is hosted and it is not self-hosted. */

const STROKE = "#C8401A";
const INK = "#292420";
const LINE = "#E7E3DE";

/** kaveo: AWS in depth and two early clouds (drawn dashed and lighter), read
    read-only into the customer's environment; nothing leaves it by default. */
export function KaveoArt() {
  return (
    <svg viewBox="0 0 340 150" className="w-full h-auto" role="img"
         aria-label="Cloud accounts (AWS in depth; Azure and GCP early) feeding a read-only collector inside your own environment, with findings staying inside it by default.">
      <rect x="150" y="14" width="176" height="122" rx="10" fill="#FDF3EE" stroke={STROKE} strokeWidth="1.5" strokeDasharray="5 4" />
      <text x="238" y="32" textAnchor="middle" fontSize="8.5" fill={STROKE} fontWeight="700" letterSpacing="0.8">YOUR ENVIRONMENT</text>

      {/* AWS is the cloud kaveo covers in depth, so it is the solid box. Azure
          and GCP are early: dashed and lighter. A text tag would render at
          under 5px on the homepage card, so the mark carries it. */}
      {["AWS", "Azure", "GCP"].map((c, i) => {
        const deep = i === 0;
        return (
          <g key={c} opacity={deep ? 1 : 0.62}>
            <rect x="12" y={26 + i * 36} width="66" height="26" rx="6" fill="#fff"
                  stroke={deep ? STROKE : "#A8A29E"} strokeWidth="1.5" strokeDasharray={deep ? undefined : "3 3"} />
            <text x="45" y={43 + i * 36} textAnchor="middle" fontSize="10" fill={INK} fontWeight={deep ? 700 : 500}>{c}</text>
            <path className="sp-wire" d={`M78 ${39 + i * 36} H112 Q120 ${39 + i * 36} 120 75 V75`} fill="none" stroke={STROKE} strokeWidth="1.4" opacity={deep ? 0.9 : 0.55} />
          </g>
        );
      })}
      <path className="sp-wire" d="M120 75 H150" fill="none" stroke={STROKE} strokeWidth="1.6" />
      {/* Two lines: the gap between the junction (x=120) and the boundary
          (x=150) is 30 units, and "READ ONLY" on one line needs about 45, so
          it ran on under the kaveo block. */}
      <text x="135" y="62" textAnchor="middle" fontSize="6.6" fill={STROKE} fontWeight="700" letterSpacing="0.3">
        <tspan x="135">READ</tspan>
        <tspan x="135" dy="7.6">ONLY</tspan>
      </text>

      <rect x="166" y="52" width="94" height="30" rx="7" fill={INK} />
      <text x="213" y="71" textAnchor="middle" fontSize="10.5" fill="#fff" fontWeight="700">kaveo</text>

      {[0, 1, 2].map((i) => (
        <g key={i} className="sp-row" style={{ "--i": i } as React.CSSProperties}>
          <rect x="166" y={92 + i * 15} width="144" height="10" rx="3" fill="#fff" stroke={LINE} />
          <rect x="170" y={95 + i * 15} width="4" height="4" rx="1" fill={STROKE} opacity={1 - i * 0.28} />
          <rect x="180" y={95.5 + i * 15} width={104 - i * 22} height="3" rx="1.5" fill={INK} opacity="0.28" />
        </g>
      ))}
    </svg>
  );
}

/** Vectasec: the layer between services, which is the part usually unaudited. */
export function VectasecArt() {
  return (
    <svg viewBox="0 0 340 150" className="w-full h-auto" role="img"
         aria-label="Services connecting through an audited integration layer of API gateways, message brokers and service meshes.">
      {[0, 1, 2].map((i) => (
        <g key={`l${i}`}>
          <rect x="10" y={24 + i * 38} width="58" height="26" rx="6" fill="#fff" stroke={LINE} strokeWidth="1.5" />
          <text x="39" y={41 + i * 38} textAnchor="middle" fontSize="9" fill={INK} fontWeight="600">Service</text>
          <path className="sp-wire" d={`M68 ${37 + i * 38} H124`} stroke={STROKE} strokeWidth="1.3" opacity="0.5" fill="none" />
        </g>
      ))}

      <rect x="124" y="12" width="92" height="126" rx="9" fill="#FDF3EE" stroke={STROKE} strokeWidth="1.5" />
      <text x="170" y="30" textAnchor="middle" fontSize="8.5" fill={STROKE} fontWeight="700" letterSpacing="0.6">AUDITED</text>
      {["API gateway", "Broker", "Service mesh"].map((t, i) => (
        <g key={t} className="sp-pulse" style={{ "--i": i } as React.CSSProperties}>
          <rect x="134" y={40 + i * 30} width="72" height="22" rx="5" fill="#fff" stroke={STROKE} strokeWidth="1.1" />
          <text x="170" y={54.5 + i * 30} textAnchor="middle" fontSize="8.5" fill={INK} fontWeight="600">{t}</text>
        </g>
      ))}

      {[0, 1, 2].map((i) => (
        <g key={`r${i}`}>
          <path className="sp-wire" d={`M216 ${37 + i * 38} H272`} stroke={STROKE} strokeWidth="1.3" opacity="0.5" fill="none" />
          <rect x="272" y={24 + i * 38} width="58" height="26" rx="6" fill="#fff" stroke={LINE} strokeWidth="1.5" />
          <text x="301" y={41 + i * 38} textAnchor="middle" fontSize="9" fill={INK} fontWeight="600">Service</text>
        </g>
      ))}
    </svg>
  );
}

/** Aegis: every tool call authenticated, then hash-chained into an audit log. */
export function AegisArt() {
  return (
    <svg viewBox="0 0 340 150" className="w-full h-auto" role="img"
         aria-label="Agents calling MCP servers through a gateway that authenticates, authorizes and rate limits, writing a hash-chained audit log.">
      {["Agent", "Agent", "Client"].map((t, i) => (
        <g key={i}>
          <rect x="8" y={18 + i * 34} width="56" height="24" rx="6" fill="#fff" stroke={LINE} strokeWidth="1.5" />
          <text x="36" y={34 + i * 34} textAnchor="middle" fontSize="9" fill={INK} fontWeight="600">{t}</text>
          <path className="sp-wire" d={`M64 ${30 + i * 34} H104`} stroke={STROKE} strokeWidth="1.3" opacity="0.55" fill="none" />
        </g>
      ))}

      <rect x="104" y="14" width="96" height="84" rx="8" fill={INK} />
      <text x="152" y="34" textAnchor="middle" fontSize="10.5" fill="#fff" fontWeight="700">Aegis</text>
      {["Authenticate", "Authorize", "Rate limit"].map((t, i) => (
        <text key={t} x="152" y={52 + i * 15} textAnchor="middle" fontSize="8" fill="#fff" opacity="0.82">{t}</text>
      ))}

      {[0, 1].map((i) => (
        <g key={`s${i}`}>
          <path className="sp-wire" d={`M200 ${40 + i * 30} H244`} stroke={STROKE} strokeWidth="1.3" opacity="0.55" fill="none" />
          <rect x="244" y={28 + i * 30} width="86" height="24" rx="6" fill="#fff" stroke={LINE} strokeWidth="1.5" />
          <text x="287" y={44 + i * 30} textAnchor="middle" fontSize="9" fill={INK} fontWeight="600">MCP server</text>
        </g>
      ))}

      {/* hash-chained log: each block links to the one before it */}
      <text x="104" y="118" fontSize="7.5" fill={STROKE} fontWeight="700" letterSpacing="0.6">HASH-CHAINED LOG</text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={`h${i}`} className="sp-block" style={{ "--i": i } as React.CSSProperties}>
          <rect x={104 + i * 34} y="124" width="26" height="14" rx="3" fill="#fff" stroke={STROKE} strokeWidth="1.1" />
          {i < 4 && <path d={`M130 ${131} H${138 + i * 34}`} stroke={STROKE} strokeWidth="1.1" opacity="0.6" transform={`translate(${i * 34},0)`} />}
        </g>
      ))}
    </svg>
  );
}

/* Site order: Aegis, kaveo, Vectasec (content/product-nav.ts).
   Every claim below is checked against content/products.ts, which is the
   products' own copy. In particular: kaveo is deep on AWS and early elsewhere,
   its "nothing leaves" holds by default (optional integrations are off until
   configured), and Vectasec's findings are the ones its copy names. */
export const PRODUCTS = [
  {
    art: <AegisArt />,
    slug: "aegis",
    name: "Aegis",
    kind: "AI agent security",
    short: "MCP gateway",
    heading: "Every tool call authenticated and logged",
    body: "A gateway in front of your MCP servers adding authentication, role-based authorization, threat filtering and rate limiting. Writes a hash-chained audit log you can verify on demand."
  },
  {
    art: <KaveoArt />,
    slug: "kaveo",
    name: "kaveo",
    kind: "Cloud security posture",
    short: "CSPM",
    heading: "Cloud posture that stays inside your perimeter",
    body: "Scans AWS in depth, with early Azure, GCP and Kubernetes coverage, using read-only access from inside your own environment. By default, no configuration or log data is shipped to a vendor cloud."
  },
  {
    art: <VectasecArt />,
    slug: "vectasec",
    name: "Vectasec",
    kind: "Integration security",
    short: "API · Mesh",
    heading: "Security for the layer between services",
    body: "Audits the connective tissue most tools skip: API gateways, message brokers and service meshes. Catches plaintext listeners, brokers with no authorizer, wildcard grants and default accounts, with the evidence behind each."
  }
];

/* Which lifecycle stage each product runs at, and the four things about it
   worth a line. Only the expanded sections variant shows these; the homepage
   band stays a three-up summary. */
const FACTS: Record<string, { stage: string; facts: string[] }> = {
  kaveo: {
    stage: "Runs at the Detect stage",
    facts: [
      "Read-only role, deployed inside your own account",
      "AWS in depth; Azure, GCP and Kubernetes early",
      "Each finding links to the stored observations behind it",
      "No vendor egress by default: no configuration, no logs, no telemetry"
    ]
  },
  Vectasec: {
    stage: "Runs at the Analyze stage",
    facts: [
      "API gateways, message brokers and service meshes",
      "Plaintext listeners and brokers with no authorizer surfaced",
      "Wildcard grants and default accounts flagged",
      "The layer most scanners never look at"
    ]
  },
  Aegis: {
    stage: "Runs at the Respond stage",
    facts: [
      "Authentication and role-based authorization per tool call",
      "Threat filtering and rate limiting at the gateway",
      "Guardrails in place before agents become load-bearing"
    ]
  }
};

/* Every animation is gated on .is-in so nothing runs off-screen, and .is-armed
   is added from JS, so with JS off the content renders at rest rather than
   stuck at opacity 0. */
function useArmedOnView<T extends HTMLElement>(rootMargin: string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("is-armed");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (el.classList.add("is-in"), io.disconnect()),
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return ref;
}

/* The monitored-surface backdrop. Every .sp section carries one. `quiet`
   keeps only the lattice and the wash, for a band that should not compete
   with its own content (the /products hero, which also holds the wash still). */
export function SpBackdrop({ quiet = false }: { quiet?: boolean }) {
  if (quiet) {
    return (
      <div className="sp-bg" aria-hidden="true">
        <span className="sp-dots" />
        <span className="sp-wash sp-w1" />
      </div>
    );
  }
  return (
    <div className="sp-bg" aria-hidden="true">
      <span className="sp-dots" />
      <span className="sp-wash sp-w1" />
      <span className="sp-packet sp-p1" />
      <span className="sp-packet sp-p2" />
      <span className="sp-packet sp-p3" />
      <span className="sp-packet sp-p4" />
      <span className="sp-threat sp-t1" />
      <span className="sp-threat sp-t2" />
      <span className="sp-threat sp-t3" />
      <span className="sp-sweep" />
    </div>
  );
}

/* One full-width section per product, art on one side and copy on the other,
   alternating so the middle one mirrors the two either side of it. Each is
   its own anchor target, so the hero strip can land on a single product, and
   each links through to that product's own page. */
function ProductSection({
  product,
  dark,
  flip
}: {
  product: (typeof PRODUCTS)[number];
  dark: boolean;
  flip: boolean;
}) {
  const ref = useArmedOnView<HTMLElement>("-8%");
  const extra = FACTS[product.name];

  return (
    <section
      ref={ref}
      id={`product-${product.slug}`}
      className={`section sp relative isolate overflow-hidden scroll-mt-24 ${
        dark ? "is-dark bg-navy-700" : "bg-white"
      }`}
    >
      <SpBackdrop />
      <div className={`container relative sp-split${flip ? " is-flip" : ""}`}>
        <div className="sp-art">
          <div className="rounded-xl border border-line bg-neutral-50 p-5">{product.art}</div>
        </div>

        <div className="sp-copy">
          <div className="sp-lock">
            <span className="sp-built">Built by Vibrant</span>
            <p className="sp-name">{product.name}</p>
            <p className="sp-kind">
              {product.kind}
              <span className="sp-dot" aria-hidden>·</span>
              {product.short}
            </p>
          </div>

          <h2 className="mt-5 text-2xl font-semibold leading-snug text-navy-700">
            {product.heading}
          </h2>
          <p className="mt-4 text-base text-muted leading-relaxed">{product.body}</p>

          {extra && (
            <>
              <ul className="sp-facts">
                {extra.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="sp-stage">{extra.stage}</p>
            </>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/contact" className="btn-primary">
              Talk to us about {product.name}&nbsp;→
            </Link>
            <Link href={productHref(product.slug)} className="sp-more">
              More about Vibrant {product.name}&nbsp;→
            </Link>
          </div>
        </div>
      </div>
      {/* Last in the band, to match where it is drawn (bottom corner): placed
          first, Tab went to the corner and then jumped back up to the band's
          first link. */}
      <MotionToggle variant="band" />
    </section>
  );
}

export function SecurityProductSections() {
  return (
    <>
      {PRODUCTS.map((p, i) => (
        <ProductSection key={p.slug} product={p} dark={i % 2 === 1} flip={i % 2 === 1} />
      ))}
    </>
  );
}

export function SecurityProducts() {
  const ref = useArmedOnView<HTMLElement>("-10%");

  return (
    <section ref={ref} className="section sp is-dark bg-navy-700 relative isolate overflow-hidden" id="security-products">
      <SpBackdrop />

      <div className="container relative">
        <div className="max-w-2xl">
          <p className="eyebrow">Cybersecurity products for cloud &amp; AI</p>
          <h2 className="mt-3 [text-wrap:balance]">Aegis, kaveo and Vectasec. Security you can prove, from the agent to the cloud.</h2>
          <p className="mt-4 text-muted">
            A suite of security products for the AI agents that act on your systems, your cloud,
            and the integrations that connect it. All three products are built by our own engineers. Every finding
            cites the stored observation that produced it, so auditors get evidence rather than
            dashboard screenshots.
          </p>
          <Link href="/products" className="btn-primary mt-6">
            Explore the products&nbsp;&rarr;
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Link
              key={p.name}
              href={productHref(p.slug)}
              style={{ "--i": i } as React.CSSProperties}
              className="sp-card group flex flex-col rounded-2xl border border-line bg-white p-7 md:p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-cardHover hover:border-sky/40"
            >
              <div className="rounded-xl border border-line bg-neutral-50 p-5">{p.art}</div>
              <div className="sp-lock">
                <span className="sp-built">Built by Vibrant</span>
                <p className="sp-name">{p.name}</p>
                <p className="sp-kind">
                  {p.kind}
                  <span className="sp-dot" aria-hidden>·</span>
                  {p.short}
                </p>
              </div>
              <h3 className="mt-2 text-xl font-semibold text-navy-700 leading-snug">{p.heading}</h3>
              <p className="mt-3 text-base text-muted leading-relaxed">{p.body}</p>
              <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 group-hover:gap-2.5 transition-all">
                More about {p.name}&nbsp;&rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
      {/* Last in the band, to match where it is drawn (bottom corner): placed
          first, Tab went to the corner and then jumped back up to the band's
          first link. */}
      <MotionToggle variant="band" />
    </section>
  );
}
