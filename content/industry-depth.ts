import type { Faq } from "@/content/service-depth";

/**
 * The long-form part of an industry page: the risks and regulations that
 * shape technology work in that industry, where Vibrant's services and
 * products fit, and the questions buyers ask. Keyed by the industry's slug
 * (content/industries.ts); an industry with no entry renders as before.
 *
 * Same rules as content/service-depth.ts. A regulation is named only where
 * its description is certainly accurate, and never with a claim that Vibrant
 * is certified against it or audited by it.
 */
export type IndustryDepth = {
  /** "What shapes the work": a risk or a regulation, and what it means for a project. */
  pressures: { title: string; body: string }[];
  /** "Where our services and products fit". */
  fit: string[];
  /** "Questions buyers ask". */
  faqs: Faq[];
};

export const industryDepth: Record<string, IndustryDepth> = {
  "financial-services": {
    pressures: [
      {
        title: "GLBA Safeguards Rule",
        body: "Under the Gramm-Leach-Bliley Act, the Safeguards Rule and the parallel standards from bank and credit union regulators ask for a written security program protecting customer information. Any new system holding that information has to fit the program, vendors included."
      },
      {
        title: "PCI DSS scope",
        body: "PCI DSS covers every system that stores, processes, or transmits cardholder data, and the systems connected to them. Copy card data into a new platform and that platform is in scope. Segmentation decides how much else comes with it."
      },
      {
        // TODO(vibrant): list what you give a bank's vendor due diligence team on request (for example security policies, completed questionnaires, insurance certificates), so this item can say what "documented" includes.
        title: "FFIEC guidance on outsourcing",
        body: "Bank and credit union examiners work from guidance published by the FFIEC, the council their regulators share. It keeps the institution responsible for outsourced technology, so a vendor's work, ours included, has to be documented for your team to review."
      }
      // TODO(vibrant): a fourth item is possible (NYDFS cybersecurity requirements, or SOX controls over financial reporting). Add one only if you serve firms covered by it; say which, and what the work involved.
    ],
    fit: [
      "Cybersecurity & Compliance keeps one control set and maps it to SOC 2 and PCI DSS, so a requirement those two share is answered once. Cloud & Platform Engineering sets segmentation before a workload moves, which is where card data scope is decided. Data & Analytics consolidates data on one platform, which has to fit your security program if it holds customer information. Automation & Managed IT runs the result, including the service desk and a managed SOC.",
      "For AWS accounts there is also Vibrant kaveo, our cloud security posture management product. It runs inside your own environment and scans with a read-only role. Findings map onto frameworks including PCI DSS and SOC 2, and every finding cites the stored observation that produced it. That is mapping for your assessor to check, not certification."
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real financial services engagement you are allowed to describe (firm type and size, named or anonymized with the client's permission), the system involved, which regulation or audit was driving it, what Vibrant built, what evidence was handed over, how long it took, and any result the client has agreed can be published.
    ],
    faqs: [
      {
        q: "Does working with Vibrant make us compliant?",
        a: "No. Your assessor, auditors, and regulator decide whether you are compliant, and no consultancy can decide it for them. We build controls, map them to SOC 2 and PCI DSS requirements, and hand over the documentation with the work. Any attestation is yours and your assessor's to sign."
      },
      {
        // TODO(vibrant): confirm whether you have delivered control mapping specifically against the GLBA Safeguards Rule, FFIEC guidance, SOX, or NYDFS requirements. If yes, say which, and this answer can be made firmer. If no, it stands as written.
        q: "Which frameworks and regulations do you map controls to?",
        a: "Our compliance readiness work covers SOC 2, HIPAA, PCI DSS, and CMMC. The GLBA Safeguards Rule and FFIEC guidance overlap with those on access, logging, and change control, but they are not the same list. Tell us which you carry, and we will say where our mapping stops."
      },
      {
        // TODO(vibrant): state your actual policy on data location and access: whether US-only delivery is available on request, how production access is granted and logged, and any staff screening you perform. Until then this answer only tells the buyer to raise it.
        q: "Who does the work, and where?",
        a: "Delivery is senior-led, from our headquarters in Princeton, New Jersey and our delivery center in Hyderabad, India. Our US consultants are distributed across the country and travel to client sites as required. If your policy or regulator limits where customer data can be reached from, raise it on the first call, and we will tell you whether we can work within it."
      },
      {
        // TODO(vibrant): typical length and shape of a first engagement for a bank or credit union (assessment, pilot, fixed scope), and the steps between the first call and a signed scope, so this answer can go past the first call.
        q: "What is the first step?",
        a: "The first step is a 30-minute call with a senior advisor, not a sales rep. Bring the exam finding, migration, or deadline forcing the decision. You get our view of what is driving the timeline, the sequence we would run, and what we would leave alone."
      }
      // TODO(vibrant): third-party risk reviewers will ask whether Vibrant itself holds a SOC 2 report or any other independent attestation, and what cyber insurance it carries. Supply the factual answer and it becomes a fifth question. Nothing is claimed about either on this page.
    ]
  }
};

export const getIndustryDepth = (slug: string): IndustryDepth | undefined => industryDepth[slug];
