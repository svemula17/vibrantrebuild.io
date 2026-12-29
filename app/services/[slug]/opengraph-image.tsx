import { getServiceBySlug, serviceCards } from "@/content/site-content";
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

/* The preview card for one service page, drawn at build time. */
export const dynamic = "force-static";
export const alt = "Vibrant Inc service";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return serviceCards.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  return ogImage({ kind: "Service", title: service?.title ?? "Services" });
}
