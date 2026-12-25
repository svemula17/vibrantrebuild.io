import Link from "next/link";
import { AegisArt, KaveoArt, SpBackdrop, VectasecArt } from "@/components/security-products";
import { productHref } from "@/content/product-nav";
import { productSeo, type ProductMeta } from "@/content/products";

/* The hero's job is choosing. One line on what the suite covers, then three
   doors: which layer each product is for, when to start with it, and how it
   is deployed, so nobody has to scroll to find out which one is theirs. Each
   door opens that product's own page.

   The deployment line is stated per product on purpose (it comes from
   productSeo). kaveo and Aegis run inside the customer's environment;
   Vectasec's control plane is hosted. A single line for all three would be
   false for one of them.

   Nothing here waits for script. The section carries `is-in` in the server
   HTML, so nothing is ever armed to opacity 0. The schematics rest fully
   drawn; a door's own lines run only while it is hovered or focused (CSS
   alone, see `.pd-hero.is-in .pd-door` in globals.css), so no motion on this
   page starts by itself. */

type Door = { tag: string; line: string; art: React.ReactNode };

const DOORS: Record<string, Door> = {
  aegis: {
    tag: "Your AI agents",
    line: "Start here if your AI agents call tools on systems where a wrong call has consequences.",
    art: <AegisArt />
  },
  kaveo: {
    tag: "Your cloud",
    line: "Start here if you cannot hand your cloud configuration to a vendor and need findings an assessor can check.",
    art: <KaveoArt />
  },
  vectasec: {
    tag: "Between your services",
    line: "Start here if no one owns the security of the brokers, gateways and meshes between your services.",
    art: <VectasecArt />
  }
};

export function ProductsHero({ products }: { products: ProductMeta[] }) {
  return (
    <section
      className="pd-hero sp is-dark is-in bg-navy-700 relative isolate overflow-hidden"
      aria-labelledby="products-heading"
    >
      <SpBackdrop quiet />
      <div className="container relative">
        <div className="pd-hero-top">
          <div>
            <p className="eyebrow">Cybersecurity products · Built by Vibrant</p>
            <h1 id="products-heading" className="pd-hero-h1">
              Cloud &amp; AI security <span>you can prove.</span>
            </h1>
          </div>
          <div>
            <p className="pd-hero-lead">
              Three cybersecurity products built by our own engineers: Aegis for your AI agents,
              kaveo for your cloud, and Vectasec for the integrations between your services. Every
              finding and every decision comes with evidence you can check.
            </p>
            <div className="pd-hero-cta">
              <Link href="/contact" className="btn-primary">Request a walkthrough&nbsp;&rarr;</Link>
              <p>Each works on its own. Start at the layer that hurts most.</p>
            </div>
          </div>
        </div>

        <nav aria-label="Choose a product">
          <ol className="pd-doors">
            {products.map((meta, i) => {
              const door = DOORS[meta.slug];
              const lineId = `door-${meta.slug}-line`;
              return (
                <li key={meta.slug} className="pd-door">
                  <div className="pd-door-art">{door.art}</div>
                  <div className="pd-door-id">
                    <p className="pd-door-tag">
                      <span>{`0${i + 1}`}</span> · {door.tag}
                    </p>
                    {/* Only the name is the link; its ::after stretches over
                        the whole door, so the card is one target with one
                        accessible name. */}
                    <p className="pd-door-name">
                      <Link href={productHref(meta.slug)} aria-describedby={lineId}>{meta.name}</Link>
                    </p>
                    <p className="pd-door-kind">{meta.category}</p>
                    {/* Decoration: the whole door is already the link. */}
                    <span className="pd-door-go" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                  <div className="pd-door-body">
                    <p id={lineId} className="pd-door-line">{door.line}</p>
                    <p className="pd-door-chip">
                      <span className="sr-only">Deployment: </span>
                      {productSeo[meta.slug].deploy}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
}
