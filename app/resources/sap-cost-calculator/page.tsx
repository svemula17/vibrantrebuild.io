import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { SapCostCalculator } from "@/components/sap-cost-calculator";
import { WebApplicationSchema } from "@/components/structured-data";

export const metadata: Metadata = pageMeta({
  title: "SAP S/4HANA Cost Calculator",
  description:
    "An indicative S/4HANA implementation budget in 60 seconds from users, modules, landscape size, and migration approach. Planning figures, not a quote.",
  path: "/resources/sap-cost-calculator"
});

export default function SapCostCalculatorPage() {
  return (
    <>
      {/* The calculator runs in the page: inputs in, a budget range out. */}
      <WebApplicationSchema
        path="/resources/sap-cost-calculator/"
        name="SAP S/4HANA Cost Calculator"
        description="An indicative S/4HANA implementation budget range from users, modules, landscape size and migration approach. Planning figures, not a quote."
      />
      <PageHero
        eyebrow="Interactive tool"
        title="SAP S/4HANA Cost Calculator"
        description="An indicative budget range for planning conversations, not a quote. Adjust the inputs and the range updates live."
        path="/resources/sap-cost-calculator/"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "S/4HANA Cost Calculator" }
        ]}
      />

      <section className="section">
        <div className="container">
          <SapCostCalculator />
        </div>
      </section>
    </>
  );
}
