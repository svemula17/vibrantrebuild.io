import Link from "next/link";
import { Reveal } from "@/components/reveal";
import diagrams from "@/content/product-diagrams.json";
import type { ProductMeta, ProductStory } from "@/content/products";

/* One product, start to finish. The main matter is on the page as written:
   what it is, the four facts a buyer checks first, how it works, what it
   does, and what changes. The rest of the owner's copy (the problem, the
   comparison, rollout, audiences, and the FAQ) is all here too, in native
   <details> panels, so it is in the HTML, searchable, and works without
   JavaScript, without turning three products into thirty screens.

   The drawings are stills of the products' own schematics: a landscape sheet
   from 768px, a portrait sheet recomposed for phones below it. Each opens at
   full size in a new tab, and carries its full description for screen
   readers, since a diagram's alt text cannot hold a whole architecture. */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
type DiagramKey = keyof typeof diagrams;
const pad = (n: number) => String(n).padStart(2, "0");

function Diagram({ id }: { id: DiagramKey }) {
  const d = diagrams[id];
  const descId = `dwg-${id}-desc`;
  return (
    <figure className="pv-figure">
      <a
        href={`${BASE}${d.wide.src}`}
        target="_blank"
        rel="noopener"
        className="pv-figure-frame"
        aria-label={`${d.title}. Open the diagram at full size.`}
        aria-describedby={descId}
      >
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet={`${BASE}${d.tall.src}`}
            width={d.tall.w}
            height={d.tall.h}
          />
          <img
            src={`${BASE}${d.wide.src}`}
            alt={d.title}
            width={d.wide.w}
            height={d.wide.h}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </a>
      <figcaption>{d.title}</figcaption>
      <p id={descId} className="sr-only">{d.desc}</p>
    </figure>
  );
}

/* "Exhibit A": three of the drawings carry a port pointing at one. Commands
   are exactly as documented and values stay symbolic (n, k). */
function Exhibit({ title, caption, children }: { title: string; caption: string; children: React.ReactNode }) {
  return (
    <aside className="pv-exhibit" aria-label={`Exhibit A: ${title}`}>
      <p className="pv-exhibit-tag">Exhibit A</p>
      <p className="pv-exhibit-title">{title}</p>
      <div className="pv-exhibit-body">{children}</div>
      <p className="pv-exhibit-caption">{caption}</p>
    </aside>
  );
}

function Pane({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="pv-phase">{label}</p>
      {/* Focusable, so a keyboard can scroll a line that does not fit. */}
      <pre tabIndex={0} role="region" aria-label={label}>{children}</pre>
    </div>
  );
}

const EXHIBITS: Partial<Record<DiagramKey, React.ReactNode>> = {
  "kaveo-how": (
    <Exhibit
      title="What one stored observation holds"
      caption="Described in plain terms. The ledger keeps a SHA-256 hash of what a read returned, not the payload itself, and a finding cites the observation behind it."
    >
      <dl className="pv-exhibit-dl">
        <dt>Call</dt>
        <dd>The read it records: one collector run, or for IAM one API call and page</dd>
        <dt>Hash</dt>
        <dd>SHA-256 of the resources that read returned</dd>
        <dt>Payload</dt>
        <dd>Not stored</dd>
        <dt>Edits</dt>
        <dd>Rejected by the database</dd>
      </dl>
    </Exhibit>
  ),
  "vectasec-how": (
    <Exhibit
      title="vectasec doctor --verify-ledger"
      caption="Recomputes the per-finding hash chain over stored observations. On a break it lists up to 20, each with its finding, observation and reason, and exits non-zero."
    >
      <div className="pv-exhibit-panes">
        <Pane label="Chain intact · exit 0">{`$ vectasec doctor --verify-ledger
chain intact`}</Pane>
        <Pane label="A break · exit non-zero">
          {`$ vectasec doctor --verify-ledger
`}
          <span className="pv-refusal">{`# up to 20 breaks, each with
# finding · observation · reason`}</span>
        </Pane>
      </div>
    </Exhibit>
  ),
  "aegis-caps": (
    <Exhibit
      title="GET /admin/v1/audit/verify"
      caption="Catches edited, inserted, deleted and reordered rows, and a truncated tail while the gateway runs. Needs catalog:read on aegis-admin in the default tenant."
    >
      <div className="pv-exhibit-panes">
        <Pane label="Chain intact">{`{
  "ok": true,
  "rows": n,
  "first_break_seq": null
}`}</Pane>
        <Pane label="Row k edited">
          {`{
  "ok": `}
          <span className="pv-refusal">false</span>
          {`,
  "rows": n,
  "first_break_seq": `}
          <span className="pv-refusal">k</span>
          {`
}`}
        </Pane>
      </div>
    </Exhibit>
  )
};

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
  soft
}: {
  meta: ProductMeta;
  story: ProductStory;
  soft: boolean;
}) {
  const key = (role: "hero" | "how" | "caps") => `${meta.slug}-${role}` as DiagramKey;
  return (
    <section id={meta.slug} className={`pv-product sec-tight scroll-mt-24 ${soft ? "section-soft" : "section"}`}>
      <div className="container">
        {/* ── What it is ─────────────────────────────────────────────── */}
        <Reveal className="pv-head">
          <div>
            <div className="sp-lock">
              <span className="sp-built">Built by Vibrant</span>
              <p className="sp-name">{meta.name}</p>
              <p className="sp-kind">
                {meta.category}
                <span className="sp-dot" aria-hidden>·</span>
                {meta.stage}
              </p>
            </div>
            <h2 className="mt-5 text-2xl md:text-[1.9rem] font-semibold leading-tight text-navy-700">
              {story.headline}
            </h2>
          </div>
          <div>
            <p className="text-base text-muted leading-relaxed">{story.subhead}</p>
            {story.ctaNote && <p className="pv-note">{story.ctaNote}</p>}
          </div>
        </Reveal>

        {/* ── The four facts a buyer checks first ───────────────────── */}
        <dl className="pv-highlights">
          {meta.highlights.map((h) => (
            <div key={h.label}>
              <dt>{h.label}</dt>
              <dd>{h.value}</dd>
            </div>
          ))}
        </dl>

        <div className="pv-hero-figure">
          <Diagram id={key("hero")} />
        </div>

        {/* ── How it works: steps beside the drawing ─────────────────── */}
        <div className="pv-block pv-split">
          <div>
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
          <div className="min-w-0">
            <Diagram id={key("how")} />
            {EXHIBITS[key("how")]}
          </div>
        </div>

        {/* ── Capabilities: the drawing stays put while the cards scroll ─ */}
        <div className="pv-block pv-split is-flip">
          <div className="min-w-0 pv-sticky">
            <Diagram id={key("caps")} />
          </div>
          <div>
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
        </div>
        {EXHIBITS[key("caps")] && <div className="pv-exhibit-row">{EXHIBITS[key("caps")]}</div>}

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
              <ul className="pv-caps pv-caps--wide">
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
    </section>
  );
}
