import type { Faq } from "@/content/service-depth";

/**
 * The long-form part of a guide or an article: sections that follow the
 * existing text and take a short piece to guide length, and the questions a
 * reader asks next. Keyed by the resource's slug (resourceGuides and
 * insights in site-content.ts); a resource with no entry renders as before.
 *
 * Same rules as content/service-depth.ts.
 */
export type ResourceDepth = {
  sections: { heading: string; body: string[]; bullets?: string[] }[];
  faqs: Faq[];
};

export const resourceDepth: Record<string, ResourceDepth> = {
  "zero-trust-is-a-roadmap": {
    sections: [
      {
        heading: "Identity: what done looks like",
        // TODO(vibrant): name the directory and identity platforms you deliver on, if you want them listed here. None are named on the site today.
        body: [
          "Identity work is mostly consolidation. Every employee, contractor, and admin account ends up in one directory. Service accounts that cannot move there are inventoried where they live. Every account has an owner on record. Older sign-in methods that cannot ask for a second factor get retired or blocked, because one open side door undoes the rest. Admin rights move to separate accounts used only for admin work.",
          "You are ready for the next stage when:"
        ],
        bullets: [
          "Every account maps to a named person or system owner",
          "No person can sign in without MFA, administrators included",
          "Conditional access rules are enforced, not only written",
          "One offboarding process removes a departing user's access everywhere"
        ]
      },
      {
        heading: "Device posture: decide what an unknown laptop gets",
        body: [
          "This stage adds a second question to every access decision: what is the request coming from? Start with a device inventory you believe, then set the minimum state a device must be in: disk encrypted, operating system supported and patched, endpoint protection running. Feed that state into your conditional access rules.",
          "The harder call is unmanaged devices. Contractor laptops and personal phones will not go away, so give them narrow, deliberate access instead of a quiet exception. Move on when an unknown or out-of-date device automatically gets less access than a healthy one, and someone owns the exceptions list."
        ]
      },
      {
        heading: "Network segmentation: map the traffic before you block it",
        body: [
          "Segmentation stalls when it starts with firewall rules. Start with what talks to what: record real traffic between users, servers, and admin interfaces, then group systems by the job they do and the data they hold. Put the systems that hold regulated data, and the paths administrators use, behind their own boundaries first.",
          "Run each new rule in monitoring mode, read what it would have blocked, then enforce it. Tell the team that watches your logs, so a blocked connection reads as a signal, not a mystery outage. Move on when a compromised workstation can no longer reach servers it has no reason to talk to."
        ]
      },
      {
        heading: "Application-level access: a rule per application, not per network",
        body: [
          "The last stage replaces \"on the network\" with \"allowed to use this application\". Each application gets its own rule: which roles, from which device state, under which conditions. Remote users reach named applications, not a whole subnet. Software gets the same treatment: services and scripts hold credentials too, and each needs an owner and a scope.",
          "A rule per application is only as good as the identity and device signals it reads. This stage also never fully ends: every new application arrives needing a rule."
        ]
      },
      {
        heading: "How to measure progress",
        // TODO(vibrant): an anonymized example of attack paths closed in one phase of a real program, if one can be published.
        body: [
          "An attack path is a chain of steps from somewhere an attacker can start, such as a phished account, to something you cannot afford to lose. Write down the paths that exist today, then report each quarter which ones are closed and what closed them. In AWS, part of this can be automated: Vibrant kaveo, our cloud security posture management product for AWS, traces paths from internet-facing resources to crown jewels and ranks choke points by how many paths they cut. That covers AWS, not your on-prem network.",
          "Two public references give you a shared vocabulary for the program. NIST SP 800-207 defines zero trust architecture and its principles. The CISA Zero Trust Maturity Model describes maturity across identity, devices, networks, applications and workloads, and data. Use them to check coverage, not as a checklist to finish.",
          "Between path reviews, track counts that should fall toward zero:"
        ],
        bullets: [
          "User accounts that can sign in without MFA",
          "Devices with unknown posture that still get full access",
          "Servers a user workstation can reach with no business reason",
          "Applications still reached through broad network access"
        ]
      },
      {
        heading: "The mistakes that stall programs",
        body: ["Zero trust programs rarely stall on technology. They stall on order and ownership."],
        bullets: [
          "Buying the product before drawing the map, so the tool defines the architecture",
          "Starting with segmentation because the network team has the budget",
          "Leaving service and admin accounts for later, though attackers want them most",
          "Enforcing on day one, breaking a business process, and rolling back for good",
          "Running a phase by committee, with no single named owner"
        ]
      },
      {
        heading: "Where to start in the first quarter",
        // TODO(vibrant): typical length of the mapping and roadmap work and of the first identity phase, if you want to state one. No duration is given on the site today.
        body: ["The first quarter is identity work. Take these in order."],
        bullets: [
          "List every identity store and every way a person or system can sign in",
          "Record today's attack paths, so later quarters have a baseline",
          "Close the MFA gaps, starting with administrators and remote access",
          "Block or retire sign-in methods that cannot support MFA",
          "Choose the directory that becomes the single source, and plan the moves into it",
          "Write the first conditional access rules and run them in monitoring mode before enforcing"
        ]
      }
    ],
    faqs: [
      {
        q: "Do we need to replace our VPN and firewalls to start on zero trust?",
        a: "No. Identity and device posture, the first two stages of a zero trust roadmap, change how sign-ins are decided, not how traffic moves, so they work with the network you have. Firewalls stay in place through network segmentation and usually take on new rules. Broad VPN access is what application-level access policy narrows, one application at a time. Whether any product needs replacing depends on what your current tools can enforce."
      },
      {
        q: "Can a small security team run a zero trust program?",
        a: "Yes, if the roadmap is cut to fit. Give each zero trust phase one named owner and a scope that person's team can finish alongside daily work. Outside architects can carry a phase where you lack people, but ownership of the directory, the access rules, and the exceptions list should stay with your team."
      },
      {
        q: "Does zero trust make us compliant with SOC 2, HIPAA, PCI DSS, or CMMC?",
        a: "Not by itself. SOC 2, HIPAA, PCI DSS, and CMMC each ask for controls well beyond access, and for evidence that the controls ran. Zero trust work strengthens the access side: who can reach what, how they prove who they are, and how access is limited and logged. Policies, evidence, and the audit or assessment itself are separate work. Our zero trust work includes control mapping for the access requirements in each of them."
      },
      {
        // TODO(vibrant): the call to action under each article says "principal architect" and the home page says "senior advisor". Confirm which title to use for the 30-minute call; this answer names neither.
        q: "What do we get from zero trust architecture work with Vibrant?",
        a: "We map how identity, devices, and network access work today, across cloud and on-prem, then design the target state. The output is a roadmap in quarterly phases, each with an owner and a defined scope. Our architects can stay on to deliver those phases, starting with identity. The first step is a 30-minute call, and what goes into the roadmap depends on what the mapping finds."
      }
    ]
  }
};

export const getResourceDepth = (slug: string): ResourceDepth | undefined => resourceDepth[slug];
