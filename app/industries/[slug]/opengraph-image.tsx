import { getIndustryBySlug, industries } from "@/content/industries";
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

/* The preview card for one industry page, drawn at build time. */
export const dynamic = "force-static";
export const alt = "Vibrant Inc industry";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  return ogImage({ kind: "Industry", title: industry?.seoTitle ?? industry?.title ?? "Industries" });
}
