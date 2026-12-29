import Link from "next/link";
import { BreadcrumbSchema } from "@/components/structured-data";

export type Crumb = { label: string; href?: string };

const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);

/* The trail a visitor sees and the BreadcrumbList a crawler reads, from one
   list, so the two cannot drift apart.

   `path` is the page's own path ("/about/"); with it the structured data is
   emitted, and the last crumb points at the page. `name` names the page in
   the structured data where the visible last crumb is a category rather
   than the page itself (an article shows "Blog"; its trail should end with
   the article's title). */
export function Breadcrumbs({
  crumbs,
  path,
  name,
  className = "crumbs mb-6"
}: {
  crumbs: Crumb[];
  path?: string;
  name?: string;
  className?: string;
}) {
  if (!crumbs.length) return null;
  const last = crumbs.length - 1;
  return (
    <>
      {path && (
        <BreadcrumbSchema
          items={crumbs.map((c, i) =>
            i === last
              ? { name: name ?? c.label, path: withSlash(path) }
              : { name: c.label, path: withSlash(c.href ?? path) }
          )}
        />
      )}
      <nav aria-label="Breadcrumb" className={className}>
        {crumbs.map((c, i) => (
          <span key={i} className="contents">
            {c.href ? (
              <Link href={c.href}>{c.label}</Link>
            ) : (
              /* With `name`, the last crumb shown is a category ("Blog"),
                 not this page, so it must not be announced as the current
                 page. */
              <span className="text-muted" aria-current={i === last && !name ? "page" : undefined}>{c.label}</span>
            )}
            {i < last && <span aria-hidden>/</span>}
          </span>
        ))}
      </nav>
    </>
  );
}
