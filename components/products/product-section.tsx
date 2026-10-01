import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { AegisArt, KaveoArt, VectasecArt } from "@/components/security-products";
import { ArmedSection } from "@/components/products/armed-section";
import type { ProductMeta, ProductStory } from "@/content/products";

/* One product, start to finish. The main matter is on the page as written:
   what it is, the four facts a buyer checks first, how it works, what it
   does, and what changes. The rest of the owner's copy (the problem, the
   comparison, rollout, audiences, and the FAQ) is all here too, in native
   <details> panels, so it is in the HTML, searchable, and works without
   JavaScript, without turning three products into thirty screens. */

const ART: Record<string, () => React.ReactNode> = {
  kaveo: () => <KaveoArt />,
  vectasec: () => <VectasecArt />,
  aegis: () => <AegisArt />
};

const pad = (n: number) => String(n).padStart(2, "0");

function BlockHead({ eyebrow, heading }: { eyebrow: string; heading: string }) {
  return (
    <Reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h3 className="pv-h3">{heading}</h3>
    </Reveal>
  );
}

function More({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <details className="pv-more">
      <summary>
        <span>{label}</span>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </summary>
      <div className="pv-more-body">{children}</div>
    </details>
  );
}

export function ProductSection({
  meta,
  story,
  index,
  soft
}: {
  meta: ProductMeta;
  story: ProductStory;
  index: number;
  soft: boolean;
}) {
  const Art = ART[meta.slug];
  return (
    <ArmedSection
      id={meta.slug}
      className={`pv-product sp sec-tight scroll-mt-24 ${soft ? "section-soft" : "section"}`}
    >
      <div className="container">
        {/* ── What it is ─────────────────────────────────────────────── */}
        <div className={`sp-split${index % 2 === 1 ? " is-flip" : ""}`}>
          <div className="sp-art">
            <div className="rounded-xl border border-line bg-neutral-50 p-5">{Art ? Art() : null}</div>
          </div>
          <div className="sp-copy">
            <div className="sp-lock">
              <span className="sp-built">Built by Vibrant</span>
              <p className="sp-name">{meta.name}</p>
              <p className="sp-kind">
                {meta.category}
                <span className="sp-dot" aria-hidden>·</span>
                {meta.stage}
              </p>
            </div>
            <h2 className="mt-5 text-2xl md:text-[1.75rem] font-semibold leading-snug text-navy-700">
              {story.headline}
            </h2>
            <p className="mt-4 text-base text-muted leading-relaxed">{story.subhead}</p>
            {story.ctaNote && <p className="pv-note">{story.ctaNote}</p>}
          </div>
        </div>

        {/* ── The four facts a buyer checks first ───────────────────── */}
        <dl className="pv-highlights">
          {meta.highlights.map((h) => (
            <div key={h.label}>
              <dt>{h.label}</dt>
              <dd>{h.value}</dd>
            </div>
          ))}
        </dl>

        {/* ── How it works ───────────────────────────────────────────── */}
        <div className="pv-block">
          <BlockHead eyebrow={story.how.eyebrow} heading={story.how.heading} />
          <ol className="pv-steps">
            {story.how.steps.map((s, i) => (
              <li key={s.title}>
                <span className="pv-num" aria-hidden="true">{pad(i + 1)}</span>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* ── Capabilities ───────────────────────────────────────────── */}
        <div className="pv-block">
          <BlockHead eyebrow={story.capabilities.eyebrow} heading={story.capabilities.heading} />
          <ul className="pv-caps">
            {story.capabilities.items.map((c, i) => (
              <li key={c.title}>
                <span className="pv-num" aria-hidden="true">{pad(i + 1)}</span>
                <h4>{c.title}</h4>
                <p>{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Outcomes ───────────────────────────────────────────────── */}
        <div className="pv-block">
          <BlockHead eyebrow="Outcomes" heading={`What changes with ${meta.name}.`} />
          <div className="pv-outcomes">
            {story.outcomes.map((o) => (
              <div key={o.title}>
                <h4>{o.title}</h4>
                <p>{o.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── The rest of the detail, on demand ─────────────────────── */}
        <div className="pv-block">
          <p className="eyebrow">Go deeper</p>
          <div className="pv-more-group">
            <More label={`The problem ${meta.name} solves`}>
              <p className="pv-more-lead">{story.problem.heading}</p>
              <div className="pv-outcomes">
                {story.problem.items.map((p) => (
                  <div key={p.title}>
                    <h4>{p.title}</h4>
                    <p>{p.body}</p>
                  </div>
                ))}
              </div>
            </More>

            <More label={`Compared: ${story.comparison.heading}`}>
              <p className="pv-more-lead">
                The other column describes the general approach, not any one vendor.
              </p>
              <div className="pv-table-wrap">
                <table className="pv-table">
                  <thead>
                    <tr>
                      <th scope="col"><span className="sr-only">Aspect</span></th>
                      <th scope="col">{story.comparison.ours}</th>
                      <th scope="col">{story.comparison.theirs}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {story.comparison.rows.map((r) => (
                      <tr key={r.aspect}>
                        <th scope="row">{r.aspect}</th>
                        <td data-label={story.comparison.ours}>{r.ours}</td>
                        <td data-label={story.comparison.theirs}>{r.theirs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </More>

            <More label={`How teams roll out ${meta.name}`}>
              <ol className="pv-rollout">
                {story.rollout.map((r, i) => (
                  <li key={r.title}>
                    <p className="pv-phase">
                      <span>Step {i + 1}</span> · {r.phase}
                    </p>
                    <h4>{r.title}</h4>
                    <p>{r.body}</p>
                  </li>
                ))}
              </ol>
            </More>

            <More label="Who it is for">
              <ul className="pv-caps">
                {story.audiences.map((a) => (
                  <li key={a.team}>
                    <span className="pv-phase">{a.team}</span>
                    <h4>{a.need}</h4>
                    <p>{a.answer}</p>
                  </li>
                ))}
              </ul>
            </More>

            <More label={`Questions teams ask about ${meta.name}`}>
              <dl className="pv-faq">
                {story.faq.map((f) => (
                  <div key={f.q}>
                    <dt>{f.q}</dt>
                    <dd>{f.a}</dd>
                  </div>
                ))}
              </dl>
            </More>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">
            Talk to us about {meta.name}&nbsp;&rarr;
          </Link>
          <Link href="/services/cybersecurity" className="btn-ghost">
            How it fits AI Shield
          </Link>
        </div>
      </div>
    </ArmedSection>
  );
}
