import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqList } from "@/components/faq-list";
import { PageHero } from "@/components/page-hero";
import { ArticleSchema } from "@/components/structured-data";
import { servicesForResource } from "@/content/related";
import { getResourceDepth, type ResourceDepth } from "@/content/resource-depth";
import {
  getInsightBySlug,
  getLeaderById,
  getResourceGuideBySlug,
  insights,
  leaderAnchor,
  monthToIso,
  resourceGuides,
  type Leader
} from "@/content/site-content";
import { formatDay, lastModified } from "@/lib/content-dates";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...resourceGuides, ...insights].map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getResourceGuideBySlug(slug);
  if (guide) {
    return pageMeta({
      title: guide.seoTitle ?? guide.title,
      description: guide.description,
      path: `/resources/${slug}`,
      image: `/resources/${slug}/opengraph-image`
    });
  }
  const post = getInsightBySlug(slug);
  if (post) {
    return pageMeta({
      title: post.seoTitle ?? post.title,
      description: post.summary,
      path: `/resources/${slug}`,
      image: `/resources/${slug}/opengraph-image`
    });
  }
  return {};
}

/* Who wrote it and when, under the title. Each part appears only when the
   fact is on record: no author set means no byline, and a piece with no
   publication date shows only when it was last updated. */
function Byline({ author, published, updated }: { author?: Leader; published?: string; updated?: string }) {
  const parts = [
    author?.name && (
      <>
        By{" "}
        <Link
          href={`/team/#${leaderAnchor(author)}`}
          className="font-semibold text-navy-700 underline decoration-brand-600/30 underline-offset-4 hover:decoration-brand-600"
        >
          {author.name}
        </Link>
        , {author.role}
      </>
    ),
    published && (
      <>
        Published <time dateTime={published}>{formatDay(published)}</time>
      </>
    ),
    // A month-only publication date and an update in that same month would
    // read as two dates for one event, so the update is dropped.
    updated && updated !== published && !(published && updated.startsWith(published)) && (
      <>
        Updated <time dateTime={updated}>{formatDay(updated)}</time>
      </>
    )
  ].filter(Boolean);
  if (!parts.length) return null;
  return (
    <p className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted">
      {parts.map((part, i) => (
        <span key={i}>{part}</span>
      ))}
    </p>
  );
}

/* The author, at the end of the piece: who they are, in the words of their
   own team-page bio, and a link to the rest of it. Only when a piece has a
   named author. */
function AuthorBox({ author }: { author?: Leader }) {
  if (!author?.name) return null;
  return (
    <aside aria-label="About the author" className="mt-12 max-w-3xl rounded-2xl border border-line bg-white p-6 shadow-card">
      <p className="eyebrow">About the author</p>
      <p className="mt-3 text-lg font-semibold text-navy-700">{author.name}</p>
      <p className="text-sm text-muted">{author.role}, Vibrant Inc</p>
      {author.bio[0] && <p className="mt-3 text-sm leading-relaxed text-ink/80">{author.bio[0]}</p>}
      <Link
        href={`/team/#${leaderAnchor(author)}`}
        className="mt-3 inline-flex min-h-[28px] items-center text-sm font-semibold text-brand-700 hover:underline"
      >
        More about {author.name} and the Vibrant leadership team →
      </Link>
    </aside>
  );
}

/* The long-form part of a piece (content/resource-depth.ts): more sections
   after the existing text, then the questions a reader asks next. Renders
   nothing for a piece that has none. `bodySize` is the paragraph size of
   the layout it is added to: articles are set at 17px, guides at 16px. The
   class is passed whole so Tailwind finds it in the source. */
function Depth({
  depth,
  bodySize = "text-[17px]"
}: {
  depth?: ResourceDepth;
  bodySize?: "text-[16px]" | "text-[17px]";
}) {
  if (!depth) return null;
  return (
    <>
      {depth.sections.map((section) => (
        <div key={section.heading}>
          <h2 className="text-2xl md:text-3xl">{section.heading}</h2>
          {section.body.map((para) => (
            <p key={para} className={`mt-4 ${bodySize} leading-relaxed text-ink/80`}>{para}</p>
          ))}
          {section.bullets && section.bullets.length > 0 && (
            <ul className="svc-list mt-4">
              {section.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
      {depth.faqs.length > 0 && (
        <div>
          <h2 className="text-2xl md:text-3xl">Questions readers ask</h2>
          <FaqList items={depth.faqs} level={3} className="mt-5" />
        </div>
      )}
    </>
  );
}

export default async function ResourceDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getResourceGuideBySlug(slug);
  const post = guide ? undefined : getInsightBySlug(slug);

  if (!guide && !post) notFound();

  /* ── Guide / checklist / white-paper layout ── */
  if (guide) {
    const related = servicesForResource(guide.slug);
    const author = getLeaderById(guide.authorId);
    const updated = lastModified(`/resources/${guide.slug}/`);

    return (
      <>
        <ArticleSchema
          kind="TechArticle"
          path={`/resources/${guide.slug}/`}
          headline={guide.title}
          description={guide.description}
          image={`/resources/${guide.slug}/opengraph-image`}
          published={guide.published}
          modified={updated}
          author={author}
        />
        <PageHero
          eyebrow={`${guide.category} · ${guide.readTime}`}
          title={guide.title}
          description={guide.description}
          path={`/resources/${guide.slug}/`}
          crumbName={guide.title}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: guide.category }
          ]}
        >
          <Byline author={author} published={guide.published} updated={updated} />
        </PageHero>

        <section className="section">
          <div className="container grid gap-12 lg:grid-cols-[1fr,minmax(280px,340px)] lg:items-start">
            <article className="max-w-3xl space-y-10">
              {guide.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-2xl md:text-3xl">{section.heading}</h2>
                  {section.body && (
                    <p className="mt-4 text-[16px] leading-relaxed text-ink/80">{section.body}</p>
                  )}
                  {section.bullets && (
                    <ul className="svc-list mt-4">
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              <Depth depth={getResourceDepth(guide.slug)} bodySize="text-[16px]" />
              <AuthorBox author={author} />
            </article>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 space-y-5">
              <div className="card p-7">
                <h3 className="text-lg text-navy-700">Want this executed, not just read?</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  This is the framework we run on real engagements, a principal architect can
                  apply it to your environment.
                </p>
                <Link href="/contact" className="btn-primary mt-5 w-full">
                  Talk to an architect
                </Link>
              </div>

              {related.length > 0 && (
                <div className="card p-7">
                  <p className="eyebrow text-[0.7rem]">Related services</p>
                  <ul className="mt-4 space-y-3">
                    {related.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="group flex items-center justify-between gap-2 text-sm font-medium text-navy-700 hover:text-brand-700 transition-colors"
                        >
                          {service.title}
                          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-brand-700 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M13 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </section>
      </>
    );
  }

  /* ── Insight / article layout ── */
  const article = post!;
  const more = insights.filter((i) => i.slug !== article.slug).slice(0, 3);
  const related = servicesForResource(article.slug);
  const author = getLeaderById(article.authorId);
  const updated = lastModified(`/resources/${article.slug}/`);
  /* The exact day when it is on record, otherwise the month the piece is
     dated to, which is all the content file knows. */
  const published = article.published ?? monthToIso(article.date);
  const depth = getResourceDepth(article.slug);

  return (
    <>
      <ArticleSchema
        kind="Article"
        path={`/resources/${article.slug}/`}
        headline={article.title}
        description={article.summary}
        image={`/resources/${article.slug}/opengraph-image`}
        published={article.published}
        modified={updated}
        author={author}
      />
      <PageHero
        eyebrow={article.tag}
        title={article.title}
        description={article.summary}
        path={`/resources/${article.slug}/`}
        crumbName={article.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Blog" }
        ]}
      >
        <Byline author={author} published={published} updated={updated} />
      </PageHero>

      <section className="section">
        <div className="container">
          <article className="max-w-3xl space-y-6">
            {article.body.map((para, i) => (
              <p key={i} className="text-[17px] leading-relaxed text-ink/80">
                {para}
              </p>
            ))}
            {depth && (
              <div className="space-y-10 pt-6">
                <Depth depth={depth} />
              </div>
            )}
          </article>

          <AuthorBox author={author} />

          <div className="mt-12 max-w-3xl rounded-2xl border border-brand-600/15 p-7" style={{ background: "linear-gradient(180deg, #FDF3EE 0%, #FEF9F6 100%)" }}>
            <h2 className="text-xl">Talk it through with a practitioner</h2>
            <p className="mt-2 text-sm text-muted">
              If this hits close to home, a 30-minute call with a principal architect will tell
              you what to do about it.
            </p>
            <Link href="/contact" className="btn-primary mt-5">
              Set Up a Call
            </Link>
          </div>

          {related.length > 0 && (
            <div className="mt-12 max-w-3xl">
              <p className="eyebrow">Where this gets done</p>
              <h2 className="mt-2 text-xl">Put this into practice.</h2>
              <p className="mt-2 text-sm text-muted">
                These are the services where we do this exact work for clients, senior-led,
                and scoped in a 30-minute call.
              </p>
              <ul className="mt-4 space-y-3">
                {related.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="text-navy-700 font-medium hover:text-brand-700 transition-colors"
                      >
                        {s.title} →
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {more.length > 0 && (
            <div className="mt-12 max-w-3xl">
              <p className="eyebrow">More insights</p>
              <ul className="mt-4 space-y-3">
                {more.map((i) => (
                  <li key={i.slug}>
                    <Link
                      href={`/resources/${i.slug}`}
                      className="text-navy-700 font-medium hover:text-brand-700 transition-colors"
                    >
                      {i.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
