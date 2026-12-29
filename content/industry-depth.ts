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
  },
  "technology": {
    pressures: [
      {
        title: "SOC 2 reports",
        body: "A SOC 2 report carries an independent auditor's opinion on your controls, measured against the AICPA's trust services criteria. A Type 2 report covers a period of operation, so a production change with no approval record is a gap you cannot fill later."
      },
      {
        // TODO(vibrant): say whether you have delivered privacy work for a software client (a personal data inventory, deletion request handling, data processing agreement reviews). The site lists "Data privacy" under AI security and governance and nothing more, so the fit paragraph ties this item only to the data assessment in Generative AI.
        title: "Privacy law",
        body: "Laws such as the EU's GDPR and California's CCPA let people see their personal data and have it deleted. Your customers' contracts usually oblige you to help with those requests, so every data store, a vector index included, has to let you find and remove one person's records."
      },
      {
        title: "Prompt injection",
        body: "A language model cannot reliably tell an instruction from the content it reads, so text planted in a document or support ticket can steer an assistant. Give that assistant tools and the result is an action, which makes its permissions a security decision."
      }
      // TODO(vibrant): a fourth item is possible (ISO/IEC 27001 as its own item, or HIPAA business associate terms for software sold to healthcare customers). Add one only if you have delivered work shaped by it; say which, and what the work involved.
    ],
    fit: [
      "Cybersecurity & Compliance builds evidence collection into normal operations, so the SOC 2 record accumulates as your engineers work. Cloud & Platform Engineering puts what an auditor samples into the platform: who can reach production, and the pipeline a change passes through. Generative AI starts by assessing your data, the point to settle what personal data a feature may read.",
      "For AI features that call tools, there is Vibrant Aegis, our gateway between AI agents and the MCP (Model Context Protocol) servers they use. Every tool call is authenticated, authorized, and scanned. Calls to tools you mark are held for approval, and decisions are logged. That reduces prompt-injection risk. It does not end it."
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real technology engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published).
    ],
    faqs: [
      {
        // TODO(vibrant): say whether you introduce clients to audit firms or regularly work alongside particular ones. Nothing is on record, so this answer stops at "the audit firm is your choice".
        q: "Does Vibrant issue our SOC 2 report?",
        a: "No. An independent CPA firm tests your controls and issues the SOC 2 report, and Vibrant is not your auditor. Our part is the readiness work before the audit, done alongside your engineers. The audit firm is your choice."
      },
      {
        // TODO(vibrant): confirm whether you have delivered ISO/IEC 27001 readiness. If yes, say so and this answer can be made firmer. If no, it stands as written.
        q: "Do you cover ISO/IEC 27001 as well?",
        a: "ISO/IEC 27001 is not named in our readiness work, which lists SOC 2, HIPAA, PCI DSS, and CMMC. That standard overlaps with SOC 2 on access control, logging, and change management, and adds a management system that an accredited certification body audits. Tell us which one your customer's contract names."
      },
      {
        q: "Can you help with security questionnaires before our SOC 2 report exists?",
        a: "Yes. A security questionnaire can be answered from the controls you run today, provided each answer is one you could prove. A customer who requires a Type 2 report has to wait for its period to pass. Bring the questionnaire to the first call with a senior advisor."
      }
      // TODO(vibrant): a software company will ask how much of its engineers' time readiness takes, and how long it is before an audit period can start. Supply typical figures and it becomes a fourth question. No duration or effort figure is stated on this page.
    ]
  },
  "logistics": {
    pressures: [
      {
        title: "Partner integrations that carry the shipment",
        body: "Orders, load tenders, ship notices, and freight invoices cross to carriers, customers, and brokers as EDI messages or API calls. One rejected message can hold freight at the dock. A change to your ERP, warehouse, or transport system has to be tested against each partner's format first."
      },
      {
        // TODO(vibrant): say whether you run restore tests or disaster recovery exercises for logistics clients, and whether you help write the manual fallback procedure. The site lists "Backup & disaster recovery" with no detail, so this item says what belongs in scope, not what Vibrant does.
        title: "Outages that cost by the hour",
        body: "When ransomware or a failed change takes a warehouse or transport system down, trucks wait and labor stands idle until it returns. Recovery belongs in the project scope: backups restored in a test, and a manual procedure the dock can run meanwhile."
      },
      {
        title: "Customer security reviews",
        body: "Customers hand you order, address, and pricing data, and many check how you protect it: a questionnaire before the contract, security terms inside it, sometimes an audit. A new platform that holds their data inherits those commitments, so access, storage location, and logging need answers before go-live."
      }
      // TODO(vibrant): no regulation is named here, because none applies to every company this page describes. If you serve a group with a rule of its own (customs filing for importers and brokers, food safety rules for food distribution, hazardous materials rules, pharmaceutical traceability), say which, and what the work involved, and it becomes a fourth item.
    ],
    fit: [
      // TODO(vibrant): confirm that partner interfaces (EDI, IDoc, API) are tested as a standard part of an EWM or TM change. The site lists testing strategy and execution without saying what is tested, so this sentence says where partner messages belong, not that you always test them.
      "ERP & Enterprise Applications builds the partner links on the SAP side and runs the testing for an EWM or TM change, where each partner's messages belong. Its application management work includes backup and disaster recovery, the part an outage tests.",
      "Automation & Managed IT runs the service desk and a managed SOC, which watches for an intrusion and does not replace a tested restore. Data & Analytics builds the platform shipment data is consolidated on. Your customers' data sits there, so their security terms reach it."
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real logistics engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published).
    ],
    faqs: [
      {
        // TODO(vibrant): name the EDI translators and value-added networks you have delivered on, and the message standards (for example ANSI X12 or EDIFACT), so this answer can name them. For SAP integration the site names SAP BTP and its Cloud Integration Suite, and no EDI translator, value-added network, or message standard; confirm whether partner EDI runs through it.
        q: "Can you connect our SAP system to carriers and customers that trade by EDI?",
        a: "Yes. Our SAP integration work covers EDI and IDoc configuration, REST and SOAP interfaces, and API management. What a connection takes depends on the partner: which messages are exchanged, in which format, and who maintains each mapping. Bring your partner list to the first call."
      },
      {
        // TODO(vibrant): response-time targets and support hours for integration incidents, and who is called when a partner interface fails (a named contact, an on-call rota). None is on record, so the answer says so and sends the buyer to the first call.
        // TODO(vibrant): confirm that SAP monitoring covers partner interfaces (failed IDocs, EDI rejections, API errors) and not only the system itself. The site lists SAP monitoring and alerting without saying what is watched.
        q: "What happens when an interface to a carrier fails outside office hours?",
        a: "Our SAP application management includes monitoring and alerting around the clock and incident management. Whether a partner interface is watched depends on the support scope, so name the ones your freight depends on and ask. We publish no response targets, so ask about those on the first call too."
      },
      {
        // TODO(vibrant): confirm whether you have done compliance readiness work for a logistics company, and whether you map controls to anything shippers commonly ask for beyond the four frameworks listed (for example ISO/IEC 27001). If yes, say which.
        q: "Our customers send us security questionnaires. Can you help us answer them?",
        a: "Yes, through our Compliance Readiness service. It keeps one maintained control set, mapped to the frameworks you carry, so each questionnaire is answered from the same source. The frameworks covered are SOC 2, HIPAA, PCI DSS, and CMMC. If a customer asks about another, tell us which."
      }
      // TODO(vibrant): a customer's reviewer may extend the review to the vendors who can reach shipment data, Vibrant included. Say whether Vibrant holds a SOC 2 report or any other independent attestation, and it becomes a fourth question. Nothing is claimed about it on this page.
    ]
  },
  "healthcare": {
    pressures: [
      {
        title: "HIPAA Security Rule",
        body: "The Security Rule asks covered entities and their business associates for administrative, physical, and technical safeguards around electronic protected health information. A new system that stores or moves that data belongs in your risk analysis before it goes live. Access control, audit controls, and transmission security are design decisions, not a hardening pass at the end."
      },
      {
        title: "HIPAA Privacy and Breach Notification Rules",
        body: "The Privacy Rule limits how protected health information is used and disclosed. The Breach Notification Rule requires notice to the people affected and to the Department of Health and Human Services after a breach of unsecured protected health information. For a project, that means deciding which fields an analytics data set, a test environment, or a reminder message needs, and recording where patient data ends up."
      },
      {
        // TODO(vibrant): state whether Vibrant signs business associate agreements, on whose paper (yours or the client's), and for which kinds of engagement. Nothing on the site says, so this item only tells the buyer to raise it. With the answer, this also becomes a question in the list below ("Will you sign a business associate agreement?"). Also say which legal entity employs the Hyderabad team (the office list names PYS IT Services Private Limited) and whether it works under Vibrant's agreement or signs its own as a subcontractor.
        title: "Business associate agreements",
        body: "A vendor that creates, receives, maintains, or transmits protected health information on a covered entity's behalf is a business associate, and HIPAA requires a written agreement with each one. That can include the cloud host, the service that sends reminders, and a consultancy with access to live records, ours included. Settle who signs what before anyone is given access."
      },
      {
        // TODO(vibrant): describe how you have handled a clinical cutover in practice (parallel run, read-only access to records during the switch, who stays on site), if you want this item to say more than what any such project needs.
        title: "Clinical downtime",
        body: "When a records or scheduling system is unavailable, clinicians fall back to paper and care slows. A cutover therefore needs a rehearsal, a tested way back, and a downtime procedure that clinical staff have agreed to before the date is set."
      }
    ],
    fit: [
      "Cybersecurity & Compliance covers part of the safeguards the HIPAA Security Rule asks for: identity and access management, security assessments and gap analysis, and compliance readiness work that maps one control set to HIPAA. Cloud & Platform Engineering builds the landing zone first and migrates in increments, so a cutover can be rehearsed one workload at a time.",
      "Data & Analytics adds data quality and governance to reporting and prediction, including the rule on what a data set may contain. Generative AI supplies the readiness assessment and the MLOps and responsible AI practice for any model that scores patients or appointments."
      // TODO(vibrant): the home page case studies (caseStudies in content/site-content.ts) include a "Healthcare Network" entry about a unified data platform on Azure for a group of hospitals, with a reporting metric. It is not used here because nothing confirms it is an engagement you may describe in more detail on this page. If it is, it can supply the example asked for in the next note.
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real healthcare engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published).
    ],
    faqs: [
      {
        q: "Is the cloud environment you build HIPAA compliant?",
        a: "No cloud environment is HIPAA compliant by itself. HIPAA's duties fall on covered entities and their business associates, and a platform is one part of how they are met. We build the environment's safeguards, and our compliance readiness work maps controls to HIPAA requirements and sets up evidence collection. Your risk analysis, policies, workforce training, and vendor agreements stay with you."
      },
      {
        // TODO(vibrant): state your actual policy for patient data: whether US-only delivery is available on request, whether the Hyderabad team works on live records or only on de-identified or synthetic data, how production access is granted and logged, and what screening and HIPAA training staff receive. Until then this answer only tells the buyer to raise it.
        q: "Will anyone outside the United States work with our patient data?",
        a: "Whether anyone outside the United States works with your patient data is settled in the scope, within the limits your policies and contracts set. Vibrant works onshore and offshore: headquarters in Princeton, New Jersey, a delivery center in Hyderabad, India, and US consultants who travel to client sites as required. Name your limits on the first call. We will say whether we can deliver within them."
      },
      {
        // TODO(vibrant): if you have a standard way of validating a model before go-live (a holdout period, a shadow run beside the current process, a named owner for sign-off), describe it and this answer can say what you do, not only what to ask for.
        q: "How do we know a no-show or risk model fits our patients?",
        a: "A model that forecasts no-shows or flags risk learns from historical records, so test it against your own patients before anyone acts on its output. Ask how its predictions compared with what happened, overall and for different patient groups, because a model trained on past records can repeat their patterns. No accuracy figure is quoted here, because accuracy depends on your data."
      }
      // TODO(vibrant): buyers will ask which EHR platforms you have worked with and which interoperability standards you have built against. The site names none, so no question about it is written. Supply the list and it becomes a fourth question.
    ]
  },
  "insurance": {
    pressures: [
      {
        title: "State insurance regulation",
        body: "In the United States, insurers are supervised mainly by the states. Each state licenses insurers and can examine how they handle claims. So a claims platform should show, for any one claim, what arrived, when, who decided, and on what grounds."
      },
      {
        // TODO(vibrant): state whether Vibrant signs business associate agreements with health plans, and on whose paper. Nothing on the site says, so this item states the requirement and stops.
        title: "HIPAA for health plans",
        body: "A health plan is a covered entity under HIPAA, so the member records in a claims or pre-authorization system are protected health information. HIPAA also sets standard electronic formats for claims and related transactions, and a new portal has to work alongside them. A vendor that handles those records for the plan needs a business associate agreement first."
      },
      {
        // TODO(vibrant): list what you give an insurer's third-party risk team on request (for example security policies, completed questionnaires, insurance certificates), so this item can say what a review of Vibrant would receive.
        title: "Insurance data security laws",
        body: "The NAIC's Insurance Data Security Model Law, which a number of states have adopted in some form, asks licensees for a written information security program, oversight of third-party service providers, and notice to the regulator after a cybersecurity event. New York's Department of Financial Services has its own cybersecurity regulation for the firms it licenses, insurers included. Under either, you are expected to oversee a vendor that reaches member data through your claims platform."
      },
      {
        title: "Explainable and fair automated decisions",
        body: "Regulators and policyholders expect a claims decision reached with a model's help to be explainable and fair. Each fraud flag or fast-track should record what triggered it, in terms an adjuster can repeat to an examiner, and results should be tested for uneven treatment across groups of members."
      }
    ],
    fit: [
      "Our Generative AI service assesses your readiness, pilots a claims use case, and runs the model under MLOps and responsible AI practice, where explainability and fairness testing belong. Data & Analytics covers quality and governance for the claim data behind the model and your reports. Cloud & Platform Engineering provides the landing zone the portals run in, where access, logging, and network boundaries are set. Automation & Managed IT covers document intake with OCR, integration with the applications you keep, and support after go-live.",
      "If you let an AI agent act on a claim through tools, there is also Vibrant Aegis, the MCP (Model Context Protocol) gateway we build. It checks every tool call against per-tool policy, scans it before it runs, holds calls to tools you mark for approval, and logs the decisions. It does not explain how a model scores a claim, and it reduces prompt-injection risk without ending it."
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real insurance engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published).
    ],
    faqs: [
      {
        // TODO(vibrant): name the claims administration and policy administration platforms you have integrated with, and how (API, file exchange, database), and say whether the claim management portal can sit in front of an existing core claims system or is meant to take over adjudication from it, so this answer can be specific.
        q: "Do we have to replace our claims administration system first?",
        a: "No. The claim management and pre-authorization portals we build are integrated with the systems and workflows you already have. How deep the integration goes depends on what your claims administration system exposes: an API, a file exchange, or neither. Tell us on the first call which system you run, and we will say what we can connect to."
      },
      {
        // TODO(vibrant): state your own position on automated denial (for example, that no claim is denied without a person's review in what you build), and how AI-assisted claim processing as you deliver it routes a flagged claim. Neither is on record, so this answer describes a common arrangement and leaves the choice to the insurer.
        q: "Does the AI approve or deny claims without a person involved?",
        a: "AI-assisted claim processing flags suspected fraud and speeds up valid claims. Within what the law allows, whether any step approves or denies a claim without a person is your decision, made with your compliance team during design and written down. A common arrangement lets routine claims proceed and sends every flagged claim to an adjuster, who decides. State and federal rules can limit who may deny a claim, so check the ones that apply to your plans before automating a denial."
      },
      {
        // TODO(vibrant): confirm whether you have built claims, policy, or underwriting systems for property and casualty, life, or other lines. If yes, name the lines and this answer can say so. If no, it stands as written.
        q: "We are not a health insurer. Do you work with insurers like us?",
        a: "For insurers outside health, only part of our insurance work applies. The claims, pre-authorization, and policyholder communication platforms we build are described for small and mid-size health insurers. Our financial services page names insurers among the firms it covers, for security engineering, cloud modernization, and analytics. For a claims or policy platform outside health, ask on the first call whether we take that work on."
      }
      // TODO(vibrant): buyers will ask who keeps pre-authorization rules current when medical policy or regulation changes, and whether you supply any review criteria or only the workflow. The page says workflows stay "inside regulatory guidelines" without saying whose job that is. Supply the answer and it becomes a fourth question.
    ]
  },
  "manufacturing": {
    pressures: [
      {
        title: "Plant and business networks that now connect",
        body: "Many plant control systems were designed to run apart from the business network. ERP now often exchanges production orders and confirmations with shop floor systems, so an intrusion that starts in email can travel toward the line. Every new interface needs an owner and an access rule."
      },
      {
        // TODO(vibrant): confirm that you have delivered CMMC readiness work for a manufacturer in the defense supply chain, and what that work involved, so this item can go past the definition. If you serve no defense suppliers, remove it.
        title: "CMMC and NIST SP 800-171",
        body: "CMMC reaches companies in the US defense supply chain through their contracts, subcontractors included. For controlled unclassified information, the requirements it checks are built on NIST SP 800-171. A project that copies that information into a new system brings that system into scope."
      },
      {
        title: "Lot and serial traceability",
        body: "After a defect or a recall, many manufacturers have to trace a lot or serial number back to its materials and forward to each shipment. That record usually spans ERP, quality, and warehouse systems, so a migration has to keep production history within reach."
      }
      // TODO(vibrant): a fourth item is possible (export controls on defense or dual-use products, quality system rules for medical device makers, or the quality standards automotive and aerospace customers require). Add one only if you serve manufacturers covered by it; say which, and what the work involved.
    ],
    fit: [
      // TODO(vibrant): name the shop floor systems you have connected to SAP (for example a manufacturing execution system, scales, or label printing), if any. The site names none, so this paragraph says "integrations" and no more.
      "ERP & Enterprise Applications covers data migration and integrations, which is where production history is carried across or lost. Data & Analytics covers data quality and governance for the production and quality records a trace depends on.",
      // TODO(vibrant): confirm whether your segmentation design reaches the boundary between a manufacturer's business network and its plant network. The site lists network segmentation under zero trust design and says nothing about plants, so this sentence stays on the business network.
      "Cybersecurity & Compliance designs the access rules and network segmentation that decide how far an intrusion on the business network can travel, and maps controls to CMMC. Automation & Managed IT runs what is built: application support, a service desk, and a managed SOC."
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real manufacturing engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published).
    ],
    faqs: [
      {
        // TODO(vibrant): say whether you do any security work on plant control systems (controllers, SCADA, manufacturing execution systems) for manufacturers, and if so what. The site lists no such service, so this answer says only that. The energy page says Vibrant works the IT side and respects the OT side; if the same holds for manufacturers, the answer can say it plainly.
        q: "Do you secure the control systems on the plant floor?",
        a: "Plant control system security is not a service we list. Our security services include security assessments, zero-trust architecture design, identity and access management, and SOC operations, and the work on this page is on business systems, chiefly SAP. Bring plant network questions to the first call, and we will say what we can take on."
      },
      {
        // TODO(vibrant): defense suppliers will ask whether Vibrant itself has any CMMC assessment status, because an outside provider that handles controlled unclassified information can fall inside the supplier's own assessment scope. Supply the factual answer. Nothing is claimed about it on this page.
        q: "We supply a defense contractor. Can you help us prepare for a CMMC assessment?",
        a: "Yes, with the preparation. Our compliance readiness work covers CMMC: a gap analysis against the framework, controls mapped onto processes you already run, and evidence collected as part of normal operations. The assessment itself is separate, and no consultancy can pass it for you."
      },
      {
        // TODO(vibrant): the ERP service page lists JD Edwards, PeopleSoft, Oracle E-Business Suite, Workday, and Microsoft Dynamics 365. Confirm which of these you have delivered for a manufacturer, and for which functions (production, inventory, finance), so this answer can name them. Until then it names the vendors only.
        q: "Some of our plants run an ERP other than SAP. Can you still help?",
        a: "That depends on the ERP. Beyond SAP, our ERP & Enterprise Applications practice covers platforms from Oracle, Microsoft, and Workday, but the ERP work described on this page is all SAP. Tell us which plant runs what on the first call, 30 minutes with a senior advisor, and we will say where we fit."
      }
      // TODO(vibrant): plant managers will ask how fast support responds when a line is down. That needs your response targets for SAP application management, which are not on record. Hours are on record only in general terms (this page: support scheduled around the shift pattern; service pages: 24×7 monitoring and application support). Confirm which applies to a plant contract, and it becomes a fourth question.
    ]
  },
  "retail": {
    pressures: [
      {
        // TODO(vibrant): confirm whether you have delivered storefront, payment integration, or point of sale work inside a client's PCI DSS scope. If yes, say what you documented about the card data flow, and this item can say what the client receives.
        title: "PCI DSS, online and in store",
        body: "PCI DSS covers the systems where cardholder data is stored, processed, or transmitted, and the systems connected to them. A new storefront, payment integration, or store network change can widen that scope. A processor's hosted payment page narrows it without removing it."
      },
      {
        title: "State consumer privacy laws",
        body: "The California Consumer Privacy Act and similar state laws let shoppers ask to see their personal data, have it deleted, and opt out of its sale. Where they apply, a request means finding that shopper's data in every system holding it."
      },
      {
        // TODO(vibrant): how you plan around a client's freeze in practice: the last point before it at which you will release, the load testing you run, and what your team does during the freeze itself. This item describes general practice only.
        title: "Peak season change freeze",
        body: "A freeze date fixes the end of the plan, so planning runs backward from it. That means load testing at peak volume, rehearsing the rollback, and cutting scope early enough to finish what stays."
      }
    ],
    fit: [
      "AI Digital Experience builds the storefront, where checkout design sets your card data scope. ERP & Enterprise Applications covers the SAP S/4HANA and EWM work, where the freeze sets the latest cutover. Data & Analytics puts sales data on one platform, one more system to search if it holds shopper records. Through peak, Automation & Managed IT covers the service desk and integrations.",
      "If a shopper or service desk assistant calls tools over MCP (Model Context Protocol), there is Vibrant Aegis, our gateway that checks each tool call before it runs. Policy is set per tool, and a refund can be held until an operator approves that call. The gateway is pre-1.0."
      // TODO(vibrant): the homepage shows a "Retail Distributor" case study (content/site-content.ts, caseStudies: an SAP EWM rollout across distribution centers, with a savings figure). Say whether it may be described on this page, and confirm its figures, before it is used here.
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real retail engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published).
    ],
    faqs: [
      {
        // TODO(vibrant): the lead time you normally need before a retailer's freeze for a storefront release or an SAP EWM change, if you want one stated. Until then this answer only tells the buyer to bring the date.
        q: "Can a project go live before our peak freeze?",
        a: "A go-live before your peak freeze depends on the project's scope and how far off the freeze is. Bring the date to the first call, which is 30 minutes with a senior advisor. You get our view of what should wait until after peak."
      },
      {
        // TODO(vibrant): the non-SAP warehouse management, point of sale, and e-commerce platforms you have delivered on for retailers, so this answer can name them.
        q: "Do you work on warehouse systems other than SAP?",
        a: "The inventory work we describe for retailers is in SAP S/4HANA and EWM. Our ERP practice also covers Oracle E-Business Suite, JD Edwards, PeopleSoft, Workday, and Dynamics 365 as ERP platforms, and our site names no warehouse system outside SAP. For a non-SAP warehouse or store system, ask. We will say whether we know it."
      },
      {
        // TODO(vibrant): confirm whether PCI DSS control mapping is normally included in a storefront or point of sale project, or scoped as separate compliance readiness work. This answer says only where the mapping sits and to raise payment early.
        q: "Is PCI DSS work part of a storefront project?",
        a: "PCI DSS control mapping is listed under our compliance readiness service, alongside SOC 2, HIPAA, and CMMC. Our AI Digital Experience service, which builds storefronts, does not list it, so ask on the first call how the two would be scoped. If your project touches checkout or point of sale, say so early. How you validate stays between you, your acquiring bank, and any assessor you use."
      }
      // TODO(vibrant): retail buyers will ask what peak season coverage includes: response targets and who is on call. The page says "extended coverage across the peak weeks from Princeton and Hyderabad" and that Hyderabad covers the overnight hours, and nothing about targets or on-call, so no question is written. Supply the terms and it becomes a fourth question.
    ]
  },
  "energy": {
    pressures: [
      {
        title: "NERC CIP standards",
        body: "NERC's Critical Infrastructure Protection standards apply to entities that own or operate parts of the North American bulk electric system. They cover the cyber systems the grid depends on, including who can reach them and how they change. An IT system connected to one, or managing access to it, can come into scope, so settle that line with your compliance team before design."
      },
      {
        title: "The IT and OT boundary",
        body: "Control systems are built for safety and continuous operation. Routine IT practice, such as automatic updates or active network scans, can interrupt them, which is one reason the two networks are kept segmented. Data a project needs from the control side should cross at one point your OT engineers own."
      },
      {
        title: "Asset records that drift from the field",
        body: "Maintenance planning, spares, and inspection history draw on the asset register in the ERP. When work is closed on paper or keyed in days later, the register stops matching the equipment in service. A migration or a model built on it inherits that gap."
      }
      // TODO(vibrant): the page speaks of safety and environmental records and of regulators, but names no rule. A fourth item is possible (for example pipeline safety rules, environmental permit reporting, or state utility commission filings). Add one only if you have delivered reporting against it; say which, and what the work involved.
    ],
    fit: [
      // TODO(vibrant): say whether your ERP data migration work checks asset and equipment records against the field before cutover, and how (for example a site walkdown or a reconciliation report). The site lists data migration and cleansing with no detail, so this paragraph says where a drifted register gets settled and not what Vibrant does about it.
      "ERP & Enterprise Applications covers SAP and JD Edwards implementation, upgrades, and data migration, where a drifted asset register is corrected or carried over. Data & Analytics builds the platform and reporting on the IT side, from data exported across the boundary. Cybersecurity & Compliance designs zero trust access and identity for the IT network and runs the SOC that watches it. Automation & Managed IT runs application support and the service desk, and automates the paperwork behind safety reporting."
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real energy engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published).
    ],
    faqs: [
      {
        // TODO(vibrant): confirm that Vibrant does no work on the OT side (no control system configuration, no OT network monitoring, no control system security assessments). The page says we work the IT side of that line, and this answer is built on that. If any OT-side work is offered, say what, and the answer changes.
        q: "Do you work on control systems?",
        a: "Vibrant's energy work is on the IT side: ERP, data platforms, identity, security monitoring, and reporting. Control systems and the network they run on stay with your OT engineers. A change needed on that side is theirs to make, on their schedule."
      },
      {
        // TODO(vibrant): confirm whether you have delivered work for an entity registered with NERC, or mapped controls to CIP requirements. If yes, say what the work was, and this answer can be made firmer. If no, it stands as written.
        q: "Can you help us with NERC CIP?",
        a: "NERC CIP is not a framework our compliance readiness work lists. That list is SOC 2, HIPAA, PCI DSS, and CMMC. We can build IT-side identity, access, and monitoring controls to the scope your compliance team sets. Whether a control meets a CIP requirement is for that team and its auditors to decide."
      },
      {
        q: "Do you only work on S/4HANA?",
        a: "No. Vibrant's ERP practice implements and supports JD Edwards EnterpriseOne and SAP on both ECC and S/4HANA, including upgrades and managed support after go-live. If you run SAP ECC or JD Edwards today, work can start there. Whether and when to move to S/4HANA is a separate decision."
      }
      // TODO(vibrant): plant and field operators will ask what your consultants need before coming on site: site safety training, contractor onboarding, background screening. The site says only that US consultants travel to client sites as required. Supply the facts and it becomes a fourth question.
    ]
  },
  "education": {
    pressures: [
      {
        title: "FERPA",
        body: "FERPA protects student education records at institutions that receive US Department of Education funding. A vendor usually handles those records under the institution's direct control, only for the purpose they were shared for, so every integration or search index needs that purpose written down first."
      },
      {
        // TODO(vibrant): list what you give an institution that reviews you as a service provider (for example security policies, completed questionnaires, insurance certificates), so this item or the fit paragraph can say what that review receives.
        title: "GLBA Safeguards Rule",
        body: "Institutions that administer federal student aid are expected to protect that information under the Gramm-Leach-Bliley Act's Safeguards Rule. The rule asks for a written security program that reaches service providers, so any system touching aid records belongs in it."
      },
      {
        title: "The academic calendar",
        body: "Campuses commonly freeze changes through registration, term start, and financial aid deadlines. A project is planned backward from an open window, and missing it usually means waiting for the next. Testing has to model the day registration opens, not an ordinary one."
      }
      // TODO(vibrant): a fourth item is possible (accessibility requirements for student-facing portals, or state student privacy laws for K-12 districts). Add one only if you have delivered work shaped by it; say which, and what the work involved.
    ],
    fit: [
      "ERP & Enterprise Applications is where the freeze bites: the PeopleSoft and Workday changes you schedule wait for an open window. AI Digital Experience builds the portal and search, and Cybersecurity & Compliance sets who can see which record, aligned to FERPA. Automation & Managed IT runs the service desk. Where the desk reaches aid records, we are a service provider under your security program.",
      "An AI assistant for students or staff that calls tools over MCP (Model Context Protocol) can run behind Vibrant Aegis, our security gateway for AI agents and the tools they call. Policy is per tool, so an assistant can read a record without being able to change it."
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real education engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published).
    ],
    faqs: [
      {
        // TODO(vibrant): confirm whether you support PeopleSoft Campus Solutions and Workday Student (implementation, upgrades, managed support), and on which releases. The site names PeopleSoft HCM and FSCM and Workday HCM and Financials only, so this answer cannot say yes. If you do support them, say so and the answer becomes a plain yes with the scope.
        q: "Do you support the student modules of PeopleSoft and Workday?",
        a: "The PeopleSoft and Workday modules our ERP practice names cover HR and finance, the business side of a campus. Student modules are not named. On the first call, tell us which student system you run and we will say whether we support it."
      },
      {
        // TODO(vibrant): confirm whether you have mapped controls or produced documentation against the GLBA Safeguards Rule for an institution that administers federal student aid, or signed FERPA-specific contract terms. If yes, say which, and this answer can be made firmer. If no, it stands as written.
        q: "Does your compliance work include FERPA and the GLBA Safeguards Rule?",
        a: "Neither FERPA nor the GLBA Safeguards Rule is among our readiness frameworks: SOC 2, HIPAA, PCI DSS, and CMMC. Our part is technical: identity, access, and monitoring around the records those rules protect. Whether you meet either is for your counsel, auditors, and regulators to decide."
      },
      {
        // TODO(vibrant): say how your portals keep personal lookups (aid status, registration) apart from document search today: which identity systems you integrate with, and whether search results are filtered by the signed-in user's permissions. Then this answer can describe what you build, not only the principle.
        q: "Will AI search show one student another student's records?",
        a: "A shared search index should hold documents, not student records. The AI search we build for campuses reads catalogs, policies, and aid instructions. One student's aid status belongs behind a sign-in, shown only to the people entitled to see it. Ask how that separation is built before student data is connected."
      }
      // TODO(vibrant): procurement will ask whether student records are reached from the Hyderabad delivery center, and on what terms: whether US-only delivery is available on request, how access is granted and logged, and any staff screening you perform. Supply the policy and it becomes a fourth question. The page says delivery runs between Princeton and Hyderabad and nothing more.
    ]
  },
  "government": {
    pressures: [
      {
        title: "FISMA and NIST SP 800-53",
        body: "FISMA requires federal agencies to run an information security program, and NIST SP 800-53 is the control catalog those programs use. Many state and local agencies base their policies on it. On a project, controls are selected and documented per system."
      },
      {
        // TODO(vibrant): say whether you have built on FedRAMP authorized services, or in a government cloud region, for a client. Nothing is claimed about either here.
        title: "FedRAMP",
        body: "FedRAMP is the federal program that sets how cloud services are assessed and authorized for use by federal agencies. The authorization belongs to the cloud service, not to a firm building on it. Where your policy requires authorized services, that limits the design from the start."
      },
      {
        // TODO(vibrant): say which WCAG conformance level you build portals to, how you test (automated checks, screen readers, users with disabilities), and whether you supply an accessibility conformance report. None of that is on record, so this item describes the requirement and not your method.
        title: "Section 508 and the ADA",
        body: "Section 508 requires federal agencies to make their technology accessible to people with disabilities, and the ADA covers state and local government services, online ones included. Conformance is usually measured against the Web Content Accessibility Guidelines, so accessibility is an acceptance criterion from the first design review."
      }
      // TODO(vibrant): a fourth item is possible (CMMC for defense contractors, the FBI's CJIS rules for criminal justice data, IRS safeguards for federal tax information, or a state public records law). Add one only if you serve agencies or contractors covered by it; say which, and what the work involved.
    ],
    fit: [
      "Cybersecurity & Compliance builds the access, identity, and monitoring controls a catalog asks for, with a record of each. Cloud & Platform Engineering builds the landing zone, where cloud services are chosen. AI Digital Experience builds the portals accessibility is tested on, and Automation & Managed IT automates records workflow and runs the service desk.",
      // TODO(vibrant): confirm whether kaveo has been run against AWS GovCloud accounts. Agencies will ask, and nothing is claimed about it here.
      "Agencies on AWS can add Vibrant kaveo, our product for cloud security posture management. It scans with a read-only role and runs inside your own environment, with an air-gapped bundle for isolated networks. Findings map to frameworks including NIST SP 800-53: evidence for your assessor, not an authorization."
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real government engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published).
    ],
    faqs: [
      {
        // TODO(vibrant): list any state or local certifications you hold beyond NMSDC (for example a state MBE, SBE, or DBE certification), and the jurisdictions where each applies, so this answer can name them.
        q: "Does your NMSDC certification count toward our MBE goal?",
        a: "Vibrant is an NMSDC certified Minority Business Enterprise. Whether that counts toward a goal in your solicitation depends on your program: many states and cities run their own certifications and do not all accept NMSDC's. Check which certifying bodies your program recognizes."
      },
      {
        // TODO(vibrant): confirm whether you have mapped controls to a NIST SP 800-53 baseline, or to a state policy built on it, for a client. If yes, say which, and this answer can be made firmer. If no, it stands as written.
        q: "Do you map controls to NIST SP 800-53?",
        a: "NIST SP 800-53 is not on the list our compliance readiness work names: SOC 2, HIPAA, PCI DSS, and CMMC. The method carries over: each requirement is mapped to a process you already run, and evidence is collected as it runs. Ask which of your controls we can cover."
      },
      {
        // TODO(vibrant): state your policy on work location and access for public-sector clients: whether delivery by US-based staff only is available, how production access is granted and logged, and what background screening staff undergo. Until then this answer only tells the buyer to raise it.
        q: "Can the work stay inside the United States?",
        a: "Vibrant's delivery center is in Hyderabad, India, so raise a US-only requirement before scope is written. Our US consultants travel to client sites as required. Tell us the access rules on your data, and we will say whether we can staff within them."
      }
      // TODO(vibrant): procurement teams will ask whether Vibrant holds a contract vehicle (a GSA schedule, a state contract, a cooperative purchasing agreement), any personnel or facility clearance, or a FedRAMP authorization for anything it hosts, and whether it works for federal agencies as well as state and local ones. Supply the factual answers and they become a fourth question. Nothing is claimed about any of them on this page.
    ]
  },
  "professional-services": {
    pressures: [
      {
        // TODO(vibrant): how access is enforced in the search and assistants you build (for example whether retrieval honors each user's permissions in the source system), so this item can say what the firm gets, not only what to check.
        title: "Client confidentiality",
        body: "Lawyers and accountants owe clients a professional duty of confidentiality, and consulting, engineering, and agency firms usually accept one by contract. An index over engagement files makes whatever is over-shared easy to find, so source permissions need checking before anything is indexed."
      },
      {
        // TODO(vibrant): what you hand a client firm for its own clients' questionnaires (for example an architecture description, a data flow, a list of the services used), so this item can say what the firm's answers are backed by.
        title: "Client security reviews",
        body: "Clients send security questionnaires before they sign, and some ask for a SOC 2 report, which is an independent auditor's report on a firm's controls, or for similar evidence. Each new system holding client data has to be described in those answers."
      },
      {
        title: "Month end close and billing",
        body: "Time, expense, and billing data become invoices and recognized revenue, so an error introduced mid-period reaches clients and the ledger. Changes to billing rules or project setup belong away from the close, tested first against a period with known figures."
      }
    ],
    fit: [
      "ERP & Enterprise Applications works on project setup and billing rules, the changes that belong away from the close. Automation & Managed IT supports the result, month end close included, and Data & Analytics reports utilization and realization from the time and billing data. Generative AI builds proposal drafting and knowledge search over firm material, where confidentiality and security reviews apply most.",
      "Where an assistant calls tools that reach client files, there is Vibrant Aegis, our pre-1.0 gateway between AI agents and their MCP (Model Context Protocol) servers. It authenticates each call, checks it against per-tool policy, redacts secrets and personal data in responses by default, and records decisions in a hash-chained audit log."
      // TODO(vibrant): an engagement example belongs here, and none is on record, so none is written. Needed: one real professional services engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published).
    ],
    faqs: [
      {
        // TODO(vibrant): where the retrieval index and the prompts are hosted in a typical build (the firm's own cloud tenant, or Vibrant's), and which model providers you deploy for firms whose clients bar training on their material. The Generative AI service page lists providers; none is named here because none is confirmed for this use.
        q: "Is our client material used to train an AI model?",
        a: "Retrieval augmented generation, which our drafting and search use, does not train a model on your client material. Passages are retrieved when a question is asked and sent to the model with it. What the provider keeps or reuses is set by its terms, so check provider and hosting against your client agreements."
      },
      {
        // TODO(vibrant): the practice management, time and billing, or professional services automation products you have delivered on (none is named on the site), so this answer can name them or say clearly that the work is ERP only.
        q: "Do you work on legal or accounting practice management systems?",
        a: "The project accounting work on this page runs on SAP, Oracle, Workday, and Dynamics 365. Practice management systems built for law or accounting firms are not on that list. If your time and billing live in one, name it, and you get a plain yes or no."
      },
      {
        q: "Can AI-drafted proposals go to a client without review?",
        a: "No. An AI-drafted proposal needs a named person's approval before it leaves the firm. A drafting model can state something wrong in confident prose, such as a credential the firm does not hold or a result that never happened. Our proposal drafting shows its sources, so a reviewer can check each claim."
      }
      // TODO(vibrant): a firm's own clients ask about its subcontractors, so buyers here will ask whether Vibrant itself holds a SOC 2 report or other independent attestation, and what confidentiality terms its consultants sign. Supply the facts and it becomes a fourth question. Nothing is claimed about either on this page.
    ]
  }
};

export const getIndustryDepth = (slug: string): IndustryDepth | undefined => industryDepth[slug];
