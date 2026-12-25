/**
 * The three security products, in depth. Used by /products (the overview)
 * and by each product's own page under /vibrant/.
 *
 * This is the product owner's own fact-checked copy, carried over as written:
 * no invented numbers, customers, certifications or benchmarks, and the limits
 * are stated as plainly as the capabilities. Three things were changed for
 * this site, and nothing else: the product is written "Aegis" here, references
 * to a documentation site this site does not have were removed, and the
 * diagram and page-styling keys that belonged to another design system
 * were dropped. Snapshot taken 2026-10-01; the source copy is still changing.
 */
export interface ProductStory {
  slug: string;
  headline: string;
  subhead: string;
  problem: { eyebrow: string; heading: string; items: { title: string; body: string }[] };
  how: { eyebrow: string; heading: string; steps: { title: string; body: string }[] };
  capabilities: { eyebrow: string; heading: string; items: { title: string; detail: string }[] };
  outcomes: { title: string; body: string }[];
  comparison: { heading: string; ours: string; theirs: string; rows: { aspect: string; ours: string; theirs: string }[] };
  rollout: { phase: string; title: string; body: string }[];
  audiences: { team: string; need: string; answer: string }[];
  faq: { q: string; a: string }[];
  /** One short line under the headline: what running it actually involves. */
  ctaNote?: string;
}

export const productStories: ProductStory[] = [
  /* ------------------------------------------------------------------ Aegis */
  {
    slug: "aegis",
    headline: "Every MCP tool call, checked before it runs.",
    subhead:
      "Aegis is a gateway between your AI agents and your MCP servers that authenticates, authorizes and scans every tool call, for teams connecting agents to systems where a wrong call has consequences.",
    problem: {
      eyebrow: "The problem",
      heading: "An agent with tools is a new kind of caller.",
      items: [
        {
          title: "Any tool, any argument",
          body: "Connect an agent to an MCP server and it can call every tool that server exposes, with whatever arguments a prompt steers it towards. The server rarely knows who is asking.",
        },
        {
          title: "Definitions change underneath you",
          body: "A tool you reviewed last week can ship a new description or schema today, and a lookalike server can register a name that shadows a trusted one.",
        },
        {
          title: "Results carry things back",
          body: "A tool response can return keys, tokens or personal data straight into the model's context, and from there into logs and transcripts nobody meant to keep.",
        },
      ],
    },
    how: {
      eyebrow: "How it works",
      heading: "One checkpoint, in a fixed order.",
      steps: [
        {
          title: "Identify the caller",
          body: "Once you configure a verifier, every request must carry a bearer JWT, checked against your identity provider's JWKS. The tenant comes from a claim, and every layer after this is scoped to it.",
        },
        {
          title: "Decide before forwarding",
          body: "Kill-switch, per-tool policy, approval hold, schema validation, and injection and egress scanning run in order. A refused call never reaches your server, and each refusal carries its own JSON-RPC code.",
        },
        {
          title: "Check the result, then record it",
          body: "The response is scanned for secrets and personal data, which are redacted by default. The decision is appended to a hash-chained audit log keyed by a secret the database never sees.",
        },
      ],
    },
    capabilities: {
      eyebrow: "Capabilities",
      heading: "The controls tool use actually needs.",
      items: [
        {
          title: "Per-tool policy",
          detail:
            "Allow, deny or approve per role, server and tool pattern. Deny wins, a call that matches no rule is denied, and tools/list hides what a caller cannot reach.",
        },
        {
          title: "Approval holds",
          detail:
            "An approve policy holds the call. The operator sees argument names and size, never values. An approval admits that exact call once, it expires, and nobody can approve their own request.",
        },
        {
          title: "Kill-switch",
          detail:
            "Stop traffic for a tenant, a server or a single tool without waiting for a policy refresh. Every replica picks it up within one refresh interval.",
        },
        {
          title: "Tool pinning",
          detail:
            "Each tool's name, description and schema are hashed on first sight. A later change quarantines the tool until an operator re-pins it. Pins are held per replica and reset on restart, and pinning is trust-on-first-use, so review a server before you register it.",
        },
        {
          title: "Argument and response scanning",
          detail:
            "Pattern rules check every string in a call's parameters, keys included, for shell and prompt injection. Credentials, card numbers and SSNs are refused on the way out and redacted on the way back.",
        },
        {
          title: "A verifiable audit chain",
          detail:
            "Each allow, deny, block and error is sealed with an HMAC over the previous row. The verify endpoint recomputes the chain and names the first row that breaks.",
        },
      ],
    },
    outcomes: [
      {
        title: "Agents get the tools they need, not all of them",
        body: "Policy is per tool, so an agent can read tickets without being able to close them, and a tool no rule allows is denied.",
      },
      {
        title: "Risky actions have a person behind them",
        body: "Mark a tool such as a branch delete or a refund for approval, and each call is held and runs only when the caller re-sends it after an operator approves that one call with those exact arguments.",
      },
      {
        title: "An audit trail you can check, not just read",
        body: "Editing, inserting, deleting or reordering rows breaks the chain while the gateway runs, and an operator can run the check on demand.",
      },
    ],
    comparison: {
      heading: "Aegis and generic API gateways",
      ours: "Aegis",
      theirs: "Generic API gateways",
      rows: [
        {
          aspect: "Unit of control",
          ours: "The MCP tool call: which server, which tool, which arguments",
          theirs: "The HTTP route and method",
        },
        {
          aspect: "Protocol awareness",
          ours: "Speaks MCP; filters tools/list per caller and routes each call to the server that owns the tool",
          theirs: "Sees JSON-RPC as an opaque request body unless extended with custom plugins",
        },
        {
          aspect: "Tool integrity",
          ours: "Pins tool definitions and quarantines changes",
          theirs: "No notion of a tool definition",
        },
        {
          aspect: "Human approval",
          ours: "Built-in hold for a specific call, single-use and time-bound",
          theirs: "Not usually part of the request path",
        },
        {
          aspect: "Scope and maturity",
          ours: "Tool traffic only, pre-1.0; MCP resources and prompts are not proxied",
          theirs: "Mature, general-purpose and suited to any HTTP traffic",
        },
      ],
    },
    rollout: [
      {
        phase: "Evaluate",
        title: "Run it locally",
        body: "Start the Compose stack with its mock MCP servers and send a first tool call through the gateway to see each check and refusal code.",
      },
      {
        phase: "Observe",
        title: "Front one server",
        body: "Put Aegis in front of one server with a narrow allow policy, and run the threat checks in monitor mode to see what they would refuse.",
      },
      {
        phase: "Enforce",
        title: "Turn the controls on",
        body: "Configure your identity provider's JWKS, Postgres for policy and ClickHouse with a strong audit key, then enforce threat checks and add approval holds for risky tools.",
      },
      {
        phase: "Scale",
        title: "Deploy with Helm",
        body: "Move to the hardened Helm chart, enable NetworkPolicy and confirm your CNI enforces it, and schedule audit-chain verification.",
      },
    ],
    audiences: [
      {
        team: "Platform engineering",
        need: "One place to put agent traffic under policy.",
        answer:
          "A reverse proxy your clients point at. MCP servers stay where they are, and the Helm chart ships hardened defaults.",
      },
      {
        team: "Security",
        need: "Know what agents did, and be able to prove it.",
        answer:
          "Every decision lands in a hash-chained log with the control that made it, and the chain can be verified.",
      },
      {
        team: "AI and agent teams",
        need: "Ship agents without a review meeting for every tool.",
        answer:
          "Allow the safe tools, hold the few risky ones for approval, and handle refusals by their distinct error codes.",
      },
    ],
    faq: [
      {
        q: "Do I need to change my MCP servers or clients?",
        a: "Not if your servers speak MCP over Streamable HTTP. Point your client at the gateway's /mcp endpoint and have it send a bearer token. Your servers stay where they are, behind the gateway, and you register them in the server catalog. Aegis builds each upstream request itself and never passes your client's headers through. It does not launch stdio servers.",
      },
      {
        q: "Which MCP features does Aegis support?",
        a: "The tools surface. Aegis answers initialize and ping itself, serves tools/list from the tools it discovered, filtered to what each caller may reach, and forwards tools/call to the server that owns the tool. Notifications are acknowledged. MCP resources and prompts are not proxied today, and any other method returns a method-not-found error.",
      },
      {
        q: "Is Aegis open source?",
        a: "Aegis is open core. The gateway core is MIT-licensed and runs on its own: the proxy, authentication, policy, threat detection, the audit log, approvals, the kill-switch and the Compose and Helm deployments. Billing, SSO and SCIM, the SIEM and alert connectors, the credential broker and per-tenant namespace guardrails are commercial. The source is not in a public repository today; we share it during an evaluation.",
      },
      {
        q: "How much latency does Aegis add?",
        a: "We do not publish a latency or throughput figure. Internal load tests exist, but they are not an independent benchmark and do not run in CI, and tail latency depends heavily on the host. Checks run cheapest first, and audit writes never block a call. Measure on your own hardware during an evaluation; we walk through every stage a call passes through.",
      },
      {
        q: "What happens if Redis, Postgres or ClickHouse goes down?",
        a: "Each has a defined posture. Redis is required: the gateway will not start without it, and while it is unreachable tool calls fail with HTTP 500; kill-switches already in force stay in force, and rate limiting fails open. If Postgres drops, approval-gated calls fail closed and policy keeps its last snapshot. The audit store never blocks traffic; if ClickHouse is unreachable at startup, auditing stays off until restart, and a later failed write is dropped and logged.",
      },
      {
        q: "Does Aegis stop prompt injection?",
        a: "It reduces the risk; it does not end it. Injection detection uses pattern rules over every string in a call's parameters, including keys, and refuses matches before the call is forwarded. It does not scan tool responses or tool descriptions for injection, and no pattern set is a complete defense. Pair it with per-tool policy and approval holds for tools that change state.",
      },
      {
        q: "Can one deployment serve several tenants?",
        a: "Yes. The tenant comes from a JWT claim, and routing, tools/list, policy, circuit breakers and the audit log are all scoped to it, so one tenant cannot tell another exists. You can restrict an instance to named tenants, and the Helm chart has an isolated mode that installs one release per tenant. Backing stores are still yours to separate.",
      },
    ],
    ctaNote: "The source is shared during an evaluation; the gateway core is MIT-licensed.",
  },

  /* ------------------------------------------------------------------ kaveo */
  {
    slug: "kaveo",
    headline: "Cloud posture management that stays inside your perimeter.",
    subhead:
      "kaveo scans your cloud accounts with read-only access from inside your own environment, so security teams that cannot hand their configuration to a vendor still get findings, attack paths and compliance evidence they can verify.",
    problem: {
      eyebrow: "The problem",
      heading: "Posture tools ask for trust they cannot show.",
      items: [
        {
          title: "Your configuration leaves to be judged",
          body: "A hosted scanner copies your cloud configuration into its own platform before it can say anything about it. For regulated or isolated environments, that copy is the part the review board will not sign.",
        },
        {
          title: "Findings arrive without their proof",
          body: "\"Bucket is public\" is only as good as the API call behind it. When that evidence is not kept, every audit starts by re-proving what the tool already saw.",
        },
        {
          title: "A long list with no order",
          body: "Hundreds of findings sorted by severity say little about which ones chain together into a path from the internet to your data, or which single change removes the most of them.",
        },
      ],
    },
    how: {
      eyebrow: "How it works",
      heading: "Read, record, decide, then explain.",
      steps: [
        {
          title: "Read with a role you control",
          body: "kaveo assumes a read-only role in each AWS account, pinned by an ExternalId, and calls only read APIs. What each collector reads is written to an append-only evidence ledger, per API call and per page for collectors such as IAM.",
        },
        {
          title: "Decide in deterministic code",
          body: "Detectors are pure functions over what the scan collected, so the same account state gives the same findings. Graph queries then trace paths from internet-facing resources to crown jewels, and the choke points they share.",
        },
        {
          title: "Explain with citations, or not at all",
          body: "The AI layer explains and prioritizes findings but never creates one. A claim with no citation, or one that does not resolve to a stored observation, is dropped before it is saved. AI is off by default, and everything else works without it.",
        },
      ],
    },
    capabilities: {
      eyebrow: "Capabilities",
      heading: "What kaveo does with what it reads.",
      items: [
        {
          title: "Attack paths, checked hop by hop",
          detail:
            "Paths from the internet to crown jewels over the IAM and reachability graph, with choke points ranked by how many paths they cut. On a live AWS scan, a toxic-path finding is shown only after each permission hop is simulated with a read-only call and allowed.",
        },
        {
          title: "An evidence ledger behind every result",
          detail:
            "Observations are append-only; a database trigger rejects edits. Each finding, and each AI claim, links to the stored observations behind it.",
        },
        {
          title: "Compliance mapping, not certification",
          detail:
            "Findings roll up onto 10 frameworks, including CIS AWS, PCI DSS, SOC 2, ISO/IEC 27001 and NIST SP 800-53. Export CSV, JSON, a per-control evidence worksheet or a PDF pack for your assessor.",
        },
        {
          title: "Fixes that are approved, then verified",
          detail:
            "Every fix is a saga an admin approves with a typed reason. It runs as a dry run by default. With a separate write role enabled, a supported fix is applied and then checked, in most cases by re-running the finding's own detector.",
        },
        {
          title: "Native AWS findings, kept distinct",
          detail:
            "GuardDuty, Inspector and Security Hub findings are imported, marked native and passed through the same suppression rules as kaveo's own.",
        },
        {
          title: "Access for agents and pipelines",
          detail:
            "An opt-in, read-only MCP server lets your agents query scans, findings and evidence. The CLI returns stable exit codes, so a pipeline can tell a failed gate from an outage.",
        },
      ],
    },
    outcomes: [
      {
        title: "A report you can defend",
        body: "Every finding and every AI claim points back to the stored observation behind it, so an assessor checks the source instead of taking the report's word.",
      },
      {
        title: "The first fix is the one that matters",
        body: "Choke points show where one change cuts every attack path through it, so the first ticket you open cuts the most attack paths.",
      },
      {
        title: "No new data flow to approve",
        body: "Out of the box, the only outbound traffic is the role assumption and read-only calls to the accounts you connect. There is no vendor data plane to add to your diagrams.",
      },
    ],
    comparison: {
      heading: "kaveo and SaaS scanners",
      ours: "kaveo",
      theirs: "SaaS scanners",
      rows: [
        {
          aspect: "Where it runs",
          ours: "Inside your environment, as a Docker Compose stack you operate",
          theirs: "In the vendor's cloud, which collects your configuration",
        },
        {
          aspect: "Where results live",
          ours: "Your own Postgres database, with row-level security",
          theirs: "The vendor's platform",
        },
        {
          aspect: "Evidence",
          ours: "Every finding cites the stored observation that produced it",
          theirs: "Varies; the underlying evidence usually stays with the vendor",
        },
        {
          aspect: "AI",
          ours: "Optional and offline by default; claims must cite stored evidence",
          theirs: "Varies by vendor; runs on the vendor's infrastructure",
        },
        {
          aspect: "Isolated networks",
          ours: "Air-gapped bundle with checksummed images",
          theirs: "Needs outbound connectivity to the service",
        },
        {
          aspect: "Coverage breadth",
          ours: "Deep on AWS; Azure, GCP and Kubernetes are early",
          theirs: "Often broader multi-cloud coverage today",
        },
      ],
    },
    rollout: [
      {
        phase: "Evaluate",
        title: "Start the stack",
        body: "Set the required secrets, start the Compose stack and explore the seeded, clearly labeled demo scan before you connect anything real.",
      },
      {
        phase: "Connect",
        title: "Grant read-only access",
        body: "Deploy the read-only role with CloudFormation or Terraform in a non-production account, register it and let kaveo verify it can assume the role.",
      },
      {
        phase: "Operate",
        title: "Tune and schedule",
        body: "Review findings and attack paths, record accepted risks as time-boxed waivers, and schedule scans so each run produces a brief of what changed.",
      },
      {
        phase: "Extend",
        title: "Add accounts and gates",
        body: "Connect more accounts, gate CI on the CLI and, only if you choose, deploy the separate write role so approved fixes can be applied and verified.",
      },
    ],
    audiences: [
      {
        team: "Security engineering",
        need: "Findings you can act on without re-proving them.",
        answer:
          "Deterministic detectors, attack paths with choke points, and the evidence behind every result in one place.",
      },
      {
        team: "Compliance and audit",
        need: "Evidence an assessor will accept.",
        answer:
          "Controls map to findings and findings map to stored observations, exported as a per-control evidence worksheet.",
      },
      {
        team: "Cloud and platform engineering",
        need: "Least-privilege access and nothing that writes by surprise.",
        answer:
          "A read-only role pinned by an ExternalId. Writes need a separate role, admin approval and a verification step.",
      },
    ],
    faq: [
      {
        q: "Does kaveo need write access to my cloud?",
        a: "No. Scanning uses a read-only role with the AWS-managed SecurityAudit and ViewOnlyAccess policies, and its trust policy admits only kaveo's principal presenting your ExternalId. Write access exists only if you deploy a separate remediation role, register it and turn the executor on. Even then, kaveo assumes that role only to apply or roll back a fix an admin has approved, never during a scan.",
      },
      {
        q: "Where does my data go?",
        a: "Into kaveo's own Postgres database, inside your environment. The stock configuration runs the AI provider offline, keeps telemetry in that local database and turns billing off. Hosted AI, Slack, GitHub pull requests, Jira, alert channels, email and the MCP server each stay off until you configure them. If you enable a hosted AI provider, it receives prompts built from your findings and their evidence.",
      },
      {
        q: "Can the AI invent a finding?",
        a: "No. Findings come only from deterministic detectors or from imported native AWS findings. A CI contract fails the build if the AI layer imports detector or collector code. Any AI claim whose citations are missing, or do not resolve to a stored observation, is dropped before it is saved. Grounding proves where a claim came from, not that the reading is right, so keep a person on judgment calls.",
      },
      {
        q: "Which clouds does kaveo cover?",
        a: "AWS in depth, across identity, data stores, network, logging, secrets, compute and AI services. Azure, GCP, Kubernetes and GitHub are early; each has one collector and one detector today, and each needs an optional package added to the image. If a credential or provider call fails, the scan fails with the reason. For these providers, kaveo never substitutes demo data for a real account; any synthetic scan is labeled synthetic.",
      },
      {
        q: "Can it run in an air-gapped network?",
        a: "Yes. The air-gapped bundle packages every container image with SHA-256 checksums you verify before loading. With the AI provider offline, or a self-hosted model through the local provider, the only runtime egress is the role assumption and the read-only calls to the accounts you scan. Automatic TLS needs a public certificate authority, so bring your own certificate or terminator.",
      },
      {
        q: "How is this different from Security Hub or GuardDuty?",
        a: "kaveo works alongside them. It imports Security Hub, GuardDuty and Inspector findings, marks them native so they stay distinct from its own, and runs them through the same suppression rules. On top, it adds its own deterministic detectors, an IAM and reachability graph with attack paths, compliance mapping and an evidence ledger behind every result.",
      },
      {
        q: "Will kaveo change my infrastructure on its own?",
        a: "No. The optional patrol drafts a small number of fixes after each scan as proposals and never applies them. Approving, executing or rolling back a fix needs a permission only admins hold, and approval requires a typed reason. Pull requests go to a separate branch and are never merged by kaveo. Without the write role and executor, every fix is a dry run.",
      },
    ],
    ctaNote: "Runs as a Docker Compose stack in your environment.",
  },

  /* --------------------------------------------------------------- Vectasec */
  {
    slug: "vectasec",
    headline: "Posture for the systems between your services.",
    subhead:
      "Vectasec reads the brokers, gateways, meshes and MCP servers that connect your systems, without changing them, so platform and security teams can see the misconfigurations, service identities and exposure paths in a layer most tools skip.",
    problem: {
      eyebrow: "The problem",
      heading: "The integration layer belongs to everyone, so no one.",
      items: [
        {
          title: "It carries everything",
          body: "Brokers, gateways and meshes sit on every request and event, yet rarely appear in a threat model. Defaults like plaintext listeners and brokers with no authorizer survive for years.",
        },
        {
          title: "Identities nobody inventoried",
          body: "Service accounts, broker users, API consumers and OAuth clients collect grants with no owner and no rotation, and none of them show up in tooling built for human users.",
        },
        {
          title: "Silence looks like a pass",
          body: "When a check cannot read the setting it needs, a quiet report looks exactly like a clean one. The gap only surfaces when something goes wrong.",
        },
      ],
    },
    how: {
      eyebrow: "How it works",
      heading: "Read it, prove it, keep credentials where they are.",
      steps: [
        {
          title: "Connect read-only",
          body: "Connectors use list, get and describe calls and never write. On AWS, one cross-account role covers SQS, SNS, EventBridge, MSK and API Gateway. For private systems, a Collector runs the same connectors inside your network and connects outbound only.",
        },
        {
          title: "Detect with evidence",
          body: "Deterministic detectors run against what was read, and each finding is committed with the observation it cites. A finding is keyed to rule, resource and connection, so production and staging stay separate and a rescan never reopens one you resolved.",
        },
        {
          title: "Report gaps as gaps",
          body: "A denied read becomes a not-assessable finding, never a pass. Compliance controls stay failing or unknown until a person attests, and a live failing finding overrides that attestation.",
        },
      ],
    },
    capabilities: {
      eyebrow: "Capabilities",
      heading: "What Vectasec builds from what it reads.",
      items: [
        {
          title: "Read-only connectors across the layer",
          detail:
            "Kafka, RabbitMQ, Pulsar, NATS, Kong, Kubernetes with Istio and Linkerd, AWS messaging and API services, Vault, Keycloak, MCP servers and more. Azure and GCP connectors are preview.",
        },
        {
          title: "Non-human identity inventory",
          detail:
            "Service accounts, broker users, API consumers, OAuth clients and their grants, derived from collected configuration. Credentials are recorded as metadata, never as values.",
        },
        {
          title: "Attack paths",
          detail:
            "Exposed surfaces, wildcard grants and data named like payment, health or secret material are correlated into hop-by-hop chains. Every hop cites a resource from the scan. A path is a correlation, not proof of exploitation.",
        },
        {
          title: "Discovery of unmonitored middleware",
          detail:
            "Probes only the hosts and ranges you declare, sends no credentials, refuses public addresses by default, and flags services that no connection is scanning.",
        },
        {
          title: "Evidence ledger and grounded triage",
          detail:
            "Observations are hash-chained per finding and the database rejects edits to evidence; the ledger is tamper-evident, and doctor --verify-ledger finds breaks. Optional AI triage must cite a stored observation, and it can raise a finding's urgency but never lower it.",
        },
        {
          title: "Reports and routing",
          detail:
            "Export OSCAL, CSV, and CycloneDX SBOM and VEX documents. Route new findings to Slack, Microsoft Teams, Jira, email, a signed webhook or a SIEM.",
        },
      ],
    },
    outcomes: [
      {
        title: "The identities machines use, in one list",
        body: "The service accounts and broker users Vectasec derives from the systems it scans directly, with their grants and credential metadata, and wildcard and default accounts flagged.",
      },
      {
        title: "Findings that settle the argument",
        body: "Each one quotes the value it read, such as a listener mapped to plaintext, so the conversation starts from the fact.",
      },
      {
        title: "Coverage you can see",
        body: "Not-assessable findings name what could not be read and which permission would close the gap, so blind spots are on the list too.",
      },
    ],
    comparison: {
      heading: "Vectasec and API‑traffic security tools",
      ours: "Vectasec",
      theirs: "API‑traffic security tools",
      rows: [
        {
          aspect: "What it reads",
          ours: "Configuration and status of brokers, gateways, meshes and MCP servers",
          theirs: "Live API requests and responses",
        },
        {
          aspect: "In the traffic path",
          ours: "No. It routes no traffic and reads no message payloads",
          theirs: "Usually inline, or fed mirrored traffic",
        },
        {
          aspect: "Beyond HTTP",
          ours: "Kafka, RabbitMQ, MQTT brokers, NATS, coordination stores and more",
          theirs: "Primarily HTTP APIs",
        },
        {
          aspect: "Service identities",
          ours: "Derived from ACLs, broker users, consumers and role bindings",
          theirs: "Seen through the tokens that appear in traffic",
        },
        {
          aspect: "Runtime behavior",
          ours: "Sampled at scan time from each system's own APIs; no sensor",
          theirs: "A continuous view of real requests, including abuse patterns",
        },
      ],
    },
    rollout: [
      {
        phase: "Try",
        title: "Scan a broken lab",
        body: "The quick start scans deliberately misconfigured Kafka, RabbitMQ and Redis containers on your own machine, so you see real findings before connecting anything.",
      },
      {
        phase: "Connect",
        title: "Add read-only connections",
        body: "Start with one system, such as an AWS account through a read-only role in a non-production account, and read what comes back, including the gaps.",
      },
      {
        phase: "Extend",
        title: "Reach private systems",
        body: "Run a Collector inside your network for systems that only answer from there. Preview the exact payload it would send before you enroll it.",
      },
      {
        phase: "Operate",
        title: "Schedule, route, attest",
        body: "Set rescan intervals, route new findings to your team's tools, attest to controls with a named scope, and verify the evidence ledger on a schedule.",
      },
    ],
    audiences: [
      {
        team: "Platform teams",
        need: "A consistent view across many brokers, gateways and meshes.",
        answer:
          "One model and one findings list across every connector, with each finding tied to the connection it came from.",
      },
      {
        team: "Security and identity",
        need: "Service identities and their grants in view.",
        answer:
          "A derived inventory of non-human identities, wildcard grants and default accounts, plus attack paths that cite each hop.",
      },
      {
        team: "Compliance",
        need: "Evidence mapped to the frameworks you answer to.",
        answer:
          "Findings map to PCI DSS 4.0.1, NIS2, DORA, HIPAA and the MCP specification, with attestations and OSCAL export.",
      },
    ],
    faq: [
      {
        q: "Does Vectasec write to my systems?",
        a: "No. Connectors read configuration and status and do not change configuration or data. On AWS they make List, Get and Describe calls, plus AssumeRole when you give a connection a role. The MCP connector never issues tools/call. Two checks test whether a default account still works: a whoami request as RabbitMQ's guest user and, for Nacos, a login as the default nacos user unless you set credentials. Neither changes configuration or data.",
      },
      {
        q: "Does Vectasec read message payloads?",
        a: "No. It reads configuration. It does not consume messages, sample rows or read values held in caches and key-value stores. Data classification works from resource names, namespaces and labels, so a topic called payments is recorded as named like payment data, not as containing it. A name match alone is only a low-severity inventory finding.",
      },
      {
        q: "Where does Vectasec run, and where do my credentials live?",
        a: "The control plane is hosted today. For a cloud-mode connection, secret fields are stored in a vault, one secret per connection, and merged into memory only at scan time. For systems inside your network, a Collector runs the same connectors there, connects outbound only and keeps credentials local. A fully self-hosted stack exists as a preview and is not yet supported.",
      },
      {
        q: "What leaves my network when I use a Collector?",
        a: "Findings with the observation behind each one, resource names and labels, the edges between resources, each target's settings with credentials masked, and scan status. Each observation quotes the setting its rule read, and labels can include internal hostnames and ports. Credentials, message contents and the configuration as a whole stay inside. Redaction runs as the last step before anything is sent, and a preview command prints the exact payload without contacting the control plane.",
      },
      {
        q: "Why does compliance never show pass after a clean scan?",
        a: "A finding can prove a control fails, but its absence cannot prove the control is met, because Vectasec sees only the systems it scanned. Evaluation therefore reports controls as failing or unknown. A control passes only when a person attests to it with a stated scope, and a live failing finding always overrides that attestation.",
      },
      {
        q: "Is AI required?",
        a: "No. Without a model key, triage writes a deterministic summary that quotes the newest evidence, and nothing is sent to a model. With a key, the model sees one finding and its recent observations as untrusted data. Its output must cite those observations, the database refuses to store uncited output, and it can raise a finding's urgency but never lower it.",
      },
      {
        q: "What are the current limits?",
        a: "The Kafka connector cannot yet scan listeners that require SASL or TLS. Sign-in is email and password or Google, with no SAML, OIDC or SCIM. Collector enrollment tokens are created by an operator with database access, not from the console. Collector scans skip enrichment and follow-up steps today: no derived identities or data classes, so no identity, credential or attack-path findings, and no vulnerability-feed lookups, estate correlation or notifications. The Collector is an early release (0.0.1) with no mTLS, unsigned images and no result spool. There is no in-cluster runtime sensor.",
      },
    ],
    ctaNote:
      "Hosted control plane; an optional Collector keeps credentials in your network. The fully self-contained deployment is in preview.",
  },
];

export const getProductStory = (slug: string) => productStories.find((s) => s.slug === slug);

/** Name, category and the four facts a buyer checks first. Site order:
    Aegis, kaveo, Vectasec (content/product-nav.ts carries the same order). */
export interface ProductMeta {
  slug: string;
  name: string;
  category: string;
  highlights: { label: string; value: string }[];
}

export const productMeta: ProductMeta[] = [
  {
    slug: "aegis",
    name: "Aegis",
    category: "AI Agent Security",
    highlights: [
      { label: "Policy", value: "Allow, deny or approve per tool" },
      { label: "Tool definitions", value: "Pinned; changes quarantined" },
      { label: "Audit log", value: "Hash-chained" },
      { label: "Core", value: "MIT, source on evaluation" }
    ]
  },
  {
    slug: "kaveo",
    name: "kaveo",
    category: "Cloud Security Posture Management",
    highlights: [
      { label: "Vendor egress", value: "None by default" },
      { label: "Scan access", value: "Read-only role" },
      { label: "Deployment", value: "Your own environment" },
      { label: "Findings", value: "Evidence-backed" }
    ]
  },
  {
    slug: "vectasec",
    name: "Vectasec",
    category: "Integration Security",
    highlights: [
      { label: "Coverage", value: "Gateways · brokers · meshes" },
      { label: "Credentials", value: "Stay in your network (Collector)" },
      { label: "Self-hosting", value: "Preview" },
      { label: "Detection", value: "Deterministic rules" }
    ]
  }
];

/* ── Search-facing wording ──────────────────────────────────────────────
   Each product has its own page (/vibrant/aegis, /vibrant/kaveo,
   /vibrant/vectasec), and this is what a search engine reads first on it.
   The rule is the same as for the copy above: say what the product is in the
   words a buyer types, and claim nothing the copy does not support.
     - Aegis reduces prompt-injection risk; it does not "stop" it.
     - kaveo is deep on AWS and early elsewhere, so it is "for AWS", not
       "multi-cloud". Self-hosted and air-gapped are kaveo's claims alone.
     - Vectasec's control plane is hosted, and its Kafka connector cannot yet
       scan SASL or TLS listeners, so neither "self-hosted" nor "Kafka
       security" appears in its title.
   No "best", no "#1", no numbers. */
export interface ProductSeo {
  /** The whole <title>. Used as written, without the " | Vibrant Inc"
      suffix, because it already starts with the company's name. */
  title: string;
  /** Meta description, 160 characters or fewer. */
  description: string;
  /** The second half of the line under the name, inside the page's h1. */
  short: string;
  /** Where it runs, in one line. Stated per product: one line for all three
      would be false for Vectasec. */
  deploy: string;
  /** Meta keywords. Search engines give these little or no weight; they are
      kept short and true rather than long. */
  keywords: string[];
}

export const productSeo: Record<string, ProductSeo> = {
  aegis: {
    title: "Vibrant Aegis: MCP Gateway for AI Agent Security",
    description:
      "Vibrant Aegis is an MCP gateway for AI agent security. It authenticates, authorizes and scans every tool call, holds risky ones for approval and logs decisions.",
    short: "MCP gateway",
    deploy: "Deploys inside your own environment",
    keywords: [
      "AI agent security",
      "MCP gateway",
      "MCP security",
      "AI security product",
      "AI agent tool call authorization",
      "human approval for AI agents",
      "AI agent audit log"
    ]
  },
  kaveo: {
    title: "Vibrant kaveo: Self-Hosted CSPM for AWS Cloud Security",
    description:
      "Vibrant kaveo is a self-hosted CSPM for AWS. It scans with a read-only role in your environment and gives findings, attack paths and evidence you can verify.",
    short: "CSPM",
    deploy: "Deploys inside your own environment",
    keywords: [
      "cloud security posture management",
      "CSPM",
      "self-hosted CSPM",
      "air-gapped CSPM",
      "AWS security posture",
      "cloud security product",
      "cloud compliance evidence"
    ]
  },
  vectasec: {
    title: "Vibrant Vectasec: Broker, API Gateway & Mesh Security",
    description:
      "Vibrant Vectasec reads the configuration of message brokers, API gateways and service meshes, read-only, and reports misconfigurations and service identities.",
    short: "Brokers, gateways and meshes",
    deploy: "Hosted control plane · optional Collector",
    keywords: [
      "integration security",
      "message broker security",
      "API gateway security posture",
      "service mesh security",
      "non-human identity inventory",
      "RabbitMQ security audit",
      "middleware security"
    ]
  }
};
