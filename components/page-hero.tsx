import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";

export type { Crumb };

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  /* The page's own path ("/about/"). With it, the crumbs are also emitted
     as BreadcrumbList structured data. */
  path?: string;
  /* The page's name in that structured data, where the last visible crumb
     is a category ("Blog") rather than the page. */
  crumbName?: string;
  /* A drawn motif behind the hero, so a service page reads as that service
     before a word is read: scanning lines, a pulse, stacked planes, a flow,
     a chart. Purely decorative — five spans the CSS shapes by data-motif. */
  motif?: "scan" | "pulse" | "stack" | "flow" | "chart";
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, crumbs, path, crumbName, motif, children }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-brand-600/10 bg-gradient-to-b from-[#FDF0E8] via-[#FDF6F2] to-neutral-50">
      <div
        aria-hidden
        className="absolute -top-24 -right-24 h-[26rem] w-[26rem] rounded-full bg-brand-500/15 blur-3xl"
      />
      {motif && (
        <div className="ph-motif" data-motif={motif} aria-hidden>
          <span /><span /><span /><span /><span />
        </div>
      )}
      <div className="container relative pt-16 pb-12 md:pt-24 md:pb-14">
        {crumbs && crumbs.length > 0 && <Breadcrumbs crumbs={crumbs} path={path} name={crumbName} />}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg text-muted leading-relaxed">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
