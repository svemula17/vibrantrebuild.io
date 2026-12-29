import type {
  Article,
  BreadcrumbList,
  FAQPage,
  Graph,
  ItemList,
  Person,
  ProfessionalService,
  Service,
  SoftwareApplication,
  TechArticle,
  Thing,
  WebApplication,
  WebSite,
  WithContext
} from "schema-dts";
import {
  foundedYear,
  leaderAnchor,
  leadership,
  organizationProfiles,
  serviceCards,
  siteSettings,
  type Leader
} from "@/content/site-content";
import { productNav } from "@/content/product-nav";

/* JSON-LD, all of it, in one module. Every block is typed with schema-dts,
   so a misspelt property or a value of the wrong kind fails the typecheck
   instead of shipping. Rendered as plain <script> elements: they are in the
   static HTML, cost no client JS, and are read by crawlers that never run
   scripts.

   Two rules for anything added here:
     1. Only what the page shows. A block describes visible content; nothing
        is declared for search engines that a visitor cannot read.
     2. Absolute URLs only. tests/structured-data.test.mjs fails the build
        output on a relative one, on invalid JSON, or on a missing @type. */

const SITE = siteSettings.siteUrl;
const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;

/** Absolute URL for a site path or an already-absolute URL. */
const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE}${path}`);

function Ld({ data }: { data: WithContext<Thing> | Graph }) {
  return (
    <script
      type="application/ld+json"
      // Content is our own constants, never user input. "<" is escaped all
      // the same, so no string in the copy can close the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/* ── People ───────────────────────────────────────────────────────────── */

/** Where a leader's card is on the site, and the @id every mention of that
    person shares, so an article's author and the team page describe the
    same node. */
export const personUrl = (leader: Leader) => `${SITE}/team/#${leaderAnchor(leader)}`;

/** A named leader, as the team page shows them. `photo` is the URL of the
    portrait on that page, when there is one. */
function person(leader: Leader, photo?: string): Person {
  return {
    "@type": "Person",
    "@id": personUrl(leader),
    name: leader.name,
    jobTitle: leader.role,
    url: personUrl(leader),
    worksFor: { "@id": ORG_ID },
    ...(photo ? { image: abs(photo) } : {}),
    ...(leader.linkedin ? { sameAs: [leader.linkedin] } : {})
  };
}

/** The founder, if the team page names one. */
const founder = leadership.find((l) => l.featured && l.name && /founder/i.test(l.role));

/** Every named leader on /team/. `photos` maps a leader id to the portrait
    shown on the page.

    The organization's `founder` is declared here too, as one more statement
    about the organization node, and not in the site-wide block: this is the
    only page that names him, and structured data should say only what the
    page it is on shows. */
export function PeopleSchema({ photos = {} }: { photos?: Record<string, string> }) {
  const data: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      ...leadership.filter((l) => l.name).map((l) => person(l, photos[l.id])),
      ...(founder
        ? [{ "@type": "ProfessionalService" as const, "@id": ORG_ID, founder: { "@id": personUrl(founder) } }]
        : [])
    ]
  };
  return <Ld data={data} />;
}

/** The site itself, so pages can say what they are part of. Root layout. */
export function WebSiteSchema() {
  const data: WithContext<WebSite> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: `${SITE}/`,
    name: siteSettings.brandName,
    inLanguage: "en-US",
    publisher: { "@id": ORG_ID }
  };
  return <Ld data={data} />;
}

/* ── Products ─────────────────────────────────────────────────────────── */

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
  const url = `${SITE}${href}/`;
  const data: WithContext<SoftwareApplication> = {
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
    image: abs(image),
    isPartOf: { "@id": SITE_ID },
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID }
  };
  return <Ld data={data} />;
}

/** The three products as a list, on the /products overview. */
export function ProductListSchema() {
  const data: WithContext<ItemList> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE}/products/#list`,
    name: "Vibrant security products",
    numberOfItems: productNav.length,
    itemListElement: productNav.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `Vibrant ${p.name}`,
      description: p.label,
      url: `${SITE}${p.href}/`
    }))
  };
  return <Ld data={data} />;
}

/* ── Pages ────────────────────────────────────────────────────────────── */

/** Questions and answers that are on the page, word for word. Use it only
    where a visitor can read every one of them. */
export function FaqSchema({ items }: { items: { q: string; a: string }[] }) {
  const data: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };
  return <Ld data={data} />;
}

/** A guide or an article under /resources/.

    `author` is the leader named in the byline on the page. Until a piece
    has a named author the organization is given, which is true (Vibrant
    publishes it) and invents nobody.

    `published` is declared only as a full date. Where the content records a
    month, the page shows the month and this block leaves datePublished out
    rather than make up a day. `modified` is the day the piece's own text
    last changed, from git history (lib/content-dates). */
export function ArticleSchema({
  kind,
  path,
  headline,
  description,
  image,
  published,
  modified,
  author
}: {
  kind: "Article" | "TechArticle";
  path: string;
  headline: string;
  description: string;
  image: string;
  published?: string;
  modified?: string;
  author?: Leader;
}) {
  const url = abs(path);
  const fullDate = (d?: string) => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : undefined);
  const datePublished = fullDate(published);
  const dateModified = fullDate(modified);
  const data: WithContext<Article | TechArticle> = {
    "@context": "https://schema.org",
    "@type": kind,
    "@id": `${url}#article`,
    headline,
    description,
    image: abs(image),
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    inLanguage: "en-US",
    isPartOf: { "@id": SITE_ID },
    author: author?.name ? person(author) : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {})
  };
  return <Ld data={data} />;
}

/** A tool that runs in the page, such as the S/4HANA cost calculator. It
    needs no account and costs nothing, which is all that is claimed. */
export function WebApplicationSchema({
  path,
  name,
  description
}: {
  path: string;
  name: string;
  description: string;
}) {
  const url = abs(path);
  const data: WithContext<WebApplication> = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name,
    description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: "en-US",
    isPartOf: { "@id": SITE_ID },
    provider: { "@id": ORG_ID }
  };
  return <Ld data={data} />;
}

/* ── Organization ─────────────────────────────────────────────────────── */

/** Organization + physical location. Emitted once, from the root layout. */
export function OrganizationSchema() {
  const data: WithContext<ProfessionalService> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: siteSettings.brandName,
    url: SITE,
    logo: `${SITE}/vibrant-logo-full.png`,
    image: `${SITE}/og-image.png`,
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
    // Vibrant's own profiles elsewhere; the list lives in the content file.
    sameAs: organizationProfiles,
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
            url: `${SITE}/services/${s.slug}/`
          }
        }))
    }
  };
  return <Ld data={data} />;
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
  const data: WithContext<Service> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${SITE}/services/${slug}/`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United States" }
  };
  return <Ld data={data} />;
}

/** Breadcrumb trail. Rendered by <Breadcrumbs>, next to the visible trail it
    describes; a page should not need to call this directly. */
export function BreadcrumbSchema({
  items
}: {
  items: { name: string; path: string }[];
}) {
  const data: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path)
    }))
  };
  return <Ld data={data} />;
}
