import { FaqSchema } from "@/components/structured-data";
import type { Faq } from "@/content/service-depth";

/* Questions and answers printed in full: nothing to click open, so a reader,
   a search engine and an AI assistant all get the same text. The same words
   are declared as FAQPage structured data, which is only allowed because
   they are visible here.

   `level` is the heading level of each question: one below the heading that
   introduces the list on that page. */
export function FaqList({ items, level, className = "" }: { items: Faq[]; level: 3 | 4; className?: string }) {
  if (!items.length) return null;
  const Question = level === 3 ? "h3" : "h4";
  return (
    <>
      <FaqSchema items={items} />
      <div className={`faq-list divide-y divide-line border-y border-line ${className}`}>
        {items.map((f) => (
          <div key={f.q} className="py-5">
            <Question className="faq-q text-base font-semibold leading-snug text-navy-700">{f.q}</Question>
            <p className="mt-2 text-[16px] leading-relaxed text-muted">{f.a}</p>
          </div>
        ))}
      </div>
    </>
  );
}
