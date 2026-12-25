import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { AegisArt, KaveoArt, VectasecArt } from "@/components/security-products";
import diagrams from "@/content/product-diagrams.json";
import { productHref } from "@/content/product-nav";
import type { ProductMeta, ProductStory } from "@/content/products";

/* One product as a brief. It is used two ways:

     mode="page"     the whole brief, as the body of the product's own page
                     (/vibrant/aegis and so on). The name is that page's h1.
     mode="summary"  the opening of the brief only, as one entry in the
                     /products overview, with a link through to the page.

   Open on the page: what it is, what changes, the four facts a buyer checks
   first, and one drawing that shows the claim. The rest of the owner's copy
   (how it works, capabilities, the comparison, who it is for, rollout, the
   problem and the FAQ) sits in labelled rows. The rows are native <details>,
   so every word is in the HTML, is searchable, and opens with no JavaScript.
   "How it works" starts open, since it is what the page's first in-page link
   points at.

   Each row's summary carries the copy's own heading and a teaser built from
   the copy's own titles, so the mechanism and the scope can be read without
   opening anything.

   The drawings are stills of the products' own schematics. Each opens at full
   size in a new tab and carries its full description for screen readers,
   since alt text cannot hold a whole architecture. */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
type DiagramKey = keyof typeof diagrams;
const pad = (n: number) => String(n).padStart(2, "0");

const ART: Record<string, React.ReactNode> = {
  kaveo: <KaveoArt />,
  vectasec: <VectasecArt />,
  aegis: <AegisArt />
};

/* `sheet` picks which still is used:
     auto  the landscape sheet from 768px, the portrait sheet below it
     wide  always the landscape sheet
     tall  always the portrait sheet
   `instance` keeps the description id unique when one drawing is on the page
   twice (once for wide screens, once for narrow ones; only one is displayed
   at a time, and a lazy image that is not displayed is not downloaded). */
function Diagram({
  id,
  product,
  sheet = "auto",
  instance = ""
}: {
  id: DiagramKey;
  /** The product's name. A title such as "Two boundaries, one gate" says
      nothing about which product it draws once it is read out of context. */
  product: string;
  sheet?: "auto" | "wide" | "tall";
  instance?: string;
}) {
  const d = diagrams[id];
  const descId = `dwg-${id}${instance ? `-${instance}` : ""}-desc`;
  const main = sheet === "tall" ? d.tall : d.wide;
  return (
    <figure className={`pv-figure${sheet === "tall" ? " is-tall" : ""}`}>
      <a
        href={`${BASE}${d.wide.src}`}
        target="_blank"
        rel="noopener"
        className="pv-figure-frame"
        aria-label={`${product}: ${d.title}. Open the diagram at full size.`}
        aria-describedby={descId}
      >
        <picture>
          {sheet === "auto" && (
            <source
              media="(max-width: 767px)"
              srcSet={`${BASE}${d.tall.src}`}
              width={d.tall.w}
              height={d.tall.h}
            />
          )}
          <img
            src={`${BASE}${main.src}`}
            alt={`${product}: ${d.title}`}
            width={main.w}
            height={main.h}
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

/* One row of the dossier. `label` is the small caps tag, `heading` the row's
   own h2 (the page's h1 is the product's name), `teaser` a line that says
   what is inside. */
function Row({
  id,
  label,
  heading,
  teaser,
  drawing = false,
  open = false,
  className = "",
  children
}: {
  id: string;
  label: string;
  heading: string;
  teaser?: string;
  drawing?: boolean;
  open?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <details id={id} className={`pb-row ${className}`} open={open}>
      <summary>
        {/* Direct children on purpose: a <summary> may hold phrasing content
            and headings, so the h2 cannot sit inside a wrapper span. */}
        <span className="pb-row-label">{label}</span>
        <h2>{heading}</h2>
        {teaser && <span className="pb-row-teaser">{teaser}</span>}
        {drawing && <span className="pb-row-fig" aria-hidden="true">Diagram</span>}
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </summary>
      <div className="pb-row-body">{children}</div>
    </details>
  );
}

export function ProductSection({
  meta,
  story,
  short,
  mode,
  soft,
  index,
  total
}: {
  meta: ProductMeta;
  story: ProductStory;
  /** The second half of the line under the name ("MCP gateway", "CSPM"). */
  short: string;
  mode: "page" | "summary";
  soft: boolean;
  index: number;
  total: number;
}) {
  const slug = meta.slug;
  const page = mode === "page";
  const key = (role: "hero" | "how" | "caps") => `${slug}-${role}` as DiagramKey;
  const hero = diagrams[key("hero")];
  /* The name and its category line are one heading: the page's h1 on the
     product's own page, an h2 in the overview. A search for the category
     ("AI agent security", "CSPM") then has a heading to match, not a bare
     product name. */
  const Title = page ? "h1" : "h2";
  return (
    <section
      id={slug}
      className={`pb sec-tight ${soft ? "section-soft" : "section"}${page ? "" : " pb--summary"}`}
      aria-labelledby={`${slug}-name`}
    >
      <div className="container">
        {/* ── The brief: what it is, and what changes ───────────────── */}
        <div className="pb-head">
          <div className="pb-pitch">
            <div className="pb-lock">
              <div className="pb-lock-top">
                <span className="sp-built">Built by Vibrant</span>
                <p className="pb-index">
                  <span className="sr-only">Product </span>
                  <b>{pad(index + 1)}</b> <span aria-hidden="true">/</span>
                  <span className="sr-only"> of </span> {pad(total)}
                </p>
              </div>
              <Title id={`${slug}-name`} className="pb-title">
                <span className="pb-name">{meta.name}</span>
                {/* Read, and indexed, as "Aegis: AI Agent Security · MCP
                    gateway". The spaces are for the text; the line is a flex
                    row, so they change nothing on screen. */}
                <span className="sr-only">: </span>
                <span className="sp-kind">
                  {meta.category}{" "}
                  {/* The dot travels with the second half, so a line that
                      wraps on a phone does not end on a stray dot. */}
                  <span className="sp-kind-tail">
                    <span className="sp-dot" aria-hidden>·</span>{" "}
                    {short}
                  </span>
                </span>
              </Title>
            </div>
            <p className="pb-headline">{story.headline}</p>
            <p className="pb-sub">{story.subhead}</p>
            {story.ctaNote && <p className="pv-note">{story.ctaNote}</p>}
            {page ? (
              <div className="pb-actions">
                <Link href="/contact" className="btn-primary">
                  Talk to us about {meta.name}&nbsp;&rarr;
                </Link>
                <a href={`#${slug}-how`} className="pb-jump">How it works&nbsp;&darr;</a>
              </div>
            ) : (
              <div className="pb-actions">
                <Link href={productHref(slug)} className="btn-primary">
                  Explore Vibrant {meta.name}&nbsp;&rarr;
                </Link>
                <Link href="/contact" className="pb-jump">Talk to us about {meta.name}</Link>
              </div>
            )}
            {/* Below 1024px the full drawing is one tap away (first row of
                the dossier, or the product's own page), so the brief carries
                the small schematic. */}
            <div className="pb-art">{ART[slug]}</div>
          </div>

          {page ? (
            <Reveal className="pb-outcomes">
              <p className="eyebrow">Outcomes</p>
              <h2 className="pb-h3">What changes with {meta.name}.</h2>
              <ul>
                {story.outcomes.map((o) => (
                  <li key={o.title}>
                    <h3>{o.title}</h3>
                    <p>{o.body}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : (
            /* The overview has no outcomes column: from 1024px the schematic
               takes that place, and the outcomes stay on the product's page. */
            <div className="pb-side">{ART[slug]}</div>
          )}

          {/* The four facts a buyer checks first. On narrow screens they
              are shown ahead of the outcomes (CSS order); neither block
              holds a control, so the tab order is unaffected. */}
          <div className="pb-facts">
            {page ? (
              <h2 className="sr-only">{meta.name} at a glance</h2>
            ) : (
              <h3 className="sr-only">{meta.name} at a glance</h3>
            )}
            <dl className="pv-highlights">
              {meta.highlights.map((h) => (
                <div key={h.label}>
                  <dt>{h.label}</dt>
                  <dd>{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {page && (
          <>
            {/* ── The proof drawing, from 1024px ──────────────────────── */}
            <div className="pb-proof">
              <Diagram id={key("hero")} product={meta.name} sheet="wide" />
            </div>

            {/* ── The rest of the detail ──────────────────────────────── */}
            <div className="pb-dossier">
              <p className="eyebrow">Go deeper</p>
              <div className="pb-rows">
                <Row
                  id={`${slug}-drawing`}
                  className="pb-row--narrow"
                  label="Drawing"
                  heading={hero.title}
                >
                  <Diagram id={key("hero")} product={meta.name} sheet="tall" instance="narrow" />
                </Row>

                <Row
                  id={`${slug}-how`}
                  label={story.how.eyebrow}
                  heading={story.how.heading}
                  teaser={story.how.steps.map((s) => s.title).join(" · ")}
                  drawing
                  open
                >
                  <div className="pb-split">
                    <ol className="pb-list">
                      {story.how.steps.map((s, i) => (
                        <li key={s.title}>
                          <span className="pv-num" aria-hidden="true">{pad(i + 1)}</span>
                          <h3>{s.title}</h3>
                          <p>{s.body}</p>
                        </li>
                      ))}
                    </ol>
                    <div className="min-w-0">
                      <Diagram id={key("how")} product={meta.name} />
                      {EXHIBITS[key("how")]}
                    </div>
                  </div>
                </Row>

                <Row
                  id={`${slug}-capabilities`}
                  label={story.capabilities.eyebrow}
                  heading={story.capabilities.heading}
                  teaser={story.capabilities.items.map((c) => c.title).join(" · ")}
                  drawing
                >
                  <div className="pb-split is-flip">
                    <div className={`min-w-0 pb-sticky${EXHIBITS[key("caps")] ? " is-long" : ""}`}>
                      <Diagram id={key("caps")} product={meta.name} />
                      {EXHIBITS[key("caps")]}
                    </div>
                    <ul className="pb-list pb-list--caps">
                      {story.capabilities.items.map((c, i) => (
                        <li key={c.title}>
                          <span className="pv-num" aria-hidden="true">{pad(i + 1)}</span>
                          <h3>{c.title}</h3>
                          <p>{c.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Row>

                <Row id={`${slug}-compared`} label="Compared" heading={story.comparison.heading}>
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
                </Row>

                <Row
                  id={`${slug}-fit`}
                  label="Fit"
                  heading={`Who ${meta.name} is for`}
                  teaser={story.audiences.map((a) => a.team).join(" · ")}
                >
                  <ul className="pb-cols pb-cols--3">
                    {story.audiences.map((a) => (
                      <li key={a.team}>
                        <span className="pv-phase">{a.team}</span>
                        <h3>{a.need}</h3>
                        <p>{a.answer}</p>
                      </li>
                    ))}
                  </ul>
                </Row>

                <Row
                  id={`${slug}-rollout`}
                  label="Rollout"
                  heading={`How teams roll out ${meta.name}`}
                  teaser={story.rollout.map((r) => r.phase).join(" · ")}
                >
                  <ol className="pb-cols pb-cols--4">
                    {story.rollout.map((r, i) => (
                      <li key={r.title}>
                        <p className="pv-phase">
                          <span>Step {i + 1}</span> · {r.phase}
                        </p>
                        <h3>{r.title}</h3>
                        <p>{r.body}</p>
                      </li>
                    ))}
                  </ol>
                </Row>

                <Row id={`${slug}-problem`} label={story.problem.eyebrow} heading={story.problem.heading}>
                  <ul className="pb-cols pb-cols--3">
                    {story.problem.items.map((p) => (
                      <li key={p.title}>
                        <h3>{p.title}</h3>
                        <p>{p.body}</p>
                      </li>
                    ))}
                  </ul>
                </Row>

                <Row
                  id={`${slug}-questions`}
                  label="Questions"
                  heading={`Questions teams ask about ${meta.name}`}
                  teaser={`${story.faq.length} answers`}
                >
                  <dl className="pv-faq">
                    {story.faq.map((f) => (
                      <div key={f.q}>
                        <dt>{f.q}</dt>
                        <dd>{f.a}</dd>
                      </div>
                    ))}
                  </dl>
                </Row>
              </div>
            </div>

            {/* ── Where next ──────────────────────────────────────────── */}
            <div className="pb-end">
              <Link href="/contact" className="btn-ghost">
                Talk to us about {meta.name}&nbsp;&rarr;
              </Link>
              {/* #main, not #top: a top-of-document fragment scrolls the view
                  but leaves keyboard focus at the foot of the page. */}
              <a href="#main" className="pb-jump">Back to the top&nbsp;&uarr;</a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
