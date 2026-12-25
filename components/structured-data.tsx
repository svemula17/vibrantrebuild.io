import { foundedYear, serviceCards, siteSettings } from "@/content/site-content";
import { productNav } from "@/content/product-nav";

/* JSON-LD. The site previously emitted none, so Google had no machine-readable
   record of who Vibrant is, where it operates, or what it sells. Rendered as a
   plain <script> so it ships with the static export and costs no client JS. */

const ORG_ID = `${siteSettings.siteUrl}/#organization`;
const SITE_ID = `${siteSettings.siteUrl}/#website`;

function Ld({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Content is our own constants, never user input. "<" is escaped all
      // the same, so no string in the copy can close the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** The site itself, so pages can say what they are part of. Root layout. */
export function WebSiteSchema() {
  return (
    <Ld
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": SITE_ID,
        url: `${siteSettings.siteUrl}/`,
        name: siteSettings.brandName,
        inLanguage: "en-US",
        publisher: { "@id": ORG_ID }
      }}
    />
  );
}

/** One security product, on its own page. Only what the page itself says:
    no price, rating or review exists, so none is declared. Google's Software
    App rich result asks for a price and a rating, so its Rich Results Test
    lists those as missing for these three pages. That is expected, and is
    the honest state: the block still says what each page is about, and the
    fields go in the day a real offer or review exists. Do not invent them. */
export function ProductSchema({
  slug,
  name,
  category,
  description,
  features,
  image
}: {
  slug: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  image: string;
}) {
  const href = productNav.find((p) => p.slug === slug)?.href ?? "/products";
  const url = `${siteSettings.siteUrl}${href}/`;
  return (
    <Ld
      data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "@id": `${url}#software`,
        name,
        alternateName: `Vibrant ${name}`,
        url,
        applicationCategory: "SecurityApplication",
        applicationSubCategory: category,
        description,
        featureList: features,
        image: `${siteSettings.siteUrl}${image}`,
        isPartOf: { "@id": SITE_ID },
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID }
      }}
    />
  );
}

/** The three products as a list, on the /products overview. */
export function ProductListSchema() {
  return (
    <Ld
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": `${siteSettings.siteUrl}/products/#list`,
        name: "Vibrant security products",
        numberOfItems: productNav.length,
        itemListElement: productNav.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `Vibrant ${p.name}`,
          description: p.label,
          url: `${siteSettings.siteUrl}${p.href}/`
        }))
      }}
    />
  );
}

/** Questions and answers that are on the page, word for word. */
export function FaqSchema({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Ld
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
      }}
    />
  );
}

/** Organization + physical location. Emitted once, from the root layout. */
export function OrganizationSchema() {
  return (
    <Ld
      data={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: siteSettings.brandName,
        url: siteSettings.siteUrl,
        logo: `${siteSettings.siteUrl}/vibrant-logo-full.png`,
        image: `${siteSettings.siteUrl}/og-image.png`,
        description: siteSettings.defaultDescription,
        slogan: siteSettings.tagline,
        foundingDate: String(foundedYear),
        email: siteSettings.email,
        telephone: `+1-${siteSettings.phonePrimary}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "5 Independence Way, Suite 300",
          addressLocality: "Princeton",
          addressRegion: "NJ",
          postalCode: "08540",
          addressCountry: "US"
        },
        geo: { "@type": "GeoCoordinates", latitude: 40.3406, longitude: -74.6216 },
        areaServed: [
          { "@type": "Country", name: "United States" },
          { "@type": "State", name: "New Jersey" },
          { "@type": "State", name: "New York" },
          { "@type": "State", name: "Pennsylvania" }
        ],
        sameAs: [
          siteSettings.social.linkedin,
          siteSettings.social.twitter,
          siteSettings.social.facebook
        ].filter(Boolean),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteSettings.phonePrimary,
            contactType: "sales",
            email: siteSettings.email,
            areaServed: "US",
            availableLanguage: "English"
          },
          {
            "@type": "ContactPoint",
            contactType: "human resources",
            email: siteSettings.emailCareers,
            areaServed: "US",
            availableLanguage: "English"
          }
        ],
        knowsAbout: [
          "SAP S/4HANA migration",
          "JD Edwards EnterpriseOne",
          "PeopleSoft",
          "Oracle E-Business Suite",
          "ERP modernization",
          "Cloud migration",
          "Cybersecurity",
          "Zero Trust architecture",
          "SOC 2 compliance",
          "HIPAA compliance",
          "Managed security services",
          "Cybersecurity products",
          "AI agent security",
          "MCP gateway security",
          "Cloud security",
          "Cloud security posture management",
          "Integration security",
          "Middleware security",
          "Data analytics",
          "AI readiness"
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: serviceCards
            .filter((s) => !s.hideFromGrid)
            .map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: s.title,
                url: `${siteSettings.siteUrl}/services/${s.slug}/`
              }
            }))
        }
      }}
    />
  );
}

/** Per-service Service schema, tied back to the organization by @id. */
export function ServiceSchema({
  name,
  description,
  slug
}: {
  name: string;
  description: string;
  slug: string;
}) {
  return (
    <Ld
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        serviceType: name,
        url: `${siteSettings.siteUrl}/services/${slug}/`,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "United States" }
      }}
    />
  );
}

/** Breadcrumb trail. Pages already render crumbs visually; this exposes them. */
export function BreadcrumbSchema({
  items
}: {
  items: { name: string; path: string }[];
}) {
  return (
    <Ld
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          item: `${siteSettings.siteUrl}${it.path}`
        }))
      }}
    />
  );
}
