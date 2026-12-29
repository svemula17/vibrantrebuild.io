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
  "sap-s4hana-migration-guide": {
    sections: [
      {
        heading: "Questions that settle the path",
        body: [
          "A system conversion moves the whole system in one cutover, so the plants and company codes on it cannot go live in waves. A new implementation usually loads master data, open items and balances, and leaves closed history behind. Selective data transition can carry a chosen slice of history or support a phased go-live, and depends on specialist tooling.",
          "Answer these in writing before anyone prices the project:"
        ],
        bullets: [
          "Which processes would you redesign, and who would lead that",
          "How much of your custom code would you write again today",
          "How many years of history must stay in the live system",
          "Are systems or company codes being merged or split",
          "Must everything go live at once"
        ]
      },
      {
        heading: "What the analysis should hand you",
        // TODO(vibrant): the analysis tools Vibrant runs in discovery, if you want them named as yours. The two named below are SAP's own and are described only in general terms.
        body: [
          "Base the analysis on what runs in production, using SAP's own tooling. SAP Readiness Check reports which simplification items apply to you: the places where S/4HANA changes or removes what ECC did. The ABAP Test Cockpit checks custom code against those changes. Add usage data, because code nobody runs needs retiring, not fixing.",
          "Some findings are work you can start early. In S/4HANA, customers and vendors are maintained as business partners, and a system conversion requires every customer and vendor to be linked to a business partner in ECC first. Archiving shrinks the database, and data volume largely sets how long each conversion run takes. Differences finance has lived with surface too, because the conversion reconciles financial data, such as the general ledger against its subledgers.",
          "The analysis is finished when you hold:"
        ],
        bullets: [
          "The simplification items that apply, each with a business owner",
          "Custom objects sorted into unused, affected and unaffected",
          "Add-ons and third-party products checked for S/4HANA compatibility",
          "Data volume by object, with an archiving plan"
        ]
      },
      {
        heading: "Give each conversion rehearsal a job",
        body: [
          "The first run proves the procedure on a copy of production and exposes errors nobody predicted. The next uses a fresh copy, applies the fixes in order, and times every step. The last is a dress rehearsal: the cutover team follows the runbook against the clock, business checks included.",
          "Keep a record of every run:"
        ],
        bullets: [
          "Runtime of each step, technical and manual",
          "Each error and its fix in the runbook",
          "Balances, open items and stock reconciled before and after",
          "Tasks that still depend on one person's memory"
        ]
      },
      {
        heading: "What the cutover plan settles in advance",
        body: [
          "By cutover weekend the only decision left should be go or no-go. The runbook lists every task with an owner, a sequence and the runtime measured in rehearsal. Each gate has written pass criteria, agreed beforehand.",
          "Three things tend to stay vague. The freeze: when changes to the old system stop, and who approves an emergency fix that must then be made twice. The point of no return: the step after which you cannot fall back, and the fallback plan until then. The first business day: which transactions run first, and who is on hand if one fails."
        ]
      },
      {
        heading: "Who the business has to release",
        // TODO(vibrant): which of these roles Vibrant expects the client to fill and which it staffs itself, if you want the split stated.
        body: [
          "These roles come from your side, with time freed from the day job:"
        ],
        bullets: [
          "An executive sponsor who settles disputes between functions",
          "Process owners with authority to accept standard processes",
          "Data owners who decide what is cleaned, archived or dropped",
          "Key users who test real scenarios and train colleagues",
          "A finance lead who signs off each reconciliation"
        ]
      },
      {
        heading: "What hypercare should hand over",
        // TODO(vibrant): what your handover from hypercare to AMS contains as a matter of course, if you want it stated as Vibrant's practice. The criteria and the list below are general practice.
        body: [
          "Hypercare needs exit criteria as well as an end date. Set them before go-live: no open critical incidents, a falling ticket count, interfaces and batch jobs running clean, and a first month-end close on the new system.",
          "The support team should receive more than a ticket queue:"
        ],
        bullets: [
          "Known issues, with workarounds and owners",
          "Configuration and custom-code documentation matching what went live",
          "Runbooks for batch jobs, interfaces and period-end close",
          "Deferred changes, ranked by the business"
        ]
      }
    ],
    faqs: [
      {
        q: "Does heavy custom code rule out a system conversion?",
        a: "Heavy custom code does not rule out a system conversion. The conversion carries the code across, and each custom object affected by a change in S/4HANA has to be checked, then adapted where it no longer works. A custom code analysis gives you that count. If it is high, weigh the cost of adapting that code against a new implementation that leaves it behind."
      },
      {
        q: "Do we have to move every user to Fiori at go-live?",
        a: "Not every user has to move to Fiori at go-live. After a system conversion, most SAP GUI transactions still run on S/4HANA. Some are replaced, and some newer functions exist only as Fiori apps. The simplification items show which transactions you use are replaced. Start with Fiori where S/4HANA requires it or a role clearly benefits."
      },
      {
        q: "Should we change hosting in the same project as the move to S/4HANA?",
        a: "S/4HANA runs only on the SAP HANA database, so an ECC system on another database changes database during the move, and hosting often changes with it. Combining the two means one test cycle and one cutover, with more change packed into it. Rehearse on the target infrastructure, and let measured runtimes and errors show whether one cutover can hold both."
      },
      {
        // TODO(vibrant): whether to name selective data transition in this answer. It appears in the cost calculator and in a careers posting, but the SAP Solutions capability list names only greenfield implementation and ECC to S/4HANA migration.
        q: "Which parts of an S/4HANA migration does Vibrant deliver?",
        a: "Our SAP practice covers S/4HANA readiness evaluation, custom code analysis and remediation, roadmap and sequencing, blueprint and design workshops, data migration and cleansing, testing, and go-live and hypercare support, for greenfield implementations and ECC to S/4HANA migrations. The same practice provides application management services after go-live. The first conversation is a 30-minute call."
      }
    ]
  },
  "ai-readiness-checklist": {
    sections: [
      {
        heading: "Who should score it",
        body: [
          "Not one person. Each of the four areas has someone close to the evidence: your data platform lead, a business leader with a use case in mind, the infrastructure or security lead, and someone from legal, risk, or compliance.",
          "Ask two people to score each area separately, the one who runs it and one who depends on it, then compare. A box they disagree on tells you more than the total does: one team believes in a control the other has never seen."
        ]
      },
      {
        heading: "How to score honestly",
        body: [
          "Check a box only when you can point to the evidence, and write that evidence beside the check. If the honest answer is partly, planned, or true in one department only, leave the box open. A box checked on hope tends to surface later, in the middle of a pilot.",
          "Score against the first use cases you have in mind, not the company in general. Evidence looks like this:"
        ],
        bullets: [
          "A named person, not a team or a committee",
          "A document someone can open today",
          "A control you can show working, not a policy that describes one",
          "A budget line, not an intention"
        ]
      },
      {
        heading: "What a weak area means for the first project",
        body: [
          "The total tells you how far to go. The pattern shapes the first project: read each weak area as a limit on it."
        ],
        bullets: [
          "Weak data: choose a use case that reads one well-owned source",
          "Weak talent and operating model: name the owner first, or the pilot works and nobody adopts it",
          "Weak infrastructure and security: keep the first project off production data",
          "Weak governance: keep output internal, reviewed by a person, and away from decisions about people"
        ]
      },
      {
        heading: "What to fix first",
        body: [
          "Take the order from what each open box holds up. Some gaps are live the day one person uses an AI tool. Ownership gaps close cheapest: naming an owner takes a decision, not a budget. Data gaps usually take the longest to close, so start them early.",
          "Sort the open boxes into three groups and take them in this order:"
        ],
        bullets: [
          "Exposure you carry now: shared API keys, unclassified sensitive data, unreviewed output reaching customers",
          "Blockers for the first use case: the data it needs, its owner, its KPI",
          "Blockers for production: budget, people to maintain the model, retrievable logs, cost guardrails"
        ]
      },
      {
        heading: "Turn the result into a plan",
        // TODO(vibrant): an anonymized example of a scored checklist and the plan that came out of it, if one can be published.
        body: [
          "A score becomes a plan when every open box has three things beside it: one owner, the evidence that would close it, and a date. Tie each box to the use case that needs it.",
          "Then score again at each decision point: before a pilot starts, before it moves to production, and before you add a second use case. Use the same people and the same evidence rule."
        ]
      },
      {
        heading: "A framework for governance, and what agents change",
        // TODO(vibrant): if your responsible AI work is mapped to a named framework (the NIST AI Risk Management Framework or another), say which, so this section can state it. The site names none, so the framework is described here only in general terms.
        body: [
          "The governance checkpoints are a floor. For a fuller structure, look to the NIST AI Risk Management Framework. Published by the US National Institute of Standards and Technology, it is voluntary and built around four functions: govern, map, measure, and manage. Treat it as guidance to work from, not a certificate to earn.",
          "Two checkpoints get harder once an AI agent can call tools: a human owner for every decision, and logs you can retrieve. For that case we build Vibrant Aegis, a gateway between AI agents and MCP (Model Context Protocol) servers. A call to a tool marked for approval runs only after an operator approves that call, and decisions land in a hash-chained audit log that can be verified. The gateway covers tool calls, not the rest of your AI governance."
        ]
      }
    ],
    faqs: [
      {
        // TODO(vibrant): what your AI readiness assessment hands over (format of the findings, who takes part) and its typical length. Neither is on the site, so this answer names only the scope. The sidebar of this guide and the resources index already say these checklists are what you use on real engagements: confirm that holds for this checklist in the assessment, and the answer can say so.
        // TODO(vibrant): the sidebar of this guide says "principal architect" and the home page says "senior advisor". Confirm which title to use for the 30-minute call; this answer names neither.
        q: "Is the checklist a substitute for an AI readiness assessment?",
        a: "No. The AI readiness checklist is a self-score: your own people answer yes or no against evidence they can see. An assessment puts those answers in front of someone outside the team, who tests the evidence. Our Generative AI service includes an AI readiness assessment of data, talent, and infrastructure, followed by use-case discovery and prioritization. Start with a 30-minute call, and bring your scored checklist."
      },
      {
        q: "We scored low on data. Can we still start a generative AI project?",
        a: "A low score on the data checkpoints of the AI readiness checklist does not rule out every generative AI project. Reconciled reports and history depth matter most for forecasting and analytics. A use case that drafts from or searches documents depends more on whether those documents are current, owned, and access-controlled. Sensitive data needs classifying either way. Data quality and governance work falls under our Data & Analytics service."
      },
      {
        q: "Should each business unit score the checklist separately?",
        a: "Score the AI readiness checklist at the level where the answers are the same. Business units that share one data platform, one cloud environment, and one compliance function need one score. A unit with its own systems or its own regulator needs its own, because a company-wide average hides which unit is ready."
      },
      {
        q: "Does a high score mean we meet AI regulations?",
        a: "A high score on the AI readiness checklist means the basics are in place to start a project. A score is not a certification, and the checklist does not test whether you meet any law. The checkpoint on regulations asks only that you know which rules apply and that someone tracks them. Whether you meet them is for your legal and compliance teams to judge."
      }
    ]
  },
  "erp-modernization-roadmap": {
    sections: [
      {
        heading: "Decisions wave 0 has to settle",
        body: [
          "Wave 0 is where the program's standing decisions are made. Left open, they get reopened in every design workshop."
        ],
        bullets: [
          "Who sponsors the program from the business, and who can refuse a scope change",
          "The system of record for customers, suppliers, items, and the chart of accounts",
          "What happens to each legacy system at the end: archived, read-only, or switched off",
          "How many environments each system gets, and how changes move between them",
          "Which periods are closed to go-lives: year-end, audit, peak season"
        ]
      },
      {
        heading: "What a wave needs before it starts",
        body: [
          "Give every wave the same entry test. A wave that starts without these usually finds the gap during its own testing."
        ],
        bullets: [
          "Everything it depends on from earlier waves delivered: master data, interfaces, environments",
          "Scope written as business processes, not as a list of modules",
          "Time released from the day job for the business owner and key users",
          "Source data profiled, with cleanup assigned to the people who own it",
          "Test scenarios written by the people who run the process",
          "Go-live criteria agreed in writing before the build begins"
        ]
      },
      {
        heading: "Keeping the business running through cutover",
        // TODO(vibrant): how you staff the period after an ERP go-live (length of hypercare, onshore and offshore split), if you want this section to say what Vibrant provides. The site gives a hypercare length only in the S/4HANA migration guide.
        body: [
          "Between waves, old and new systems run side by side. Interfaces that exist only for the transition have to be built, tested, and given a date to be switched off. Changes to the outgoing system stop, apart from legal requirements and fixes, so the team is not migrating a moving target.",
          "Rehearse the cutover in full, with production-size data and the people who run the real one. Time every step. Write the fallback plan with a point of no return and one person who makes the call. Before go-live, tell every user where to report a problem and who sets its priority."
        ]
      },
      {
        heading: "Data migration: the workstream that moves the date",
        body: [
          "Configuration can finish on schedule and the wave still slips, because the data is not ready. Decide early how much history moves and how much stays readable in an archive. Clean records in the source system, where their owners can see them, not in a migration spreadsheet.",
          "Run trial loads well before the rehearsal. Each one tests the data and the load programs. Reconcile every load on record counts, open balances, and open transactions. The business owner of the data signs the reconciliation, not the migration team."
        ]
      },
      {
        heading: "Governing scope: one gate and one log",
        body: [
          "Scope grows one reasonable request at a time. Put every request through one gate, with the questions in a fixed order. Can standard configuration do it? Can it be built as an extension outside the core? Only then: is it worth changing the core for? An approved change gets an owner, a cost, and a wave.",
          "Requests that miss the current wave go on a list for a later one, so a refusal means later, not never. Keep one change log that the sponsor and the business owners read. A decision that is not in the log has not been made."
        ]
      },
      {
        heading: "What to track while a wave is running",
        // TODO(vibrant): an anonymized before-and-after for one of the ROI measures from a real program, if one can be published. None is on record, so none is cited.
        body: [
          "The ROI measures in this guide are read after go-live. Record each one before wave 0 starts, with a written definition and a named source for the data, or there is nothing to compare against.",
          "During a wave, track readiness. These tell you whether the date is real:"
        ],
        bullets: [
          "Open defects by severity, and whether the count is falling",
          "Test scenarios passed against scenarios planned",
          "Records loaded and reconciled in the latest trial load",
          "Users trained against users who need access on day one",
          "Decisions waiting on the business, and how long each has waited"
        ]
      }
    ],
    faqs: [
      {
        // TODO(vibrant): typical total length of a modernization program for a mid-market estate, if you want one stated. The site gives only the ceiling of 9 months per wave.
        q: "How long does an ERP modernization program take?",
        a: "The length of an ERP modernization program depends on how many waves the assessment produces, so no fair total exists before then. The rule of thumb in this roadmap, no wave longer than 9 months, caps each wave. An estate with one ERP on a supported version needs fewer waves than one with several instances to consolidate."
      },
      {
        q: "Do we have to freeze other IT projects while a wave is running?",
        a: "Other IT projects do not have to stop during an ERP modernization wave, but two limits apply. Anything that changes a system in the wave has to respect its change freeze. Projects that need the same finance or operations people compete with the wave for their time. Projects that touch neither can carry on."
      },
      {
        q: "How much of our own team's time does an ERP modernization program need?",
        a: "Nobody can put a fair number on your team's time before the scope of an ERP modernization program is set. The program certainly needs your business owners and key users, for design decisions, data cleanup, testing, and training. A partner can support those tasks but cannot own them. Ask any partner which decisions and tests it expects your people to carry in each wave."
      },
      {
        q: "What should we do when a wave is running late?",
        a: "Move scope before you move the date, and move the date before you cut testing. When an ERP modernization wave runs late, shift the lowest-value items to a later wave and keep data reconciliation and business testing whole. If the agreed go-live criteria are still not met, delay. A late go-live is easier to recover from than an unstable one."
      },
      {
        // TODO(vibrant): the sidebar on this guide says "principal architect" and the home page says "senior advisor". Confirm which title to use for the 30-minute call; this answer names neither.
        q: "What does Vibrant do on an ERP modernization program?",
        a: "Our ERP practice covers ERP upgrade and modernization, data migration and integrations, and post go-live stabilization and managed support. The work is senior-led, delivered onshore and offshore, under tight change control. It starts with a 30-minute call. What goes into each wave depends on what the assessment of your estate finds."
      }
    ]
  },
  "cloud-migration-checklist": {
    sections: [
      {
        heading: "How to use this checklist",
        body: [
          "A line is done when someone can show it, not when someone says it. Give every line an owner and a piece of evidence: a document, a test result, a policy you can see in force.",
          "Work the sections in order. The landing zone section is settled once, before anything moves. The wave, cutover, and FinOps sections repeat for every group of applications."
        ]
      },
      {
        heading: "Four decisions to settle before the first workload moves",
        body: [
          "The landing zone items say what should exist. Behind them sit four decisions that are hard to change once applications depend on them."
        ],
        bullets: [
          "Landing zone: who owns it, and how a team requests a new account or a guardrail exception",
          "Identity: which directory groups map to which cloud roles, and the emergency access route for when the directory is down, kept as the one documented exception to the rule against local admin accounts",
          "Network: address ranges that do not overlap with your data center, and name resolution in both directions",
          "Cost tagging: a short list of required tags, enforced when a resource is created"
        ]
      },
      {
        heading: "How to choose the first wave",
        // TODO(vibrant): an anonymized example of a first wave from a real migration (what moved, what the rehearsal turned up), if one can be published.
        body: [
          "The first wave tests your process more than it moves your estate. Pick applications that exercise the whole path: sign-in through your directory, the route back to the data center, logging, backup, and monitoring. An application with real users and an owner who wants to move teaches more than a forgotten test server.",
          "Keep the wave small enough that every surprise gets written into the runbook, and fix the runbook before the second wave starts. Savings are not the measure of wave one. A move you can repeat is."
        ]
      },
      {
        heading: "Rehearse the cutover before you schedule it",
        // TODO(vibrant): name the migration and replication tools you use, if you want them listed here. None are named on this page today.
        body: [
          "A runbook that has never been run is a guess. Rehearse against a full-size copy of production data and time every step, so you know whether the outage window you promised the business is real. Rehearse the rollback as well, until the old environment is serving users again.",
          "Agree two things before cutover day. First, what counts as a no-go, decided while nobody is tired. Second, the point of no return: the moment new data starts landing in the cloud, after which rolling back means carrying that data back or losing it. Freeze changes to the source system ahead of the final sync."
        ]
      },
      {
        heading: "What to check after each move",
        // TODO(vibrant): the length of burn-in period you recommend, if you want one stated. The checklist names a burn-in period without a length.
        body: [
          "Cutover proves the application starts. The days after it prove someone is operating it.",
          "A move also changes what is exposed, so review security once it is done. Vibrant kaveo, which we build for cloud security posture management on AWS, automates part of that review: it reads each account you connect through a read-only role, and each scheduled run produces a brief of what changed. On Azure or GCP, use the posture tooling you have there.",
          "Before the burn-in period ends, confirm:"
        ],
        bullets: [
          "Backups run in the new environment, and one restore has been tested",
          "Alerts point at the new resources and reach the people on call",
          "Performance holds against the baseline captured before the move",
          "Temporary firewall openings, admin roles, and replication accounts are removed",
          "Patching and vulnerability scanning cover the new servers"
        ]
      },
      {
        heading: "What usually gets missed",
        body: [
          "The inventory lists applications. The surprises are the things around them."
        ],
        bullets: [
          "Scheduled jobs, scripts, and file transfers running on a server nobody listed",
          "IP addresses hard-coded in configuration files or in a partner's allow list",
          "Certificates and license keys tied to old hostnames or hardware",
          "Service account passwords and keys copied across without being rotated",
          "Batch schedules that shift because the new servers keep a different time zone",
          "Old backups and archives you are required to keep after the servers are off"
        ]
      }
    ],
    faqs: [
      {
        q: "Which workloads should stay where they are?",
        a: "Some workloads should stay: retain is one of the 6R dispositions for a reason. A workload is a candidate to stay when its license terms penalize running in the cloud, when it needs a very short network path to equipment on site, when it is due to be retired soon, or when a contract or regulation fixes where its data must sit. Record the reason and a review date."
      },
      {
        q: "Should we rehost first and modernize later, or refactor during the migration?",
        a: "Usually rehost or replatform first. Refactoring during a migration puts two large changes on one cutover, and when something breaks it is hard to tell which change caused it. Refactor during the move only where the application cannot run acceptably in the cloud as built. Keep a funded list of what to modernize afterward, because a rehosted system brings its old design with it."
      },
      {
        q: "When can we switch off the old environment?",
        a: "Keep the old environment until the application has run through its heaviest regular cycle in the cloud, such as a month-end close or a peak batch run. Set that condition when you plan the wave, put a date against it, and name who signs it off. An old environment with no end condition turns into a fallback that nobody patches or tests."
      },
      {
        q: "Does this checklist apply to Azure and GCP as well as AWS?",
        a: "Yes. The cloud migration checklist applies on AWS, Azure, and GCP. The names change: an AWS account is roughly an Azure subscription or a GCP project, and each provider has its own private connectivity service and policy tooling. The order of work does not change. Our Cloud & Platform Engineering work covers landing zones on all three."
      },
      {
        // TODO(vibrant): what the first engagement usually is (a fixed-scope assessment, a landing zone build, a pilot wave) and its typical length, so this answer can go past the first call. Also confirm the title for that call: this guide's sidebar says "principal architect" and the home page says "senior advisor"; this answer names neither.
        q: "Which parts of a cloud migration can Vibrant take on?",
        a: "Our Cloud & Platform Engineering service covers cloud strategy and assessment, landing zones, migration and replatforming, and FinOps and cost optimization. After the move, our Automation & Managed IT service includes cloud operations. Start with a 30-minute call about what is forcing your timeline and the sequence we would run."
      }
    ]
  },
  "vibrant-method-white-paper": {
    sections: [
      {
        // TODO(vibrant): confirm that what the sections below say each phase "should leave behind" is what you hand over: success criteria with a baseline, target and owner; a record of design decisions; a scope-change log naming the approver; an open-issues list with owners at go-live; a measured result against the baseline and a ranked improvement list. Where the site describes the method it names measurable success criteria, architecture and roadmap, a change-control board for scope, audit-ready documentation, quarterly reviews, continuous improvement and KPI impact. It does not name a baseline, target or owner for a criterion, a decision record, a scope-change log, an open-issues list or a ranked improvement list.
        heading: "Your side of the seven phases",
        body: [
          "The phase list says what we do. The rest of this guide takes each phase from your side: what to bring, what you should hold when it ends, and what goes wrong when it is skipped. Most of it holds for any partner, not only for us."
        ]
      },
      {
        heading: "Value Discovery: bring a baseline, leave with criteria in writing",
        // TODO(vibrant): an anonymized set of success criteria from a real discovery (baseline, target, owner), if one can be published. It would show the reader what this phase leaves behind.
        body: [
          "A partner can run discovery sessions. What goes into them can only come from you: the people who do the work today, not only their managers, and the numbers as they stand now, even when the numbers are rough.",
          "The phase should leave behind a short list of success criteria, each with a baseline, a target, and an owner in your business. When discovery is skipped or rushed, nobody can say at the end whether the program worked, and every later argument about scope has nothing to refer to."
        ]
      },
      {
        heading: "Iterative Design: put the people who decide in the room",
        body: [
          "Design done in working sessions depends on who attends. Bring the owners of the processes being changed, and whoever answers for security, data, and integrations, so their constraints surface while they are still cheap to design around.",
          "The phase should leave behind an architecture, a sequenced roadmap, and a record of each decision with the reason for it. Skip it and design happens anyway, one sprint at a time, by whoever is writing the code that week. Each choice looks reasonable. The whole does not add up."
        ]
      },
      {
        heading: "Build in Sprints, Refine & Validate: what a demo has to show",
        // TODO(vibrant): the services page describes Refine & Validate as a phase of its own (testing, user validation, performance tuning); this guide's phase list says testing and user validation happen inside each sprint. Confirm which is right, so this section can say whether there is a separate validation period before go-live.
        body: [
          "A weekly demo is evidence only when it shows software running, on realistic data, doing a task one of your users would do. Slides about progress are a status report. Your side supplies one person with the time to attend every demo and the authority to reorder the backlog, plus real users for validation.",
          "These phases should leave behind working increments, test results you can read, and a log of each scope change with who approved it. When validation is squeezed to protect a date, the testing still happens. Your users do it, in production."
        ]
      },
      {
        heading: "Activate & Adopt: name the owner of adoption",
        // TODO(vibrant): how long hypercare lasts on a typical engagement and what ends it (a date, a defect count, a sign-off). Neither is stated for the method on the site; the S/4HANA guide states a hypercare length for that migration only.
        body: [
          "Training and hypercare can come from a partner. Adoption needs an owner inside your business: someone with the standing to retire the old process, release people for training, and act on what users report after go-live.",
          "The phase should leave behind trained users, a support route they know how to use, and a list of open issues with owners. Where it is skipped, the new system goes live and the old spreadsheet stays the system of record."
        ]
      },
      {
        heading: "Nurture & Optimize, Transform & Scale: go back to the criteria",
        // TODO(vibrant): what a quarterly business review covers (agenda, who attends, which measures), so this section can describe yours and not only reviews in general.
        body: [
          "A review after go-live earns its time when it returns to the success criteria from discovery and compares them with what was measured. Your side brings the measurements, and one owner for the list of improvements.",
          "These phases should leave behind a measured result against the baseline and a ranked list of what to change next. Where they are skipped, the program is declared finished at go-live and its business case is never checked."
        ]
      },
      {
        heading: "What to ask any delivery partner",
        body: [
          "Any partner can describe a method. To find out whether one is in use, ask for specifics. Put these to us or to anyone else:"
        ],
        bullets: [
          "What you hold in writing when discovery ends",
          "Who from your side has to be in the design sessions",
          "Who leads the sprints, and how much of that person's time is yours",
          "How a change to scope is approved, and by whom",
          "What ends hypercare: a date or a condition",
          "Which measures are reviewed after go-live, and when"
        ]
      }
    ],
    faqs: [
      {
        // TODO(vibrant): how the seven phases are sized on a short pilot (which are combined, which gates remain), so this answer can say.
        q: "Is the VIBRANT Method only for large programs?",
        a: "No. Every Vibrant engagement, from a 4-week pilot to a multi-year ERP program, runs on the VIBRANT Method: senior-led sprints, weekly demos, and outcomes you can measure. How much time each of the seven phases takes depends on the scope, so ask on the first call how they would be sized for yours."
      },
      {
        // TODO(vibrant): how a change request is priced and how it moves dates, and who sits on the change-control board. No commercial terms are on record, so none are stated here.
        q: "What happens if our priorities change partway through a program?",
        a: "The VIBRANT Method treats two kinds of change differently. Reordering work inside the agreed scope happens in the backlog, which your team can reprioritize. Adding or removing scope goes to a change-control board. What a scope change does to cost and dates is set by your contract, not by the method, so ask any partner how change requests are priced before you sign."
      },
      {
        // TODO(vibrant): the roles on a typical engagement team (titles, who is onshore, who is offshore) and whether the client meets the engagement lead before signing.
        q: "Who leads a program run on the VIBRANT Method?",
        a: "Sprints in the VIBRANT Method are senior-led, and senior project leadership is accountable for the engagement from kickoff to go-live. Delivery is onshore and offshore: consultants in the US, and the Hyderabad delivery center in India. Before you sign with any partner, ask who would lead your engagement, where each role on the team would sit, and whether you can meet the lead first."
      },
      {
        // TODO(vibrant): the description printed at the top of this page says the framework "keeps ERP, cloud, and AI programs on time and on budget"; this answer, lower on the same page, says no method can promise that. Readers see both. Either change the description (for example "A seven-phase agile framework for running ERP, cloud, and AI programs without disrupting operations") or supply a proof point that can be published. The ERP service page lists "On-time, on-budget go-lives" as an outcome and the SAP Solutions page lists "On-time, on-budget SAP go-lives"; both have the same question to answer.
        q: "Does following the VIBRANT Method mean a program finishes on time and on budget?",
        a: "No method can promise an on-time, on-budget finish, and the VIBRANT Method is not a guarantee of one. What the method does is put evidence in front of you early: you see working software every week, scope changes go through change control, and each phase gate has go/no-go criteria. That gives your steering committee facts to act on while there is still room to act."
      }
      // TODO(vibrant): buyers with a project management office will ask how the method's phase gates, change-control board, and steering committee fit inside their own governance. Supply the answer and it becomes a fifth question.
    ]
  },
  "five-signs-your-erp-is-costing-too-much": {
    sections: [
      {
        heading: "Sign one: set the maintenance bill beside what you use",
        body: [
          "Ask procurement for the maintenance and support invoices from the last several renewals. Ask your system administrators how many users signed in, and how many transactions ran, over the same period. If the bill climbs faster than use does, the sign is present.",
          "The first step is to read the contract for what you are allowed to reduce, and when. Then list what is paid for and unused:"
        ],
        bullets: [
          "Licensed users who have left or no longer sign in",
          "Modules under maintenance that were never rolled out",
          "Test and training environments nobody opens",
          "Third-party add-ons renewed out of habit"
        ]
      },
      {
        heading: "Sign two: find out which customizations still run",
        body: [
          "Ask your development lead to export the custom objects the system holds: programs, reports, forms, interfaces, and changes to standard code. Most ERP platforms can also record which programs and reports are run, though the logging often has to be switched on and may keep little history. If it is off, turn it on now. Anything that does not run through a full business year, year-end included, is a candidate to retire.",
          "For each object still in use, ask the process owner two questions: what does it do, and what would you do without it? An object nobody can explain is a risk in its own right. Retire the unused ones first. Then compare the rest with what the standard product does now."
        ]
      },
      {
        heading: "Sign three: time the close, step by step",
        body: [
          "Ask the controller for the close calendar. Then ask the accountants who do the work how long each step took the last few times. The calendar says what should happen. The people tell you what does.",
          "Mark every step that waits: on data from another system, on a manual reconciliation, on a journal keyed by hand, on one person's review. Those waits, more than the system's processing time, are usually where the days go. Fix the longest wait first, and time the next close the same way."
        ]
      },
      {
        heading: "Sign four: write down who knows what",
        // TODO(vibrant): how your application managed services takes over knowledge from a client's departing expert (shadowing, documented procedures, a handover period), if you want this section to say what Vibrant does. Nothing on the site describes it.
        body: [
          "List the areas the system cannot run without: the batch schedule, the interfaces, the custom code, security roles, period-end procedures. Beside each, write the names of the people who could fix a failure there tonight. Your support ticket history shows who really resolves what. Any area with one name beside it is the finding.",
          "Start there. Have that person write the procedures down and hand part of the work to a second person, on your team or at a support partner, while there is still time to ask questions."
        ]
      },
      {
        heading: "Sign five: ask each team for the files they cannot work without",
        body: [
          "Do not ask managers whether shadow systems exist. Ask the people in finance, planning, purchasing, and the warehouse which spreadsheets and databases they open every day or every close. For each file, record where its data comes from and where its output goes.",
          "Sort what you find into three groups, and start with the last:"
        ],
        bullets: [
          "Reporting gaps: the data is in the ERP but the report is not",
          "Process gaps: the function is missing or was never switched on",
          "Control risks: unreviewed files whose numbers reach the ledger or a customer"
        ]
      },
      {
        heading: "When optimizing beats replacing",
        // TODO(vibrant): an anonymized example of an optimization pass (what was retired, what changed for the client), if one can be published. None is on record, so none is cited.
        body: [
          "Optimizing is the better call when the cost sits around the system and not in it: in customization, unused licenses, manual steps, and thin support cover. Fewer customizations, cleaner data, and written procedures also leave less to migrate if you replace later.",
          "Replacement belongs on the table when a fix cannot reach the cause:"
        ],
        bullets: [
          "The vendor has ended support for your version and offers no upgrade path you would take",
          "The business has changed shape since the system was designed",
          "Nobody can be hired or contracted to run the platform"
        ]
      }
    ],
    faqs: [
      {
        q: "How many of the five signs need to be present before we act?",
        a: "One of the five signs of an overpriced ERP is enough to start checking for the rest, because they often share causes. A single person holding critical knowledge is an operating risk today, so deal with that first. Cost findings can wait for the next maintenance renewal, as long as you know its date and any notice period the contract sets."
      },
      {
        // TODO(vibrant): what your ERP assessment needs from the client and who runs it. The article says only that it takes two weeks and produces an inventory, a cost baseline, and a keep/fix/replace map, so this answer does not describe the outside option further.
        q: "Can we run these checks ourselves, or do we need an outside assessment?",
        a: "Your own team can run most of the checks for an overpriced ERP. Invoices, sign-in counts, the close calendar, and an inventory of spreadsheets need access and time, not special tools. An outside assessment helps most in two cases: when the people who would do the review are the same one or two people the review is about, and when reading the customization list takes platform knowledge your team no longer has."
      },
      {
        q: "Is it safe to retire ERP customizations we believe are unused?",
        a: "Retiring an ERP customization is safest done in steps. Confirm from usage records that nothing has called the object, and get the process owner to agree in writing. Disable it before you delete it, and keep the code archived. If nobody misses it through the next period end and year-end, remove it. Anything still in use needs a tested replacement first."
      },
      {
        q: "Do these signs apply whichever vendor our ERP comes from?",
        a: "Yes. The signs that an ERP costs too much do not depend on the vendor. Every ERP has a support or subscription bill, users, changes made for your business, a period close, and people who keep it running. What differs by platform is where the usage data lives and what the contract lets you change. Our ERP practice works across the major platforms, and the ERP & Enterprise Applications page lists them."
      }
    ]
  },
  "genai-start-with-the-workflow": {
    sections: [
      {
        heading: "How to choose among candidate workflows",
        body: [
          "More than one workflow usually fits the profile above. Rank the candidates against these five tests and take the one that passes most, even if another would make a better demo."
        ],
        bullets: [
          "You can count how often the step happens and how long it takes today",
          "The inputs already sit in systems you can connect to",
          "Two experienced people would agree on what a good output looks like",
          "A wrong output is cheap to catch and cheap to correct",
          "One manager owns the workflow and wants the change"
        ]
      },
      {
        heading: "Describe the workflow before anyone builds",
        body: [
          "Write the workflow down on one page before a prompt is written. Sit with the people who do the work, because the documented process and the real one are rarely the same. Then collect real past cases, awkward ones included, each with the output a skilled person produced. Give the builders a few as examples, and hold the rest back as a test set.",
          "The page covers:"
        ],
        bullets: [
          "The trigger: what starts the step, and how often",
          "The inputs: which documents, from which systems",
          "The step the AI drafts, and what it hands back",
          "The reviewer, and what they do with the draft",
          "The exceptions, and where those cases go instead"
        ]
      },
      {
        heading: "Where a person stays in the loop",
        body: [
          "Keep a person between the draft and anything that leaves the company, commits money, or decides something about a person. Then make the review real: show the source next to the draft, and make rejecting as easy as accepting.",
          "Watch for the reviewer who approves everything. The drafts may be that good, or the screen may make checking too hard. Keep what reviewers change, because their edits show where the drafts fall short."
        ]
      },
      {
        heading: "When the workflow gives an agent tools",
        body: [
          "Once the AI can call tools, such as updating a record or issuing a refund, reviewing a draft no longer covers the risk: the action is the output. Decide tool by tool what the agent may do alone, what needs a person's approval, and what it may never do.",
          "We build Vibrant Aegis for this. It is a gateway that sits between AI agents and the MCP (Model Context Protocol) servers whose tools they call, with policy set per tool: allow, deny, or hold for approval. Call arguments are scanned for injection patterns before a call is forwarded, which reduces prompt-injection risk. No pattern set is a complete defense, so keep approval on any tool that changes state."
        ]
      },
      {
        heading: "Evaluate the output before rollout",
        // TODO(vibrant): how you build and grade test sets on client pilots, and any evaluation tooling you use, if you want this described as Vibrant's own practice. None is named on the site, so the section is written as general practice.
        body: [
          "Agree what acceptable means before you see any results, and let the people who do the work set the bar. Run the test set through the system and grade each output against the skilled person's version. Sort the failures by kind: a wrong fact, a missing item, a source that does not exist, an answer where the system should have said it did not know.",
          "Run the same set again whenever the prompt, the model, or the source content changes. Once the results meet the bar, give the system to a small group doing live work."
        ]
      },
      {
        heading: "What to measure",
        // TODO(vibrant): a before-and-after measurement from a real pilot (anonymized if needed), if one can be published. No figure is given here because none is on record for this kind of work.
        body: [
          "Measure the step as it runs today before you change anything. Without that baseline, nobody can say what the AI did. Then track a short list beside the one business number the workflow's owner already answers for."
        ],
        bullets: [
          "Time spent on the step, before and after",
          "Share of drafts accepted with light edits or none",
          "Errors caught in review, and errors that got past it",
          "Share of eligible cases where people chose to use it",
          "Cost per case, model usage included"
        ]
      },
      {
        heading: "Common mistakes",
        body: [
          "The usual ways a good workflow choice still goes wrong:"
        ],
        bullets: [
          "Automating a whole process when one step was the opportunity",
          "Piloting on data the production version will not be allowed to use",
          "Buying licenses for everyone before one team has shown a result",
          "Removing the reviewer once early results look good",
          "Leaving nobody to own the prompts, test cases, and cost after launch"
        ]
      }
    ],
    faqs: [
      {
        q: "Should we use the AI built into our existing software or build our own?",
        a: "Check first what the software you already license can do. Built-in AI fits a workflow that lives inside one product. A custom build earns its cost when the workflow crosses systems or needs data that product cannot reach. Our Generative AI service covers both: integrating the AI features of business platforms you run, and building assistants on model providers' services."
      },
      {
        q: "Will the model provider store our data or train on it?",
        a: "Storage and training of your data depend on the model provider and the contract, not on the technology. Before choosing a model, read the terms for three things: whether prompts and outputs are stored and for how long, whether they are used to train models, and where the processing happens. Treat those answers as part of the privacy requirements that narrow your choice of model."
      },
      {
        q: "What if the pilot shows the workflow does not benefit from generative AI?",
        a: "Stop the pilot and count that as a result. A generative AI pilot with a baseline and a set of test cases shows whether drafts save time or create rework. A pilot kept to one step and one team leaves little to unwind. The method carries over to the next candidate: describe the step, measure it, test before rollout."
      },
      {
        // TODO(vibrant): typical length and team shape of a generative AI pilot. components/vibrant-method.tsx mentions "a 4-week pilot" as one end of a range of engagements; confirm whether that can be stated here as typical. Also a real workflow you have delivered (client type, the step, what changed), if one can be published.
        q: "What does Vibrant do on a generative AI workflow project?",
        a: "Our Generative AI service covers use-case discovery and prioritization, generative AI pilots, and the change management that goes with them. The work follows our delivery method: discovery sessions that set measurable success criteria, then senior-led sprints with weekly demos, testing and user validation, and training at go-live. Scoping starts with a 30-minute call."
      }
    ]
  },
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
  },
  "clean-core-discipline": {
    sections: [
      {
        heading: "Sort the custom code you already have",
        body: [
          "Clean core starts with an inventory, not a rewrite. List every custom object and add two facts to each: did it run in production across a full business cycle, year-end included, and does it depend on SAP objects not released for customer use. Every object then lands in one of four groups. The business chooses between replace and rebuild, not the developers."
        ],
        bullets: [
          "Retire: nobody runs it, so it is deleted",
          "Replace: standard S/4HANA now does the job",
          "Rebuild: it sets you apart, so it becomes an extension on released APIs",
          "Keep for now: no clean option yet, so it is a recorded exception"
        ]
      },
      {
        heading: "What a released API is, in practice",
        body: [
          "A released API is an interface SAP has published for customers to build on, with a commitment to keep it stable across upgrades. Remote APIs, business events, CDS views and extension points inside the application can all be released. SAP publishes its remote APIs and events in a public catalog, and its development tools show each object's release status.",
          "Everything else carries no such commitment, however long it has worked. A direct read of an SAP table, a call to an internal function module, or a change to SAP's own code can break at any upgrade. ABAP Cloud, SAP's development model for upgrade-stable extensions, turns the rule into a syntax check: code written under it cannot use an unreleased object."
        ]
      },
      {
        heading: "Where an extension should live",
        // TODO(vibrant): the BTP runtimes and services you build extensions on, if you want them named here. The site lists BTP architecture design, Cloud Integration Suite and workflow automation, but no extension runtime.
        body: [
          "\"Extensions on BTP\" is shorthand. SAP describes three clean ways to extend, and the lightest one that works is usually right. Key user extensibility adds custom fields and simple logic inside S/4HANA without a development project. On-stack extensions written in ABAP Cloud suit logic that has to run in the same transaction as the standard process. Side-by-side extensions on SAP BTP suit separate applications, workflows and integrations with other systems.",
          "Location does not make an extension clean. A BTP application that reads SAP tables through a back door is the same debt in a new place."
        ]
      },
      {
        heading: "What clean core removes, and what it costs",
        // TODO(vibrant): a real example of upgrade effort before and after clean core work, if one can be published. The Global Manufacturer case study in content/site-content.ts mentions custom-code cleanup and clean core; nothing from it is used here.
        body: [
          "At upgrade time, each modification to SAP code that the upgrade touches has to be reviewed, then reapplied or dropped. Each call to an unreleased object has to be rechecked against whatever SAP changed. Extensions that use only released APIs need neither, though SAP does deprecate released APIs over time, with notice.",
          "The costs come first, so plan for them:"
        ],
        bullets: [
          "BTP services carry their own subscription or consumption charges",
          "Developers need ABAP Cloud, Fiori and integration skills beyond classic ABAP",
          "A second platform has to be secured, monitored and supported",
          "Some requests get a no, and someone has to say it"
        ]
      },
      {
        heading: "Who rules on exceptions",
        // TODO(vibrant): whether Vibrant sits on a client's design authority during or after a project, and in what role. Nothing on the site says, so this section describes the client's own governance only.
        body: [
          "The gate needs people and a record. A small design authority is enough: the solution architect, the lead developer, and the process owner for the area making the request.",
          "A yes is an exception, not a precedent. Record each one with its owner, the business reason, the unreleased objects it depends on, and a review date. Review the list before every upgrade, and whenever SAP releases an API that lets one be rebuilt. Back the record with tooling: the ABAP Test Cockpit can be set to check each transport and hold back code that breaks the rules until an exemption is approved."
        ]
      },
      {
        heading: "What to measure",
        body: [
          "A few counts show whether the line is holding. Report them to the people who fund upgrades:"
        ],
        bullets: [
          "Modifications to SAP standard objects, with zero as the target",
          "Custom objects that depend on unreleased SAP objects",
          "Open exceptions, and how many are past their review date",
          "Effort spent adjusting and retesting custom code in each upgrade"
        ]
      }
    ],
    faqs: [
      {
        q: "Does clean core mean no custom code at all?",
        a: "No. Clean core does not ban custom code. It sets where custom code lives and what it may depend on: outside SAP's own objects, connected to the standard system only through released interfaces. A company can run many extensions and still have a clean core, as long as each one meets that rule. Anything that does not is an exception to record and review, not part of a clean core."
      },
      {
        q: "What do we do when no released API exists for what we need?",
        a: "When no released API covers a requirement, check whether a different released object does, and ask SAP to release one. If the requirement cannot wait, put the unreleased call inside one custom wrapper, so the dependency sits in a single documented place, and record it as an exception. A wrapper limits the exposure without making the dependency upgrade-safe."
      },
      {
        q: "Does clean core matter if we run S/4HANA on-premise or in a private cloud?",
        a: "Yes. In the public cloud edition of S/4HANA, customers cannot modify SAP code, so the product itself keeps custom code out of the core. On-premise and in private cloud, modifications and calls to unreleased objects still work technically. Nothing stops a developer there except your own governance, so the discipline has to be deliberate."
      },
      {
        q: "Do we have to reach clean core before our S/4HANA go-live?",
        a: "A system conversion to S/4HANA does not require a clean core. The conversion needs custom code adapted to run on S/4HANA, a different job from making it clean. A workable order: retire unused code before the conversion, hold everything new to the clean core rule, and rebuild the rest by business priority afterward."
      },
      {
        // TODO(vibrant): what a clean core assessment delivers (the report, how custom objects are classified, the tooling used) and how long one typically takes, if you want them stated. Only the name of the service is on the site today.
        q: "Where does Vibrant come into clean core work?",
        a: "Vibrant's SAP services include clean core assessment, custom code analysis and remediation, replacement of enhancements with standard SAP, and phased upgrade planning. On the extension side, we do SAP BTP architecture design, API management and governance, and custom UI5 application development. Decisions on exceptions to the clean core rule should stay with your own people. A 30-minute call is where we start."
      }
    ]
  }
};

export const getResourceDepth = (slug: string): ResourceDepth | undefined => resourceDepth[slug];
