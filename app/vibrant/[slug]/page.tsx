import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbSchema, FaqSchema, ProductSchema } from "@/components/structured-data";
import { ProductBar } from "@/components/products/product-bar";
import { ProductSection } from "@/components/products/product-section";
import { OtherProducts, ProductClosing } from "@/components/products/product-closing";
import { productHref, productNav } from "@/content/product-nav";
import diagrams from "@/content/product-diagrams.json";
import { getProductStory, productMeta, productSeo } from "@/content/products";

/* One page per product: /vibrant/aegis, /vibrant/kaveo, /vibrant/vectasec.
   The whole brief lives here and nowhere else, so a search for one product,
   or for its category, has one address to land on. /products is the overview
   that lists the three. */

export const dynamicParams = false;

export function generateStaticParams() {
  return productNav.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const seo = productSeo[slug];
  if (!seo) return {};
  return pageMeta({
    title: seo.title,
    absoluteTitle: true,
    description: seo.description,
    path: productHref(slug),
    image: `${productHref(slug)}/opengraph-image`,
    keywords: seo.keywords
  });
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const index = productMeta.findIndex((m) => m.slug === slug);
  const meta = productMeta[index];
  const story = getProductStory(slug);
  const seo = productSeo[slug];
  if (!meta || !story || !seo) notFound();

  const drawing = diagrams[`${slug}-hero` as keyof typeof diagrams];
  const others = productMeta
    .filter((m) => m.slug !== slug)
    .map((m) => ({ meta: m, headline: getProductStory(m.slug)!.headline }));

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
          { name: `Vibrant ${meta.name}`, path: `${productHref(slug)}/` }
        ]}
      />
      <ProductSchema
        slug={slug}
        name={meta.name}
        category={meta.category}
        description={story.subhead}
        features={story.capabilities.items.map((c) => c.title)}
        image={drawing.wide.src}
      />
      {/* Every question and answer is in this page's HTML (inside <details>),
          so it can honestly be declared as an FAQ, and only here. */}
      <FaqSchema items={story.faq} />

      {/* The bar and the brief share one wrapper, so the bar stays on screen
          for exactly as long as the brief is, and lets go before the bands
          that follow. */}
      <div className="pd-stack">
        <ProductBar
          current={slug}
          items={productNav.map((p) => ({ slug: p.slug, name: p.name, label: p.label, href: p.href }))}
        />
        <ProductSection
          meta={meta}
          story={story}
          short={seo.short}
          mode="page"
          soft
          index={index}
          total={productMeta.length}
        />
      </div>

      <OtherProducts items={others} />
      <ProductClosing product={meta.name} />
    </>
  );
}
