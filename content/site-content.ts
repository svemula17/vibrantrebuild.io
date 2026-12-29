export type NavigationItem = { href: string; label: string };

export type ServiceCard = {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  /** SERP copy (≤160 chars, sentence form), falls back to summary */
  metaDescription?: string;
  /** <title> only (≤49 chars; the layout appends " | Vibrant Inc"). Written for
      search intent, so it can differ from the on-page title. Falls back to title. */
  seoTitle?: string;
  longDescription: string;
  iconPath: string;
  metaTags: string[];
  outcomes: string[];
  capabilities: string[];
  /** Labeled sub-practices, used where one service absorbs several (SAP, ERP) */
  capabilityGroups?: { label: string; items: string[] }[];
  bestFit: string;
  category?: string;
  featured?: boolean; // shows in homepage carousel
  hideFromGrid?: boolean; // carousel-only entries hidden from services grid
  carouselOrder?: number; // hero slide position (lower = earlier); unset featured cards sort last
  heroTagline?: string; // ONE short line on the hero slide (minimal hero); falls back to summary
  heroTeaser?: string; // longer copy, kept for reuse on detail surfaces, not rendered in the hero
  heroHighlights?: string[]; // proof chips, kept in data, no longer rendered in the hero
};

export type ContactDetail = { label: string; value: string };

/* Company age, derived rather than written down. It was previously hardcoded in
   ~15 places and baked into assets/anniversary.png, which is how the site came
   to claim 27 and 25 at the same time. Evaluated at build time (static export),
   same as the footer copyright year. */
export const foundedYear = 2000;
export const yearsInBusiness = new Date().getFullYear() - foundedYear;

export const siteSettings = {
  brandName: "Vibrant Inc",
  tagline: "Optimizing your efficiency. Strengthening your bottom line.",
  siteUrl: "https://vibrantinc.com",
  // ~60 chars so search results don't truncate; the full positioning
  // statement lives in the homepage H1 (hero-slider).
  // Leads with cloud and AI security: buyers were filing the products under
  // general "cyber", and what they secure is the cloud, the integrations
  // between services, and AI agents. "Products" is in the title because the
  // three products are what a searcher is looking for; "cybersecurity
  // products" is the phrase they type, so the description opens with it.
  // ERP and data keep their keywords in the description rather than the
  // title, which has room for two ideas, not five.
  defaultTitle: "Cloud & AI Security Products and IT Services | Vibrant Inc",
  defaultDescription:
    "Cybersecurity products for cloud and AI (Aegis, kaveo, Vectasec), plus cybersecurity, AI, cloud, ERP and data services. Vibrant Inc, founder-led since 2000.",
  careersUrl: "/careers",
  phonePrimary: "609-945-2244",
  phoneSecondary: "609-945-0442",
  email: "info@vibrantinc.com",
  emailCareers: "careers@vibrantinc.com",
  emailPartnerships: "partnerships@vibrantinc.com",
  emailCommunity: "community@vibrantinc.com",
  address: "5 Independence Way, Suite 300, Princeton, NJ 08540",
  addressShort: "Princeton, New Jersey",
  social: {
    facebook: "https://www.facebook.com/VibrantIncNJ/",
    twitter: "https://x.com/VibrantInc",
    linkedin: "https://www.linkedin.com/company/vibrantinc/"
  },
  /* Contact-form backend. Paste ONE key to activate that provider; leave both
     empty to fall back to FormSubmit.co (which needs its one-time activation
     email clicked at info@vibrantinc.com before submissions arrive).
     - formspreeId: create a free form at formspree.io with info@vibrantinc.com,
       copy the id from the endpoint URL (formspree.io/f/<id>). 50/mo free,
       dashboard keeps every submission even if an email goes missing.
     - web3formsKey: get a free access key at web3forms.com (no account).
       250/mo free, email-only delivery. */
  forms: {
    formspreeId: "",
    web3formsKey: ""
  },
  /* Google Appointment Schedule booking page. Paste the public booking link
     here and the contact page shows an inline scheduler above the callback
     form; leave it empty and only the callback form renders.
     To get the link: Google Calendar (on the Workspace account) > Create >
     Appointment schedule > set availability/duration > Share > "Book now"
     > copy the booking page link. Looks like:
     https://calendar.google.com/calendar/appointments/schedules/AcZssZ... */
  bookingUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1e9wWRRs5t4Kyn4EqPY6uiysLLfrhBw-fJnm55NkB_rsPgu4Jud4fOaOCBA4CB0-zphyEGwibN"
};

/* Vibrant's own profiles on other sites. This list is the Organization's
   `sameAs` in the structured data, which is how search engines and AI
   assistants connect those profiles to this site. Add a URL only for a page
   that is Vibrant's own and is live; a guessed or third-party URL here
   misattributes someone else's profile to the company.

   TODO(vibrant): confirm https://clutch.co/profile/vibrant-0 is Vibrant's
   own claimed Clutch profile (it was supplied by the SEO audit, not checked
   against the account).
   TODO(vibrant): add the Crunchbase company page URL, if there is one.
   TODO(vibrant): add the G2 seller or product page URL, if there is one.
   TODO(vibrant): add the YouTube channel URL, if there is one.
   TODO(vibrant): add the GitHub organization URL, if there is one.
   TODO(vibrant): add the Google Business Profile link (Share > copy link on
   the profile) for the Princeton office. */
export const organizationProfiles: string[] = [
  siteSettings.social.linkedin,
  siteSettings.social.twitter,
  siteSettings.social.facebook,
  "https://clutch.co/profile/vibrant-0"
].filter(Boolean);

export type Office = {
  id: "us" | "india";
  label: string;
  company: string;
  addressLines: string[];
  phone?: string;
  mapsQuery: string;
  photoAlt: string;
};

export const offices: Office[] = [
  {
    id: "us",
    label: "Princeton, New Jersey. Headquarters",
    company: "Vibrant Inc",
    addressLines: ["5 Independence Way, Suite 300", "Princeton, NJ 08540", "United States"],
    phone: "609-945-2244",
    mapsQuery: "5 Independence Way, Suite 300, Princeton, NJ 08540",
    photoAlt: "Vibrant Inc headquarters at 5 Independence Way, Princeton, New Jersey"
  },
  {
    id: "india",
    label: "Hyderabad, India. Delivery Center",
    company: "PYS IT Services Private Limited",
    addressLines: [
      "Door No 1-60/8/A & B, 3rd Floor, KNR Square",
      "Opp. 'The Platina', Gachibowli, Kondapur",
      "Hyderabad 500032, India"
    ],
    mapsQuery: "KNR Square, Gachibowli, Kondapur, Hyderabad 500032",
    photoAlt: "Vibrant delivery center at KNR Square, Gachibowli, Hyderabad"
  }
];

export type Leader = {
  id: string;
  name?: string; // unset = unnamed role card (practice-led)
  role: string;
  bio: string[];
  expertise: string[];
  credentials?: string[];
  initials?: string;
  hasPhoto?: boolean;
  featured?: boolean; // founder gets the wide two-column treatment
  linkedin?: string; // public profile URL, renders a "Connect on LinkedIn" button
  calendly?: string; // booking URL, renders a "Book a meeting" button once set
};

/** The fragment a leader's card answers to on the team page, from the name:
    "/team/#suresh-reddy". Bylines and structured data link to it. */
export const leaderAnchor = (leader: Leader) =>
  (leader.name ?? leader.id).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const getLeaderById = (id?: string) => (id ? leadership.find((l) => l.id === id) : undefined);

export const leadership: Leader[] = [
  {
    id: "suresh-reddy",
    name: "Suresh Reddy",
    role: "Founder & President",
    featured: true,
    hasPhoto: true,
    initials: "SR",
    credentials: ["ITIL Foundation Certified"],
    linkedin: "https://www.linkedin.com/in/sureshpreddy/",
    calendly: siteSettings.bookingUrl, // reuses the general "Book a call" schedule; set a per-person URL here to override
    bio: [
      "With more than 27 years leading enterprise technology transformation, Suresh Reddy is the Founder and President of Vibrant Inc, helping organizations modernize through cloud, enterprise applications, DevOps, and AI-driven innovation, with complex initiatives delivered across the full systems lifecycle for Fortune 500 partners.",
      "A recognized leader in cloud and DevOps transformation, Suresh has migrated enterprise workloads to AWS, built high-performing engineering teams, and established enterprise-wide governance, security, and automation for large-scale, mission-critical environments, alongside deep application expertise across Oracle E-Business Suite, PeopleSoft, and JD Edwards EnterpriseOne.",
      "ITIL Foundation Certified, he is passionate about simplifying complexity and improving operational efficiency. Under his leadership, Vibrant delivers practical, results-driven solutions that help clients thrive in an increasingly digital world."
    ],
    expertise: [
      "Cloud Transformation (AWS)",
      "DevOps Governance",
      "Oracle EBS · PeopleSoft · JD Edwards",
      "AI-Driven Innovation"
    ]
  },
  {
    id: "chaitanya-komatireddy",
    name: "Chaitanya Kumar Komatireddy",
    role: "Principal Enterprise Architect",
    initials: "CK",
    bio: [
      "Chaitanya is an enterprise technology leader with more than 22 years of experience in cloud transformation, Azure architecture, AI, DevOps, and application modernization. He has led enterprise programs for Fortune 500 organizations, delivering scalable cloud-native solutions, modern engineering practices, and digital transformation initiatives that drive business innovation and operational excellence."
    ],
    expertise: ["Azure Architecture", "Cloud Transformation", "App Modernization", "DevOps & AI"]
  },
  {
    id: "sathish-donthula",
    name: "Sathish Donthula",
    role: "Principal SAP Solution Architect",
    initials: "SD",
    bio: [
      "Sathish is an SAP technology leader with more than 15 years of experience delivering enterprise SAP solutions across S/4HANA, SAP ECC, and SAP BTP. He has led complex SAP transformation initiatives for global organizations including Chevron, Johnson & Johnson, Toshiba, Canon Medical, and Hanes, modernizing their SAP environments through scalable architecture, innovation, and technical excellence."
    ],
    expertise: ["S/4HANA", "SAP ECC", "SAP BTP", "SAP Integration"]
  },
  {
    id: "dishanth",
    name: "Dishanth",
    role: "Principal Cybersecurity Architect",
    initials: "D",
    bio: [
      "Dishanth is a cybersecurity leader whose core strength is governance, risk, and compliance, backed by extensive experience in enterprise security architecture, cloud security, and Zero Trust. He helps organizations meet regulatory requirements and build secure, resilient technology environments by integrating security into every phase of digital transformation, so they can innovate with confidence."
    ],
    expertise: ["GRC & Compliance", "Security Architecture", "Zero Trust", "Cloud Security"]
  },
  {
    id: "ai-solutions-architect",
    name: "Sai Varma",
    role: "Principal AI Solutions Architect",
    initials: "SV",
    bio: [
      "Sai Varma is an AI technology leader specializing in Generative AI, Agentic AI, machine learning, intelligent automation, and enterprise AI integration. He partners with organizations to design and implement secure, scalable AI solutions that work with the enterprise systems they already run, improving business performance, accelerating innovation, and enabling successful digital transformation."
    ],
    expertise: ["Generative AI", "Agentic AI", "Machine Learning", "Intelligent Automation"]
  },
  {
    id: "vamsee-gulipalli",
    name: "Vamsee Gulipalli",
    role: "Enterprise Applications & Digital Architect",
    initials: "VG",
    bio: [
      "Vamsee is a technology leader with extensive experience in enterprise applications, Oracle ERP, enterprise architecture, cloud platforms, and systems integration. He has led large-scale transformation initiatives across finance, supply chain, human resources, and customer engagement, working with executive leadership to align technology with business objectives through AI, automation, and cloud-native design."
    ],
    expertise: ["Oracle ERP", "Enterprise Architecture", "Cloud Platforms", "Systems Integration"]
  },
  {
    id: "sai-vemula",
    name: "Sai Vemula",
    role: "Product Security Engineer / AI Security Engineer / GRC",
    initials: "SV",
    bio: [
      "Sai works on product security for AI systems, embedding security into how software is designed and shipped rather than auditing it after the fact. His focus spans AI and LLM security, application security, threat modeling, and secure development practices across cloud-native systems, along with the governance, risk, and compliance (GRC) work that keeps those products accountable and audit-ready."
    ],
    expertise: ["Product Security", "AI & LLM Security", "GRC & Compliance", "Threat Modeling"]
  },
  {
    id: "rohith",
    name: "Rohith",
    role: "Purple Team Security Engineer / AI Security Engineer",
    initials: "R",
    bio: [
      "Rohith runs purple team security, attacking defenses the way an adversary would and then working alongside defenders to close what he finds. He pairs adversary simulation and penetration testing with detection engineering and hardening, and applies the same attack-and-defend approach to securing AI systems and models, so every exploitable gap turns into a stronger detection and a fixed control."
    ],
    expertise: ["Purple Teaming", "AI Security", "Adversary Simulation", "Detection Engineering"]
  }
];

/* Cybersecurity is a top-level item, not a service sub-link: it is the practice
   the site now leads with. About, Careers, Partners and Social Responsibility
   collapse into a Company dropdown, which keeps the bar from overflowing once
   Cybersecurity is promoted. */
export const navigationItems: NavigationItem[] = [
  { href: "/", label: "Home" },
  { href: "/services/cybersecurity", label: "Cybersecurity" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "Company" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact Us" }
];

const ICONS = {
  ai: "M12 2a4 4 0 0 1 4 4v1a4 4 0 0 1 0 8v1a4 4 0 1 1-8 0v-1a4 4 0 0 1 0-8V6a4 4 0 0 1 4-4zM9 10h.01M15 10h.01M9 14h.01M15 14h.01",
  cloud: "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z",
  shield: "M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12z",
  bolt: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83",
  layers: "M3 7h18M3 12h18M3 17h12",
  chart: "M3 3v18h18M7 15l4-4 4 4 5-7",
  monitor: "M9 17H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4M12 17v4M8 21h8",
  database: "M12 3c3.866 0 7 1.79 7 4v3c0 2.21-3.134 4-7 4s-7-1.79-7-4V7c0-2.21 3.134-4 7-4zM5 10c0 2.21 3.134 4 7 4s7-1.79 7-4M5 17c0 2.21 3.134 4 7 4s7-1.79 7-4",
  package: "M12.89 1.45l8 4v6.5c0 5.55-3.84 10.74-9 12-5.16-1.26-9-6.45-9-12V5.45l8-4z",
  truck: "M1 6v12h4v3h12v-3h4V6H1zm9 11H6v-2h4v2zm8-2v2h-3v-2h3zM3 8h14v5H3V8z",
  settings: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.62l-1.92-3.32c-.12-.22-.39-.3-.61-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.25-.25-.43-.5-.43h-3.84c-.25 0-.46.18-.49.43L9.13 5.5C8.54 5.74 8 6.06 7.44 6.46L5.05 5.5c-.22-.09-.49 0-.61.22L2.52 9.04c-.13.21-.08.48.1.62l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.1.62l1.92 3.32c.12.22.39.3.61.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.25.25.43.5.43h3.84c.25 0 .46-.18.49-.43l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.49 0 .61-.22l1.92-3.32c.12-.22.07-.47-.12-.62l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z",
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M16 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7.5 11c1.933 0 3.5-1.791 3.5-4S9.433 3 7.5 3 4 4.791 4 7s1.567 4 3.5 4z"
};

export const serviceCards: ServiceCard[] = [
  {
    slug: "ai-readiness",
    seoTitle: "Generative AI Consulting & Enterprise Search",
    kicker: "Generative AI",
    title: "Generative AI",
    summary:
      "AI as an accelerator, not a science project. We assess your data, talent, and infrastructure, then ship use cases that move real business KPIs.",
    longDescription:
      "Vibrant helps enterprises move from AI curiosity to AI value. We assess data, talent, and infrastructure readiness, then prioritize and deliver use cases that show up in the P&L.",
    iconPath: ICONS.ai,
    metaTags: [
      "AI readiness assessment",
      "Use-case prioritization",
      "MLOps & responsible AI",
      "Generative AI pilots"
    ],
    outcomes: [
      "Clear, prioritized AI roadmap",
      "Shipped pilots tied to a business KPI",
      "Production-grade MLOps and governance"
    ],
    capabilities: [
      "AI readiness assessment",
      "Use-case discovery & prioritization",
      "Generative AI pilots",
      "MLOps & responsible AI",
      "Data foundation for AI",
      "Change management & enablement"
    ],
    capabilityGroups: [
      {
        label: "Generative AI solutions",
        items: [
          "AI chatbots",
          "AI virtual assistants",
          "AI customer support",
          "AI sales assistants",
          "AI knowledge assistants",
          "AI proposal generation",
          "AI content creation",
          "AI document summarization",
          "AI email generation",
          "AI workflow automation"
        ]
      },
      {
        label: "Enterprise AI search",
        items: [
          "Natural language search",
          "Semantic search",
          "Enterprise knowledge search",
          "Vector databases",
          "Retrieval-Augmented Generation (RAG)",
          "AI-powered FAQs",
          "Intelligent recommendations",
          "Context-aware responses"
        ]
      },
      {
        label: "AI integration",
        items: [
          "Microsoft Copilot",
          "Azure AI",
          "OpenAI",
          "Anthropic Claude",
          "Google Gemini",
          "AWS Bedrock",
          "Salesforce AI",
          "SAP Business AI",
          "Oracle AI"
        ]
      },
      {
        label: "Built on",
        items: [
          "OpenAI GPT",
          "Azure OpenAI",
          "LangChain",
          "LlamaIndex",
          "Semantic Kernel",
          "Pinecone",
          "Azure AI Search",
          "Elasticsearch"
        ]
      }
    ],
    bestFit:
      "Mid-market and enterprise leaders moving past AI experimentation into production value.",
    featured: true,
    carouselOrder: 4,
    heroTagline: "AI that accelerates the business you already run, shipped, not demoed.",
    heroTeaser:
      "AI should accelerate the business you already run, not become a lab experiment. We assess data, talent, and infrastructure readiness, prioritize the use cases that matter, and ship pilots that show up in the P&L.",
    heroHighlights: ["Readiness assessment & roadmap", "Generative AI pilots", "MLOps & responsible AI"]
  },
  {
    slug: "cloud-modernization",
    seoTitle: "Cloud Modernization & Platform Engineering",
    kicker: "Cloud & Platform Engineering",
    title: "Cloud & Platform Engineering",
    summary:
      "Cloud migration and modernization consulting: rationalize, replatform, and refactor your estate on Azure, AWS, or GCP without rip-and-replace risk.",
    longDescription:
      "We modernize legacy estates incrementally, landing zones, migrations, microservices, and platform engineering, so the business keeps shipping while the foundation gets stronger.",
    iconPath: ICONS.cloud,
    metaTags: [
      "Azure / AWS / GCP",
      "Landing zones",
      "Microservices & containers",
      "Platform engineering"
    ],
    outcomes: [
      "Resilient, cost-aware cloud foundation",
      "Lower run cost via FinOps",
      "Faster developer velocity"
    ],
    capabilities: [
      "Cloud strategy & assessment",
      "Landing zones (Azure / AWS / GCP)",
      "Migration & replatforming",
      "Microservices & Kubernetes",
      "Platform engineering",
      "FinOps & cost optimization"
    ],
    capabilityGroups: [
      {
        label: "Cloud-native digital platforms",
        items: [
          "Microsoft Azure",
          "AWS",
          "Google Cloud Platform",
          "Kubernetes",
          "Docker",
          "Serverless computing",
          "Microservices",
          "API-first architecture"
        ]
      },
      {
        label: "DevOps",
        items: [
          "GitHub",
          "GitLab",
          "Azure DevOps",
          "Jenkins",
          "Terraform",
          "Docker",
          "Kubernetes"
        ]
      }
    ],
    bestFit:
      "Organizations with legacy data centers or fragmented cloud estates needing a defensible plan.",
    featured: true,
    carouselOrder: 2,
    heroTagline: "Azure, AWS, or GCP, moved incrementally, never rip-and-replace.",
    heroTeaser:
      "Move to Azure, AWS, or GCP without the rip-and-replace risk. We modernize incrementally, landing zones, migrations, microservices, and platform engineering, so the business keeps shipping while the foundation gets stronger.",
    heroHighlights: ["Azure · AWS · GCP landing zones", "Migration & replatforming", "FinOps cost optimization"]
  },
  {
    slug: "cybersecurity",
    seoTitle: "Cybersecurity Consulting & Compliance Services",
    metaDescription:
      "Cybersecurity consulting from Vibrant: zero-trust design, 24×7 SOC operations, SOC 2, HIPAA, PCI and CMMC readiness, and the Aegis, kaveo and Vectasec products.",
    kicker: "Cybersecurity & Compliance",
    title: "Cybersecurity & Compliance",
    summary:
      "Zero-trust architecture, hardened identity, always-on SOC operations, and audit-ready compliance across SOC 2, HIPAA, PCI, and CMMC, with our AI Shield platform watching your back.",
    longDescription:
      "Security as an enabler, not a brake. Our AI Shield capability uses machine learning and behavioral analytics to detect, investigate, and neutralize threats faster than any manual approach. We assess gaps, design zero-trust architecture, harden identity, and stand up AI-driven 24×7 detection, aligned to compliance frameworks the business already lives in.",
    iconPath: ICONS.shield,
    metaTags: [
      "Zero-trust architecture",
      "Identity & access management",
      "SOC 2 · HIPAA · PCI · CMMC",
      "24×7 SOC operations"
    ],
    outcomes: [
      "Reduced breach exposure and faster detection",
      "Audit-ready compliance posture",
      "AI-driven threat response in minutes, not hours"
    ],
    capabilities: [
      "AI Shield. ML-powered threat detection & response",
      "Behavioral analytics (UEBA)",
      "Automated incident response playbooks",
      "Predictive threat intelligence",
      "Security assessments & gap analysis",
      "Aegis. AI agent security: an authenticated, audited gateway for MCP tool calls",
      "kaveo. Cloud security posture management, read-only, inside your own environment",
      "Vectasec. Integration security for gateways, brokers and service meshes",
      "Zero-trust architecture design",
      "Identity & access management",
      "SOC operations (24×7 managed)",
      "Cloud security posture management",
      "Compliance (SOC 2, HIPAA, PCI, CMMC)"
    ],
    capabilityGroups: [
      {
        label: "AI Shield: intelligent detection & response",
        items: [
          "ML-powered threat detection",
          "User & Entity Behavioral Analytics (UEBA)",
          "Automated incident response playbooks",
          "Predictive threat intelligence feeds",
          "Anomaly detection across cloud & on-prem",
          "Integration with existing SIEM/SOC tooling"
        ]
      },
      {
        /* Products, not services. kaveo and Aegis run inside the client's own
           environment. Vectasec's control plane is hosted (an optional
           Collector keeps credentials in the client's network), so never
           describe all three as self-hosted. */
        label: "Cloud & AI security products we build",
        items: [
          "Aegis. AI agent security: a gateway for MCP tool calls, adding authentication, role-based authorization, threat filtering and rate limiting, with a tamper-evident audit trail.",
          "kaveo. Cloud security posture management: AWS in depth, with early Azure, GCP and Kubernetes coverage. Runs read-only inside your own environment, so by default no configuration or log data leaves it.",
          "Vectasec. Integration security for the layer between services. Audits API gateways, message brokers and service meshes for plaintext listeners, brokers with no authorizer, wildcard grants and default accounts.",
          "Every finding cites the stored observation that produced it, so auditors get evidence rather than dashboard screenshots."
        ]
      },
      {
        label: "AI security & governance",
        items: [
          "AI governance frameworks",
          "Responsible AI implementation",
          "Model monitoring",
          "Secure AI APIs",
          "Data privacy",
          "Identity & access management",
          "Compliance",
          "Cybersecurity best practices"
        ]
      }
    ],
    bestFit:
      "Mid-market and enterprise companies modernizing security alongside cloud and AI programs, especially those seeking AI-augmented threat response.",
    featured: true,
    carouselOrder: 3,
    heroTagline:
      "Detect it in minutes. Prove it to the auditor. Without pausing the business.",
    heroTeaser:
      "Security that enables the business instead of slowing it down. We design zero-trust architecture, harden identity, run round-the-clock SOC coverage, and keep you audit-ready across SOC 2, HIPAA, PCI, and CMMC, backed by our AI Shield detection platform.",
    heroHighlights: ["Zero-trust & identity", "24×7 SOC operations", "SOC 2 · HIPAA · PCI · CMMC"]
  },
  {
    slug: "zero-trust-architecture",
    seoTitle: "Zero Trust Architecture Consulting",
    hideFromGrid: true,
    metaDescription:
      "Zero-trust architecture consulting: identity-first access design, segmentation, and a phased roadmap you can fund one quarter at a time.",
    kicker: "Zero Trust Architecture",
    title: "Zero Trust Architecture",
    summary:
      "Zero trust is a roadmap, not a purchase order. We design it identity first, then sequence it into phases you can fund and staff one at a time.",
    longDescription:
      "We start by mapping how identity, devices, and network access actually work today, across cloud and on-prem, then design the target state: one directory, MFA everywhere, conditional access, device posture, network segmentation, and application-level policy last. The output is a roadmap broken into quarterly phases, each with an owner and a defined scope. Our architects stay on to deliver those phases under the VIBRANT Method, starting with the identity work.",
    iconPath: ICONS.shield,
    metaTags: [
      "Identity-first design",
      "Access & segmentation",
      "Conditional access",
      "Phased roadmap"
    ],
    outcomes: [
      "A funded, sequenced plan instead of another tool evaluation",
      "Identity consolidated behind one directory and one set of access rules",
      "Progress reported as gaps closed, traced to the assessment that found them"
    ],
    capabilities: [
      "Zero-trust architecture design, sequenced into phases you can fund one at a time",
      "Identity & access management: single directory, MFA everywhere, conditional access",
      "Security assessments & gap analysis of your current identity and network estate",
      "Cloud security posture management, so cloud accounts follow the same access rules",
      "Behavioral analytics (UEBA) from AI Shield, for access that policy allows but behavior does not",
      "Integration with existing SIEM/SOC tooling, so segmentation changes stay visible",
      "Control mapping for SOC 2, HIPAA, PCI, and CMMC access requirements"
    ],
    bestFit:
      "Mid-market and enterprise teams running a flat internal network and more than one identity store, who need a sequenced plan rather than another tool.",
    heroTagline: "Identity first, segmentation next: a zero-trust plan you can fund in phases.",
    heroTeaser:
      "We design zero trust as a sequence: identity, device posture, network segmentation, then application-level access policy. You get a roadmap with quarterly milestones and named owners, plus architects who stay to deliver each phase.",
    heroHighlights: ["Identity-first sequence", "Quarterly milestones", "Architects who deliver"]
  },
  {
    slug: "managed-detection-response",
    seoTitle: "Managed Detection & Response (MDR) Services",
    hideFromGrid: true,
    metaDescription:
      "Managed detection and response with a 24\u00d77 SOC, AI Shield behavioral analytics, and response playbooks agreed with your team. Runs on the SIEM you already own.",
    kicker: "Managed Detection & Response",
    title: "Managed Detection & Response",
    summary:
      "A managed 24\u00d77 SOC run by our analysts, with AI Shield behavioral analytics handling detection and containment playbooks agreed with your engineers in advance.",
    longDescription:
      "We connect AI Shield to the SIEM, endpoint, identity, and cloud logs you already pay for, tune behavioral baselines against your own traffic, then run detection and triage around the clock across our Princeton and Hyderabad teams. Analysts investigate and escalate, and the containment playbook is written with your engineers before it is needed rather than during an incident.",
    iconPath: ICONS.monitor,
    metaTags: [
      "24\u00d77 SOC operations",
      "AI Shield detection",
      "Behavioral analytics (UEBA)",
      "Automated response playbooks"
    ],
    outcomes: [
      "Overnight and weekend coverage without hiring a night shift",
      "Your own engineers back on project work instead of alert triage",
      "Monitoring evidence gathered in the form auditors ask for"
    ],
    capabilities: [
      "24\u00d77 SOC operations, managed by Vibrant analysts",
      "AI Shield. ML-powered threat detection and response",
      "Behavioral analytics (UEBA) tuned to your own users and systems",
      "Automated incident response playbooks, agreed with your team in advance",
      "Anomaly detection across cloud and on-prem estates",
      "Integration with the SIEM and SOC tooling you already own",
      "Predictive threat intelligence feeds"
    ],
    bestFit:
      "Mid-market and regulated companies that own a SIEM, run a small security team, and want nights, weekends, and holidays covered without adding a shift.",
    heroTagline: "A 24\u00d77 SOC on your existing stack, with AI Shield behind the detection.",
    heroTeaser:
      "Our analysts watch your environment around the clock, with AI Shield behavioral analytics handling the first pass and playbooks your team agreed to in advance. We report on what the evidence showed.",
    heroHighlights: ["24\u00d77 analyst coverage", "AI Shield detection engine", "Runs on your existing SIEM"]
  },
  {
    slug: "compliance-readiness",
    seoTitle: "SOC 2, HIPAA, PCI & CMMC Compliance Consulting",
    hideFromGrid: true,
    metaDescription:
      "SOC 2, HIPAA, PCI, and CMMC readiness. We map controls to what your business already does and gather the evidence auditors ask for.",
    kicker: "Compliance Readiness",
    title: "Compliance Readiness",
    summary:
      "SOC 2, HIPAA, PCI, and CMMC readiness built on evidence. We map controls onto the processes you already run instead of bolting a parallel one alongside them.",
    longDescription:
      "Compliance work fails on evidence more often than intent: the control exists, but nothing records that it ran. We map each framework requirement to a process your business already performs, identify where the evidence is missing, and put collection in place so artefacts accumulate as a by-product of normal operations. One control set is mapped across the frameworks you carry, so overlapping requirements are answered once.",
    iconPath: ICONS.layers,
    metaTags: ["SOC 2", "HIPAA & PCI", "CMMC", "Evidence collection"],
    outcomes: [
      "Auditors handed artefacts rather than dashboard screenshots",
      "Overlapping requirements across frameworks answered once, not per audit",
      "Security questionnaires answered from a maintained control set"
    ],
    capabilities: [
      "Compliance readiness for SOC 2, HIPAA, PCI, and CMMC",
      "Security assessments & gap analysis against the target framework",
      "Control mapping onto processes the business already runs",
      "Evidence collection built into normal operations",
      "Cloud security posture management, evidenced against framework controls",
      "Integration with existing SIEM/SOC tooling for monitoring evidence"
    ],
    bestFit:
      "Companies facing a first SOC 2 or CMMC assessment, or carrying several frameworks at once and answering the same control separately for each.",
    heroTagline: "Readiness measured in evidence, not intent.",
    heroTeaser:
      "We map each framework requirement to something your business already does, then put evidence collection in place so the artefacts exist before the auditor asks. One control set, mapped across the frameworks you carry.",
    heroHighlights: ["SOC 2 \u00b7 HIPAA \u00b7 PCI \u00b7 CMMC", "Evidence-led", "One mapped control set"]
  },
  {
    slug: "erp-optimization",
    seoTitle: "ERP Consulting: SAP, JD Edwards & PeopleSoft",
    metaDescription:
      "One New Jersey partner for SAP, JD Edwards, PeopleSoft, Oracle EBS, Workday, and Dynamics 365: implementation, upgrades, and managed support.",
    kicker: "ERP & Enterprise Applications",
    title: "ERP & Enterprise Applications",
    summary:
      "One ERP practice, every major platform. SAP Implementation & Support, JD Edwards CNC Services, PeopleSoft Implementation & Support, plus Oracle E-Business Suite, Workday, and Dynamics 365. From first blueprint to the first quiet month after go-live, owned end to end.",
    longDescription:
      "Whether you're running a complex JD Edwards environment, launching a PeopleSoft or SAP program, or stabilizing a Dynamics 365 rollout that is still short of its go-live targets, Vibrant's 26-year ERP practice covers the full Oracle stack (JD Edwards EnterpriseOne, PeopleSoft, Oracle E-Business Suite), SAP (ECC / S/4HANA), Workday HCM/Financials, and Microsoft Dynamics 365. Our certified practitioners take ownership from blueprint through go-live and the stabilization weeks that follow.",
    iconPath: ICONS.layers,
    metaTags: [
      "SAP Implementation & Support (ECC / S/4HANA)",
      "JD Edwards CNC Services",
      "PeopleSoft Implementation & Support",
      "Workday HCM & Financials",
      "Microsoft Dynamics 365",
      "Oracle E-Business Suite"
    ],
    outcomes: [
      "On-time, on-budget go-lives",
      "Lower total cost of ERP ownership",
      "Higher user adoption and measurable ROI"
    ],
    capabilities: [
      "JD Edwards EnterpriseOne CNC Administration",
      "JD Edwards Functional & Technical Implementation",
      "SAP Implementation & Support (ECC / S/4HANA)",
      "PeopleSoft Implementation & Support",
      "Workday HCM & Financials",
      "Microsoft Dynamics 365 (F&O / CE)",
      "Oracle E-Business Suite",
      "Post go-live stabilization & managed support",
      "ERP data migration & integrations",
      "ERP upgrade & modernization"
    ],
    capabilityGroups: [
      {
        label: "JD Edwards CNC Services",
        items: [
          "JD Edwards CNC administration",
          "OneWorld & EnterpriseOne support",
          "Environment provisioning & patching",
          "Security & access control",
          "Database tuning & optimization",
          "Release & deployment management",
          "Backup & disaster recovery",
          "24×7 monitoring & incident response"
        ]
      },
      {
        label: "PeopleSoft Implementation & Support",
        items: [
          "PeopleSoft HCM implementation",
          "PeopleSoft FSCM (Financials Supply Chain Management)",
          "PeopleCode & customization",
          "System upgrades & patches",
          "Performance tuning",
          "Integrations (payroll, benefits, GL)",
          "User enablement & training",
          "24×7 production support"
        ]
      },
      {
        label: "S/4HANA Implementation & Migration",
        items: [
          "SAP S/4HANA greenfield implementation",
          "ECC to S/4HANA migration",
          "Implementation roadmap & sequencing",
          "Blueprint & design workshops",
          "Data migration & cleansing",
          "Testing strategy & execution",
          "Go-live & hypercare support"
        ]
      },
      {
        label: "Application Management Services (AMS)",
        items: [
          "24×7 SAP monitoring & alerting",
          "Incident management & resolution",
          "Performance tuning & optimization",
          "SAP Enhancement Package (SP) management",
          "Basis & system administration",
          "Database optimization",
          "Backup & disaster recovery",
          "Quarterly business reviews"
        ]
      },
      {
        label: "Supply Chain: EWM, TM, IBP & PP",
        items: [
          "SAP Extended Warehouse Management (EWM)",
          "Transportation Management (TM)",
          "Integrated Business Planning (IBP)",
          "Production Planning (PP/GATP)",
          "Network optimization",
          "Demand-driven planning",
          "Inventory optimization",
          "Warehouse automation integration"
        ]
      },
      {
        label: "Business Technology Platform (BTP)",
        items: [
          "SAP BTP architecture design",
          "Cloud Integration Suite",
          "Workflow automation (low-code)",
          "API management & governance",
          "Analytics Cloud extensions",
          "AI & ML services integration",
          "Third-party SaaS connectivity"
        ]
      },
      {
        label: "Integration Services",
        items: [
          "SAP API management",
          "EDI & IDoc configuration",
          "Message brokers & async patterns",
          "REST & SOAP integrations",
          "Cloud middleware (BTP, iPaaS)",
          "Real-time data pipelines",
          "Partner ecosystem connectivity"
        ]
      },
      {
        label: "Enterprise UX: Fiori & UI5",
        items: [
          "SAP Fiori UX assessment",
          "Custom UI5 application development",
          "Responsive & mobile-first design",
          "Design system creation",
          "User research & usability testing",
          "Portal & launchpad configuration"
        ]
      },
      {
        label: "Clean Core & Upgrades",
        items: [
          "Clean core assessment",
          "Custom code analysis & remediation",
          "S/4HANA readiness evaluation",
          "Phased upgrade planning",
          "Enhancement replacement with standard SAP",
          "Post-upgrade stabilization"
        ]
      },
      {
        label: "ABAP & Custom Development",
        items: [
          "ABAP custom development",
          "SAP Query & InfoSet development",
          "Form design (SAPScript, Adobe Forms)",
          "Enhancement points & exits (BADI, User Exits)",
          "Batch jobs & background processing",
          "Testing, documentation & handover"
        ]
      }
    ],
    bestFit:
      "Companies replacing legacy ERP, running JD Edwards or PeopleSoft environments needing CNC expertise, or rescuing a stalled SAP or Dynamics program.",
    featured: true,
    carouselOrder: 1,
    heroTagline: "SAP, JD Edwards, and PeopleSoft, modernized without missing a beat.",
    heroTeaser:
      "Your ERP is the heart of the business, modernize it without missing a beat. Vibrant's 26-year practice spans SAP Implementation & Support, JD Edwards CNC Services, and PeopleSoft Implementation & Support, alongside Oracle EBS, Workday, and Dynamics 365.",
    heroHighlights: ["SAP ECC / S/4HANA · AMS", "JD Edwards CNC & EnterpriseOne", "PeopleSoft HCM / FSCM"]
  },
  {
    slug: "ai-digital-experience",
    metaDescription:
      "AI-powered websites, intelligent content management, enterprise AI search and customer portals that personalize, automate and improve on their own.",
    seoTitle: "AI Digital Experience & Web Development",
    kicker: "AI Digital Experience",
    title: "AI Digital Experience",
    summary:
      "Intelligent digital experiences that learn, adapt, and grow.",
    longDescription:
      "The future of business isn’t just digital—it’s intelligent. At Vibrant, Inc., we create AI-powered digital experiences that combine modern web technologies, Generative AI, automation, cloud computing, and enterprise integrations to transform how organizations engage customers, employees, and partners. Our solutions don’t simply display information—they understand users, personalize interactions, automate business processes, and continuously improve through data-driven insights.",
    iconPath: "M3 5h18v14H3zM3 9h18M8 13h8",
    metaTags: ["AI-first websites", "Intelligent CMS", "Enterprise AI search", "Customer portals"],
    outcomes: [
      "Visitors find the right answer without contacting support",
      "Content ships faster, tagged and optimized without manual effort",
      "Customer journeys personalize themselves from real behavior"
    ],
    capabilities: [
      "AI-first website development",
      "Intelligent content management",
      "Enterprise AI search",
      "Customer experience platforms",
      "Conversational interfaces",
      "Personalization and recommendations",
      "Multi-language translation",
      "Customer behavior analytics"
    ],
    capabilityGroups: [
      {
        label: "AI-first website development",
        items: [
          "AI-powered personalization",
          "Dynamic content delivery",
          "Conversational interfaces",
          "Intelligent recommendations",
          "Predictive search",
          "Customer behavior analytics",
          "Real-time engagement",
          "Multi-device optimization"
        ]
      },
      {
        label: "Intelligent content management",
        items: [
          "AI-generated content",
          "Automated SEO optimization",
          "Content recommendations",
          "Multi-language translation",
          "Brand consistency validation",
          "AI proofreading",
          "Automatic tagging",
          "Image recognition",
          "Smart document management"
        ]
      },
      {
        label: "Customer experience platforms",
        items: [
          "Customer portals",
          "Self-service platforms",
          "Digital onboarding",
          "Personalized dashboards",
          "Customer analytics",
          "AI-driven recommendations",
          "Loyalty platforms",
          "Intelligent engagement"
        ]
      },
      {
        label: "Built on",
        items: ["React", "Next.js", "Angular", "Vue.js", "TypeScript", "Node.js", ".NET", "Python"]
      }
    ],
    bestFit:
      "Organizations whose website is a brochure rather than a working part of the business, and who want customers, employees and partners served by the same intelligent platform.",
    featured: true,
    carouselOrder: 4,
    heroTagline: "Intelligent digital experiences that learn, adapt, and grow.",
    heroTeaser:
      "The future of business isn’t just digital—it’s intelligent. We combine modern web technologies, Generative AI, automation, cloud computing and enterprise integration to transform how organizations engage customers, employees and partners.",
    heroHighlights: ["AI-first websites", "Enterprise AI search", "Customer portals"]
  },
  {
    slug: "data-analytics",
    seoTitle: "Data Analytics & BI Consulting Services",
    kicker: "Data & Analytics",
    title: "Data & Analytics",
    summary:
      "Data analytics and BI consulting: modern data platforms, self-service BI, and decision-grade reporting on Snowflake, Databricks, Power BI, and Oracle BI.",
    longDescription:
      "From data strategy to dashboards, we build the platform and the reporting layer that gives leadership numbers they trust, and gives analysts the freedom to answer their own questions.",
    iconPath: ICONS.chart,
    metaTags: [
      "Data & analytics strategy",
      "Modern data platform (Snowflake, Databricks)",
      "Power BI / Tableau / Oracle BI",
      "Data warehouse modernization"
    ],
    outcomes: [
      "Executive dashboards tied to KPIs",
      "Reliable, governed reporting",
      "Reduced manual spreadsheet work"
    ],
    capabilities: [
      "Data & analytics strategy",
      "Modern data platform (Snowflake, Databricks)",
      "Power BI / Tableau / Oracle BI",
      "Data warehouse modernization",
      "Data quality & governance",
      "Self-service analytics enablement"
    ],
    capabilityGroups: [
      {
        label: "AI analytics & business intelligence",
        items: [
          "Executive dashboards",
          "Predictive analytics",
          "Customer insights",
          "Sales forecasting",
          "AI reporting",
          "Data visualization",
          "KPI monitoring",
          "Business intelligence platforms"
        ]
      },
      {
        label: "Data platforms",
        items: [
          "SQL Server",
          "PostgreSQL",
          "MongoDB",
          "Snowflake",
          "Databricks",
          "Power BI",
          "Oracle BI"
        ]
      }
    ],
    bestFit:
      "Organizations with data, but no consistent decision-grade reporting.",
    featured: true,
    carouselOrder: 6,
    heroTagline: "Numbers leadership can trust. Dashboards analysts actually use.",
    heroTeaser:
      "Numbers leadership can trust, dashboards analysts actually use. We build modern data platforms on Snowflake and Databricks, and the governed, decision-grade reporting layer on top in Power BI, Tableau, and Oracle BI.",
    heroHighlights: ["Snowflake & Databricks platforms", "Power BI · Tableau · Oracle BI", "Governance & data quality"]
  },
  {
    slug: "managed-it",
    seoTitle: "AI Automation & Managed IT Services",
    kicker: "Automation & Managed IT",
    title: "Automation & Managed IT",
    summary:
      "Always-on managed services across cloud, security, ERP, and end-user computing, so your internal team stays focused on growth.",
    longDescription:
      "Vibrant's managed services give lean IT teams the depth, coverage, and senior escalation they need, without growing headcount. From application managed services to FinOps to managed SOC.",
    iconPath: ICONS.monitor,
    metaTags: [
      "Application managed services",
      "Cloud operations & FinOps",
      "Managed SOC",
      "Service desk & end-user support"
    ],
    outcomes: [
      "Predictable IT operating costs",
      "24×7 coverage without growing headcount",
      "Senior escalation when you need it"
    ],
    capabilities: [
      "Application managed services",
      "Cloud operations & FinOps",
      "Managed SOC",
      "Service desk & end-user support",
      "Database administration",
      "Staff augmentation"
    ],
    capabilityGroups: [
      {
        label: "AI automation",
        items: [
          "Workflow automation",
          "Intelligent document processing",
          "OCR",
          "Invoice automation",
          "Approval workflows",
          "HR onboarding",
          "IT service desk automation",
          "AI ticket classification"
        ]
      },
      {
        label: "Enterprise application integration",
        items: [
          "SAP",
          "Oracle",
          "JD Edwards",
          "Salesforce",
          "Microsoft Dynamics",
          "ServiceNow",
          "Workday",
          "Microsoft 365",
          "SharePoint",
          "Payment gateways",
          "CRM",
          "ERP",
          "HRMS"
        ]
      }
    ],
    bestFit:
      "Lean IT teams that need depth, coverage, and senior escalation paths without hiring.",
    category: "Managed Services",
    featured: true,
    carouselOrder: 7,
    heroTagline: "Round-the-clock depth for lean IT teams, without the headcount.",
    heroTeaser:
      "Round-the-clock depth for lean IT teams, applications, cloud operations, security, and service desk with senior escalation always on call. Predictable costs, no headcount growth, no 2 a.m. surprises.",
    heroHighlights: ["24×7 application support", "Cloud ops & FinOps", "Managed SOC & service desk"]
  },

  /* ───── SAP SOLUTIONS. One umbrella carousel slide ───── */
  {
    slug: "sap-solutions",
    seoTitle: "SAP Consulting & S/4HANA Migration Services",
    metaDescription:
      "Full-lifecycle SAP services from one senior-led team. S/4HANA implementation, AMS support, supply chain, BTP integration, Fiori UX, and clean core.",
    kicker: "SAP Solutions",
    title: "SAP Solutions",
    summary:
      "Every SAP discipline under one roof. S/4HANA implementations, AMS, supply chain, BTP integration, Fiori UX, and clean core, plus JD Edwards and PeopleSoft depth when your estate spans platforms.",
    longDescription:
      "One SAP team, accountable for the whole lifecycle. We implement S/4HANA, keep production stable through AMS, modernize supply chain execution with EWM, TM, and IBP, extend cleanly on BTP, and design Fiori experiences users actually adopt. And because most enterprise estates aren't SAP-only, the same practice carries JD Edwards CNC and PeopleSoft expertise, so one partner covers the estate you actually have.",
    iconPath: ICONS.database,
    metaTags: [
      "SAP S/4HANA Implementation",
      "SAP AMS & Support",
      "Supply Chain (EWM, TM, IBP)",
      "SAP BTP & Integrations",
      "Fiori/UI5 UX",
      "JD Edwards CNC",
      "PeopleSoft HCM/FSCM"
    ],
    outcomes: [
      "On-time, on-budget SAP go-lives",
      "Stable, optimized SAP landscape post-go-live",
      "Measurable supply chain & operational efficiency gains"
    ],
    capabilities: [
      "SAP S/4HANA Implementation & Migration",
      "SAP Application Management Services (AMS)",
      "Supply Chain Solutions. EWM, TM, IBP & PP",
      "SAP Business Technology Platform (BTP)",
      "SAP Integration Services (EDI, IDoc, API)",
      "Enterprise User Experience. Fiori & UI5",
      "SAP Clean Core & Upgrade Services",
      "SAP ABAP & Custom Development",
      "JD Edwards CNC Administration",
      "PeopleSoft HCM/FSCM Implementation & Support"
    ],
    capabilityGroups: [
      {
        label: "S/4HANA Implementation & Migration",
        items: [
          "SAP S/4HANA greenfield implementation",
          "ECC to S/4HANA migration",
          "Implementation roadmap & sequencing",
          "Blueprint & design workshops",
          "Data migration & cleansing",
          "Testing strategy & execution",
          "Go-live & hypercare support"
        ]
      },
      {
        label: "Application Management Services (AMS)",
        items: [
          "24×7 SAP monitoring & alerting",
          "Incident management & resolution",
          "Performance tuning & optimization",
          "SAP Enhancement Package (SP) management",
          "Basis & system administration",
          "Database optimization",
          "Backup & disaster recovery",
          "Quarterly business reviews"
        ]
      },
      {
        label: "Supply Chain: EWM, TM, IBP & PP",
        items: [
          "SAP Extended Warehouse Management (EWM)",
          "Transportation Management (TM)",
          "Integrated Business Planning (IBP)",
          "Production Planning (PP/GATP)",
          "Network optimization",
          "Demand-driven planning",
          "Inventory optimization",
          "Warehouse automation integration"
        ]
      },
      {
        label: "Business Technology Platform (BTP)",
        items: [
          "SAP BTP architecture design",
          "Cloud Integration Suite",
          "Workflow automation (low-code)",
          "API management & governance",
          "Analytics Cloud extensions",
          "AI & ML services integration",
          "Third-party SaaS connectivity"
        ]
      },
      {
        label: "Integration Services",
        items: [
          "SAP API management",
          "EDI & IDoc configuration",
          "Message brokers & async patterns",
          "REST & SOAP integrations",
          "Cloud middleware (BTP, iPaaS)",
          "Real-time data pipelines",
          "Partner ecosystem connectivity"
        ]
      },
      {
        label: "Enterprise UX: Fiori & UI5",
        items: [
          "SAP Fiori UX assessment",
          "Custom UI5 application development",
          "Responsive & mobile-first design",
          "Design system creation",
          "User research & usability testing",
          "Portal & launchpad configuration"
        ]
      },
      {
        label: "Clean Core & Upgrades",
        items: [
          "Clean core assessment",
          "Custom code analysis & remediation",
          "S/4HANA readiness evaluation",
          "Phased upgrade planning",
          "Enhancement replacement with standard SAP",
          "Post-upgrade stabilization"
        ]
      },
      {
        label: "ABAP & Custom Development",
        items: [
          "ABAP custom development",
          "SAP Query & InfoSet development",
          "Form design (SAPScript, Adobe Forms)",
          "Enhancement points & exits (BADI, User Exits)",
          "Batch jobs & background processing",
          "Testing, documentation & handover"
        ]
      }
    ],
    hideFromGrid: true,
    bestFit:
      "Enterprises running or implementing SAP, JD Edwards, or PeopleSoft who need a single trusted partner across the full ERP lifecycle.",
    category: "SAP Solutions"
  },

];

export const trustBadges = [
  { label: "26+ Years", sub: "of trusted delivery" },
  { label: "ERP", sub: "SAP · Oracle certified practice" },
  { label: "Oracle", sub: "Partner" },
  { label: "Microsoft", sub: "Partner Network" },
  { label: "NMSDC", sub: "Certified MBE" },
  { label: "E-Verify", sub: "Partner" }
];


export type Stat = { value: number; suffix: string; label: string; highlight?: boolean };

export const stats: Stat[] = [
  { value: 26, suffix: "+", label: "Years of innovation", highlight: true },
  { value: 200, suffix: "+", label: "Successful ERP, cloud & digital transformation engagements since 2000" },
  { value: 50, suffix: "+", label: "Enterprise clients" },
  { value: 24, suffix: "×7", label: "Managed IT support" }
];


export type Partner = {
  name: string;
  logo: string;
  category: string;
  description: string;
  href: string;
};

export const partners: Partner[] = [
  {
    name: "Oracle",
    logo: "OR",
    category: "ERP · Database · Cloud",
    description:
      "Vibrant Inc is an Oracle Partner with deep delivery expertise across JD Edwards EnterpriseOne (CNC administration and functional implementation), PeopleSoft, and Oracle E-Business Suite. Our Oracle practice spans full-cycle implementations, CNC administration, system upgrades, data migrations, and post go-live managed support, backed by practitioners averaging 15+ years of hands-on Oracle delivery.",
    href: "/services/erp-optimization"
  },
  {
    name: "Wrike",
    logo: "W",
    category: "Work Management",
    description:
      "Wrike is a leading Work Management Solution enabling collaboration, streamlined workflow, and full project visibility. As a Wrike Solution Partner, Vibrant helps clients deploy this cloud-based platform across teams of any size, reducing email overhead, improving reporting, and keeping distributed delivery teams in sync.",
    href: "/services"
  },
  {
    name: "Microsoft",
    logo: "MS",
    category: "Cloud · ERP · AI",
    description:
      "Vibrant is a proud member of the Microsoft Partner Network, providing access to exclusive resources, programs, and tools across Azure cloud transformation, Microsoft Dynamics AX/365 ERP, Azure IoT, Azure Machine Learning, and the full Microsoft enterprise ecosystem.",
    href: "/services/cloud-modernization"
  }
];

export const partnerBenefits = [
  {
    title: "Right-sized licensing",
    body: "We size Oracle and Microsoft licensing against your actual usage and renewal dates, so you buy the tier that fits and not the one above it."
  },
  {
    title: "Architecture credibility",
    body: "Vendor-validated reference architectures keep your build supportable and upgrade-friendly."
  },
  {
    title: "Fast escalation",
    body: "Direct partner channels for urgent support tickets, your issues don't sit in a Tier-1 queue."
  },
  {
    title: "Roadmap visibility",
    body: "Early access to product roadmaps so we can plan around what's coming, not what's shipped."
  }
];

/* ── /about ───────────────────────────────────────────────────────────────
   Every paragraph below is the owner's supplied copy, verbatim. If it reads
   differently from the rest of the site, that is deliberate: this is their
   wording, not ours. Paragraph numbers refer to "About US.docx". */

/* 2, 3 */
export const companyOverview = [
  "We combine deep enterprise technology experience with the agility and personal attention of a trusted technology partner. From complex enterprise systems to modern digital experiences, our focus is simple: understand the business challenge, recommend the right solution, and deliver measurable value.",
  "Our capabilities span Cybersecurity, Enterprise Applications & ERP, Cloud & DevOps, Digital Transformation, AI & Automation, Legacy Modernization, Digital Experience, and IT Talent Solutions."
];

/* 5-8, under the heading "Experience That Makes a Difference" */
export const companyExperience = [
  "Vibrant's leadership brings decades of combined experience delivering and managing technology across complex enterprise environments.",
  "Our expertise includes Cybersecurity, SAP, Oracle, PeopleSoft, JD Edwards EnterpriseOne, Cloud, DevOps, Enterprise infrastructure, Application modernization, data, digital technologies, and AI-enabled solutions.",
  "We understand that most organizations cannot simply replace their existing technology. They need a partner who understands both legacy and modern platforms and can help create a practical path from where they are today to where they want to be tomorrow.",
  "Whether modernizing an ERP environment, moving applications to the cloud, automating technology operations, developing a modern digital platform, or introducing AI into business processes, Vibrant approaches technology from a business perspective."
];

/* 10-24, "What We Do". Five of the seven have a service page behind them;
   Legacy Modernization and IT Talent Solutions do not, so they render without
   a link rather than pointing somewhere that does not exist. */
export type AboutCapability = { title: string; body: string; href?: string };

export const aboutCapabilities: AboutCapability[] = [
  {
    title: "Cybersecurity",
    href: "/services/cybersecurity",
    body: "Security-focused technology solutions and practices designed to help organizations protect applications, infrastructure, data and digital operations."
  },
  {
    title: "Enterprise Applications & ERP",
    href: "/services/erp-optimization",
    body: "Implementation, integration, modernization and support services across SAP, Oracle, PeopleSoft and JD Edwards EnterpriseOne environments."
  },
  {
    title: "Cloud & DevOps",
    href: "/services/cloud-modernization",
    body: "Cloud transformation, infrastructure modernization, CI/CD, automation, DevOps engineering and governance designed to improve agility, reliability and operational efficiency."
  },
  {
    title: "Digital Experience",
    href: "/services/ai-digital-experience",
    body: "Modern websites, customer and employee portals, web applications, content management and AI-powered digital experiences that help organizations strengthen their digital presence."
  },
  {
    title: "AI & Intelligent Automation",
    href: "/services/ai-readiness",
    body: "Practical application of artificial intelligence and automation to improve productivity, enhance customer experiences and streamline business processes."
  },
  {
    title: "Legacy Modernization",
    body: "Assessment and transformation of legacy applications and infrastructure, helping organizations reduce technical debt while protecting critical business functionality and technology investments."
  },
  {
    title: "IT Talent Solutions",
    body: "Experienced technology professionals available through consulting, staff augmentation and direct-hire models across enterprise applications, cloud, digital and emerging technologies."
  }
];

/* 26-28 and 33, under the heading "Why Vibrant?" */
export const whyVibrantLead =
  "Technology is important. Understanding the client's business is more important.";

export const whyVibrantBody = [
  "We don't believe every challenge requires the newest technology or the largest transformation program. We believe in finding the right solution for the business.",
  "Our approach is built around four principles:"
];

export const whyVibrantClose =
  "This allows Vibrant to serve organizations ranging from established enterprises with complex technology environments to growing businesses that need experienced technology guidance without building large internal IT organizations.";

/* 35, 36, under the heading "Leadership with Purpose". 37 is visionStatement. */
export const companyLeadership = [
  "Vibrant was founded by an experienced technology leader with more than 20 years of hands-on IT leadership experience, spanning enterprise applications, ERP, cloud transformation, DevOps, infrastructure and technology modernization.",
  "That experience established an important principle behind Vibrant:"
];

/* 39-41, "Supporting Businesses in Our Community" */
export const companyCommunity = [
  "While our experience comes from large and complex enterprise environments, we believe smaller and local businesses should also have access to high-quality technology expertise.",
  "Vibrant works with local businesses and community organizations to help them strengthen their digital presence, modernize websites and applications, adopt cloud technologies, explore AI opportunities and make better technology decisions.",
  "Sometimes the most valuable technology engagement isn't a large transformation\u2014it is simply having the right technology partner available when you need one."
];

/* 43, 44, "Our Commitment" */
export const companyCommitment = [
  "Our goal is straightforward: become a technology partner our clients trust for the long term.",
  "We bring together enterprise experience, modern technology, responsive service and personal commitment to help organizations operate more efficiently, modernize confidently and prepare for what's next."
];

/* 45, the closing line */
export const companyClosingLine =
  "Vibrant, Inc. \u2014 Your efficiency and bottom line are our business";

/* 37 */
/* "Talk to a AI Digital Experience expert" — the article has to agree with the
   word after it. A vowel-letter test is correct for every kicker and industry
   name on this site, initialisms included: an AI, an ERP, an Automation. */
/* The article has to agree with how the next word SOUNDS, not how it is spelled.
   A vowel-letter test covers most of this site (an AI, an ERP, an Automation),
   but initialisms read as letters break it: SAP is "ess-ay-pee", and the site
   writes "an SAP architect" and "an SAP S/4HANA" everywhere else. */
const SOUNDS_VOWEL = /^(sap\b|s\/4|sql|sla\b|mba\b|x\b)/i;
const SOUNDS_CONSONANT = /^(uni|use|user|usab|eu\b|one\b|once\b)/i;

export const articleFor = (s: string) => {
  const w = s.trim();
  if (SOUNDS_VOWEL.test(w)) return "an";
  if (SOUNDS_CONSONANT.test(w)) return "a";
  return /^[aeiou]/i.test(w) ? "an" : "a";
};

export const visionStatement =
  "Technology should solve business problems\u2014not create additional complexity.";

export const aboutFacts = [
  { value: "2000", label: "Founded in Princeton, New Jersey" },
  { value: "26+", label: "Years of trusted enterprise delivery" },
  { value: "7", label: "Practice areas across security, AI, ERP, cloud and data" },
  { value: "Global", label: "Onshore and offshore delivery" }
];

/* 29-32, the four principles */
export const coreValues = [
  { title: "Experience", body: "Bring proven enterprise technology knowledge to every engagement." },
  { title: "Agility", body: "Respond quickly and adapt solutions to each client's requirements." },
  { title: "Accountability", body: "Take ownership of commitments and focus on successful outcomes." },
  { title: "Relationships", body: "Build long-term partnerships based on trust, transparency and integrity." }
];

export const deliverySteps = [
  {
    title: "Senior project leadership",
    body:
      "Superior project management with strong ownership at the engagement level, accountable from kickoff to go-live."
  },
  {
    title: "Multi-location execution",
    body:
      "Onshore and offshore delivery model designed to maximize productivity and reduce costs without sacrificing quality."
  },
  {
    title: "Continuous improvement",
    body:
      "Ongoing investment in delivery, automation, and managed services so clients keep getting more value over time."
  },
  {
    title: "Customer partnership",
    body: "Tailored solutions to your unique challenges, with quarterly business reviews and senior advisor access."
  }
];

/* ── The VIBRANT Method™. Vibrant's proprietary delivery framework ───── */
export const vibrantMethod = [
  {
    letter: "V",
    step: "Value Discovery",
    body: "Deep discovery sessions mapping your current state, pain points, and measurable success criteria. We surface hidden opportunities and align on what value looks like."
  },
  {
    letter: "I",
    step: "Iterative Design",
    body: "Architecture and roadmap co-created in working sessions, not handed down in a binder. We design defensible solutions, your business context drives every decision."
  },
  {
    letter: "B",
    step: "Build in Sprints",
    body: "Senior-led agile sprints with weekly demos, transparent progress, and tight change control. You see working software every week, no black boxes."
  },
  {
    letter: "R",
    step: "Refine & Validate",
    body: "Rigorous testing, user validation, and performance tuning. What ships is battle-tested, not hoped-for, we catch and fix issues before they matter."
  },
  {
    letter: "A",
    step: "Activate & Adopt",
    body: "Go-live with full hypercare, structured training, and change management. Adoption is engineered, not assumed, your team is confident from day one."
  },
  {
    letter: "N",
    step: "Nurture & Optimize",
    body: "Managed support, quarterly business reviews, and continuous improvement. We stay invested in your success long after go-live, value compounds."
  },
  {
    letter: "T",
    step: "Transform & Scale",
    body: "Realize measurable KPI impact and build a foundation ready for growth. The platform evolves with your business, not a rip-and-replace nightmare."
  }
];

export const servicesProcess = [
  {
    title: "Discover",
    body:
      "Working sessions with your team to map current-state systems, gaps, and the business outcomes you're chasing."
  },
  {
    title: "Design",
    body: "Practical target-state architecture, sequencing, and a delivery plan you can defend internally."
  },
  {
    title: "Deliver",
    body: "Senior-led implementation with onshore + offshore execution, weekly demos, and tight change control."
  },
  {
    title: "Operate",
    body: "Post-go-live care, managed support, and continuous improvement once you're live."
  }
];

export const careersBenefits = [
  "Top wages",
  "Medical, dental, and vision insurance",
  "Company-paid life, short-term and long-term disability",
  "Direct deposit",
  "Employee assistance program",
  "401(k) retirement savings plan",
  "Technical and project / process management training",
  "Inclusive, distributed-team culture",
  "Long-tenured colleagues and clients"
];

export const careersCriteria = [
  "5+ years' experience in your specialty",
  "Hands-on functional or technical depth (not just slideware)",
  "Ownership mindset, you finish what you start",
  "Comfortable with client-facing communication",
  "Curious about security, AI, and enterprise modernization"
];

export type Opening = {
  category: string;
  title: string;
  summary: string;
};

export const careerOpenings: Opening[] = [
  {
    category: "Security",
    title: "Product Security Engineer",
    summary:
      "Threat model and harden Aegis, kaveo, and Vectasec, the three security products we build. Run design and code reviews for client engineering teams, and write the CI guardrails that keep vulnerabilities out before release."
  },
  {
    category: "AI",
    title: "AI Engineer",
    summary:
      "Build RAG pipelines, tool-calling agents, and evaluation harnesses on Azure OpenAI, AWS Bedrock, and Anthropic Claude. The systems run inside the client's own cloud tenant, under their security controls."
  },
  {
    category: "Cloud",
    title: "Cloud Platform Engineer",
    summary:
      "Build Terraform landing zones, Kubernetes clusters, and CI/CD pipelines on AWS, Azure, and GCP. Hand each platform over with runbooks and FinOps guardrails so the client's own team can run it."
  },
  {
    category: "ERP",
    title: "SAP S/4HANA Solution Architect",
    summary:
      "Lead ECC to S/4HANA conversions, greenfield builds, and selective data transitions for clients moving ahead of the 2027 deadline. Keep extensions on BTP and ABAP Cloud so the core stays standard and upgradable."
  },
  {
    category: "Security",
    title: "Detection & Response Engineer",
    summary:
      "Write and tune detection rules for our 24\u00d77 managed SOC, on whatever SIEM and endpoint tooling each client already owns. Build response playbooks, tune behavioral baselines, and keep monitoring evidence ready for SOC 2 and CMMC audits."
  },
  {
    category: "Data",
    title: "Data Engineer",
    summary:
      "Migrate legacy warehouses onto Snowflake and Databricks. Build the pipelines, data contracts, and quality tests that put one governed number behind every dashboard, and the lineage that shows where it came from."
  }
];

export const socialResponsibilityCommitments = [
  {
    title: "Real community action",
    body:
      "Not just donations, our team shows up. Founder-led involvement in Rotary social projects, employee volunteer days, and hands-on community support in the regions where we live and work."
  },
  {
    title: "Environmental responsibility",
    body:
      "Remote-first, distributed delivery that cuts commute emissions. We track, measure, and reduce our footprint, because being responsible for the planet isn't optional, it's who we are."
  },
  {
    title: "Diversity, equity & inclusion",
    body:
      "NMSDC Certified Minority Business Enterprise. We hire for merit, build inclusive teams, and believe diverse perspectives build better technology and stronger businesses."
  },
  {
    title: "Building for future generations",
    body:
      "26 years of giving back, mentoring emerging technologists, supporting STEM pathways, and making decisions today that the next generation won't have to undo."
  }
];

export const interestOptions = [
  "ERP & Enterprise Applications",
  "Cloud Modernization (Azure / AWS / GCP)",
  "Cybersecurity & Compliance",
  "AI Shield",
  "AI Readiness",
  "Automation",
  "SAP S/4HANA Implementation",
  "SAP Application Management Services (AMS)",
  "Supply Chain Solutions (EWM, TM, IBP, PP)",
  "SAP BTP & Integration",
  "Enterprise UX (Fiori / UI5)",
  "SAP Clean Core & Upgrades",
  "ABAP & Custom Development",
  "JD Edwards CNC Services",
  "PeopleSoft Implementation & Support",
  "Data & Analytics",
  "Managed IT",
  "Partnership inquiry",
  "Other / not sure"
];

export type ValueAdd = {
  title: string;
  description: string;
};

// Currently unrendered, the homepage ValueAdds section was cut in the minimal
// redesign. Kept for reuse on /services or /about.
export const valueAdds: ValueAdd[] = [
  {
    title: "Certified ERP Consultants",
    description:
      "SAP-, Oracle-, and JD Edwards-certified professionals delivering industry-focused solutions and best practices."
  },
  {
    title: "Discovery & Assessment Workshops",
    description:
      "Business process evaluations and roadmap planning for digital transformation initiatives."
  },
  {
    title: "Accelerators & Reusable Solutions",
    description:
      "Prebuilt frameworks, templates, and automation accelerators for faster project delivery."
  },
  {
    title: "Generative AI & Intelligent Automation",
    description:
      "AI-powered enterprise solutions for analytics, automation, document processing, and decision support."
  },
  {
    title: "Global Delivery Model",
    description:
      "Flexible onsite, offshore, and hybrid engagement models with worldwide delivery capabilities."
  },
  {
    title: "24×7 Production Support",
    description:
      "Continuous monitoring and support services ensuring business continuity and system stability."
  },
  {
    title: "Industry-Specific Expertise",
    description:
      "Experience across manufacturing, retail, pharma, logistics, healthcare, and consumer goods sectors."
  },
  {
    title: "Cloud & Integration Expertise",
    description:
      "Specialized services for cloud platforms, APIs, middleware, and enterprise integrations."
  }
];

export const contactDetails: ContactDetail[] = [
  { label: "General inquiries", value: siteSettings.email },
  { label: "Phone", value: siteSettings.phonePrimary },
  { label: "Alternate phone", value: siteSettings.phoneSecondary },
  { label: "Headquarters", value: siteSettings.address }
];

export function getServiceBySlug(slug: string) {
  return serviceCards.find((service) => service.slug === slug);
}

/* ─── Capability flow ──────────────────────────────────────────────────────
   The same seven services read as a sequence rather than a list: what you run,
   what you modernize, what you get out of it. Managed IT sits on a rail
   underneath, because it spans all three. Shared by the homepage (full cards)
   and the services index (compact map), so the two can't drift apart. */

const capabilityStages: {
  label: string;
  nodes: { slug: string; description: string; includes?: string[]; products?: { name: string; blurb: string }[] }[];
}[] = [
  {
    label: "Secure the estate",
    nodes: [
      {
        slug: "cybersecurity",
        description: "Zero-trust identity, 24\u00d77 SOC, audit-ready SOC 2, HIPAA, PCI and CMMC.",
        includes: [
          "Zero Trust Architecture",
          "Managed Detection & Response",
          "Compliance Readiness",
          "Managed IT"
        ],
        products: [
          { name: "Aegis", blurb: "AI agent security: an authenticated, audited gateway for MCP tool calls." },
          { name: "kaveo", blurb: "Cloud security posture management, read-only, inside your own environment." },
          { name: "Vectasec", blurb: "Integration security for API gateways, brokers and service meshes." }
        ]
      }
    ]
  },
  {
    label: "Build with AI",
    nodes: [
      { slug: "ai-readiness", description: "Assistants, copilots and enterprise AI search, grounded in your own content." },
      { slug: "ai-digital-experience", description: "Websites and portals that personalize, search and automate on their own." }
    ]
  },
  {
    label: "Run and modernize the core",
    nodes: [
      { slug: "erp-optimization", description: "SAP, JD Edwards and PeopleSoft, modernized without missing a beat." },
      { slug: "cloud-modernization", description: "Azure, AWS or GCP, moved incrementally, never rip-and-replace." },
      { slug: "data-analytics", description: "Decision-grade reporting on Snowflake, Databricks, Power BI and Oracle BI." }
    ]
  }
];

const capabilityRail = {
  slug: "managed-it",
  /* The compact map has the catalogue right below it, so it takes the short line */
  shortDescription: "And we run all of it, 24×7.",
  description:
    "And we run all of it, 24×7. Always-on support across cloud, security, ERP and end-user computing."
};

export type CapabilityFlowNode = {
  slug: string;
  title: string;
  iconPath: string;
  description: string;
  /** Stage 01 holds one node against three-node columns, so the Security card
      carries its sub-practices and products to fill the stretched column
      rather than leaving dead space. Per the design canvas. */
  includes?: string[];
  products?: { name: string; blurb: string }[];
};
export type CapabilityFlowStage = { label: string; nodes: CapabilityFlowNode[] };

export function getCapabilityFlow() {
  const resolve = (node: { slug: string; description: string; includes?: string[]; products?: { name: string; blurb: string }[] }): CapabilityFlowNode[] => {
    const service = getServiceBySlug(node.slug);
    return service
      ? [{ slug: node.slug, title: service.title, iconPath: service.iconPath, description: node.description, includes: node.includes, products: node.products }]
      : [];
  };

  const stages: CapabilityFlowStage[] = capabilityStages.map((stage) => ({
    label: stage.label,
    nodes: stage.nodes.flatMap((node) => resolve(node))
  }));

  const railService = getServiceBySlug(capabilityRail.slug);
  if (!railService) return { stages, rail: null };

  const nodeCount = stages.reduce((total, stage) => total + stage.nodes.length, 0);
  return {
    stages,
    rail: {
      slug: capabilityRail.slug,
      /* Numbered as the last of the seven, continuing the stage numbering */
      index: String(nodeCount + 1).padStart(2, "0"),
      title: railService.title,
      description: capabilityRail.description,
      shortDescription: capabilityRail.shortDescription
    }
  };
}

/* Maps service slugs to the matching interestOptions entry so service-page CTAs
   and the calculator can preselect the contact form via ?interest=. Values must
   match interestOptions exactly. */
export const serviceInterestMap: Record<string, string> = {
  "erp-optimization": "ERP & Enterprise Applications",
  /* Was "SAP Solutions", which is not an interestOptions entry, so the form's
     includes() guard dropped it and the SAP page's CTA preselected nothing. */
  "sap-solutions": "SAP S/4HANA Implementation",
  "cloud-modernization": "Cloud Modernization (Azure / AWS / GCP)",
  "cybersecurity": "Cybersecurity & Compliance",
  /* The three security sub-practices had no entry at all, so their CTAs
     landed on the form with nothing selected. */
  "zero-trust-architecture": "Cybersecurity & Compliance",
  "managed-detection-response": "Cybersecurity & Compliance",
  "compliance-readiness": "Cybersecurity & Compliance",
  "ai-readiness": "AI Readiness",
  "ai-digital-experience": "AI Readiness",
  "data-analytics": "Data & Analytics",
  "managed-it": "Managed IT"
};

/* ── Resource center ─────────────────────────────────────────────────── */

export type ResourceSection = {
  heading: string;
  body?: string;
  bullets?: string[];
};

export type ResourceGuide = {
  slug: string;
  category: "White Paper" | "Guide" | "Checklist" | "Roadmap";
  title: string;
  /** Shorter <title>/OG title (≤55 chars), falls back to title */
  seoTitle?: string;
  description: string;
  readTime: string;
  relatedServices: string[]; // service slugs for the sidebar
  sections: ResourceSection[];
  /** id of the leader (see `leadership`) who wrote or reviewed the piece.
      Unset = no byline; the page credits Vibrant Inc. Never guess one. */
  authorId?: string;
  /** Day it was first published, "YYYY-MM-DD" ("YYYY-MM" if only the month
      is known). Unset = no "Published" line. Never guess one. */
  published?: string;
};

/* TODO(vibrant): each guide needs two facts only Vibrant can supply, and
   until they are filled in the page shows no byline and no "Published" date:
     authorId   which leader wrote or reviewed it (an id from `leadership`)
     published  the day it was first published
   For reference, all five guides first appear in this repository on
   2026-07-20; that is when the text was written, not necessarily when it
   was published. */
export const resourceGuides: ResourceGuide[] = [
  {
    slug: "sap-s4hana-migration-guide",
    category: "Guide",
    title: "SAP S/4HANA Migration Guide",
    description:
      "Greenfield, brownfield, or selective data transition? A practical walkthrough of the three S/4HANA migration paths, phases, and the pitfalls that blow budgets.",
    readTime: "9 min read",
    relatedServices: ["sap-solutions", "sap-solutions", "sap-solutions"],
    sections: [
      {
        heading: "Choosing your migration path",
        body:
          "There are three ways to get to S/4HANA, and the right one depends on how much of your current system is worth keeping. Greenfield means a fresh implementation, best when your ECC system carries years of process debt you'd rather not bring along. Brownfield (system conversion) keeps your configuration, custom code, and history, fastest and cheapest when your current system is fundamentally sound. Selective data transition sits in between: a new system, but with chosen data and configuration migrated, powerful for mergers, carve-outs, and multi-instance consolidations, at the cost of more planning."
      },
      {
        heading: "Building the business case",
        body:
          "Boards don't fund technology upgrades; they fund outcomes. The strongest S/4HANA cases stack three layers: unavoidable facts (ECC mainstream maintenance ends in 2027), hard savings (infrastructure, database licensing, integration simplification), and new capability (real-time close, embedded analytics, clean-core extensibility). Put a number on the cost of doing nothing, rising support costs and shrinking ECC talent pool included."
      },
      {
        heading: "The migration timeline",
        bullets: [
          "Discover (4–8 weeks): system assessment, custom-code analysis, data profiling, path decision",
          "Prepare (4–6 weeks): business case, team formation, environment provisioning, cleanup start",
          "Convert / Build (3–9 months): the conversion or new build, integration rework, custom-code remediation",
          "Test (6–10 weeks): multiple conversion rehearsals, integration testing, user acceptance, performance",
          "Cutover (1 weekend, planned like a moon landing): final conversion run, validation, go/no-go gates",
          "Hypercare (4–8 weeks): on-site support, issue triage, stabilization, handover to AMS"
        ]
      },
      {
        heading: "The pitfalls that blow up budgets",
        bullets: [
          "Skipping custom-code analysis until after the path decision, it changes the answer",
          "Treating data cleanup as a technical task instead of a business one",
          "One conversion rehearsal instead of three, the third run is where the timeline gets real",
          "No decision-maker in the cutover room",
          "Letting the integration list grow during the project instead of freezing scope"
        ]
      },
      {
        heading: "Clean core from day one",
        body:
          "Whatever path you choose, adopt the clean-core discipline immediately: keep the S/4HANA core as close to standard as possible and build extensions on BTP with released APIs. It's the difference between future upgrades taking weeks versus quarters, and it's much easier to enforce from day one than to retrofit."
      }
    ]
  },
  {
    slug: "ai-readiness-checklist",
    category: "Checklist",
    title: "AI Readiness Checklist",
    description:
      "20 checkpoints across data, talent, infrastructure, and governance to score your organization before the first AI dollar is spent.",
    readTime: "6 min read",
    relatedServices: ["ai-readiness", "data-analytics", "ai-readiness"],
    sections: [
      {
        heading: "Data foundation",
        bullets: [
          "A defined owner exists for each core data domain (customer, product, finance, operations)",
          "Critical reports reconcile, two teams asking the same question get the same number",
          "Data needed for your first AI use cases is accessible without a 6-month integration project",
          "PII and sensitive data are classified, with access controls that would survive an audit",
          "History depth is sufficient (most forecasting use cases want 2–3 years of clean history)"
        ]
      },
      {
        heading: "Talent & operating model",
        bullets: [
          "At least one business leader owns an AI use case with a KPI attached, not 'innovation' in the abstract",
          "You can name the people who will maintain a model after the consultants leave",
          "The teams whose workflow changes have been told, and someone owns that change",
          "There's a defined path from pilot to production, with budget for the production half",
          "Legal/compliance has reviewed how you'll handle AI-generated output in your industry"
        ]
      },
      {
        heading: "Infrastructure & security",
        bullets: [
          "Your cloud platform supports the AI services you plan to use without a migration first",
          "Model access is gated by identity, not shared API keys in a spreadsheet",
          "Cost guardrails exist, token and compute budgets with alerts, per use case",
          "A sandbox exists where teams can experiment without touching production data",
          "Vendor AI features (in your ERP, CRM, service desk) are inventoried, you may already own what you're about to buy"
        ]
      },
      {
        heading: "Governance & responsible AI",
        bullets: [
          "A human owns every decision an AI system influences, on paper, not in spirit",
          "You log model inputs and outputs somewhere you could actually retrieve them",
          "There's a defined review before any AI output reaches a customer",
          "Bias and quality are measured for use cases that touch people (hiring, credit, pricing)",
          "You know which regulations apply (EU AI Act, sector rules) and someone tracks them"
        ]
      },
      {
        heading: "Scoring your result",
        body:
          "Count your checked boxes. 16–20: you're ready, pick the highest-ROI use case and move. 10–15: ready for pilots, not production; fix the gaps in parallel. Below 10: spend the next two quarters on data and governance foundations first, an AI pilot on a weak foundation produces a demo, not a capability. Either way, the checklist tells you exactly what to fix and in what order."
      }
    ]
  },
  {
    slug: "erp-modernization-roadmap",
    category: "Roadmap",
    title: "ERP Modernization Roadmap",
    description:
      "An ERP modernization roadmap you can defend to the board: assess, rationalize, sequence, execute, measure. A sequenced plan for moving off legacy ERP.",
    readTime: "8 min read",
    relatedServices: ["erp-optimization", "sap-solutions", "managed-it"],
    sections: [
      {
        heading: "Assess the estate",
        body:
          "Start with an unsentimental inventory: every ERP instance, version, customization, interface, and the business capability each one serves. Score each on three axes, business fit (does it still match how you operate?), technical health (support status, security posture, talent availability), and cost of ownership (licenses, infrastructure, people). Most estates cluster into keep, fix, and replace buckets faster than you'd expect."
      },
      {
        heading: "Rationalize & prioritize",
        body:
          "Modernization fails when it's framed as 'replace everything.' The defensible version sequences by risk and value: systems out of vendor support get dates, not debates. Overlapping instances consolidate. Heavily customized modules get re-evaluated against today's standard functionality. ERP products have absorbed a decade of the customizations you're paying to maintain."
      },
      {
        heading: "Sequencing the program",
        bullets: [
          "Wave 0, foundations: integration platform, data quality, environment strategy, governance",
          "Wave 1, burning platforms: anything out of support or blocking the business",
          "Wave 2, high-value consolidation: duplicate instances, finance harmonization",
          "Wave 3, experience & intelligence: analytics, automation, user-experience modernization",
          "Rule of thumb: no wave longer than 9 months, every wave ends with something in production"
        ]
      },
      {
        heading: "Execution & change management",
        body:
          "Run each wave with senior-led delivery and weekly demos. ERP programs die in the dark. Pair every technical workstream with a named business owner. Budget change management at 10–15% of program cost; adoption is engineered, not assumed. And keep a stabilization period in every wave plan, the go-live isn't the finish line, the first clean month-end close is."
      },
      {
        heading: "Measuring ROI",
        bullets: [
          "Run-cost per user before and after (licenses + infrastructure + support headcount)",
          "Days to close the books, the classic ERP health metric for a reason",
          "Interface count and integration incident rate",
          "Percentage of transactions touched by a human that didn't need to be",
          "Time to onboard an acquisition onto your ERP, the hidden strategic metric"
        ]
      }
    ]
  },
  {
    slug: "cloud-migration-checklist",
    category: "Checklist",
    title: "Cloud Migration Checklist",
    description:
      "What to verify before, during, and after a production cloud migration: landing zones, security, migration waves, cutover, and the first 90 days of FinOps.",
    readTime: "7 min read",
    relatedServices: ["cloud-modernization", "managed-it", "cybersecurity"],
    sections: [
      {
        heading: "Before you migrate",
        bullets: [
          "Application inventory with owners, dependencies, and a 6R disposition (rehost, replatform, refactor, retire, retain, repurchase)",
          "Baseline performance metrics captured, you can't prove 'it's slower now' claims wrong without them",
          "Licensing reviewed for cloud terms (some vendors price differently on shared tenancy)",
          "Egress and DR costs modeled, not discovered",
          "A named decision-maker for each application's go/no-go"
        ]
      },
      {
        heading: "Landing zone & security",
        bullets: [
          "Account/subscription structure with separated prod and non-prod",
          "Identity federated to your directory, no local cloud admin accounts",
          "Network segmentation and private connectivity (ExpressRoute / Direct Connect) in place",
          "Guardrails as policy-as-code: encryption on, public buckets blocked, regions restricted",
          "Centralized logging and alerting live before the first workload lands"
        ]
      },
      {
        heading: "Migration waves",
        bullets: [
          "Wave 1 is low-risk, internal, and rehearsable, never the ERP",
          "Each wave has a rollback plan that's been read by someone other than its author",
          "Dependencies migrate together or get a latency test first",
          "Every migrated app gets a burn-in period before its old environment is decommissioned",
          "Decommission dates are in the plan, the savings aren't real until the old servers are off"
        ]
      },
      {
        heading: "Cutover weekend",
        bullets: [
          "A minute-by-minute runbook with named owners and go/no-go checkpoints",
          "DNS TTLs dropped in advance",
          "Data sync validated with counts and checksums, not vibes",
          "Comms drafted for both outcomes, success and rollback",
          "The first business-day-after has extra support staffed, not hoped for"
        ]
      },
      {
        heading: "The first 90 days. FinOps",
        bullets: [
          "Right-size everything 30 days in, lift-and-shift sizing is always generous",
          "Reserved instances / savings plans purchased once usage stabilizes",
          "Orphaned resources (unattached disks, idle IPs, forgotten snapshots) swept monthly",
          "Showback per team or product so cost has an owner",
          "One cost-anomaly alert that a human actually reads"
        ]
      }
    ]
  },
  {
    slug: "vibrant-method-white-paper",
    seoTitle: "The VIBRANT Method: Agile Enterprise Delivery",
    category: "White Paper",
    title: "The VIBRANT Method™. Agile Delivery for Enterprise Programs",
    description:
      "A seven-phase agile framework that keeps ERP, cloud, and AI programs on time and on budget without disrupting operations.",
    readTime: "5 min read",
    relatedServices: ["erp-optimization", "cloud-modernization", "ai-readiness"],
    sections: [
      {
        heading: "Why enterprise programs fail",
        body:
          "Large technology programs rarely fail on technology. They fail on ambiguity, value never defined, scope never frozen, adoption never owned. Waterfall hides these failures until late; pure product-team agile ignores the governance enterprises actually need. The VIBRANT Method is our answer: agile execution inside enterprise accountability."
      },
      {
        heading: "Seven letters, seven phases",
        bullets: [
          "V. Value Discovery: current state, pain points, and measurable success criteria before anything is built",
          "I. Iterative Design: architecture and roadmap co-created in working sessions, not handed down in a binder",
          "B. Build in Sprints: senior-led agile sprints, weekly demos, tight change control",
          "R. Refine & Validate: continuous testing and user validation inside each sprint",
          "A. Activate & Adopt: go-live with hypercare, training, and engineered adoption",
          "N. Nurture & Optimize: managed support, quarterly reviews, continuous improvement",
          "T. Transform & Scale: KPIs move, the platform scales, the roadmap evolves"
        ]
      },
      {
        heading: "What makes it agile, and what makes it enterprise",
        body:
          "Agile: two-week sprints, demos every Friday, a groomed backlog the client can reprioritize, and working software as the only measure of progress. Enterprise: phase gates with go/no-go criteria, architecture review before build, a change-control board for scope, and audit-ready documentation produced as a by-product of delivery rather than as an afterthought."
      },
      {
        heading: "The operating rhythm",
        body:
          "Every engagement runs the same weekly cadence: Monday sprint planning, Friday demo, a written status your CFO can read in ninety seconds, and a monthly steering committee with decisions, not updates, on the agenda. Escalations reach a Vibrant principal within one business day. It's a rhythm clients keep long after go-live, because it works."
      }
    ]
  }
];

export type Insight = {
  slug: string;
  title: string;
  /** Shorter <title>/OG title (≤55 chars), falls back to title */
  seoTitle?: string;
  date: string;
  tag: string;
  summary: string;
  body: string[];
  relatedServices: string[]; // service slugs, "Put this into practice" links
  /** id of the leader (see `leadership`) who wrote or reviewed the piece.
      Unset = no byline; the page credits Vibrant Inc. Never guess one. */
  authorId?: string;
  /** Exact day it was published, "YYYY-MM-DD". Unset = the page shows the
      month in `date` and the structured data declares no publication day. */
  published?: string;
};

const MONTH_NAMES = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** "July 2026" -> "2026-07", for a <time datetime>. Undefined if the label
    is not a month and a year. */
export function monthToIso(label: string): string | undefined {
  const [month, year] = label.trim().split(/\s+/);
  const m = MONTH_NAMES.indexOf((month ?? "").toLowerCase());
  return m >= 0 && /^\d{4}$/.test(year ?? "") ? `${year}-${String(m + 1).padStart(2, "0")}` : undefined;
}

/* TODO(vibrant): each article needs `authorId` (which leader wrote or
   reviewed it) and `published` (the exact day; today only the month in
   `date` is recorded). Until then the page shows the month, no byline, and
   the structured data declares no publication day. */
export const insights: Insight[] = [
  {
    slug: "five-signs-your-erp-is-costing-too-much",
    seoTitle: "Five Signs Your ERP Costs Too Much",
    relatedServices: ["erp-optimization", "sap-solutions", "managed-it"],
    title: "Five Signs Your ERP Is Costing More Than It Should",
    date: "July 2026",
    tag: "ERP",
    summary:
      "Rising maintenance, shadow spreadsheets, and a shrinking talent pool: the symptoms of an overpriced ERP show up long before the invoice does.",
    body: [
      "ERP cost problems rarely announce themselves. They accumulate quietly: another year of maintenance uplift, another customization nobody remembers the reason for, another spreadsheet built because the system report 'doesn't quite work.' By the time the run-rate gets executive attention, the estate has usually been overpaying for years.",
      "The five signs we see most: maintenance and support costs rising faster than usage; a customization portfolio nobody can fully inventory; month-end close that takes longer every year; critical knowledge held by one or two people near retirement; and a growing shadow layer of spreadsheets and Access databases doing what the ERP was bought to do.",
      "None of these requires a rip-and-replace to fix. A customization rationalization pass, targeted managed services, and a version strategy decided on the numbers routinely cut ERP run costs 20–30%, and that saving funds the modernization already on the board’s agenda.",
      "Start with a two-week assessment: inventory, cost baseline, and a keep/fix/replace map. It's the cheapest money an ERP owner can spend."
    ]
  },
  {
    slug: "genai-start-with-the-workflow",
    seoTitle: "Enterprise GenAI: Start with the Workflow",
    relatedServices: ["ai-readiness", "ai-readiness"],
    title: "GenAI in the Enterprise: Start with the Workflow, Not the Model",
    date: "June 2026",
    tag: "AI",
    summary:
      "The model is the easy part. Value comes from picking a workflow where minutes saved multiply, and wiring AI into it properly.",
    body: [
      "Most enterprise GenAI conversations start in the wrong place: which model, which vendor, which platform. Those questions matter, but they're third. The first question is: which workflow, done thousands of times a year by expensive people, has a step where a draft would save real minutes?",
      "Contract review first-pass. Support ticket triage and suggested responses. RFP response assembly. Invoice exception handling. These aren't glamorous, but they share the profile that works: high volume, text-heavy, a human already reviews the output, and minutes saved multiply across a team.",
      "The second question is integration: AI that lives in a separate tab gets abandoned in six weeks. AI that appears inside the tool people already use, the CRM, the service desk, the ERP, compounds. That's an engineering problem, not a data-science one, and it's where most of the real work lives.",
      "Only then pick the model. By that point the choice is usually obvious from the workflow's privacy, latency, and cost constraints, and you'll have a KPI to hold it accountable to."
    ]
  },
  {
    slug: "zero-trust-is-a-roadmap",
    relatedServices: ["cybersecurity", "cybersecurity"],
    title: "Zero Trust Is a Roadmap, Not a Product",
    date: "May 2026",
    tag: "Security",
    summary:
      "Nobody sells zero trust in a box. It's a multi-year re-architecture of identity, network, and access. Sequenced right, it pays for itself early.",
    body: [
      "Every security vendor now sells 'zero trust.' None of them can, because zero trust isn't a product, it's an architectural principle: never trust by default, verify explicitly, grant least privilege, assume breach. Getting there is a sequence of projects, not a purchase order.",
      "The sequence that works: identity first (MFA everywhere, single directory, conditional access), because identity is the new perimeter. Then device posture, you can't trust a session from a laptop you know nothing about. Then network segmentation, replacing the flat internal network where one phished credential reaches everything. Application-level access policies come last, once the foundations make them meaningful.",
      "The early phases pay for themselves fast: MFA and conditional access alone neutralize the majority of credential-based attacks, still the most common breach entry point. That makes zero trust one of the rare security programs where the first budget request is also the highest-ROI one.",
      "Treat it as a two-to-three-year roadmap with quarterly milestones, and measure progress in attack paths eliminated, not tools deployed."
    ]
  },
  {
    slug: "clean-core-discipline",
    seoTitle: "SAP Clean Core: Upgrade in Weeks, Not Quarters",
    relatedServices: ["sap-solutions", "sap-solutions"],
    title: "Clean Core: The Discipline That Makes S/4HANA Upgrades Cheap",
    date: "April 2026",
    tag: "SAP",
    summary:
      "Every customization inside the core is a tax on every future upgrade. Clean core moves them out, and turns upgrades from projects into events.",
    body: [
      "Ask anyone who has run an ECC upgrade what made it expensive, and the answer is always the same: the customizations. Thousands of custom objects, each needing analysis, remediation, and retesting, that's where the quarters and the millions go.",
      "Clean core is the discipline that stops the cycle: keep the S/4HANA core as standard as possible, and build what makes you different as extensions on BTP using released APIs. The core stays upgradeable; your differentiation lives where SAP's upgrades can't break it.",
      "The payoff is structural. Customers who hold the discipline upgrade S/4HANA in weeks, with regression testing focused on a stable, documented API surface. Customers who don't are quietly rebuilding the same upgrade debt they just paid to escape.",
      "The hard part isn't technical, it's governance. Every 'small tweak in the core' request needs a gate: can this be standard config? An extension? Only then, core. Hold that line for two years and upgrades become a line item, not a program."
    ]
  }
];

export function getResourceGuideBySlug(slug: string) {
  return resourceGuides.find((guide) => guide.slug === slug);
}

export function getInsightBySlug(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}

/* ── Internal-linking maps ─────────────────────────────────────────────── */

export type RelatedResourceRef = { slug: string; type: "guide" | "insight" | "tool" };

/* Which guides/articles/tools each service page should surface. The "tool"
   type resolves to the S/4HANA cost calculator. */
export const serviceRelatedResources: Record<string, RelatedResourceRef[]> = {
  "erp-optimization": [
    { slug: "erp-modernization-roadmap", type: "guide" },
    { slug: "five-signs-your-erp-is-costing-too-much", type: "insight" }
  ],
  "sap-solutions": [
    { slug: "sap-s4hana-migration-guide", type: "guide" },
    { slug: "sap-cost-calculator", type: "tool" }
  ],
  "cybersecurity": [
    { slug: "zero-trust-is-a-roadmap", type: "insight" },
    { slug: "vibrant-method-white-paper", type: "guide" }
  ],
  "cloud-modernization": [
    { slug: "cloud-migration-checklist", type: "guide" }
  ],
  "ai-readiness": [
    { slug: "ai-readiness-checklist", type: "guide" },
    { slug: "genai-start-with-the-workflow", type: "insight" }
  ],
  "data-analytics": [
    { slug: "ai-readiness-checklist", type: "guide" }
  ],
  "managed-it": [
    { slug: "five-signs-your-erp-is-costing-too-much", type: "insight" }
  ]
};

export type ResolvedResource = {
  href: string;
  title: string;
  category: string;
  readTime?: string;
};

export function getRelatedResourcesForService(slug: string): ResolvedResource[] {
  const refs = serviceRelatedResources[slug] ?? [];
  return refs.flatMap((ref): ResolvedResource[] => {
    if (ref.type === "tool") {
      return [{
        href: "/resources/sap-cost-calculator",
        title: "SAP S/4HANA Cost Calculator",
        category: "Interactive tool"
      }];
    }
    if (ref.type === "guide") {
      const g = getResourceGuideBySlug(ref.slug);
      return g ? [{ href: `/resources/${g.slug}`, title: g.title, category: g.category, readTime: g.readTime }] : [];
    }
    const i = getInsightBySlug(ref.slug);
    return i ? [{ href: `/resources/${i.slug}`, title: i.title, category: i.tag }] : [];
  });
}

/* Curated same-family sidebar links per service, replaces the old
   uncurated everything-but-this-page list. Unmapped slugs fall back to
   same-category, then featured cards. */
export const serviceRelatedServices: Record<string, string[]> = {
  "erp-optimization": ["sap-solutions", "managed-it", "cloud-modernization", "data-analytics"],
  "sap-solutions": ["erp-optimization", "cloud-modernization", "managed-it", "data-analytics"],
  "cloud-modernization": ["managed-it", "cybersecurity", "data-analytics", "sap-solutions"],
  /* Cybersecurity is the parent of the three depth pages, so it lists them
     first. They carry hideFromGrid, which keeps them out of the seven-card
     grid, and until this was here the ONLY link to them was the desktop
     mega-menu. That panel is hidden below lg, so all three were unreachable
     on mobile despite being in the sitemap. */
  "cybersecurity": [
    "zero-trust-architecture",
    "managed-detection-response",
    "compliance-readiness",
    "managed-it",
    "cloud-modernization"
  ],
  "zero-trust-architecture": ["cybersecurity", "managed-detection-response", "compliance-readiness", "managed-it"],
  "managed-detection-response": ["cybersecurity", "zero-trust-architecture", "compliance-readiness", "managed-it"],
  "compliance-readiness": ["cybersecurity", "zero-trust-architecture", "managed-detection-response", "data-analytics"],
  "ai-readiness": ["data-analytics", "cloud-modernization", "erp-optimization"],
  "data-analytics": ["ai-readiness", "cloud-modernization", "sap-solutions"],
  "managed-it": ["cybersecurity", "cloud-modernization", "erp-optimization", "sap-solutions"]
};

export function getRelatedServices(slug: string, count = 5) {
  const curated = serviceRelatedServices[slug];
  if (curated) {
    return curated
      .map((s) => serviceCards.find((c) => c.slug === s))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .slice(0, count);
  }
  const self = getServiceBySlug(slug);
  const sameCategory = serviceCards.filter(
    (c) => c.slug !== slug && c.category && c.category === self?.category
  );
  const pool = sameCategory.length ? sameCategory : serviceCards.filter((c) => c.featured && c.slug !== slug);
  return pool.slice(0, count);
}

/* ── Case studies, shared data, surfaced on home + matching service pages ── */

export type CaseStudy = {
  sector: string;
  challenge: string;
  result: string;
  metric: string;
  metricLabel: string;
  service: string;
  slug: string;          // primary service link
  relatedSlugs: string[]; // every service page that should show this proof
};

export const caseStudies: CaseStudy[] = [
  {
    sector: "Global Manufacturer",
    challenge:
      "Aging SAP ECC blocking innovation, with 200+ heavily customized objects making upgrades risky",
    result:
      "SAP S/4HANA brownfield migration with custom-code cleanup, clean core achieved, go-live on time.",
    metric: "40%",
    metricLabel: "faster month-end close",
    service: "SAP S/4HANA",
    slug: "sap-solutions",
    relatedSlugs: ["sap-solutions", "erp-optimization"]
  },
  {
    sector: "Retail Distributor",
    challenge:
      "Warehouse operations relying on manual processes, picking errors and inventory inaccuracy growing",
    result:
      "SAP EWM rollout across 8 distribution centers with mobile RF integration and automated cycle counting.",
    metric: "$3M+",
    metricLabel: "annual savings",
    service: "Supply Chain Solutions",
    slug: "sap-solutions",
    relatedSlugs: ["sap-solutions", "sap-integration"]
  },
  {
    sector: "Healthcare Network",
    challenge:
      "Fragmented on-prem data across 12 hospitals preventing unified executive reporting",
    result:
      "Unified data platform on Azure with automated pipelines, leadership now has one source of truth.",
    metric: "60%",
    metricLabel: "faster reporting",
    service: "Cloud Modernization",
    slug: "cloud-modernization",
    relatedSlugs: ["cloud-modernization", "data-analytics", "managed-it"]
  }
];

export function getCaseStudyForService(slug: string) {
  return caseStudies.find((cs) => cs.relatedSlugs.includes(slug));
}

/* Static-export deploys under a basePath (GitHub Pages project site) don't
   rewrite raw hrefs to public/ files, prefix them explicitly. */
export const withBasePath = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;

// ───── Legacy aliases for compatibility ─────
export const techPills = serviceCards.map((s) => s.title);
export const proofPoints = trustBadges.map((b) => ({ value: b.label, label: b.sub }));
export const companyFacts = aboutFacts;
export const officialHighlights = serviceCards.map((s) => s.summary);
export const newsItems = [
  {
    title: "Celebrating 26 Years of Innovation and Trust",
    summary:
      "Vibrant marks twenty-six years of serving businesses across North America with technology and transformation solutions."
  }
];
export const careersHighlights = [
  "Senior work, real ownership, and colleagues who've been here for years, that's the career case for Vibrant.",
  "Consultants are distributed across the country and travel to client sites as required, while the company is headquartered in Princeton, New Jersey.",
  "We emphasize customer satisfaction, employee satisfaction, work-life balance, and ongoing training."
];
export const testimonials: { name: string; role: string; quote: string }[] = [];
export const serviceDeliveryModel = deliverySteps.map((d) => `${d.title}: ${d.body}`);
export const socialResponsibility = socialResponsibilityCommitments.map((c) => c.body);
