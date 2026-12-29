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
        title: "Start from the logs you already have",
        body: "We connect AI Shield to the SIEM, endpoint, identity, and cloud logs you already pay for. Nothing is ripped out. The first conversation is about which systems report in today and which matter most to the business."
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
      "Reports on what happened and what the evidence showed",
      "Monitoring evidence gathered in the form auditors ask for"
    ],
    engagement: [
      "It starts with a 30-minute call with a senior advisor, to understand your situation and share what we would typically recommend. Bring the basics: which SIEM and endpoint tools you run, how alerts are handled today, and what is prompting the change.",
      // TODO(vibrant): typical onboarding duration, the minimum contract term if there is one, and the pricing model (per endpoint, per log volume, flat monthly fee) if you want it described.
      "Onboarding comes first: connecting AI Shield to your log sources, tuning the baselines, and writing the playbooks with your engineers. Then the service itself: detection, triage, escalation, containment by the agreed playbook, and reporting.",
      // TODO(vibrant): do managed detection and response clients get a quarterly business review? The site states it for delivery in general and for SAP application management, not for this service.
      "Your SIEM and your systems stay yours. We watch, investigate, and act within what the playbooks allow. When systems or on-call contacts change, tell us, so the playbooks stay current."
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
        q: "How quickly will you respond to an incident?",
        a: "The slowest part of most incidents is waiting for permission, so we remove that wait. Containment decisions are agreed with your engineers in advance, and the playbook runs when a threat is confirmed, day or night. Anything a playbook does not cover, our analysts escalate to your team. Ask us on the first call what response targets we can commit to for your environment."
      },
      {
        q: "Will managed detection and response reduce the alert noise our team deals with?",
        a: "That is the intent, and we will not promise a number. Baselines are tuned to your own users and systems, and our analysts triage alerts before anything is escalated to your engineers. The aim is your engineers back on project work instead of alert triage."
      },
      {
        q: "Does this satisfy our audit requirements for monitoring?",
        a: "It supports them. It does not satisfy them alone. The monitoring evidence we gather helps with the logging, monitoring, and incident response parts of SOC 2, HIPAA, PCI DSS, and CMMC. It does not make you compliant, and we are not your auditor. The other controls stay with you, and our compliance readiness service can help you map them and gather the evidence."
      },
      {
        // TODO(vibrant): what you offer a company that has no SIEM yet (help choosing one, a hosted option, nothing), so this answer can say.
        q: "What do we need to have in place before we start?",
        a: "A SIEM that already collects your logs, and engineers who can agree the containment playbooks with us. The service is built for mid-market and regulated companies that own a SIEM, run a small security team, and want nights, weekends, and holidays covered without adding a shift."
      }
    ]
  }
};

export const getServiceDepth = (slug: string): ServiceDepth | undefined => serviceDepth[slug];
