import { productNav } from "@/content/product-nav";
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

/* The preview card for one product page, drawn at build time. */
export const dynamic = "force-static";
export const alt = "Vibrant security product";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return productNav.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productNav.find((p) => p.slug === slug);
  return ogImage({
    kind: "Product",
    title: product ? `Vibrant ${product.name}` : "Vibrant security products",
    detail: product?.label
  });
}
