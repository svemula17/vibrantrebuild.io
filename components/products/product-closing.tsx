import Link from "next/link";
import { productHref } from "@/content/product-nav";
import type { ProductMeta } from "@/content/products";

/* The closing band on /products and on each product's page: one offer, a
   walkthrough against the reader's own setup. `product` names the product
   whose page this is; without it the band speaks for all three. */
export function ProductClosing({ product }: { product?: string }) {
  return (
    <section className="section-tint sec-tight">
      <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">{product ? `See ${product} running` : "See them running"}</p>
          <h2 className="mt-3">A walkthrough on your own estate, not a canned demo.</h2>
          <p className="mt-4 text-muted">
            {product
              ? `We would rather show you ${product} working against your own setup than play a recording.`
              : "We would rather show you a product working against your own setup than play a recording."}{" "}
            {product
              ? "Thirty minutes with the engineers who build it, and whatever the session turns up is yours to keep."
              : "Thirty minutes with the engineers who build these, and you keep whatever findings come out of it."}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          {/* The buttons are capped at the column's width: at 200% text on a
              320px screen the first one was wider than the page and gave it
              a sideways scroll. The arrow stays tied to the last word, so it
              is never left alone on a line of its own. */}
          <Link href="/contact" className="btn-primary max-w-full text-center">Request a walkthrough&nbsp;&rarr;</Link>
          <Link href="/services/cybersecurity" className="btn-ghost max-w-full text-center">See the security practice</Link>
        </div>
      </div>
    </section>
  );
}

/* On a product's page: the other two, so nobody has to go back up to the
   menu to compare. Each card is one link (the name, stretched over the card)
   with the category and the product's own headline under it. */
export function OtherProducts({
  items
}: {
  items: { meta: ProductMeta; headline: string }[];
}) {
  return (
    <section className="section sec-tight" aria-labelledby="other-products">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="eyebrow">More from Vibrant</p>
            <h2 id="other-products" className="mt-3">The other two products.</h2>
          </div>
          <Link href="/products" className="pb-jump">All cybersecurity products&nbsp;&rarr;</Link>
        </div>
        <ul className="pd-others">
          {items.map(({ meta, headline }) => (
            <li key={meta.slug} className="pd-other">
              <span className="sp-built">Built by Vibrant</span>
              <h3 className="pd-other-name">
                <Link href={productHref(meta.slug)}>{meta.name}</Link>
              </h3>
              <p className="pd-other-kind">{meta.category}</p>
              <p className="pd-other-line">{headline}</p>
              <span className="pd-other-go" aria-hidden="true">Explore {meta.name}&nbsp;&rarr;</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
