import Link from "next/link";
import type { CaseStudy } from "@/content/site-content";

/* Shared outcome card, used in the homepage band and as the "Proof" block on
   matching service detail pages. Motion-free; wrap in motion.div if needed.

   On the homepage the parent passes active/onSelect, which turns the row into a
   pick-one group: the chosen card leads and reveals "What we did", the others
   recede to 0.72. Omit those props and it renders exactly as before, which is
   how the service pages use it. */
export function CaseStudyCard({
  cs,
  active,
  onSelect,
  currentSlug
}: {
  cs: CaseStudy;
  active?: boolean;
  onSelect?: () => void;
  /** The service page the card is shown on, if any. When the case study
      belongs to that same service the link is left out: it would point at
      the page the visitor is already reading. */
  currentSlug?: string;
}) {
  const selectable = typeof active === "boolean";
  return (
    <div
      className={`${selectable ? "cs-card " : ""}group relative flex h-full flex-col rounded-2xl border border-line bg-white p-8 shadow-card hover:shadow-cardHover hover:border-sky/30 transition-all overflow-hidden`}
      {...(selectable
        ? {
            "data-active": String(active),
            onClick: onSelect,
            onMouseEnter: onSelect,
            role: "button",
            tabIndex: 0,
            "aria-pressed": active,
            onKeyDown: (e: React.KeyboardEvent) => {
              // Keys pressed on the link inside the card are the link's:
              // without this, Enter on "Learn more" selected the card and
              // never followed the link.
              if (e.target !== e.currentTarget) return;
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect?.();
              }
            }
          }
        : {})}
    >
      {/* Watermark metric */}
      <span
        aria-hidden
        className="absolute -top-3 -right-2 text-6xl sm:text-8xl font-black leading-none select-none pointer-events-none text-brand-600/[0.06]"
      >
        {cs.metric}
      </span>

      {/* Left accent line */}
      <span className="cs-bar absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-brand-600 transition-all duration-300 opacity-0 group-hover:opacity-100" />

      {/* Sector pill */}
      <span className="chip-accent">{cs.sector}</span>

      {/* Metric */}
      {/* Both rows wrap: with enlarged text on a phone the label beside the
          figure, and "Learn more" below, ran past the card's clipped edge.
          The label and the service name take the room that is left and wrap
          inside it; they move to a line of their own only when less than
          5rem (6rem below) is left beside them. Without that basis they
          dropped to a new line as soon as they did not fit on one, which
          changed the cards at the normal text size in a 1024px window. The
          bottom row has no column gap for the same reason: 8px less room
          was enough to wrap the service name at some phone widths. */}
      <div className="mt-6 flex flex-wrap items-baseline gap-x-2">
        <span className="cs-metric text-4xl font-bold text-navy-700 transition-colors duration-300">{cs.metric}</span>
        <span className="min-w-0 flex-[1_1_5rem] text-sm text-muted">{cs.metricLabel}</span>
      </div>

      {/* Labelled, so the quote reads as the client's problem rather than ours */}
      <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Situation</p>
      <p className="mt-1.5 text-sm text-muted leading-relaxed italic">
        &ldquo;{cs.challenge}&rdquo;
      </p>
      {selectable ? (
        /* Collapsed until this card is the selected one. grid-template-rows
           0fr -> 1fr animates height without hardcoding one. */
        <div className="cs-detail mt-4 flex-1">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">What we did</p>
            <p className="mt-1.5 text-sm font-medium text-navy-700 leading-relaxed">{cs.result}</p>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">What we did</p>
          <p className="mt-1.5 text-sm font-medium text-navy-700 leading-relaxed flex-1">
            {cs.result}
          </p>
        </>
      )}

      <div className="mt-5 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-y-1">
        <span className="flex-[1_1_6rem] text-xs font-semibold uppercase tracking-wide text-brand-700">
          {cs.service}
        </span>
        {cs.slug !== currentSlug && (
          <Link
            href={`/services/${cs.slug}`}
            className="text-xs font-semibold text-brand-700 inline-flex min-h-[28px] items-center gap-1 group-hover:gap-2 transition-all"
          >
            {/* One text run, so the hover gap does not change its width. The
                visible words are short on purpose (the service name beside
                the link must not wrap on a phone); the hidden ones give a
                screen reader and a crawler the destination. */}
            <span>
              Learn more<span className="sr-only"> about {cs.service}</span> →
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
