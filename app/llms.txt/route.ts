import { industries } from "@/content/industries";
import { productNav } from "@/content/product-nav";
import { foundedYear, insights, resourceGuides, serviceCards, siteSettings } from "@/content/site-content";

export const dynamic = "force-static";

/* /llms.txt: a short, plain-text map of the site for AI assistants that
   read it (the llmstxt.org convention). Built from the same content files
   as the pages, so it cannot drift from them, and it says nothing the pages
   do not: names, one line on what each thing is, and the URL. */

const SITE = siteSettings.siteUrl;

/* What each product is, in the words of its own page. */
const PRODUCT_LINE: Record<string, string> = {
  aegis: "security for AI agents and the tools they call",
  kaveo: "cloud security posture management for AWS",
  vectasec: "read-only security posture checks for message brokers, API gateways and service meshes"
};

export function GET() {
  const lines = [
    `# ${siteSettings.brandName}`,
    "",
    `> ${siteSettings.brandName} is an IT services and security company, founder-led since ${foundedYear}, with headquarters in Princeton, New Jersey and a delivery center in Hyderabad, India. It builds three security products (Aegis, kaveo and Vectasec) and delivers cybersecurity, AI, cloud, ERP and data services.`,
    "",
    `Contact: ${siteSettings.email}, ${siteSettings.phonePrimary}. To request a call with a senior advisor: ${SITE}/contact/`,
    "",
    "## Products",
    "",
    ...productNav.map((p) => `- [Vibrant ${p.name}](${SITE}${p.href}/): ${PRODUCT_LINE[p.slug]}`),
    `- [All three products](${SITE}/products/)`,
    "",
    "## Services",
    "",
    ...serviceCards.map((s) => `- [${s.title}](${SITE}/services/${s.slug}/): ${s.summary}`),
    "",
    "## Industries",
    "",
    ...industries.map((i) => `- [${i.seoTitle ?? i.title}](${SITE}/industries/${i.slug}/)`),
    "",
    "## Guides and articles",
    "",
    ...resourceGuides.map((g) => `- [${g.title}](${SITE}/resources/${g.slug}/): ${g.category}`),
    ...insights.map((a) => `- [${a.title}](${SITE}/resources/${a.slug}/): article`),
    `- [SAP S/4HANA Cost Calculator](${SITE}/resources/sap-cost-calculator/): interactive tool`,
    "",
    "## Company",
    "",
    `- [About ${siteSettings.brandName}](${SITE}/about/)`,
    `- [Leadership team](${SITE}/team/)`,
    `- [Technology partners](${SITE}/partners/)`,
    `- [Careers](${SITE}/careers/)`,
    `- [Contact](${SITE}/contact/)`,
    ""
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
