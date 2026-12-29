/**
 * The long-form part of a service page: who it is for, the problem, how we
 * deliver it, what you get, how an engagement runs, and the questions buyers
 * ask. The short part (summary, outcomes, capabilities, best fit) stays in
 * serviceCards in site-content.ts; this file adds depth beside it, keyed by
 * the same slug. A service with no entry here renders exactly as before.
 *
 * Rules for anything written here:
 *   - Only facts that are already on the site, plus general industry
 *     knowledge that is certainly true. No client names, numbers, durations,
 *     prices, SLAs, certifications or tools that Vibrant has not confirmed.
 *   - Where the copy needs such a fact, leave a TODO(vibrant) comment at
 *     that spot instead of writing around it. Comments never reach the page.
 *   - The FAQs are printed on the page and declared as FAQPage structured
 *     data, word for word, so they must read well to a person first.
 */
export type Faq = { q: string; a: string };

export type ServiceDepth = {
  /** "Who this is for": the buyer and the situation they are in. */
  audience: string[];
  /** "The problem it solves". */
  problem: string[];
  /** "How we deliver it": numbered, in order. */
  steps: { title: string; body: string }[];
  /** "What you get": concrete deliverables, one line each. */
  deliverables: string[];
  /** "How an engagement runs": phases and the working model. */
  engagement: string[];
  /** "Questions buyers ask". */
  faqs: Faq[];
};

export const serviceDepth: Record<string, ServiceDepth> = {
  "ai-readiness": {
    audience: [
      "This is for the CIO, CFO, or operations lead who has been asked for an AI plan and has a list of ideas, a stack of vendor demos, and no agreed way to choose between them.",
      "It also fits when a pilot worked in a demo and then stalled, or when staff already use public AI tools and nobody has decided whether that is allowed."
    ],
    problem: [
      "A pilot is easy to start and hard to finish. It runs on a clean sample of data, with a willing team. Then it meets production: the data has no owner, the output needs a reviewer nobody named, and the budget covered the experiment only.",
      "The second problem is exposure. With one shared API key and no log of prompts, nobody can say what was asked or which customer data went with it."
    ],
    steps: [
      {
        // TODO(vibrant): does the readiness assessment use your published AI Readiness Checklist as its scoring instrument, and does it end in a written report? If yes, this step can say so and name the report.
        title: "Assess what you can support today",
        body: "The assessment looks at what a use case depends on: who owns the data and whether sensitive fields are classified, who on your team could maintain an AI system, and whether your cloud platform can host the AI services you want."
      },
      {
        title: "Rank use cases by the workflow",
        body: "In working sessions with your team, use cases are ranked by how often the task is done, whether a person already reviews the result, and which business KPI would show a change. Each one that goes forward has an owner in the business."
      },
      {
        // TODO(vibrant): typical length of a first pilot, if you want one stated. The VIBRANT Method section on the Services page says "from a 4-week pilot": confirm whether that figure applies to a generative AI pilot.
        title: "Build the pilot where people work",
        body: "Data work is scoped to the first use case. The pilot is built in sprints with weekly demos and, where the workflow allows, inside the tool your team already uses. The model is chosen last, from the privacy, latency, and cost limits the workflow sets."
      },
      {
        // TODO(vibrant): the production controls you put in place as standard on a generative AI engagement. The four named here (identity-based access, input and output logging, a review step, cost limits) are what your AI Readiness Checklist asks a client to have; the site does not say which of them you build. Until you confirm, this step says what production needs, not what you install.
        // TODO(vibrant): is Aegis deployed as part of generative AI engagements, or evaluated and licensed separately? This step says what the product is, not how it is offered.
        title: "Add the controls production needs",
        body: "Production needs what a demo can skip: access tied to identity, a retrievable log of inputs and outputs, a defined review before output reaches a customer, and a cost limit. For agents that call tools in other systems, Vibrant builds Aegis, a gateway between AI agents and MCP (Model Context Protocol) servers that authenticates, authorizes and scans every tool call."
      },
      {
        title: "Train the teams whose work changes",
        body: "The people whose work changes are told what the tool does, where it can be wrong, and which decisions stay with them. Training goes with the launch."
      }
    ],
    // TODO(vibrant): confirm which of these are handed over as written documents as a matter of course, and add any standard item not listed (for example an AI use policy, or a runbook for the team that maintains the system). The cybersecurity page lists model monitoring, secure AI APIs, AI governance frameworks and responsible AI implementation under "AI security & governance": say which of those this service delivers so the fifth line can name them. Which items are written documents is not stated on the site.
    deliverables: [
      "A readiness assessment, with the gaps found in data, people, and infrastructure",
      "A ranked list of use cases, each with a business owner and a KPI",
      "A roadmap ordering the use cases and the data work behind each",
      "A working pilot for the first use case, measured against its KPI",
      "MLOps and responsible AI controls for what goes to production",
      "Training for the people who use and maintain the system"
    ],
    engagement: [
      "We start with a 30-minute call with a senior advisor. Have ready the use cases you are weighing, the AI platforms you already license, and what is prompting the question.",
      // TODO(vibrant): typical length of the assessment, whether the assessment and roadmap can be bought without the delivery phase, and the pricing model, if you want any of them described.
      "Assessment and prioritization come first and end in the roadmap. Delivery follows: data preparation, the pilot, production controls, and training.",
      "Delivery is senior-led, with onshore and offshore teams. Your side supplies what we cannot: time from the teams involved, access to the data, and decisions when a use case has to change."
    ],
    // TODO(vibrant): a real engagement to cite on this page (client type, what was done, what changed). The page shows a proof block only when one is on record, and none is.
    faqs: [
      {
        q: "Can you work with the AI platforms we already license?",
        a: "Our generative AI work integrates with Microsoft Copilot, Azure AI, OpenAI, Anthropic Claude, Google Gemini, and AWS Bedrock, and with Salesforce AI, SAP Business AI, and Oracle AI. If the platform you license is not on that list, ask us on the first call. You may already own what a use case needs."
      },
      {
        q: "Is our data good enough to start a generative AI pilot?",
        a: "Whether your data is good enough depends on the use case, not the whole company. A generative AI pilot needs the data for its own workflow to be reachable, owned, and classified, not every system cleaned first. If the foundations are too weak for any pilot, we say so."
      },
      {
        // TODO(vibrant): the statement that the systems run inside the client's own cloud tenant comes from the AI Engineer opening in content/site-content.ts (careerOpenings). Confirm it holds for every generative AI engagement, and say whether client data is ever processed in an environment Vibrant runs, or held in a hosted vector store such as Pinecone, which the page lists under "Built on".
        q: "Where does our data go when a model is involved?",
        a: "We build generative AI systems to run inside your own cloud tenant, under your security controls. Where a use case calls a model or vector search service hosted outside that tenant, that service receives the prompts and content sent to it, and what it keeps depends on its terms. The data path for each use case is set out at design time, so you can explain it to a customer or auditor."
      },
      {
        // TODO(vibrant): say whether your responsible AI work is aligned to the NIST AI Risk Management Framework or to another named framework, and whether you draft the AI use policy with the client. The answer names the framework as a public reference only and claims neither.
        q: "Do we need an AI policy before we start a pilot?",
        a: "A short AI policy should be in place before anyone uses AI on company data: which tools are approved, what data may go into them, and who to ask when unsure. For a public reference, the NIST AI Risk Management Framework is a voluntary framework for managing AI risk. It is guidance, not a certification."
      },
      {
        // TODO(vibrant): what managed support covers for an AI system after go-live (for example model monitoring, retrieval and prompt updates, cost reporting), and whether Generative AI clients get a quarterly business review. The site states both for delivery in general, not for this service.
        q: "Who maintains the system after the pilot goes live?",
        a: "Who maintains a generative AI system should be settled before launch. Your team can take it on, or we can stay: post-go-live care and managed support are part of how Vibrant delivers. Either way the system needs upkeep: content changes, vendors retire models, and costs need watching."
      }
    ]
  },
  "cloud-modernization": {
    audience: [
      "This is for the CIO, IT director, or head of infrastructure with a deadline or a board to answer: a data center lease running out, hardware leaving support, or directors who want a cloud plan they can question.",
      "It also fits the company already in the cloud and unhappy with it. Accounts were opened by different teams over the years, nobody owns the rules, and the bill cannot be split by application."
    ],
    problem: [
      "A cloud program tends to go wrong in one of two ways. In the first, every server is copied across as it stands, sized for hardware bought years ago. The data center bill becomes a cloud bill, and the applications are no easier to change.",
      "In the second, everything is to be rebuilt at once. The business waits on a platform that is not ready, while the old estate runs beside it. Most estates need neither."
    ],
    steps: [
      {
        // TODO(vibrant): can the assessment be bought alone, before any migration is committed, and what is its written output called? Nothing on the site says, so this step does not either.
        // TODO(vibrant): the discovery tool you use to inventory servers and dependencies, if you want one named. None is on the site.
        title: "Decide workload by workload",
        body: "We list each application with its owner and its dependencies. In working sessions with your team, each one gets a decision: rehost, replatform, refactor, repurchase, retire, or retain."
      },
      {
        // TODO(vibrant): are landing zones always written in Terraform? This page lists Terraform under DevOps and the careers page says "Terraform landing zones". Confirm, and this step can name it.
        title: "Build the landing zone before anything moves",
        body: "The landing zone is the base every workload sits in: account structure, network, identity, and guardrails. We write it as code. Tagging rules and budgets are set here, so cost has an owner from the first workload."
      },
      {
        // TODO(vibrant): the migration tooling you use (for example each cloud provider's own migration service), if you want it named. None is on the site.
        title: "Migrate in waves, lowest risk first",
        body: "The first wave is low risk and can be rehearsed. Applications that depend on each other move together. Each wave has a rollback plan, and the old environment stays up until the new one is checked."
      },
      {
        title: "Refactor only what earns it",
        body: "Some applications are worth more than a move. Those are split into services with APIs designed first, packaged in containers, and run on Kubernetes or a serverless platform."
      },
      {
        // TODO(vibrant): what your platform engineering work hands developers in practice (for example a developer portal or self-service environment tooling), and which of the pipeline tools listed on this page you build on by default. The site lists platform engineering with no detail, so this step describes it in general terms.
        title: "Give developers a platform to build on",
        body: "Platform engineering gives your developers shared build and release pipelines, infrastructure templates, and a standard way to create environments inside the guardrails."
      },
      {
        title: "Right-size, then hand over",
        body: "Once a workload has real usage data, we size it against that data, not the old server's specification. We hand over the platform with runbooks and FinOps guardrails for the team that runs it next."
      }
    ],
    // TODO(vibrant): confirm this list against what you hand over as a matter of course. The inventory, the wave plan and the cost reporting are drawn from your own cloud migration checklist, and the runbooks from the Cloud Platform Engineer role description. None is stated anywhere as a deliverable of this service.
    deliverables: [
      "An inventory of applications, each with its owner, dependencies, and recorded decision",
      "A landing zone written as code, with production and non-production separated",
      "A migration wave plan, with a rollback plan for each wave",
      "Build and release pipelines and infrastructure templates for your developers",
      "Tagging, budgets, and cost reporting by application and owner",
      "Runbooks for the platform your team operates"
    ],
    engagement: [
      "A 30-minute call with a senior advisor is where it starts. Have ready a rough count of your applications, where they run today, and the date or event forcing the decision.",
      // TODO(vibrant): typical length of the assessment and of a migration wave, whether the assessment is sold as a fixed-scope piece, and which pricing model applies to cloud work, if you want any of them stated. The About page lists "fixed price, T&M" as options in general; no length is on the site.
      "The work opens with assessment and design, done with your team. The landing zone build and the migration waves follow, in senior-led sprints with weekly demos and tight change control. Right-sizing and handover come last.",
      // TODO(vibrant): do cloud clients get a quarterly business review after go-live? The site states it for delivery in general, not for this service.
      "Delivery is onshore and offshore: US consultants who travel to your sites as required, and a delivery center in Hyderabad, India. Senior project leadership owns the engagement from kickoff to go-live."
    ],
    faqs: [
      {
        // TODO(vibrant): your partner status with AWS and Google Cloud, if any, and whether you resell cloud consumption or earn referral fees from any provider. Only the Microsoft partnership is on record, so it is the only one named.
        // TODO(vibrant): the site says "member of the Microsoft Partner Network". Microsoft has renamed that program since, so this answer says "Microsoft partner". Confirm the current name and level of your membership, here and on the partners page.
        q: "Which cloud will you recommend: Azure, AWS, or GCP?",
        a: "We recommend the cloud that fits your workloads, your team's skills, and the contracts you already hold. We build landing zones and run migrations on Azure, AWS, and GCP. A second provider brings a second set of skills, tools, and bills, so it needs a reason. Vibrant is a Microsoft partner, which you should know when weighing our advice."
      },
      {
        // TODO(vibrant): whether you offer near-zero-downtime cutover methods for specific workloads (for example database replication), and any maintenance-window commitment you make contractually. Neither is on record.
        q: "Will our applications be down during a cloud migration?",
        a: "Some cutovers in a cloud migration need a planned window, and we do not promise zero downtime. A cutover depends on preparation: a runbook with go or no-go checkpoints, data checked with counts and checksums before the switch, and one person per application who can call a rollback. Tell us early which systems cannot stop."
      },
      {
        // TODO(vibrant): a cost result from a past migration that you are allowed to publish, if you want this answer to cite one. The outcomes on this page say "Lower run cost via FinOps" with no figure.
        q: "How do you keep cloud spend from outrunning the business case?",
        a: "We do not promise a figure for cloud spend. During a migration you pay for two environments at once, so the plan carries a decommission date for each old one: the saving is not real until those servers are off. Long-term pricing commitments are made only once usage has settled."
      },
      {
        // TODO(vibrant): is a kaveo scan part of a cloud engagement on AWS, or licensed and scoped separately? Buyers will ask, and nothing is on record.
        q: "How is security handled while workloads move to the cloud?",
        a: "Security controls are part of the landing zone, in place before the first workload arrives: identity federated to your directory, network segmentation, encryption and public access rules set as policy, and central logging. If your accounts are on AWS, kaveo can scan them: it is the cloud security posture management product Vibrant builds, and it works with a read-only role from inside your own environment."
      },
      {
        // TODO(vibrant): how long hypercare lasts after a cloud go-live, and how a client moves from this engagement to Automation & Managed IT if they want you to run the platform.
        q: "Who runs the cloud platform after the migration?",
        a: "Either your team or ours can run the cloud platform after the migration. Go-live comes with hypercare and structured training for the people who operate it. If you would rather not run it yourselves, cloud operations and FinOps are part of our Automation & Managed IT service."
      }
    ]
  },
  "cybersecurity": {
    audience: [
      "This page is for the CISO, CIO, or IT director who has not decided what to fund first. Several things usually press at once: an audit date, a customer's security questionnaire, an insurer's renewal form, a board asking who is watching."
    ],
    problem: [
      "Security gets bought one problem at a time: an identity project, a monitoring contract, audit preparation before each deadline. Each has an owner. Nobody owns the gaps between them.",
      "So one access rule is written by the identity team, documented again for the auditor, and changed without the people watching the logs hearing about it."
    ],
    steps: [
      {
        // TODO(vibrant): what the security assessment hands over (a written gap list, a ranked plan) and how long it takes. Also what the "Free security assessment" button on this page covers, and how it differs from a paid assessment. None of this is on the site, so this step names the assessment and stops.
        title: "Assess the gaps first",
        body: "We start with a security assessment and gap analysis: how access is granted, who reads the logs, and what evidence shows controls ran."
      },
      {
        title: "Order the work by what is forcing it",
        body: "The gaps are ranked with you in working sessions, by exposure and by deadline. The ranking decides which service leads."
      },
      {
        // TODO(vibrant): when a client takes more than one of the three services, who coordinates them (one engagement lead, one team, separate teams). Nothing on the site says, so this step describes how the services relate and not who runs them.
        title: "Plan the three services as one system",
        body: "Zero trust architecture decides who can reach what. Managed detection and response watches for what access rules do not stop. Compliance readiness gathers the evidence that both ran."
      },
      {
        // TODO(vibrant): confirm that a change made under one service is passed to the people running the other two as a standing practice, and say who does it. The site says segmentation changes stay visible in SIEM and SOC tooling and that the control set is maintained; it does not describe a handoff, so this step says no more than that.
        title: "Keep the three in step",
        body: "Segmentation changes stay visible in your SIEM and SOC tooling. When an access rule changes, the control mapping that describes it has to be revisited too."
      }
    ],
    // TODO(vibrant): the form the assessment output takes (a document, a workshop readout), so the first two lines can be made specific. The last three lines apply only when that service is in scope.
    deliverables: [
      "A security assessment and gap analysis covering access, monitoring, and audit evidence",
      "An agreed order of work across the three services",
      "With zero trust architecture: a phased roadmap, each phase with an owner",
      "With managed detection and response: detection and triage around the clock",
      "With compliance readiness: a single control set mapped to each framework you carry"
    ],
    engagement: [
      "The first conversation is a 30-minute call with a senior advisor. Tell us what is forcing the decision.",
      // TODO(vibrant): typical length of the assessment and of a first phase, the pricing model if you want it described, and whether security clients get the quarterly business review the site states for delivery in general.
      "The assessment comes next, then the service that leads. Each service runs to its own scope, senior-led and accountable from kickoff."
    ],
    // TODO(vibrant): the existing copy of this page says "in minutes" (outcomes and heroTagline of the cybersecurity entry in content/site-content.ts, and components/attack-lifecycle.tsx). No response-time target is on record, so the new copy states none. Decide whether those lines stay or need a qualifier.
    // TODO(vibrant): two questions buyers of this page will ask that cannot be answered from the site: (1) does Vibrant itself hold a SOC 2 report or any other independent attestation, and (2) do the services depend on the three products shown above, or can a client take the services with other tooling. Supply the facts and each becomes a question here.
    // TODO(vibrant): a real engagement to cite on this page (client type, what was done, what changed). The page shows a proof block only when one is on record, and none is.
    faqs: [
      {
        q: "Which should we start with: zero trust, managed detection and response, or compliance readiness?",
        a: "Start with the security work that has a date on it. An audit or customer deadline points to compliance readiness. Logs nobody reads overnight point to managed detection and response. A flat network with several identity stores points to zero trust architecture. With no deadline, the gap analysis decides."
      },
      {
        // TODO(vibrant): confirm that zero trust architecture, managed detection and response, and compliance readiness can each be contracted alone, and say if any is only sold together with another. Until then this answer says only what the site shows: three services, each scoped separately.
        q: "Can we take one of the three services without the others?",
        a: "Zero trust architecture, managed detection and response, and compliance readiness are separate services, each with a scope of its own. Tell us on the first call which one you want, and we will confirm whether it can be taken without the other two."
      },
      {
        // TODO(vibrant): the SIEM, endpoint, identity and directory platforms you work on today, so this answer can name them. None are named on the security service pages today.
        q: "How do Vibrant's security services fit with what we already have in place?",
        a: "Vibrant's security services are built around what you own. Managed detection and response runs on your existing SIEM. Zero trust design starts from how your identity and network access work today. Compliance readiness maps requirements to processes your business already performs."
      },
      {
        q: "Does Vibrant perform the audit or issue a certification?",
        a: "No. Vibrant is not your auditor. A SOC 2 report comes from an independent CPA firm, and PCI DSS and CMMC have their own assessors and assessment rules. Our compliance readiness work maps your controls and gathers the evidence those assessors ask for."
      },
      {
        // TODO(vibrant): your policy on data location and access: whether US-only delivery is available on request, how access to client systems is granted and logged, and any staff screening. Also where zero trust and compliance readiness work is done; the site names Princeton and Hyderabad only for managed detection and response. Until it is on record, this answer only tells the buyer to raise it.
        q: "Is the security work done in the US or offshore?",
        a: "Vibrant delivers onshore and offshore. Headquarters are in Princeton, New Jersey, and the delivery center is in Hyderabad, India. For managed detection and response, analysts in both locations cover the watch around the clock. If a contract or regulator restricts where your data may be accessed from, tell us on the first call."
      }
    ]
  },
  "zero-trust-architecture": {
    audience: [
      "You have been asked for a zero trust plan, and the vendor proposals on your desk each claim to be one. This service is for the CISO, IT director, or infrastructure lead who has to say what gets done first and by whom.",
      "It fits when access has grown by accident: a merger left a second directory, remote users land on the whole network through a VPN, and admin rights were granted one request at a time."
    ],
    problem: [
      "On a flat internal network, being connected counts as being trusted. One stolen password reaches file shares, admin consoles, and databases its owner never used, because nothing between them asks a second question.",
      "The rules that do exist are scattered across the directory, the VPN, the firewall, and each application. A plain question, such as who can reach payroll and from which device, has no single answer."
    ],
    steps: [
      {
        // TODO(vibrant): how the mapping is carried out (interviews, configuration exports, discovery tooling) and which directory and identity platforms you deliver on. None are named on the site, so none are named here.
        title: "Map sign-ins, devices, and network paths",
        body: "The mapping covers every directory and sign-in route, the devices people work from, and which systems can reach which. Much of this lives in your administrators' heads, so they take part."
      },
      {
        // TODO(vibrant): whether your designs are mapped to NIST SP 800-207 or the CISA Zero Trust Maturity Model. The long-form copy added to the article "Zero Trust Is a Roadmap, Not a Product" (content/resource-depth.ts) names both as public references; nothing you wrote says your designs follow them, so this step is silent.
        title: "Design the target state in working sessions",
        body: "The target design is worked out with the people who will run it. It sets what each stage has to achieve before the next one starts."
      },
      {
        title: "Cut the roadmap into fundable phases",
        body: "A phase is sized to what one owner's team can carry beside its normal workload. Each names the gaps it closes, so approving it is a decision about specific risks."
      },
      {
        // TODO(vibrant): typical length of the identity phase, if you want one stated. No duration is on the site.
        title: "Deliver the identity phase first",
        body: "Identity delivery means consolidating accounts into the directory chosen as the single source, putting MFA in front of every person, and closing the sign-in routes that bypass it."
      },
      {
        title: "Move to devices, network, then applications",
        body: "Each later stage builds on the one before: device state feeds the access rules, and application-level policy relies on identity and device signals together."
      }
    ],
    // TODO(vibrant): the form the assessment and the roadmap take when handed over (a document, diagrams, a backlog in the client's own tracker), so these lines can say it.
    deliverables: [
      "A current-state assessment of identity, devices, and network access, across cloud and on-prem",
      "A target-state design for identity, devices, network, and applications",
      "A roadmap in quarterly phases, each with a named owner and a defined scope",
      "Control mapping for the access requirements in SOC 2, HIPAA, PCI DSS, and CMMC",
      "Architects who stay to deliver the phases, starting with identity"
    ],
    engagement: [
      "A zero trust engagement opens with a 30-minute call, taken by a senior advisor. Come with what you know: how many directories you run, how remote users connect, and what prompted the question.",
      // TODO(vibrant): typical length of the mapping and roadmap work, whether the roadmap can be bought alone with delivery optional, and the pricing model if you want it described. None of these is on the site.
      // TODO(vibrant): do zero trust clients get a quarterly business review, for example at the close of each quarterly phase? The site states quarterly business reviews for delivery in general, not for this service.
      "The work has two parts. Mapping, target design, and the roadmap come first. Delivery of the phases follows under the VIBRANT Method, in senior-led sprints with change control."
    ],
    // TODO(vibrant): a real engagement to cite on this page (client type, what was done, what changed). The page shows a proof block only when one is on record, and none is.
    faqs: [
      {
        q: "We already bought a zero trust product. Do we have to start over?",
        a: "You do not. A zero trust product you already own becomes one input to the roadmap. Mapping your sign-ins, devices, and network paths shows what the product can enforce and which stage it belongs to. Network access products depend on identity and device signals, so other work may come ahead of the rollout. Whether the product stays depends on what that mapping finds."
      },
      {
        q: "We already have MFA. How much of zero trust is left?",
        a: "MFA is one part of the identity stage of zero trust, not the whole of it. The first check is coverage, because MFA with gaps protects less than it appears to. MFA also does nothing about an unmanaged laptop, or a network where every server can reach every other. A map of your sign-ins, devices, and network paths shows how far along you are."
      },
      {
        // TODO(vibrant): confirm whether the named owner of a phase is always someone on the client's side, or say when a Vibrant architect holds that role. The site says each phase has an owner and does not say whose.
        q: "Who owns each phase of the roadmap, us or Vibrant?",
        a: "Each phase of the zero trust roadmap has one named owner, settled when the roadmap is written. Our architects do the design and delivery work inside a phase. Whoever owns the phase, the directory and its policies should end up with your team, because your team runs them once the phase closes."
      },
      {
        // TODO(vibrant): confirm that running a new rule in monitoring mode before enforcing it is standard on your engagements. The long-form copy added to the article "Zero Trust Is a Roadmap, Not a Product" recommends it as general practice; nothing you wrote states it.
        q: "Will zero trust changes lock people out of their work?",
        a: "Some friction is intended: under zero trust, sign-ins ask for more proof and unknown devices get less access. Some access platforms can run a new rule in a monitoring or report-only mode before it is enforced, so you can read what it would have blocked and fix that first. Use that mode where your platform has it, and write each exception down with an owner. We do not promise zero disruption."
      },
      {
        // TODO(vibrant): an example progress report from a real program (the gaps or attack paths closed in one phase), anonymized if needed, if one can be shown. None is on record, so the answer describes the measure and gives no example.
        // TODO(vibrant): whether kaveo is used inside a zero trust engagement or licensed separately, so this answer can say how a client gets the AWS attack path view. The site does not say.
        q: "How do we show the board that the program is working?",
        a: "Report a zero trust program by what an attacker can no longer do, not by what was installed. For each finished phase, that means the assessment gaps it closed and the attack paths that are gone. In AWS, Vibrant kaveo, the cloud security posture management product we build, traces paths from internet-facing resources to crown jewels. Elsewhere, the gap list is the measure."
      }
    ]
  },
  "managed-detection-response": {
    audience: [
      "This is for the CISO, IT director, or security lead whose SIEM is run by people with other jobs to do. The same people handle identity, patching, and audit requests, so alerts get read when someone has a spare hour.",
      "It fits when a customer, an auditor, or an insurer starts asking who watches the logs at night. It is not built around replacing your SIEM. We work on the one you have."
    ],
    problem: [
      "A SIEM collects whatever you send it and decides very little. Left untuned, its rules fire on routine activity: a backup job, a service account, an administrator working late. The queue fills faster than a small team can clear it, and the alert that matters looks like every one before it.",
      "The second problem shows up during an incident. Someone has to decide whether a server can come offline or an executive's account can be disabled, and that decision is often made for the first time at the worst moment, by whoever answers the phone."
    ],
    steps: [
      {
        // TODO(vibrant): does onboarding include a written review of log sources (what reports into the SIEM, what does not) that the client sees before monitoring begins? If yes, add: "You see the gaps before monitoring begins, so you know what is watched and what is not."
        // TODO(vibrant): what the first onboarding conversation covers (for example which systems report in today and which matter most to the business). Nothing on the site says, so this step does not either.
        title: "Start from the logs you already have",
        body: "Nothing is ripped out: AI Shield connects to the logs you already collect."
      },
      {
        // TODO(vibrant): typical length of the onboarding and baseline-tuning period, if you want one stated.
        title: "Tune baselines to your environment",
        body: "Behavioral baselines are tuned against your own traffic, users, and systems, so detection is measured against what is normal for your company. That takes your team's knowledge: only you can say whether an administrator working at 2 a.m. is routine."
      },
      {
        // TODO(vibrant): the containment actions analysts can carry out directly in a client's tooling (none are named on the site), and whether playbooks separate actions taken without asking from actions that need a call first.
        title: "Write the playbooks before they are needed",
        body: "The containment playbook is written with your engineers before an incident, not during one. It records the containment decisions you have agreed to in advance, so nobody is deciding in the middle of the night whether a server can come offline."
      },
      {
        // TODO(vibrant): who receives an escalation that no playbook covers (a named contact, an on-call rota), and how the watch is split between Princeton and Hyderabad.
        title: "Detect, triage, and escalate around the clock",
        body: "AI Shield behavioral analytics takes the first pass. Our analysts in Princeton and Hyderabad investigate what it flags and escalate what is real. When a threat is confirmed, the playbook you agreed to runs."
      },
      {
        // TODO(vibrant): reporting cadence (weekly, monthly) and the format of the standard report.
        title: "Report on what the evidence showed",
        body: "We report on what happened and what the evidence showed, with a record of what was done. False positives and changes in your environment go back into the detection rules and baselines."
      }
    ],
    // TODO(vibrant): add these if you hand them over as a matter of course; neither is stated on the site today: (1) a log source inventory with the gaps to close first, (2) an escalation list (who is called, in what order, for which systems).
    deliverables: [
      "Monitoring and triage around the clock by Vibrant analysts in Princeton and Hyderabad",
      "AI Shield connected to your SIEM, endpoint, identity, and cloud logs, with behavioral baselines tuned to your users and systems",
      "Detection rules written and tuned in the SIEM and endpoint tooling you own",
      "Containment playbooks written with your engineers and agreed in advance",
      "A record of what was done in each incident",
      "Reports on what happened and what the evidence showed"
    ],
    engagement: [
      "It starts with a 30-minute call with a senior advisor. Bring the basics: which SIEM and endpoint tools you run, how alerts are handled today, and what is prompting the change.",
      // TODO(vibrant): typical onboarding duration, the minimum contract term if there is one, and the pricing model (per endpoint, per log volume, flat monthly fee) if you want it described.
      "Onboarding comes first: connecting AI Shield to your log sources, tuning the baselines, and writing the playbooks with your engineers. Then the service itself: detection, triage, escalation, containment by the agreed playbook, and reporting.",
      // TODO(vibrant): do managed detection and response clients get a quarterly business review? The site states it for delivery in general and for SAP application management, not for this service.
      "Your SIEM and your systems stay yours. We watch, investigate, and act within what the playbooks allow. When your systems change, tell us, so the playbooks stay current."
    ],
    // TODO(vibrant): a real engagement to cite on this page (client type, what was monitored, what changed). The page shows a proof block only when one is on record, and none is.
    faqs: [
      {
        // TODO(vibrant): the SIEM and endpoint platforms the SOC supports today, so this answer can name them.
        // TODO(vibrant): where AI Shield runs, where client log data is processed and stored, and whether AI Shield is included in the service fee or licensed separately. Buyers will ask; nothing is on record, so the page is silent on all three.
        q: "Do we have to replace our SIEM?",
        a: "No. Managed detection and response runs on the SIEM you already own, and our engineers write and tune detection rules in the SIEM and endpoint tooling you have. On the first call, tell us which tools you run so we can confirm the fit."
      },
      {
        q: "Who is watching our environment overnight?",
        a: "Vibrant analysts. Detection and triage run around the clock across our Princeton and Hyderabad teams. AI Shield behavioral analytics handles the first pass, and an analyst investigates and decides what to escalate."
      },
      {
        // TODO(vibrant): response-time targets or SLA terms, if you commit to any contractually. None are on record, so none are stated here.
        // TODO(vibrant): other parts of the site say containment happens "in minutes" (components/header.tsx, components/home/ai-shield-band.tsx, components/attack-lifecycle.tsx, the cybersecurity service entry in content/site-content.ts). Decide whether this page should say the same or whether those lines need a qualifier.
        q: "What happens when an incident is confirmed?",
        a: "The slowest part of most incidents is waiting for permission, so we remove that wait. Containment decisions are agreed with your engineers in advance, and the playbook runs when a threat is confirmed, day or night. Anything a playbook does not cover, our analysts escalate to your team. Ask us on the first call about response targets for your environment."
      },
      {
        q: "Will managed detection and response reduce the alert noise our team deals with?",
        a: "That is the intent, and we will not promise a number. Baselines are tuned to your own users and systems, and our analysts triage alerts before anything is escalated to your engineers."
      },
      {
        q: "Does this satisfy our audit requirements for monitoring?",
        a: "It supports them. It does not satisfy them alone. The monitoring evidence we gather helps with the logging, monitoring, and incident response parts of SOC 2, HIPAA, PCI DSS, and CMMC. It does not make you compliant, and we are not your auditor. The other controls stay with you, and our compliance readiness service can help you map them and gather the evidence."
      },
      {
        // TODO(vibrant): what you offer a company that has no SIEM yet (help choosing one, a hosted option, nothing), so this answer can say.
        q: "What do we need to have in place before we start?",
        a: "A SIEM that already collects your logs, and engineers who can agree the containment playbooks with us."
      }
    ]
  },
  "compliance-readiness": {
    audience: [
      "This is for the security, IT, or engineering lead who has been handed a framework and a date. A customer wants a SOC 2 report before signing. A defense contract calls for CMMC. A healthcare customer asks how you handle patient data under HIPAA. Nobody on staff does compliance full time.",
      "It also fits a team that got through one audit by assembling everything at the last minute. One thing up front: we prepare you for the audit or assessment. We do not perform it, and we certify nothing."
    ],
    problem: [
      "A framework says what must be true and leaves much of the how to you. Teams fill that gap with a policy template, and the policies end up describing a company that does not quite exist. An auditor reads what a policy says, then asks to see that it happened.",
      "Scope is the second trap. Until someone decides which systems, teams, and data the audit covers, the work has no edge. Draw the boundary too narrow and an assessor can ask about a system you left out."
    ],
    steps: [
      {
        // TODO(vibrant): does scoping end in a written scope statement that the client signs off? If yes, say so in this step and add it to "What you get".
        title: "Settle the framework and the scope",
        body: "We start with what is being asked of you and by whom, then draw the boundary. For PCI DSS, that starts with the systems that store, process, or transmit cardholder data."
      },
      {
        title: "Assess the gaps, requirement by requirement",
        body: "We compare what the framework asks for with what you do today. Each gap is written against the requirement it comes from, and the list becomes a remediation plan."
      },
      {
        // TODO(vibrant): confirm that the control mapping you hand over names an owner and a system of record for each control. The site says controls are mapped onto processes the business already runs; owner and system are how such a mapping is normally written, not something the site states.
        title: "Give every control an owner",
        body: "For each control we record who in your company owns it, the process that carries it, and the system where its record is kept."
      },
      {
        // TODO(vibrant): is kaveo used inside compliance readiness engagements, or offered separately? The sentence below only says what the product does (content/products.ts).
        title: "Collect evidence where the work happens",
        body: "Where possible, evidence is a record your systems already produce: a ticket, a log, a completed access review. On AWS, our own cloud security posture management product, Vibrant kaveo, maps its findings onto frameworks including SOC 2 and PCI DSS: a mapping your assessor can check, not a certification."
      },
      {
        // TODO(vibrant): this step applies the Refine & Validate phase of the VIBRANT Method to readiness work. Confirm it matches what you do, and say whether you stay on during the audit to help answer the auditor's evidence requests. The site says nothing about the audit period itself.
        title: "Test the evidence before the auditor does",
        body: "An auditor asks for the record behind each control tested. Run the same test before the audit starts: whatever cannot be produced goes back on the list."
      }
    ],
    // TODO(vibrant): add these if you hand them over as a matter of course; none is stated on the site today: (1) a written scope statement, (2) an evidence index showing which record answers which requirement and where it is kept, (3) policies and procedures you write or revise.
    deliverables: [
      "A gap assessment against your target framework",
      "A remediation plan for closing the gaps before the audit",
      "One control set, each control mapped to the process behind it",
      "Evidence collection set up inside the systems that produce the records",
      "Cloud posture and monitoring evidence tied to framework controls",
      "Control documentation and reusable questionnaire answers, handed over with the work"
    ],
    engagement: [
      "Before any scoping, a senior advisor takes a 30-minute call with you. Tell us the framework you are being asked for, who is asking, any date you were given, and what exists today.",
      // TODO(vibrant): typical length of a readiness engagement for each framework, and the pricing model (fixed scope, time and materials), if you want either stated. Buyers will ask how long it takes before an audit can start; nothing is on record, so the page does not say.
      "Throughout the steps above, your control owners take part: the people who run identity, onboarding and offboarding, change management, and vendor contracts. The auditor will want to hear from them.",
      // TODO(vibrant): do you recommend or introduce audit firms and assessors? Do you offer ongoing upkeep of the control set after the audit? The existing outcome "a maintained control set" implies someone maintains it; the site does not say who.
      "Choosing the audit firm or assessor is your decision. The control set and its evidence stay with you afterward. Keeping them current is ongoing work: a new system or vendor means a control to revisit."
    ],
    // TODO(vibrant): a real engagement to cite on this page (client type, what was done, what changed). The page shows a proof block only when one is on record, and none is.
    faqs: [
      {
        q: "Does Vibrant issue our SOC 2 report or certify us?",
        a: "No. An independent CPA firm issues a SOC 2 report. Where PCI DSS or CMMC calls for an outside assessment, an assessor authorized under that program carries it out. For HIPAA, the regulator issues no certification at all. Vibrant does the preparation: scope, gap assessment, control mapping, and evidence."
      },
      {
        q: "Should our first SOC 2 be a Type 1 or a Type 2?",
        a: "Which SOC 2 report comes first depends on what the customer asking for it will accept. Type 1 covers the design of your controls at a point in time. Type 2 covers how they operated over a period, so evidence has to exist for that whole period. Ask them before the scope is set."
      },
      {
        q: "We already have a SOC 2 report. How much carries over to a second framework?",
        a: "Part of your SOC 2 work answers a second framework, and we will not put a percentage on it. Frameworks overlap in areas such as access control, logging, and incident response, and each has requirements of its own. We map your existing control set against the new framework first, so you can see what is already answered."
      },
      {
        // TODO(vibrant): are remediation (identity, logging, cloud configuration) and policy writing part of the readiness scope, or quoted as separate work? This answer cannot say which until you confirm.
        q: "Who closes the gaps the assessment finds?",
        a: "Who closes a gap depends on what the gap is. Some only you can close: a policy decision, an offboarding process, a vendor contract. Technical gaps in identity, access, cloud configuration, or monitoring can go to your engineers or to ours: Vibrant's security practice does that work too."
      },
      {
        // TODO(vibrant): state your policy on access to client data covered by CMMC or similar contract terms: whether US-only delivery is available on request, and how access is granted and logged. Until then this answer only tells the buyer to raise it.
        q: "Our defense contract limits who may access certain data. Where is the work done?",
        a: "Vibrant works from its Princeton, New Jersey headquarters and from a delivery center in Hyderabad, India. If your contract restricts access to certain data by person or by location, as defense work often does, say so on the first call. We will answer plainly whether we can meet those terms."
      }
    ]
  },
  "erp-optimization": {
    audience: [
      "This is for the finance lead, CIO, or IT director whose ERP has been live for years and costs more to run each time the budget comes around.",
      "It fits when an upgrade is overdue, or when one or two people hold the knowledge of how the system works."
    ],
    problem: [
      "An ERP that has run for years gathers weight. Customizations pile up and nobody can list them all. Reports are rebuilt in spreadsheets. Month-end close takes longer each year.",
      "The usual responses are to leave it alone or to replace everything. The first leaves the cost in place. The second puts working systems at risk along with the failing ones."
    ],
    steps: [
      {
        title: "Inventory what is running",
        body: "We list each ERP instance, version, customization, and interface, and the business capability it serves. Your team takes part, because the reasons behind old customizations are rarely written down."
      },
      {
        // TODO(vibrant): whether you use a fixed scoring sheet for the three axes (and may show a sample), or score in working sessions case by case.
        title: "Score each system: keep, fix, replace",
        body: "Each system is scored on business fit, technical health, and cost of ownership. Customizations are checked against what the current release does as standard."
      },
      {
        title: "Sequence the work in waves",
        body: "Foundations come first: integrations, data quality, environments, and governance. Then anything out of vendor support, then consolidation, then analytics and automation. Every wave ends with something in production."
      },
      {
        // TODO(vibrant): typical length of a wave and of the stabilization period, if you want either stated. The ERP modernization roadmap gives a rule of thumb of no wave longer than 9 months; confirm whether this page may say the same.
        title: "Deliver each wave, then stabilize it",
        body: "A wave may be an upgrade, a data migration, or integration work. Each is senior-led, with weekly demos, a named business owner for every workstream, and a stabilization period after go-live."
      }
    ],
    // TODO(vibrant): add these if you hand them over as a matter of course; neither is stated on the site today: (1) a customization register showing what was retired, replaced with standard, or kept, (2) a written business case to go with the roadmap.
    deliverables: [
      "An inventory of your ERP estate",
      "A cost baseline for the ERP as it runs today",
      "A keep, fix, or replace map with the scoring behind it",
      "A roadmap sequenced in waves",
      "Upgrades, data migrations, and integrations, delivered in waves",
      "Managed support after go-live"
    ],
    engagement: [
      "Start with 30 minutes on a call with a senior advisor. Tell us which ERPs you run, on which versions, who supports them today, and what has raised the question now.",
      // TODO(vibrant): whether the assessment is sold on its own, how long it takes, and how it is priced. The article "Five Signs Your ERP Is Costing More Than It Should" speaks of a two-week assessment; confirm before this page repeats it.
      // TODO(vibrant): support hours and any response-time terms for managed ERP support. The page lists 24×7 monitoring and production support for JD Edwards, PeopleSoft, and SAP; nothing says what is committed contractually.
      "Modernization work opens with the assessment, steps one and two above. Waves are then delivered by onshore and offshore teams under senior project leadership. Quarterly business reviews and senior advisor access are part of our delivery model."
    ],
    faqs: [
      {
        q: "Should we upgrade the ERP we have or replace it?",
        a: "Whether to upgrade or replace an ERP is decided one system at a time, on what the assessment shows. Many problems that look like a platform problem can be fixed without replacing anything: an overdue upgrade, a pass through the customizations, or support from people who know the product."
      },
      {
        // TODO(vibrant): which certifications the ERP practitioners hold. The page says "Our certified practitioners" and names none, so this answer names none either.
        // TODO(vibrant): whether Vibrant has a partner status with Workday. The partners page lists Oracle, Microsoft, and Wrike; Workday buyers will ask.
        q: "Will you push us to migrate off JD Edwards or PeopleSoft?",
        a: "We do not push a migration when JD Edwards or PeopleSoft still fits the business. Staying on either platform is a valid result of an ERP assessment. Vibrant is an Oracle Partner, and the practice covers JD Edwards CNC administration and PeopleSoft upgrades and patches. Improving a system you keep is core work for us."
      },
      {
        // TODO(vibrant): a real rescue to cite (platform, what had gone wrong, what was done), and which platforms you have rescued programs on. The page names SAP and Dynamics under "Best fit" and no other platform, so the answer names only those two. Also say how you run a rescue (what is done first), so the answer can describe it.
        q: "Can you take over an ERP program that has stalled?",
        a: "Yes. Stalled SAP and Dynamics 365 programs are work we take on. Common reasons an ERP program stalls are scope that kept growing, data that was never cleaned, testing that was cut short, and decisions nobody owned. Tell us on the first call which of these you recognize."
      },
      {
        // TODO(vibrant): the article "Five Signs Your ERP Is Costing More Than It Should" says this kind of work routinely cuts ERP run costs by 20 to 30 percent. If you stand behind that figure and can say what it is based on, this answer can cite it; until then it does not.
        q: "How will we know the work paid off?",
        a: "ERP modernization is judged against a baseline taken before the work starts: run cost per user, days to close the books, interface count, and how often integrations fail. The same measures are read again after each wave. We do not promise a savings figure."
      },
      {
        // TODO(vibrant): what your ERP assessment needs from the client (documents, system access, people's time). The site says what the assessment produces and, in one article, that it takes two weeks; it does not say what the client supplies. The list in this answer is inferred from the outputs.
        q: "What information does the ERP assessment need from us?",
        a: "An ERP assessment builds an inventory and a cost baseline, so it helps to have your license and support contracts, a list of instances and versions, any interface documentation, and the names of the people who know the customizations. Gaps are normal. Finding what is undocumented is part of the inventory, so start as you are."
      }
    ]
  },
  "ai-digital-experience": {
    audience: [
      "This is for the head of digital, marketing, customer service, or IT who owns a website or portal and hears the complaints about it. Customers call to ask what the site should have told them. Staff keep their own copies of documents because search cannot find the current one.",
      "It fits when a redesign or platform replacement is already planned and the new build should do more than look newer."
    ],
    problem: [
      "Many sites mirror the company's org chart. A visitor has to guess which department owns the answer before looking for it, and keyword search returns pages to read, not the answer.",
      "Behind the site, each page is written, tagged, translated, and checked by hand, so content falls behind the business. A chatbot added on top of stale content repeats what is stale."
    ],
    steps: [
      {
        // TODO(vibrant): what discovery reviews as a matter of course on a website or portal project (for example site search logs, support tickets, analytics), so this step can name the inputs.
        title: "Start with what people come to do",
        body: "Discovery sessions map what customers, employees, and partners come to the site to do and where they give up. How success is measured is agreed before anything is designed."
      },
      {
        // TODO(vibrant): confirm that a content audit (out-of-date, duplicate, and missing pages) is a standard part of these projects. The site lists content management capabilities, not an audit, so this step is written from general practice.
        title: "Put the content in order early",
        body: "Out-of-date and duplicate pages have to be cleared before search and an assistant are pointed at them, and that needs content owners on your side. Automatic tagging labels new content as it is published."
      },
      {
        title: "Ground search and conversation in your content",
        body: "Enterprise AI search and the conversational interface retrieve from your own pages and documents, so an answer can point to its source. You set what an assistant may answer and when it hands over to a person."
      },
      {
        title: "Connect the portal to your systems",
        body: "A portal earns its place when it shows a person their own account, order, or case. We integrate it with the enterprise systems that hold that data, and each visitor sees only what their sign-in allows."
      },
      {
        title: "Build in sprints and test with users",
        body: "The build runs in sprints, with a demo every week. Testing with users on phones, tablets, and desktops comes before launch."
      },
      {
        title: "Measure after launch and adjust",
        body: "Personalization and recommendations need real visits to learn from, so they are tuned after launch. Behavior analytics show which searches fail and which tasks people abandon, and the content is adjusted from that."
      }
    ],
    // TODO(vibrant): what is handed over at launch as a matter of course (source code and repository ownership, documentation, administrator training), and whether hosting is yours or the client's. Also say whether every project includes all six lines below or scope is chosen per project. None of it is stated on the site today.
    deliverables: [
      "A website or portal built for phone, tablet, and desktop",
      "Enterprise AI search across your site and document content",
      "A conversational interface that answers from that content",
      "Content management with automatic tagging, translation, AI proofreading, and brand consistency checks",
      "Integrations between the portal and the enterprise systems behind it",
      "Personalization and recommendations, with behavior analytics to judge them by"
    ],
    engagement: [
      "It begins with a 30-minute call with a senior advisor. Tell us about the site or portal you have, what people complain about, and the systems a new one would need to reach.",
      // TODO(vibrant): typical length of a website or portal build, the pricing model, and whether projects are fixed scope, if you want any of them described.
      "Discovery and design come first, done with your team in working sessions. Build, testing, and launch follow, with training for the people who publish content.",
      // TODO(vibrant): what managed support covers for a website or portal after launch (for example hosting, monitoring, content operations, search tuning), and whether these clients get a quarterly business review. The site states both for delivery in general, not for this service.
      "Senior people lead the work, and delivery is both onshore and offshore. Your team supplies the content owners, access to the systems behind the portal, and the final say on how the brand sounds. Managed support is available after go-live."
    ],
    // TODO(vibrant): public sector and education buyers will ask which accessibility standard you build and test to, and how that is checked. Supply the answer and it becomes a sixth question. Nothing is claimed about accessibility on this page.
    // TODO(vibrant): a real engagement to cite on this page (client type, what was done, what changed). The page shows a proof block only when one is on record, and none is.
    faqs: [
      {
        // TODO(vibrant): the content management systems and portal or commerce platforms you build on or integrate with. The page lists frameworks and languages only, so this answer names no CMS.
        q: "Do we have to rebuild the whole site to get AI search or a portal?",
        a: "A full rebuild is not always needed. AI search, a conversational interface, or a customer portal can sit beside an existing site when its content can be read and the systems behind it reached. A rebuild makes sense when the current platform blocks that."
      },
      {
        // TODO(vibrant): how you evaluate an assistant before launch (the test questions, who signs off, what is monitored afterward), so this answer can describe your own practice. The site says only that testing and user validation come before go-live.
        q: "How do you keep the assistant from giving customers wrong answers?",
        a: "Nobody can rule out wrong answers from an AI assistant, and we do not claim to. The conversational interface answers from your own content, within the topics you approve, and is tested before launch. Topics where a wrong answer is costly should stay with a person."
      },
      {
        q: "What customer data does personalization use?",
        a: "Personalization uses behavior on your own site and data from the systems you choose to connect, such as account or order history. What is collected, how long it is kept, and what consent visitors give are decisions for you and your counsel. We build to those decisions."
      },
      {
        q: "Does AI-written content go live without a person reviewing it?",
        a: "AI-written content goes live without review only if you choose that. Drafting, translation, and proofreading are steps in your publishing workflow, and you decide where a person approves. Our advice: a person approves AI-drafted and AI-translated pages before they are published. Automatic tagging carries less risk and can run unattended."
      },
      {
        // TODO(vibrant): the CRM, commerce, and service desk platforms you have connected portals to, so this answer can name them. The Automation & Managed IT page lists Salesforce, Microsoft Dynamics, ServiceNow, Workday, Microsoft 365, SharePoint and payment gateways under enterprise application integration, but nothing on the site says a portal was connected to any of them.
        q: "Can the portal show data from our ERP?",
        a: "A portal can be connected to the ERP behind it: Vibrant's enterprise applications practice does integration work across SAP, Oracle, PeopleSoft, and JD Edwards EnterpriseOne. How much the portal shows depends on what the ERP exposes, and on whether data is read live or copied on a schedule."
      }
    ]
  },
  "data-analytics": {
    audience: [
      "This is for the CFO, COO, or head of data whose monthly figures are assembled by hand. Finance exports from the ERP, sales exports from its own system, and someone reconciles the two in a spreadsheet before each meeting.",
      "It fits when two departments bring different figures for the same measure, or when an old warehouse or reporting tool is due for replacement."
    ],
    problem: [
      "Figures that disagree are rarely caused by a missing tool. Revenue, margin, or active customer means one thing in finance and another in sales, and each report applies its own rules. A new dashboard on top repeats the disagreement with better charts.",
      "The second cause is that nobody owns the data. A wrong figure is patched in the report, not at the source, so the same error comes back next month."
    ],
    steps: [
      {
        // TODO(vibrant): what the strategy work produces in writing (a KPI catalog, a roadmap), and whether it can be bought alone before a platform build. Nothing on the site says.
        title: "Agree what the numbers mean",
        body: "We go through each measure with the people who report it and the people who read it. Each gets a written definition, a source system, and an owner. Disagreements are settled here, not in a dashboard review."
      },
      {
        title: "Check the data at its source",
        body: "We trace each measure to the systems that feed it and test what is there: duplicates, gaps, and records that do not match. Problems go back to the owner of the source system to be fixed there."
      },
      {
        // TODO(vibrant): the ingestion and transformation tools you use, and whether the platform is always built in the client's own cloud account. Neither is on the site.
        title: "Build the platform and the pipelines",
        body: "We bring the data onto one platform, with pipelines that load it on a schedule and quality tests that run on each load. A legacy warehouse moves across in stages, one subject area at a time."
      },
      {
        // TODO(vibrant): the catalog or lineage tool you use, if you want one named. None is on the site.
        title: "Set access rules and record lineage",
        body: "Access is set by role before the first report is published: who sees payroll or customer detail, and who sees only totals. Lineage is recorded, so any figure can be traced to its source."
      },
      {
        title: "Build the reports on one shared model",
        body: "Dashboards in Power BI, Tableau, or Oracle BI are built on one shared model, so every report calculates a measure the same way. We start with the few reports leadership decides from and test them with those users."
      },
      {
        title: "Hand the model to your analysts",
        body: "Self-service works when analysts know which datasets are governed and what each field means. We document the model and train your analysts to build their own reports on it."
      }
    ],
    // TODO(vibrant): confirm this list against what you hand over as a matter of course. The quality tests and the lineage come from the Data Engineer role description, the rest from the capabilities on this page. None is stated anywhere as a deliverable of this service.
    deliverables: [
      "A written definition, source, and owner for each reported measure",
      "Scheduled pipelines and data quality tests",
      "Role-based access rules for sensitive data",
      "Dashboards for leadership, built on one shared model",
      "Lineage from each reported figure back to its source",
      "Model documentation and training for your analysts"
    ],
    engagement: [
      "Every data engagement begins the same way: a 30-minute call with a senior advisor. For that call, have three things to hand: the reports you rely on, the systems they draw from, and the number people argue about most.",
      // TODO(vibrant): typical length of each phase, and which pricing model applies to data work, if you want either stated. The About page lists "fixed price, T&M" as options in general; no length is on the site.
      "The work runs in order: definitions and data checks, the platform and pipelines, the reporting layer, and training. The build runs in senior-led sprints with a demo every week, so you see working reports as they are built.",
      // TODO(vibrant): what support data clients get after go-live (a quarterly business review, a managed service for the pipelines). The site states quarterly business reviews for delivery in general, not for this service.
      "Your side of it is specific: a business owner for each measure, and time from the people who know the source systems."
    ],
    faqs: [
      {
        // TODO(vibrant): the existing warehouses you will build reporting on without a migration, so this answer can name them. Beyond Snowflake and Databricks, this page lists only SQL Server, PostgreSQL and MongoDB.
        q: "Do we have to move to Snowflake or Databricks?",
        a: "A move to Snowflake or Databricks is not always needed. We build new data platforms on both, and we also work with SQL Server, PostgreSQL, and MongoDB. If the warehouse you have can carry the reporting you need, the work is definitions, data quality, and the reporting layer."
      },
      {
        // TODO(vibrant): whether you build in BI tools other than these three (for example Qlik or Looker). This answer names only the three on this page.
        q: "Which BI tool should we use: Power BI, Tableau, or Oracle BI?",
        a: "The BI tool to use is usually the one you already own and your analysts already know. We build in Power BI, Tableau, and Oracle BI, and the choice matters less than the model underneath. If you hold more than one, we ask who uses each before suggesting you consolidate. Vibrant is a Microsoft partner and an Oracle partner, which you should know when weighing our advice."
      },
      {
        // TODO(vibrant): your policy on client data during a data engagement: where it is processed and stored, whether US-only delivery is available on request, and how access to production data is granted and logged. Until then this answer only tells the buyer to raise it.
        q: "Who can see our data during the project, and from where?",
        a: "A data project means engineers reading your data to test it, so agree early who has access and from where. Vibrant delivers onshore and offshore: US consultants, and a delivery center in Hyderabad, India. When a contract or regulator restricts where your data is accessed from, or by whom, say so before scoping. We will tell you whether we can meet the restriction."
      },
      {
        // TODO(vibrant): confirm that you take a single department or subject area as a first engagement, and whether there is a minimum engagement size. The site mentions pilots in general, not for data work.
        q: "Can we start with one department before the whole company?",
        a: "Starting with one department is usually the better way to begin. One subject area, such as finance or sales, is small enough to finish, and it tests the definitions, the pipelines, and the access rules. What needs company-wide agreement early is any measure that more than one department reports. Ask on the first call how a first engagement would be scoped."
      },
      {
        // TODO(vibrant): the tools you build predictive models in, and a forecasting engagement you are allowed to describe. This page lists predictive analytics and sales forecasting with no detail.
        q: "Can you build forecasts and predictive models on our data?",
        a: "Yes, once the reporting underneath is reliable. Predictive analytics and sales forecasting are part of our data and analytics work, and a forecast is only as good as the history it learns from. We check the history first and say so if it cannot support a forecast yet."
      }
    ]
  },
  "managed-it": {
    audience: [
      "This is for the IT director or CIO whose small team runs everything: the ERP, the cloud accounts, the databases, the laptops, and the help desk. It is also for the operations or finance lead who keeps hearing that one more hire would fix it.",
      "It fits when the business has started to run outside office hours, when a project team has left after go-live and nobody inherited the system, or when the administrator who knew how everything fits together has given notice."
    ],
    problem: [
      "Operations work arrives as interruptions and project work does not. When the same people do both, the ticket wins. The upgrade moves to next quarter, the backup restore never gets tested, and the cloud bill goes unread.",
      "The other problem is knowledge that lives in one head. One person knows how the nightly jobs fit together, which integration fails at month-end, and who to call at the vendor. None of it is written down, and it matters on the day that person is out."
    ],
    steps: [
      {
        // TODO(vibrant): is there a minimum scope, and can a single service (for example the service desk alone) be contracted? Is the split of responsibilities written into a document the client signs? Nothing on the site says.
        title: "Agree what we run and what you keep",
        body: "We list what is in scope: applications, cloud accounts, databases, end-user support, security monitoring. For each one we agree who operates it, who approves a change, and who is told when it fails."
      },
      {
        // TODO(vibrant): typical length of the handover period, whether it includes a parallel run with the outgoing team, and whether Vibrant writes runbooks as a standard deliverable. This step describes a handover in general terms; confirm it matches what you do.
        title: "Learn your systems before taking them over",
        body: "Our engineers go through each system in scope with the people who run it today. They read the documentation that exists and write down what was only known by heart."
      },
      {
        // TODO(vibrant): which ticketing tool the service desk runs on (yours or Vibrant's), how users reach it (portal, email, phone), and whether system alerts and user requests are handled in the same queue.
        title: "Sort and route every request",
        body: "Requests and incidents from your users come to the service desk. AI ticket classification sorts and routes them, so an issue reaches someone who can resolve it instead of waiting to be read."
      },
      {
        // TODO(vibrant): how escalation is structured (support tiers, who the senior escalation contact is) and any response targets you commit to. The only figure on the site is in the VIBRANT Method white paper ("Escalations reach a Vibrant principal within one business day"), stated for engagements in general; nothing is on record for this service, so none are stated. Also confirm that senior escalation is on call 24×7; today that is stated only in a teaser line for this service that no page prints.
        title: "Escalate what the desk cannot resolve",
        body: "What the service desk cannot resolve goes to senior escalation. Changes to your systems go through the approvals agreed at the start."
      },
      {
        // TODO(vibrant): what a quarterly business review for a managed IT client covers and who attends. The site states the reviews, not their agenda.
        title: "Review the service and remove repeat work",
        body: "A ticket that keeps coming back is a fault to fix, not a workload to staff. Our delivery method pairs managed support with quarterly business reviews and continuous improvement. Recurring issues are the first candidates: fix them at the source, or automate the manual work around them."
      }
    ],
    // TODO(vibrant): add these if you hand them over as a matter of course; none is stated on the site today: (1) a written scope and responsibility split, (2) runbooks for the systems in scope, (3) a regular service report (what it contains and how often it is sent).
    deliverables: [
      "24×7 support for the applications, cloud accounts, and databases in scope",
      "A service desk for your users' requests and incidents",
      "A senior escalation path for incidents the desk cannot clear",
      "Cloud operations and FinOps for the accounts in scope",
      "Security monitoring from our managed SOC",
      "Workflow automation for repeat work such as invoices, approvals, and onboarding",
      // TODO(vibrant): confirm that managed IT clients get quarterly business reviews and senior advisor access. The site states both for delivery in general (deliverySteps) and lists the reviews beside managed support in the VIBRANT Method; this service's own entry does not mention them.
      "Quarterly business reviews and senior advisor access"
    ],
    engagement: [
      "First comes a 30-minute call with a senior advisor. It helps to have a list of what your team runs today, the hours your business needs covered, and the work that keeps getting postponed.",
      // TODO(vibrant): typical handover duration, the minimum contract term if there is one, and the pricing model (per user, per system, flat monthly fee) if you want it described. The page promises predictable operating costs without saying how they are set.
      "After that comes scoping, then a handover period, then the service itself: requests, incidents, changes, and monitoring, day to day.",
      // TODO(vibrant): how administrative access to a client's systems is granted, logged, and removed, and what happens at the end of a contract (return of documentation and access, notice period). Buyers ask before signing; nothing is on record.
      "You keep the decisions: priorities, budget, and the choice of vendors. We operate inside them. Tell us when a system, a vendor, or your business calendar changes, so coverage changes with it."
    ],
    faqs: [
      {
        q: "Does managed IT replace our internal IT team?",
        a: "No. Managed IT from Vibrant is built for lean IT teams that want to keep their own people on the work that grows the business, not for removing them. We take on the operational load you put in scope. If what you need is a specific skill inside your own team, staff augmentation is part of the same service."
      },
      {
        // TODO(vibrant): how the support day is split between Princeton and Hyderabad, and response targets or SLA terms if you commit to any. Buyers will ask for both; neither is on record, so neither is stated.
        q: "Where are the engineers who support us, and what hours do they cover?",
        a: "Managed IT support runs 24×7. The work is done from Princeton, New Jersey, where Vibrant is headquartered, and from our delivery center in Hyderabad, India. When work has to happen on site, our consultants across the US travel to client sites as required."
      },
      {
        // TODO(vibrant): the full list of applications you take under managed support today, and what you do when a client runs one you have not supported before.
        q: "Which business applications can you support?",
        a: "Managed support is part of Vibrant's ERP practice, which covers SAP, JD Edwards, PeopleSoft, Oracle E-Business Suite, Workday, and Microsoft Dynamics 365. Our integration work also covers Salesforce, ServiceNow, Microsoft 365, and SharePoint. If you run a custom or less common application, name it on the first call. If we do not have the depth to run it, we will say so."
      },
      {
        q: "What does the automation part of the service cover?",
        a: "Automation in Vibrant's managed IT service covers two kinds of work. Inside the service desk, AI classifies and routes tickets. In the business, it covers intelligent document processing with OCR, invoice automation, approval workflows, and HR onboarding. Which process to automate first depends on its volume and how many exceptions it throws. We will not promise a figure for hours saved."
      },
      {
        // TODO(vibrant): how much notice you need to extend coverage, and how extended coverage is charged.
        q: "Can coverage increase for our busy season?",
        a: "Yes. Managed IT coverage can be extended for the weeks when your volume peaks, such as a retail season or a college enrollment period, and scaled back afterward. Set that up ahead of the peak, not during it: bring your calendar to the first call."
      }
    ]
  },
  "sap-solutions": {
    audience: [
      "This is for the SAP program owner, CIO, or IT director with a decision to make: move ECC to S/4HANA, steady an S/4HANA system that has not settled since go-live, or change who supports production.",
      "It also fits the supply chain lead whose warehouse, transport, or planning changes cannot wait behind a migration."
    ],
    problem: [
      "SAP work is often bought in pieces. One firm implements, another supports, a third builds the interfaces. Custom code written to hit a go-live date becomes the support team's problem, then the next upgrade's cost.",
      "SAP has set the end of 2027 as the end of mainstream maintenance for ECC 6.0 on its later enhancement packages, which puts a date on the S/4HANA decision. Choosing how to move takes facts that are rarely at hand: how much custom code is still used, how clean the data is, and how many interfaces depend on the old system."
    ],
    steps: [
      {
        // TODO(vibrant): typical length of the assessment, if you want one stated. The S/4HANA migration guide gives 4 to 8 weeks for its Discover phase; confirm whether this page may say the same.
        // TODO(vibrant): whether the assessment is offered as a piece of work of its own, before any commitment to a migration.
        title: "Assess the system you have",
        body: "We start with custom code analysis, data profiling, and the interface list. On ECC, that work feeds the S/4HANA readiness evaluation."
      },
      {
        title: "Decide the migration path on evidence",
        body: "The path is chosen after the analysis, because what the custom code shows changes the answer. Your leadership makes the call with the trade-offs in front of them."
      },
      {
        title: "Design in workshops, build in sprints",
        body: "Blueprint and design workshops set the target processes with the people who run them. The build runs in sprints, senior-led, with weekly demos and change control."
      },
      {
        // TODO(vibrant): confirm that this gate is applied to change requests on every SAP program you run, and who decides at it (for example a solution architect or a design authority). The clean core article recommends the gate; the service page does not state it as your practice.
        title: "Hold the line on the core",
        body: "A change request is met with standard configuration where that works, then with an extension built on released APIs. A change to the core comes last."
      },
      {
        // TODO(vibrant): how many conversion rehearsals you plan as standard. The migration guide argues for three; this step says "more than once" until you confirm.
        // TODO(vibrant): who staffs hypercare (the build team or the support team), whether it is on site, and how long it lasts. The migration guide says on-site support for 4 to 8 weeks; the existing copy of this page gives no figure.
        title: "Clean the data, rehearse the cutover, stabilize",
        body: "Data cleansing is a business task, so your data owners decide what is kept and corrected. The cutover is rehearsed more than once before go-live, and hypercare follows."
      }
    ],
    // TODO(vibrant): add these if you hand them over as a matter of course; none is stated on the site today: (1) a written cutover plan with go or no-go criteria, (2) a custom code inventory the client keeps, (3) a run book for whoever supports the system after hypercare.
    deliverables: [
      "An S/4HANA readiness evaluation covering custom code, data, and interfaces",
      "A clean core assessment of your custom code and enhancements",
      "An implementation roadmap with the migration path and sequence",
      "A blueprint agreed in design workshops",
      "A testing strategy, carried out before go-live",
      "Documentation and handover for custom development"
    ],
    engagement: [
      "The first step is a call, thirty minutes with a senior advisor. Bring what you know: your SAP release, how much custom code you carry, and what is driving the timing.",
      // TODO(vibrant): typical program length for each migration path, the commercial model (fixed price, time and materials), and how the work is split between onshore and offshore on an SAP program. None is on record, so none is stated.
      // TODO(vibrant): support hours and any response-time terms for application management. The page lists "24×7 SAP monitoring & alerting" under AMS; nothing says what is committed contractually.
      "A migration runs in the order above, from assessment to hypercare. Other engagements start with application management, a supply chain rollout, or a clean core assessment ahead of an upgrade. Application management runs as an ongoing service with quarterly business reviews."
    ],
    faqs: [
      {
        q: "Should we go greenfield, brownfield, or selective data transition?",
        a: "The S/4HANA migration path depends on how much of the current system is worth keeping, which the assessment shows. Brownfield, a system conversion, keeps configuration, custom code, and history. Greenfield is a new implementation, suited to a system carrying years of workarounds. Selective data transition moves chosen data and configuration into a new system, often for mergers and carve-outs."
      },
      {
        q: "What happens to the custom code we already have?",
        a: "Existing custom code is analyzed before anything is migrated. Some is no longer used and can be retired. Some is now covered by standard SAP and can be replaced. The rest is remediated to run on S/4HANA, or rebuilt as an extension on released APIs."
      },
      {
        q: "Can supply chain work start before the S/4HANA migration?",
        a: "Supply chain work can start first, though the order matters. EWM and TM can run inside S/4HANA or as separate systems connected to your ERP, and IBP is a cloud product that connects to ECC or S/4HANA. Work built against ECC may need rework at migration."
      },
      {
        q: "Who from our business has to be involved?",
        a: "An S/4HANA program needs a named business owner for each workstream, process owners in the design workshops, key users for acceptance testing, and one person with authority to make the go or no-go call at cutover. Programs struggle when these roles are left to IT."
      },
      {
        // TODO(vibrant): whether Vibrant is an SAP partner, and which SAP certifications the consultants hold. The partners page lists Oracle, Microsoft, and Wrike, not SAP; a trust badge says "SAP · Oracle certified practice". Buyers ask both questions before signing, and until you confirm the facts this page answers neither.
        // TODO(vibrant): the roles on a typical SAP team (for example functional leads, Basis) and who would be assigned to a client program. The team page names a Principal SAP Solution Architect with more than 15 years of SAP delivery, and the partners page gives 15+ years for Oracle practitioners; nothing gives a figure for the SAP team as a whole. Confirm whether this answer may name the Principal SAP Solution Architect and that role's part in a client program.
        q: "Who will actually work on our SAP system?",
        a: "Senior project leadership is accountable for the SAP engagement from kickoff to go-live. Consultants in the US come to your sites as required, and offshore work runs from our delivery center in Hyderabad, India. Ask on the first call who would be assigned to your program."
      }
    ]
  }
};

export const getServiceDepth = (slug: string): ServiceDepth | undefined => serviceDepth[slug];
