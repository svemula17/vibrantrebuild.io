import { getInsightBySlug, getResourceGuideBySlug, insights, resourceGuides } from "@/content/site-content";
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

/* The preview card for one guide or article, drawn at build time. */
export const dynamic = "force-static";
export const alt = "Vibrant Inc resource";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return [...resourceGuides, ...insights].map((r) => ({ slug: r.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = getResourceGuideBySlug(slug) ?? getInsightBySlug(slug);
  return ogImage({ kind: "Resource", title: resource?.title ?? "Resources" });
}
