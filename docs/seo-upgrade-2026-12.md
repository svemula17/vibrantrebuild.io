# SEO and AI-search upgrade for vibrantinc.com: final report

Branch `seo/2026-12-upgrade`, 23 commits on top of `master` (`281fe65`), plus the commit that adds this report. Written 29 December 2026.

Nothing on this branch has been pushed, deployed or opened as a pull request, and nothing has been submitted to IndexNow. The live site is still the `master` build.

## Before this goes live

1. **Read the copy on the 31 long pages.** Every statement about Vibrant was taken from text already on the site, and each page was checked by an independent reviewer, but the pages now say more than they did and Vibrant should read them once.
2. **Fill in the facts only Vibrant has.** 260 `TODO(vibrant)` notes mark places where a buyer would expect a fact that is not on record. The full list is at the end of this report. None of them is printed on a page, and the pages read complete without them.
3. **Ask the host about crawler blocking** (see "Found on the live host"). If the host turns AI and search crawlers away, most of this work cannot be seen by them.
4. **Set the environment variables** you want (see "Environment variables"), then build and deploy as usual.

## Changes by phase

### Phase 1: measurement and indexing

- Google Analytics 4 through `@next/third-parties`, built in only when `NEXT_PUBLIC_GA_ID` is set. Consent Mode v2 defaults deny the three advertising signals. A successful contact form submission fires `generate_lead` with no personal data.
- The build refuses to turn analytics on while the privacy policy still says the site sets no tracking cookies. Vibrant rewrites that section, then sets `privacyPolicyCoversAnalytics` in `content/legal.ts`.
- Google and Bing ownership tags from `NEXT_PUBLIC_GSC_VERIFICATION` and `NEXT_PUBLIC_BING_VERIFICATION`, each printed only when set.
- Sitemap `lastmod` per page is the day that page's text last changed, worked out from git history by `scripts/content-dates.mjs` before each build and stored in `content/lastmod.json`. It is never the build time. Reordering a list or renaming a file does not move a date.
- `scripts/indexnow.mjs`: `npm run indexnow` prints what would be sent and sends nothing. `npm run indexnow:submit` sends. The key file is written into the build from `INDEXNOW_KEY`.

### Phase 2: structured data

- One typed module for JSON-LD (`components/structured-data.tsx`, typed with `schema-dts`), so a misspelt property fails the type check.
- `BreadcrumbList` on every page that shows a breadcrumb trail, generated from the same component as the visible trail.
- `/team/`: a `Person` for each named leader. `/resources/*`: `TechArticle` for guides and `Article` for blog posts, with `dateModified` from git history. The cost calculator is a `WebApplication`.
- Organization `sameAs` comes from one list in the content file, with the Clutch profile added.
- `npm test` parses every JSON-LD block in the build and fails on invalid JSON, a missing `@type`, a relative URL, or a breadcrumb that points at a page that does not exist.

### Phase 3: authorship, dates and internal links

- Resource pages show author, role, "Published" and "Updated" where each fact is on record, and nothing where it is not. No author or publication day has been supplied yet, so none is shown.
- `content/related.ts` is the single mapping behind every related-content block: service to resources, services and industries; resource to services; industry to services and the relevant product.
- Service pages gain "Industries we do this for". Industry pages gain a related product link. Service and industry pages show "Last updated" with the real date.

### Phase 4: content depth

- 31 pages now carry long-form copy: 11 services, 11 industries and 9 guides and articles. The cost calculator page is a tool and was left as it is.
- The copy lives in three content files keyed by slug: `content/service-depth.ts`, `content/industry-depth.ts` and `content/resource-depth.ts`. A page with no entry renders as it did before.
- Service pages gain: who this is for, the problem it solves, how we deliver it in numbered steps, what you get, how an engagement runs, and five or six buyer questions. Industry pages gain: the regulations and pressures that shape the work, where the services and products fit, and three or four questions. Guides and articles gain further sections and four or five questions.
- 129 questions are printed in full on their pages and declared as `FAQPage` structured data from the same text.
- How the copy was produced: each page was drafted, then corrected by a second writer whose only job was to remove anything not on record. A third, independent pass checked every page against the site's existing copy and against the regulations and standards it names. That pass raised 75 points (3 serious, all places where a Vibrant practice was stated that the site does not record). All 3 serious points and nearly all the rest were corrected. The points about "What you get" lists repeating the capability lists above them were left, because that section is part of the page template in the brief. A final pass re-read every corrected sentence and raised 12 further points, which are also corrected. Those last 12 corrections use the reviewers' own wording and were not reviewed again.
- The three guides whose read time was overstated (7 to 9 minutes for roughly 1,300 words) now show the measured 6 minutes.
- On the four industry pages with no product mapped (healthcare, logistics, manufacturing, energy) the section heading reads "Where our services fit".

### Phase 5: social previews

- Every service, industry, product and resource page has its own 1200 by 630 preview image, drawn at build time with `next/og`: logo, the page's title and a label, in the brand colours. `og:image` and `twitter:image` point at it. Other pages keep `/og-image.png`.

### Phase 6: accessibility and agent readiness

- The two contact-detail lists were invalid definition lists, which was the one failure in Lighthouse's agent accessibility-tree audit. They are plain lists now and look the same.
- Footer column titles no longer break the heading order. The step numbers in the capabilities band meet the 4.5:1 contrast ratio. Case-study card links have a larger target and a name for screen readers.

### Phase 7: WebMCP

- The call-back form declares itself as a tool an in-browser AI agent can find and fill in (`toolname`, `tooldescription`, and parameter descriptions on the two fields whose labels are not enough). It does not submit by itself.
- `<meta http-equiv="origin-trial">` is printed from `WEBMCP_ORIGIN_TRIAL_TOKEN` only when that variable is set.
- The honeypot field sits outside the form so it is not offered to an agent, and a submission in the first two seconds is asked to press the button again.

### Phase 8: trust and polish

- `.htaccess` now sends `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, and a `Content-Security-Policy` in report-only mode.
- Caching follows where a file lives: only hashed files are cached for a year.
- Real `/favicon.ico` and `/apple-touch-icon.png`, a web manifest, `/.well-known/security.txt`, and `/llms.txt` generated from the content files.
- The home hero photo and anniversary badge are WebP (306 KB to 72 KB, 153 KB to 32 KB), and the hero photo is fetched at high priority.

### Checks added

- `npm run lint`: ESLint with Next's rules (the repo had no linter).
- `npm run verify`: crawls every sitemap URL in the build output and checks the page exists, has one `<h1>`, a unique title and description within length limits, a canonical that points at itself, no `noindex`, JSON-LD that parses, and a social image that resolves. Also that the 404 page says `noindex`.
- `npm test`: seven tests on the structured data and the hashed diagram files.
- The branch was reviewed three times by independent reviewers before the last 28 pages were written, and each round's confirmed findings were fixed.

## Verification

Run on the final state of the branch:

| Check | Result |
|---|---|
| `npm run build` | passes |
| `npx tsc --noEmit` | passes |
| `npm run lint` | 0 errors, 2 warnings in files this branch does not otherwise touch |
| `npm test` | 7 of 7 pass |
| `npm run verify` | 48 sitemap URLs checked, all pass |
| FAQ text | all 129 questions and answers in the structured data are also printed on their pages |

### Lighthouse, mobile, local build (Lighthouse 13.9.1)

Before is the `master` build, after is this branch. The first four pages are the ones the brief names; the last four were measured after only.

| Page | Performance | Accessibility | Best Practices | SEO | Agentic Browsing | Agent accessibility tree |
|---|---|---|---|---|---|---|
| `/` | 100 → 100 | 89 → 100 | 100 → 100 | 100 → 100 | 50 → 100 | fail → pass |
| `/services/managed-detection-response/` | 100 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | pass → pass |
| `/resources/zero-trust-is-a-roadmap/` | 100 → 100 | 98 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | pass → pass |
| `/contact/` | 100 → 100 | 93 → 100 | 100 → 100 | 100 → 100 | 50 → 100 | fail → pass |
| `/industries/financial-services/` | 100 | 100 | 100 | 100 | 100 | pass |
| `/services/cybersecurity/` | 100 | 100 | 100 | 100 | 100 | pass |
| `/industries/healthcare/` | 100 | 100 | 100 | 100 | 100 | pass |
| `/resources/sap-s4hana-migration-guide/` | 100 | 100 | 100 | 100 | 100 | pass |

The agent accessibility-tree audit failed on the home and contact pages before and passes on all eight pages now. The audit behind the brief's "Agentic Browsing 1/2" was this one. PageSpeed's own figure for the live home page before this work was Accessibility 86; the local `master` build measured 89.

These are local measurements. Performance on the live host depends on the host.

### Baseline from the brief

Still true on this branch: 48 sitemap URLs, unique titles and descriptions within limits, self-referencing canonicals, one `<h1>` per page, a 404 page with `noindex`, and the existing structured data (`ProfessionalService` and `WebSite` everywhere, `Service` and `BreadcrumbList` on service pages, `SoftwareApplication`, `FAQPage` and `BreadcrumbList` on product pages, `ItemList` on `/products/`). No URL or slug changed. The redirect rules for `http` and `www` are unchanged.

## Main-content word counts

Words inside `<main>`, counted from the built pages. Before is `master`.

| Page | Before | After | Change |
|---|---:|---:|---:|
| `/` | 1,153 | 1,163 | +10 |
| `/services/` | 617 | 617 | 0 |
| `/services/ai-digital-experience/` | 380 | 1,273 | +893 |
| `/services/ai-readiness/` | 398 | 1,319 | +921 |
| `/services/cloud-modernization/` | 354 | 1,258 | +904 |
| `/services/compliance-readiness/` | 346 | 1,246 | +900 |
| `/services/cybersecurity/` | 1,057 | 1,716 | +659 |
| `/services/data-analytics/` | 364 | 1,291 | +927 |
| `/services/erp-optimization/` | 723 | 1,439 | +716 |
| `/services/managed-detection-response/` | 361 | 1,280 | +919 |
| `/services/managed-it/` | 374 | 1,264 | +890 |
| `/services/sap-solutions/` | 648 | 1,418 | +770 |
| `/services/zero-trust-architecture/` | 398 | 1,292 | +894 |
| `/industries/` | 491 | 491 | 0 |
| `/industries/education/` | 606 | 1,059 | +453 |
| `/industries/energy/` | 571 | 1,015 | +444 |
| `/industries/financial-services/` | 548 | 1,075 | +527 |
| `/industries/government/` | 579 | 1,020 | +441 |
| `/industries/healthcare/` | 367 | 955 | +588 |
| `/industries/insurance/` | 277 | 941 | +664 |
| `/industries/logistics/` | 527 | 975 | +448 |
| `/industries/manufacturing/` | 504 | 955 | +451 |
| `/industries/professional-services/` | 543 | 1,010 | +467 |
| `/industries/retail/` | 581 | 1,054 | +473 |
| `/industries/technology/` | 557 | 1,013 | +456 |
| `/resources/` | 409 | 409 | 0 |
| `/resources/ai-readiness-checklist/` | 419 | 1,315 | +896 |
| `/resources/clean-core-discipline/` | 291 | 1,263 | +972 |
| `/resources/cloud-migration-checklist/` | 336 | 1,302 | +966 |
| `/resources/erp-modernization-roadmap/` | 357 | 1,299 | +942 |
| `/resources/five-signs-your-erp-is-costing-too-much/` | 296 | 1,243 | +947 |
| `/resources/genai-start-with-the-workflow/` | 296 | 1,253 | +957 |
| `/resources/sap-cost-calculator/` | 142 | 142 | 0 |
| `/resources/sap-s4hana-migration-guide/` | 419 | 1,336 | +917 |
| `/resources/vibrant-method-white-paper/` | 325 | 1,229 | +904 |
| `/resources/zero-trust-is-a-roadmap/` | 293 | 1,400 | +1,107 |
| `/products/` | 406 | 406 | 0 |
| `/vibrant/aegis/` | 2,683 | 2,683 | 0 |
| `/vibrant/kaveo/` | 2,628 | 2,628 | 0 |
| `/vibrant/vectasec/` | 2,659 | 2,659 | 0 |
| `/about/` | 842 | 842 | 0 |
| `/careers/` | 494 | 494 | 0 |
| `/contact/` | 296 | 296 | 0 |
| `/disclaimer/` | 847 | 847 | 0 |
| `/partners/` | 346 | 346 | 0 |
| `/privacy/` | 552 | 552 | 0 |
| `/social-responsibility/` | 318 | 318 | 0 |
| `/team/` | 717 | 717 | 0 |

Against the brief's targets: service pages are 1,246 to 1,439 words except cybersecurity at 1,716, which already carried its product sections. Guides and articles are 1,229 to 1,400. Industry pages are 941 to 1,075, a little over the 1,000 mark on seven of the eleven.

## Where this differs from the brief

- **HSTS is one day, this host only, not two years with subdomains.** The certificate for vibrantinc.com lapsed on 24 December and was renewed by hand. Under the long value, that lapse would have locked out every returning visitor. The long value is one constant away in `scripts/htaccess.mjs`.
- **The Content-Security-Policy is report-only.** It measures and blocks nothing until it has been watched for a few weeks.
- **`npm run indexnow` is a dry run.** Sending is `npm run indexnow:submit`, so a mistyped flag cannot submit by accident.
- **Analytics needs two switches,** the ID and the privacy policy flag.
- **"Last updated", not "Last reviewed".** The date is when the text last changed. No separate review is on record.
- **No author or publication day is shown,** because none has been supplied.
- **No case-study placeholder is printed.** A proof block appears only where a real case study is attached. Where one is missing there is a TODO in the content file.
- **No gated resources exist,** so there was nothing to write an ungated summary for.
- **No separate Twitter image files.** The X card uses the same image URL as Open Graph.
- **Product pages** keep their `BreadcrumbList` although they show no visible trail, as on `master`.

## Existing copy that the new copy could not agree with

These are Vibrant's own words on the site today. They were left alone and need a decision.

- The VIBRANT Method guide's description says the framework "keeps ERP, cloud, and AI programs on time and on budget", and the ERP and SAP service pages list "On-time, on-budget go-lives" as an outcome. No proof point is on record, so the new FAQ on the guide says no method can promise that.
- The cybersecurity page says isolation and remediation "happen in minutes, day or night". No response time is on record, so the new copy states none.
- The home page shows case studies (for example "Healthcare Network" and "Retail Distributor") with figures. The industry pages do not reuse them, because nothing confirms they may be described in more detail.
- The cloud migration checklist says "no local cloud admin accounts". The new copy adds an emergency access route as the one documented exception.

## Found on the live host (28 and 29 December)

These are not code problems and cannot be fixed from the repository.

- **The host's firewall answered "Access Denied" to requests carrying crawler user agents** when tested from one machine: GPTBot, ClaudeBot, Googlebot, bingbot, facebookexternalhit, LinkedInBot and Twitterbot were refused, while PerplexityBot, OAI-SearchBot and an ordinary browser got the page. The host may be checking that a crawler comes from its real addresses, in which case the real crawlers pass. This is worth a support ticket: ask whether verified search and AI crawlers are allowed. Search Console's URL inspection will show what Googlebot receives.
- The host's shared cache ignored `Vary: Accept-Encoding` on at least one file (`/robots.txt` was served compressed to a client that asked for it uncompressed).
- `/favicon.ico` and `/apple-touch-icon.png` exist on the host as empty files. Deploying this branch replaces them with real icons.
- The certificate expired on 24 December and was renewed by hand. Automatic renewal should be confirmed with the host before HSTS is lengthened.

## Not tested

- The mobile menu fallback for Safari older than 15.4 is in the built CSS but was not tried on such a device.
- The WebMCP attributes follow the published proposal. No browser with the origin trial enabled was used.
- The security headers were checked on a local Apache 2.4, not on the live host.

## Dependencies added

| Package | Version | Kind | Why |
|---|---|---|---|
| `@next/third-parties` | 15.2.4 | runtime | Google Analytics component |
| `schema-dts` | 2.1.0 | dev, types only | typed structured data |
| `eslint` | 9.39.5 | dev | lint |
| `eslint-config-next` | 15.2.4 | dev | lint rules |
| `@eslint/eslintrc` | 3.3.7 | dev | lint config loader |

## Environment variables

All are optional and read at build time. The first three and the last can go in `.env.local`; `INDEXNOW_KEY` is read by a plain Node script, so set it in the shell that runs the build.

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID. The build stops unless `privacyPolicyCoversAnalytics` in `content/legal.ts` is also true. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console ownership tag. |
| `NEXT_PUBLIC_BING_VERIFICATION` | Bing Webmaster Tools ownership tag. |
| `INDEXNOW_KEY` | Writes the IndexNow key file into the build, and is the key `npm run indexnow:submit` sends with. |
| `WEBMCP_ORIGIN_TRIAL_TOKEN` | Prints the origin trial tag for WebMCP. |

## Commits

- `aba5d27` Phase 1: analytics, search-console tags, real sitemap dates, IndexNow
- `b6b04d0` Phase 2: typed structured data, breadcrumbs everywhere, people and articles
- `f443367` Phase 3: bylines and dates on resources, one map for related links
- `83952a6` Phase 5: a social preview image for every service, industry, product and resource
- `d508447` Phase 6: accessibility fixes (Lighthouse 89-98 -> 100, agent accessibility-tree audit passes)
- `2537872` Phase 7: WebMCP attributes on the contact form
- `e94dde6` Phase 8: security headers, real icons, manifest, security.txt, llms.txt
- `6498b09` Phase 4 (checkpoint): deeper copy for one service, one industry and one article
- `75a9520` Verification: ESLint with Next's rules, and a crawl of every sitemap URL in the build
- `14e8f22` Phase 8: fetch the home hero photo at high priority
- `6690e47` Review fixes (Phase 1): page dates count only copy, and fail loudly
- `85ba185` Review fix (Phase 1): analytics cannot be switched on ahead of the privacy policy
- `e73a4c9` Review fixes (Phase 2): founder only where he is named, a test that can fail
- `e34dd4d` Review fixes (Phases 3, 6, 7): related links, card link, form spam check
- `05e3760` Review fixes (Phase 8): HSTS starts short, diagrams stay cached, older Safari
- `23f4150` Second review (Phase 1): date pages by comparing text, send IndexNow only on request
- `9482a44` Second review: contact form check, card link by keyboard, menus on older Safari
- `e12389d` Second review (Phase 4): long-form sections with nothing in them print nothing
- `6d54961` Second review: checks that could pass when they should fail
- `5ba34b8` Second review (Phase 4): copy corrections on the two sample pages
- `0b56653` Third review (Phase 1): page dates survive a rename or a re-wrap, IndexNow near-miss flags stop
- `a9aaf33` Third review: three more checks that could pass when they should fail
- `e242ad3` Phase 4: deeper copy for the remaining 28 pages

## Facts Vibrant needs to supply

260 notes. Each is a `// TODO(vibrant):` comment beside the copy it concerns. The most common kinds:

- A real engagement to describe on each service and industry page (client type, what was done, what changed).
- Response targets, support hours and escalation for managed services.
- Typical length and pricing model of an engagement.
- Named platforms and tools (EHR systems, EDI networks, warehouse systems, practice management systems, migration tooling).
- Policy on offshore access to regulated data, and whether Vibrant signs business associate agreements.
- Whether Vibrant itself holds a SOC 2 report or other attestation.
- Author and publication day for each guide and article.

### Services pages (`content/service-depth.ts`)

**/services/ai-readiness/** (10)

- does the readiness assessment use your published AI Readiness Checklist as its scoring instrument, and does it end in a written report? If yes, this step can say so and name the report. (line 46)
- typical length of a first pilot, if you want one stated. The VIBRANT Method section on the Services page says "from a 4-week pilot": confirm whether that figure applies to a generative AI pilot. (line 55)
- the production controls you put in place as standard on a generative AI engagement. The four named here (identity-based access, input and output logging, a review step, cost limits) are what your AI Readiness Checklist asks a client to have; the site does not say which of them you build. Until you confirm, this step says what production needs, not what you install. (line 60)
- is Aegis deployed as part of generative AI engagements, or evaluated and licensed separately? This step says what the product is, not how it is offered. (line 61)
- confirm which of these are handed over as written documents as a matter of course, and add any standard item not listed (for example an AI use policy, or a runbook for the team that maintains the system). The cybersecurity page lists model monitoring, secure AI APIs, AI governance frameworks and responsible AI implementation under "AI security & governance": say which of those this service delivers so the fifth line can name them. Which items are written documents is not stated on the site. (line 70)
- typical length of the assessment, whether the assessment and roadmap can be bought without the delivery phase, and the pricing model, if you want any of them described. (line 81)
- a real engagement to cite on this page (client type, what was done, what changed). The page shows a proof block only when one is on record, and none is. (line 85)
- the statement that the systems run inside the client's own cloud tenant comes from the AI Engineer opening in content/site-content.ts (careerOpenings). Confirm it holds for every generative AI engagement, and say whether client data is ever processed in an environment Vibrant runs, or held in a hosted vector store such as Pinecone, which the page lists under "Built on". (line 96)
- say whether your responsible AI work is aligned to the NIST AI Risk Management Framework or to another named framework, and whether you draft the AI use policy with the client. The answer names the framework as a public reference only and claims neither. (line 101)
- what managed support covers for an AI system after go-live (for example model monitoring, retrieval and prompt updates, cost reporting), and whether Generative AI clients get a quarterly business review. The site states both for delivery in general, not for this service. (line 106)

**/services/cloud-modernization/** (14)

- can the assessment be bought alone, before any migration is committed, and what is its written output called? Nothing on the site says, so this step does not either. (line 123)
- the discovery tool you use to inventory servers and dependencies, if you want one named. None is on the site. (line 124)
- are landing zones always written in Terraform? This page lists Terraform under DevOps and the careers page says "Terraform landing zones". Confirm, and this step can name it. (line 129)
- the migration tooling you use (for example each cloud provider's own migration service), if you want it named. None is on the site. (line 134)
- what your platform engineering work hands developers in practice (for example a developer portal or self-service environment tooling), and which of the pipeline tools listed on this page you build on by default. The site lists platform engineering with no detail, so this step describes it in general terms. (line 143)
- confirm this list against what you hand over as a matter of course. The inventory, the wave plan and the cost reporting are drawn from your own cloud migration checklist, and the runbooks from the Cloud Platform Engineer role description. None is stated anywhere as a deliverable of this service. (line 152)
- typical length of the assessment and of a migration wave, whether the assessment is sold as a fixed-scope piece, and which pricing model applies to cloud work, if you want any of them stated. The About page lists "fixed price, T&M" as options in general; no length is on the site. (line 163)
- do cloud clients get a quarterly business review after go-live? The site states it for delivery in general, not for this service. (line 165)
- your partner status with AWS and Google Cloud, if any, and whether you resell cloud consumption or earn referral fees from any provider. Only the Microsoft partnership is on record, so it is the only one named. (line 170)
- the site says "member of the Microsoft Partner Network". Microsoft has renamed that program since, so this answer says "Microsoft partner". Confirm the current name and level of your membership, here and on the partners page. (line 171)
- whether you offer near-zero-downtime cutover methods for specific workloads (for example database replication), and any maintenance-window commitment you make contractually. Neither is on record. (line 176)
- a cost result from a past migration that you are allowed to publish, if you want this answer to cite one. The outcomes on this page say "Lower run cost via FinOps" with no figure. (line 181)
- is a kaveo scan part of a cloud engagement on AWS, or licensed and scoped separately? Buyers will ask, and nothing is on record. (line 186)
- how long hypercare lasts after a cloud go-live, and how a client moves from this engagement to Automation & Managed IT if they want you to run the platform. (line 191)

**/services/cybersecurity/** (11)

- what the security assessment hands over (a written gap list, a ranked plan) and how long it takes. Also what the "Free security assessment" button on this page covers, and how it differs from a paid assessment. None of this is on the site, so this step names the assessment and stops. (line 207)
- when a client takes more than one of the three services, who coordinates them (one engagement lead, one team, separate teams). Nothing on the site says, so this step describes how the services relate and not who runs them. (line 216)
- confirm that a change made under one service is passed to the people running the other two as a standing practice, and say who does it. The site says segmentation changes stay visible in SIEM and SOC tooling and that the control set is maintained; it does not describe a handoff, so this step says no more than that. (line 221)
- the form the assessment output takes (a document, a workshop readout), so the first two lines can be made specific. The last three lines apply only when that service is in scope. (line 226)
- typical length of the assessment and of a first phase, the pricing model if you want it described, and whether security clients get the quarterly business review the site states for delivery in general. (line 236)
- the existing copy of this page says "in minutes" (outcomes and heroTagline of the cybersecurity entry in content/site-content.ts, and components/attack-lifecycle.tsx). No response-time target is on record, so the new copy states none. Decide whether those lines stay or need a qualifier. (line 239)
- two questions buyers of this page will ask that cannot be answered from the site: (1) does Vibrant itself hold a SOC 2 report or any other independent attestation, and (2) do the services depend on the three products shown above, or can a client take the services with other tooling. Supply the facts and each becomes a question here. (line 240)
- a real engagement to cite on this page (client type, what was done, what changed). The page shows a proof block only when one is on record, and none is. (line 241)
- confirm that zero trust architecture, managed detection and response, and compliance readiness can each be contracted alone, and say if any is only sold together with another. Until then this answer says only what the site shows: three services, each scoped separately. (line 248)
- the SIEM, endpoint, identity and directory platforms you work on today, so this answer can name them. None are named on the security service pages today. (line 253)
- your policy on data location and access: whether US-only delivery is available on request, how access to client systems is granted and logged, and any staff screening. Also where zero trust and compliance readiness work is done; the site names Princeton and Hyderabad only for managed detection and response. Until it is on record, this answer only tells the buyer to raise it. (line 262)

**/services/zero-trust-architecture/** (11)

- how the mapping is carried out (interviews, configuration exports, discovery tooling) and which directory and identity platforms you deliver on. None are named on the site, so none are named here. (line 279)
- whether your designs are mapped to NIST SP 800-207 or the CISA Zero Trust Maturity Model. The long-form copy added to the article "Zero Trust Is a Roadmap, Not a Product" (content/resource-depth.ts) names both as public references; nothing you wrote says your designs follow them, so this step is silent. (line 284)
- typical length of the identity phase, if you want one stated. No duration is on the site. (line 293)
- the form the assessment and the roadmap take when handed over (a document, diagrams, a backlog in the client's own tracker), so these lines can say it. (line 302)
- typical length of the mapping and roadmap work, whether the roadmap can be bought alone with delivery optional, and the pricing model if you want it described. None of these is on the site. (line 312)
- do zero trust clients get a quarterly business review, for example at the close of each quarterly phase? The site states quarterly business reviews for delivery in general, not for this service. (line 313)
- a real engagement to cite on this page (client type, what was done, what changed). The page shows a proof block only when one is on record, and none is. (line 316)
- confirm whether the named owner of a phase is always someone on the client's side, or say when a Vibrant architect holds that role. The site says each phase has an owner and does not say whose. (line 327)
- confirm that running a new rule in monitoring mode before enforcing it is standard on your engagements. The long-form copy added to the article "Zero Trust Is a Roadmap, Not a Product" recommends it as general practice; nothing you wrote states it. (line 332)
- an example progress report from a real program (the gaps or attack paths closed in one phase), anonymized if needed, if one can be shown. None is on record, so the answer describes the measure and gives no example. (line 337)
- whether kaveo is used inside a zero trust engagement or licensed separately, so this answer can say how a client gets the AWS attack path view. The site does not say. (line 338)

**/services/managed-detection-response/** (15)

- does onboarding include a written review of log sources (what reports into the SIEM, what does not) that the client sees before monitoring begins? If yes, add: "You see the gaps before monitoring begins, so you know what is watched and what is not." (line 355)
- what the first onboarding conversation covers (for example which systems report in today and which matter most to the business). Nothing on the site says, so this step does not either. (line 356)
- typical length of the onboarding and baseline-tuning period, if you want one stated. (line 361)
- the containment actions analysts can carry out directly in a client's tooling (none are named on the site), and whether playbooks separate actions taken without asking from actions that need a call first. (line 366)
- who receives an escalation that no playbook covers (a named contact, an on-call rota), and how the watch is split between Princeton and Hyderabad. (line 371)
- reporting cadence (weekly, monthly) and the format of the standard report. (line 376)
- add these if you hand them over as a matter of course; neither is stated on the site today: (1) a log source inventory with the gaps to close first, (2) an escalation list (who is called, in what order, for which systems). (line 381)
- typical onboarding duration, the minimum contract term if there is one, and the pricing model (per endpoint, per log volume, flat monthly fee) if you want it described. (line 392)
- do managed detection and response clients get a quarterly business review? The site states it for delivery in general and for SAP application management, not for this service. (line 394)
- a real engagement to cite on this page (client type, what was monitored, what changed). The page shows a proof block only when one is on record, and none is. (line 397)
- the SIEM and endpoint platforms the SOC supports today, so this answer can name them. (line 400)
- where AI Shield runs, where client log data is processed and stored, and whether AI Shield is included in the service fee or licensed separately. Buyers will ask; nothing is on record, so the page is silent on all three. (line 401)
- response-time targets or SLA terms, if you commit to any contractually. None are on record, so none are stated here. (line 410)
- other parts of the site say containment happens "in minutes" (components/header.tsx, components/home/ai-shield-band.tsx, components/attack-lifecycle.tsx, the cybersecurity service entry in content/site-content.ts). Decide whether this page should say the same or whether those lines need a qualifier. (line 411)
- what you offer a company that has no SIEM yet (help choosing one, a hosted option, nothing), so this answer can say. (line 424)

**/services/compliance-readiness/** (10)

- does scoping end in a written scope statement that the client signs off? If yes, say so in this step and add it to "What you get". (line 441)
- confirm that the control mapping you hand over names an owner and a system of record for each control. The site says controls are mapped onto processes the business already runs; owner and system are how such a mapping is normally written, not something the site states. (line 450)
- is kaveo used inside compliance readiness engagements, or offered separately? The sentence below only says what the product does (content/products.ts). (line 455)
- this step applies the Refine & Validate phase of the VIBRANT Method to readiness work. Confirm it matches what you do, and say whether you stay on during the audit to help answer the auditor's evidence requests. The site says nothing about the audit period itself. (line 460)
- add these if you hand them over as a matter of course; none is stated on the site today: (1) a written scope statement, (2) an evidence index showing which record answers which requirement and where it is kept, (3) policies and procedures you write or revise. (line 465)
- typical length of a readiness engagement for each framework, and the pricing model (fixed scope, time and materials), if you want either stated. Buyers will ask how long it takes before an audit can start; nothing is on record, so the page does not say. (line 476)
- do you recommend or introduce audit firms and assessors? Do you offer ongoing upkeep of the control set after the audit? The existing outcome "a maintained control set" implies someone maintains it; the site does not say who. (line 478)
- a real engagement to cite on this page (client type, what was done, what changed). The page shows a proof block only when one is on record, and none is. (line 481)
- are remediation (identity, logging, cloud configuration) and policy writing part of the readiness scope, or quoted as separate work? This answer cannot say which until you confirm. (line 496)
- state your policy on access to client data covered by CMMC or similar contract terms: whether US-only delivery is available on request, and how access is granted and logged. Until then this answer only tells the buyer to raise it. (line 501)

**/services/erp-optimization/** (10)

- whether you use a fixed scoring sheet for the three axes (and may show a sample), or score in working sessions case by case. (line 522)
- typical length of a wave and of the stabilization period, if you want either stated. The ERP modernization roadmap gives a rule of thumb of no wave longer than 9 months; confirm whether this page may say the same. (line 531)
- add these if you hand them over as a matter of course; neither is stated on the site today: (1) a customization register showing what was retired, replaced with standard, or kept, (2) a written business case to go with the roadmap. (line 536)
- whether the assessment is sold on its own, how long it takes, and how it is priced. The article "Five Signs Your ERP Is Costing More Than It Should" speaks of a two-week assessment; confirm before this page repeats it. (line 547)
- support hours and any response-time terms for managed ERP support. The page lists 24×7 monitoring and production support for JD Edwards, PeopleSoft, and SAP; nothing says what is committed contractually. (line 548)
- which certifications the ERP practitioners hold. The page says "Our certified practitioners" and names none, so this answer names none either. (line 557)
- whether Vibrant has a partner status with Workday. The partners page lists Oracle, Microsoft, and Wrike; Workday buyers will ask. (line 558)
- a real rescue to cite (platform, what had gone wrong, what was done), and which platforms you have rescued programs on. The page names SAP and Dynamics under "Best fit" and no other platform, so the answer names only those two. Also say how you run a rescue (what is done first), so the answer can describe it. (line 563)
- the article "Five Signs Your ERP Is Costing More Than It Should" says this kind of work routinely cuts ERP run costs by 20 to 30 percent. If you stand behind that figure and can say what it is based on, this answer can cite it; until then it does not. (line 568)
- what your ERP assessment needs from the client (documents, system access, people's time). The site says what the assessment produces and, in one article, that it takes two weeks; it does not say what the client supplies. The list in this answer is inferred from the outputs. (line 573)

**/services/ai-digital-experience/** (10)

- what discovery reviews as a matter of course on a website or portal project (for example site search logs, support tickets, analytics), so this step can name the inputs. (line 590)
- confirm that a content audit (out-of-date, duplicate, and missing pages) is a standard part of these projects. The site lists content management capabilities, not an audit, so this step is written from general practice. (line 595)
- what is handed over at launch as a matter of course (source code and repository ownership, documentation, administrator training), and whether hosting is yours or the client's. Also say whether every project includes all six lines below or scope is chosen per project. None of it is stated on the site today. (line 616)
- typical length of a website or portal build, the pricing model, and whether projects are fixed scope, if you want any of them described. (line 627)
- what managed support covers for a website or portal after launch (for example hosting, monitoring, content operations, search tuning), and whether these clients get a quarterly business review. The site states both for delivery in general, not for this service. (line 629)
- public sector and education buyers will ask which accessibility standard you build and test to, and how that is checked. Supply the answer and it becomes a sixth question. Nothing is claimed about accessibility on this page. (line 632)
- a real engagement to cite on this page (client type, what was done, what changed). The page shows a proof block only when one is on record, and none is. (line 633)
- the content management systems and portal or commerce platforms you build on or integrate with. The page lists frameworks and languages only, so this answer names no CMS. (line 636)
- how you evaluate an assistant before launch (the test questions, who signs off, what is monitored afterward), so this answer can describe your own practice. The site says only that testing and user validation come before go-live. (line 641)
- the CRM, commerce, and service desk platforms you have connected portals to, so this answer can name them. The Automation & Managed IT page lists Salesforce, Microsoft Dynamics, ServiceNow, Workday, Microsoft 365, SharePoint and payment gateways under enterprise application integration, but nothing on the site says a portal was connected to any of them. (line 654)

**/services/data-analytics/** (11)

- what the strategy work produces in writing (a KPI catalog, a roadmap), and whether it can be bought alone before a platform build. Nothing on the site says. (line 671)
- the ingestion and transformation tools you use, and whether the platform is always built in the client's own cloud account. Neither is on the site. (line 680)
- the catalog or lineage tool you use, if you want one named. None is on the site. (line 685)
- confirm this list against what you hand over as a matter of course. The quality tests and the lineage come from the Data Engineer role description, the rest from the capabilities on this page. None is stated anywhere as a deliverable of this service. (line 698)
- typical length of each phase, and which pricing model applies to data work, if you want either stated. The About page lists "fixed price, T&M" as options in general; no length is on the site. (line 709)
- what support data clients get after go-live (a quarterly business review, a managed service for the pipelines). The site states quarterly business reviews for delivery in general, not for this service. (line 711)
- the existing warehouses you will build reporting on without a migration, so this answer can name them. Beyond Snowflake and Databricks, this page lists only SQL Server, PostgreSQL and MongoDB. (line 716)
- whether you build in BI tools other than these three (for example Qlik or Looker). This answer names only the three on this page. (line 721)
- your policy on client data during a data engagement: where it is processed and stored, whether US-only delivery is available on request, and how access to production data is granted and logged. Until then this answer only tells the buyer to raise it. (line 726)
- confirm that you take a single department or subject area as a first engagement, and whether there is a minimum engagement size. The site mentions pilots in general, not for data work. (line 731)
- the tools you build predictive models in, and a forecasting engagement you are allowed to describe. This page lists predictive analytics and sales forecasting with no detail. (line 736)

**/services/managed-it/** (12)

- is there a minimum scope, and can a single service (for example the service desk alone) be contracted? Is the split of responsibilities written into a document the client signs? Nothing on the site says. (line 753)
- typical length of the handover period, whether it includes a parallel run with the outgoing team, and whether Vibrant writes runbooks as a standard deliverable. This step describes a handover in general terms; confirm it matches what you do. (line 758)
- which ticketing tool the service desk runs on (yours or Vibrant's), how users reach it (portal, email, phone), and whether system alerts and user requests are handled in the same queue. (line 763)
- how escalation is structured (support tiers, who the senior escalation contact is) and any response targets you commit to. The only figure on the site is in the VIBRANT Method white paper ("Escalations reach a Vibrant principal within one business day"), stated for engagements in general; nothing is on record for this service, so none are stated. Also confirm that senior escalation is on call 24×7; today that is stated only in a teaser line for this service that no page prints. (line 768)
- what a quarterly business review for a managed IT client covers and who attends. The site states the reviews, not their agenda. (line 773)
- add these if you hand them over as a matter of course; none is stated on the site today: (1) a written scope and responsibility split, (2) runbooks for the systems in scope, (3) a regular service report (what it contains and how often it is sent). (line 778)
- confirm that managed IT clients get quarterly business reviews and senior advisor access. The site states both for delivery in general (deliverySteps) and lists the reviews beside managed support in the VIBRANT Method; this service's own entry does not mention them. (line 786)
- typical handover duration, the minimum contract term if there is one, and the pricing model (per user, per system, flat monthly fee) if you want it described. The page promises predictable operating costs without saying how they are set. (line 791)
- how administrative access to a client's systems is granted, logged, and removed, and what happens at the end of a contract (return of documentation and access, notice period). Buyers ask before signing; nothing is on record. (line 793)
- how the support day is split between Princeton and Hyderabad, and response targets or SLA terms if you commit to any. Buyers will ask for both; neither is on record, so neither is stated. (line 802)
- the full list of applications you take under managed support today, and what you do when a client runs one you have not supported before. (line 807)
- how much notice you need to extend coverage, and how extended coverage is charged. (line 816)

**/services/sap-solutions/** (10)

- typical length of the assessment, if you want one stated. The S/4HANA migration guide gives 4 to 8 weeks for its Discover phase; confirm whether this page may say the same. (line 833)
- whether the assessment is offered as a piece of work of its own, before any commitment to a migration. (line 834)
- confirm that this gate is applied to change requests on every SAP program you run, and who decides at it (for example a solution architect or a design authority). The clean core article recommends the gate; the service page does not state it as your practice. (line 847)
- how many conversion rehearsals you plan as standard. The migration guide argues for three; this step says "more than once" until you confirm. (line 852)
- who staffs hypercare (the build team or the support team), whether it is on site, and how long it lasts. The migration guide says on-site support for 4 to 8 weeks; the existing copy of this page gives no figure. (line 853)
- add these if you hand them over as a matter of course; none is stated on the site today: (1) a written cutover plan with go or no-go criteria, (2) a custom code inventory the client keeps, (3) a run book for whoever supports the system after hypercare. (line 858)
- typical program length for each migration path, the commercial model (fixed price, time and materials), and how the work is split between onshore and offshore on an SAP program. None is on record, so none is stated. (line 869)
- support hours and any response-time terms for application management. The page lists "24×7 SAP monitoring & alerting" under AMS; nothing says what is committed contractually. (line 870)
- whether Vibrant is an SAP partner, and which SAP certifications the consultants hold. The partners page lists Oracle, Microsoft, and Wrike, not SAP; a trust badge says "SAP · Oracle certified practice". Buyers ask both questions before signing, and until you confirm the facts this page answers neither. (line 891)
- the roles on a typical SAP team (for example functional leads, Basis) and who would be assigned to a client program. The team page names a Principal SAP Solution Architect with more than 15 years of SAP delivery, and the partners page gives 15+ years for Oracle practitioners; nothing gives a figure for the SAP team as a whole. Confirm whether this answer may name the Principal SAP Solution Architect and that role's part in a client program. (line 892)

### Industries pages (`content/industry-depth.ts`)

**/industries/financial-services/** (7)

- list what you give a bank's vendor due diligence team on request (for example security policies, completed questionnaires, insurance certificates), so this item can say what "documented" includes. (line 34)
- a fourth item is possible (NYDFS cybersecurity requirements, or SOX controls over financial reporting). Add one only if you serve firms covered by it; say which, and what the work involved. (line 38)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real financial services engagement you are allowed to describe (firm type and size, named or anonymized with the client's permission), the system involved, which regulation or audit was driving it, what Vibrant built, what evidence was handed over, how long it took, and any result the client has agreed can be published. (line 43)
- confirm whether you have delivered control mapping specifically against the GLBA Safeguards Rule, FFIEC guidance, SOX, or NYDFS requirements. If yes, say which, and this answer can be made firmer. If no, it stands as written. (line 51)
- state your actual policy on data location and access: whether US-only delivery is available on request, how production access is granted and logged, and any staff screening you perform. Until then this answer only tells the buyer to raise it. (line 56)
- typical length and shape of a first engagement for a bank or credit union (assessment, pilot, fixed scope), and the steps between the first call and a signed scope, so this answer can go past the first call. (line 61)
- third-party risk reviewers will ask whether Vibrant itself holds a SOC 2 report or any other independent attestation, and what cyber insurance it carries. Supply the factual answer and it becomes a fifth question. Nothing is claimed about either on this page. (line 65)

**/industries/technology/** (6)

- say whether you have delivered privacy work for a software client (a personal data inventory, deletion request handling, data processing agreement reviews). The site lists "Data privacy" under AI security and governance and nothing more, so the fit paragraph ties this item only to the data assessment in Generative AI. (line 75)
- a fourth item is possible (ISO/IEC 27001 as its own item, or HIPAA business associate terms for software sold to healthcare customers). Add one only if you have delivered work shaped by it; say which, and what the work involved. (line 83)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real technology engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published). (line 88)
- say whether you introduce clients to audit firms or regularly work alongside particular ones. Nothing is on record, so this answer stops at "the audit firm is your choice". (line 92)
- confirm whether you have delivered ISO/IEC 27001 readiness. If yes, say so and this answer can be made firmer. If no, it stands as written. (line 97)
- a software company will ask how much of its engineers' time readiness takes, and how long it is before an audit period can start. Supply typical figures and it becomes a fourth question. No duration or effort figure is stated on this page. (line 105)

**/industries/logistics/** (9)

- say whether you run restore tests or disaster recovery exercises for logistics clients, and whether you help write the manual fallback procedure. The site lists "Backup & disaster recovery" with no detail, so this item says what belongs in scope, not what Vibrant does. (line 115)
- no regulation is named here, because none applies to every company this page describes. If you serve a group with a rule of its own (customs filing for importers and brokers, food safety rules for food distribution, hazardous materials rules, pharmaceutical traceability), say which, and what the work involved, and it becomes a fourth item. (line 123)
- confirm that partner interfaces (EDI, IDoc, API) are tested as a standard part of an EWM or TM change. The site lists testing strategy and execution without saying what is tested, so this sentence says where partner messages belong, not that you always test them. (line 126)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real logistics engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published). (line 129)
- name the EDI translators and value-added networks you have delivered on, and the message standards (for example ANSI X12 or EDIFACT), so this answer can name them. For SAP integration the site names SAP BTP and its Cloud Integration Suite, and no EDI translator, value-added network, or message standard; confirm whether partner EDI runs through it. (line 133)
- response-time targets and support hours for integration incidents, and who is called when a partner interface fails (a named contact, an on-call rota). None is on record, so the answer says so and sends the buyer to the first call. (line 138)
- confirm that SAP monitoring covers partner interfaces (failed IDocs, EDI rejections, API errors) and not only the system itself. The site lists SAP monitoring and alerting without saying what is watched. (line 139)
- confirm whether you have done compliance readiness work for a logistics company, and whether you map controls to anything shippers commonly ask for beyond the four frameworks listed (for example ISO/IEC 27001). If yes, say which. (line 144)
- a customer's reviewer may extend the review to the vendors who can reach shipment data, Vibrant included. Say whether Vibrant holds a SOC 2 report or any other independent attestation, and it becomes a fourth question. Nothing is claimed about it on this page. (line 148)

**/industries/healthcare/** (7)

- state whether Vibrant signs business associate agreements, on whose paper (yours or the client's), and for which kinds of engagement. Nothing on the site says, so this item only tells the buyer to raise it. With the answer, this also becomes a question in the list below ("Will you sign a business associate agreement?"). Also say which legal entity employs the Hyderabad team (the office list names PYS IT Services Private Limited) and whether it works under Vibrant's agreement or signs its own as a subcontractor. (line 162)
- describe how you have handled a clinical cutover in practice (parallel run, read-only access to records during the switch, who stays on site), if you want this item to say more than what any such project needs. (line 167)
- the home page case studies (caseStudies in content/site-content.ts) include a "Healthcare Network" entry about a unified data platform on Azure for a group of hospitals, with a reporting metric. It is not used here because nothing confirms it is an engagement you may describe in more detail on this page. If it is, it can supply the example asked for in the next note. (line 175)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real healthcare engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published). (line 176)
- state your actual policy for patient data: whether US-only delivery is available on request, whether the Hyderabad team works on live records or only on de-identified or synthetic data, how production access is granted and logged, and what screening and HIPAA training staff receive. Until then this answer only tells the buyer to raise it. (line 184)
- if you have a standard way of validating a model before go-live (a holdout period, a shadow run beside the current process, a named owner for sign-off), describe it and this answer can say what you do, not only what to ask for. (line 189)
- buyers will ask which EHR platforms you have worked with and which interoperability standards you have built against. The site names none, so no question about it is written. Supply the list and it becomes a fourth question. (line 193)

**/industries/insurance/** (7)

- state whether Vibrant signs business associate agreements with health plans, and on whose paper. Nothing on the site says, so this item states the requirement and stops. (line 203)
- list what you give an insurer's third-party risk team on request (for example security policies, completed questionnaires, insurance certificates), so this item can say what a review of Vibrant would receive. (line 208)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real insurance engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published). (line 220)
- name the claims administration and policy administration platforms you have integrated with, and how (API, file exchange, database), and say whether the claim management portal can sit in front of an existing core claims system or is meant to take over adjudication from it, so this answer can be specific. (line 224)
- state your own position on automated denial (for example, that no claim is denied without a person's review in what you build), and how AI-assisted claim processing as you deliver it routes a flagged claim. Neither is on record, so this answer describes a common arrangement and leaves the choice to the insurer. (line 229)
- confirm whether you have built claims, policy, or underwriting systems for property and casualty, life, or other lines. If yes, name the lines and this answer can say so. If no, it stands as written. (line 234)
- buyers will ask who keeps pre-authorization rules current when medical policy or regulation changes, and whether you supply any review criteria or only the workflow. The page says workflows stay "inside regulatory guidelines" without saying whose job that is. Supply the answer and it becomes a fourth question. (line 238)

**/industries/manufacturing/** (9)

- confirm that you have delivered CMMC readiness work for a manufacturer in the defense supply chain, and what that work involved, so this item can go past the definition. If you serve no defense suppliers, remove it. (line 248)
- a fourth item is possible (export controls on defense or dual-use products, quality system rules for medical device makers, or the quality standards automotive and aerospace customers require). Add one only if you serve manufacturers covered by it; say which, and what the work involved. (line 256)
- name the shop floor systems you have connected to SAP (for example a manufacturing execution system, scales, or label printing), if any. The site names none, so this paragraph says "integrations" and no more. (line 259)
- confirm whether your segmentation design reaches the boundary between a manufacturer's business network and its plant network. The site lists network segmentation under zero trust design and says nothing about plants, so this sentence stays on the business network. (line 261)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real manufacturing engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published). (line 263)
- say whether you do any security work on plant control systems (controllers, SCADA, manufacturing execution systems) for manufacturers, and if so what. The site lists no such service, so this answer says only that. The energy page says Vibrant works the IT side and respects the OT side; if the same holds for manufacturers, the answer can say it plainly. (line 267)
- defense suppliers will ask whether Vibrant itself has any CMMC assessment status, because an outside provider that handles controlled unclassified information can fall inside the supplier's own assessment scope. Supply the factual answer. Nothing is claimed about it on this page. (line 272)
- the ERP service page lists JD Edwards, PeopleSoft, Oracle E-Business Suite, Workday, and Microsoft Dynamics 365. Confirm which of these you have delivered for a manufacturer, and for which functions (production, inventory, finance), so this answer can name them. Until then it names the vendors only. (line 277)
- plant managers will ask how fast support responds when a line is down. That needs your response targets for SAP application management, which are not on record. Hours are on record only in general terms (this page: support scheduled around the shift pattern; service pages: 24×7 monitoring and application support). Confirm which applies to a plant contract, and it becomes a fourth question. (line 281)

**/industries/retail/** (8)

- confirm whether you have delivered storefront, payment integration, or point of sale work inside a client's PCI DSS scope. If yes, say what you documented about the card data flow, and this item can say what the client receives. (line 287)
- how you plan around a client's freeze in practice: the last point before it at which you will release, the load testing you run, and what your team does during the freeze itself. This item describes general practice only. (line 296)
- the homepage shows a "Retail Distributor" case study (content/site-content.ts, caseStudies: an SAP EWM rollout across distribution centers, with a savings figure). Say whether it may be described on this page, and confirm its figures, before it is used here. (line 304)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real retail engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published). (line 305)
- the lead time you normally need before a retailer's freeze for a storefront release or an SAP EWM change, if you want one stated. Until then this answer only tells the buyer to bring the date. (line 309)
- the non-SAP warehouse management, point of sale, and e-commerce platforms you have delivered on for retailers, so this answer can name them. (line 314)
- confirm whether PCI DSS control mapping is normally included in a storefront or point of sale project, or scoped as separate compliance readiness work. This answer says only where the mapping sits and to raise payment early. (line 319)
- retail buyers will ask what peak season coverage includes: response targets and who is on call. The page says "extended coverage across the peak weeks from Princeton and Hyderabad" and that Hyderabad covers the overnight hours, and nothing about targets or on-call, so no question is written. Supply the terms and it becomes a fourth question. (line 323)

**/industries/energy/** (6)

- the page speaks of safety and environmental records and of regulators, but names no rule. A fourth item is possible (for example pipeline safety rules, environmental permit reporting, or state utility commission filings). Add one only if you have delivered reporting against it; say which, and what the work involved. (line 340)
- say whether your ERP data migration work checks asset and equipment records against the field before cutover, and how (for example a site walkdown or a reconciliation report). The site lists data migration and cleansing with no detail, so this paragraph says where a drifted register gets settled and not what Vibrant does about it. (line 343)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real energy engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published). (line 345)
- confirm that Vibrant does no work on the OT side (no control system configuration, no OT network monitoring, no control system security assessments). The page says we work the IT side of that line, and this answer is built on that. If any OT-side work is offered, say what, and the answer changes. (line 349)
- confirm whether you have delivered work for an entity registered with NERC, or mapped controls to CIP requirements. If yes, say what the work was, and this answer can be made firmer. If no, it stands as written. (line 354)
- plant and field operators will ask what your consultants need before coming on site: site safety training, contractor onboarding, background screening. The site says only that US consultants travel to client sites as required. Supply the facts and it becomes a fourth question. (line 362)

**/industries/education/** (7)

- list what you give an institution that reviews you as a service provider (for example security policies, completed questionnaires, insurance certificates), so this item or the fit paragraph can say what that review receives. (line 372)
- a fourth item is possible (accessibility requirements for student-facing portals, or state student privacy laws for K-12 districts). Add one only if you have delivered work shaped by it; say which, and what the work involved. (line 380)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real education engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published). (line 385)
- confirm whether you support PeopleSoft Campus Solutions and Workday Student (implementation, upgrades, managed support), and on which releases. The site names PeopleSoft HCM and FSCM and Workday HCM and Financials only, so this answer cannot say yes. If you do support them, say so and the answer becomes a plain yes with the scope. (line 389)
- confirm whether you have mapped controls or produced documentation against the GLBA Safeguards Rule for an institution that administers federal student aid, or signed FERPA-specific contract terms. If yes, say which, and this answer can be made firmer. If no, it stands as written. (line 394)
- say how your portals keep personal lookups (aid status, registration) apart from document search today: which identity systems you integrate with, and whether search results are filtered by the signed-in user's permissions. Then this answer can describe what you build, not only the principle. (line 399)
- procurement will ask whether student records are reached from the Hyderabad delivery center, and on what terms: whether US-only delivery is available on request, how access is granted and logged, and any staff screening you perform. Supply the policy and it becomes a fourth question. The page says delivery runs between Princeton and Hyderabad and nothing more. (line 403)

**/industries/government/** (9)

- say whether you have built on FedRAMP authorized services, or in a government cloud region, for a client. Nothing is claimed about either here. (line 413)
- say which WCAG conformance level you build portals to, how you test (automated checks, screen readers, users with disabilities), and whether you supply an accessibility conformance report. None of that is on record, so this item describes the requirement and not your method. (line 418)
- a fourth item is possible (CMMC for defense contractors, the FBI's CJIS rules for criminal justice data, IRS safeguards for federal tax information, or a state public records law). Add one only if you serve agencies or contractors covered by it; say which, and what the work involved. (line 422)
- confirm whether kaveo has been run against AWS GovCloud accounts. Agencies will ask, and nothing is claimed about it here. (line 426)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real government engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published). (line 428)
- list any state or local certifications you hold beyond NMSDC (for example a state MBE, SBE, or DBE certification), and the jurisdictions where each applies, so this answer can name them. (line 432)
- confirm whether you have mapped controls to a NIST SP 800-53 baseline, or to a state policy built on it, for a client. If yes, say which, and this answer can be made firmer. If no, it stands as written. (line 437)
- state your policy on work location and access for public-sector clients: whether delivery by US-based staff only is available, how production access is granted and logged, and what background screening staff undergo. Until then this answer only tells the buyer to raise it. (line 442)
- procurement teams will ask whether Vibrant holds a contract vehicle (a GSA schedule, a state contract, a cooperative purchasing agreement), any personnel or facility clearance, or a FedRAMP authorization for anything it hosts, and whether it works for federal agencies as well as state and local ones. Supply the factual answers and they become a fourth question. Nothing is claimed about any of them on this page. (line 446)

**/industries/professional-services/** (6)

- how access is enforced in the search and assistants you build (for example whether retrieval honors each user's permissions in the source system), so this item can say what the firm gets, not only what to check. (line 452)
- what you hand a client firm for its own clients' questionnaires (for example an architecture description, a data flow, a list of the services used), so this item can say what the firm's answers are backed by. (line 457)
- an engagement example belongs here, and none is on record, so none is written. Needed: one real professional services engagement you are allowed to describe (client type and size, the system involved, what was driving it, what Vibrant built, how long it took, and any result the client has agreed can be published). (line 469)
- where the retrieval index and the prompts are hosted in a typical build (the firm's own cloud tenant, or Vibrant's), and which model providers you deploy for firms whose clients bar training on their material. The Generative AI service page lists providers; none is named here because none is confirmed for this use. (line 473)
- the practice management, time and billing, or professional services automation products you have delivered on (none is named on the site), so this answer can name them or say clearly that the work is ERP only. (line 478)
- a firm's own clients ask about its subcontractors, so buyers here will ask whether Vibrant itself holds a SOC 2 report or other independent attestation, and what confidentiality terms its consultants sign. Supply the facts and it becomes a fourth question. Nothing is claimed about either on this page. (line 486)

### Resources pages (`content/resource-depth.ts`)

**/resources/sap-s4hana-migration-guide/** (4)

- the analysis tools Vibrant runs in discovery, if you want them named as yours. The two named below are SAP's own and are described only in general terms. (line 35)
- which of these roles Vibrant expects the client to fill and which it staffs itself, if you want the split stated. (line 70)
- what your handover from hypercare to AMS contains as a matter of course, if you want it stated as Vibrant's practice. The criteria and the list below are general practice. (line 84)
- whether to name selective data transition in this answer. It appears in the cost calculator and in a careers posting, but the SAP Solutions capability list names only greenfield implementation and ECC to S/4HANA migration. (line 111)

**/resources/ai-readiness-checklist/** (4)

- an anonymized example of a scored checklist and the plan that came out of it, if one can be published. (line 165)
- if your responsible AI work is mapped to a named framework (the NIST AI Risk Management Framework or another), say which, so this section can state it. The site names none, so the framework is described here only in general terms. (line 173)
- what your AI readiness assessment hands over (format of the findings, who takes part) and its typical length. Neither is on the site, so this answer names only the scope. The sidebar of this guide and the resources index already say these checklists are what you use on real engagements: confirm that holds for this checklist in the assessment, and the answer can say so. (line 182)
- the sidebar of this guide says "principal architect" and the home page says "senior advisor". Confirm which title to use for the 30-minute call; this answer names neither. (line 183)

**/resources/erp-modernization-roadmap/** (4)

- how you staff the period after an ERP go-live (length of hypercare, onshore and offshore split), if you want this section to say what Vibrant provides. The site gives a hypercare length only in the S/4HANA migration guide. (line 232)
- an anonymized before-and-after for one of the ROI measures from a real program, if one can be published. None is on record, so none is cited. (line 254)
- typical total length of a modernization program for a mid-market estate, if you want one stated. The site gives only the ceiling of 9 months per wave. (line 270)
- the sidebar on this guide says "principal architect" and the home page says "senior advisor". Confirm which title to use for the 30-minute call; this answer names neither. (line 287)

**/resources/cloud-migration-checklist/** (4)

- an anonymized example of a first wave from a real migration (what moved, what the rehearsal turned up), if one can be published. (line 316)
- name the migration and replication tools you use, if you want them listed here. None are named on this page today. (line 324)
- the length of burn-in period you recommend, if you want one stated. The checklist names a burn-in period without a length. (line 332)
- what the first engagement usually is (a fixed-scope assessment, a landing zone build, a pilot wave) and its typical length, so this answer can go past the first call. Also confirm the title for that call: this guide's sidebar says "principal architect" and the home page says "senior advisor"; this answer names neither. (line 379)

**/resources/vibrant-method-white-paper/** (10)

- confirm that what the sections below say each phase "should leave behind" is what you hand over: success criteria with a baseline, target and owner; a record of design decisions; a scope-change log naming the approver; an open-issues list with owners at go-live; a measured result against the baseline and a ranked improvement list. Where the site describes the method it names measurable success criteria, architecture and roadmap, a change-control board for scope, audit-ready documentation, quarterly reviews, continuous improvement and KPI impact. It does not name a baseline, target or owner for a criterion, a decision record, a scope-change log, an open-issues list or a ranked improvement list. (line 388)
- an anonymized set of success criteria from a real discovery (baseline, target, owner), if one can be published. It would show the reader what this phase leaves behind. (line 396)
- the services page describes Refine & Validate as a phase of its own (testing, user validation, performance tuning); this guide's phase list says testing and user validation happen inside each sprint. Confirm which is right, so this section can say whether there is a separate validation period before go-live. (line 411)
- how long hypercare lasts on a typical engagement and what ends it (a date, a defect count, a sign-off). Neither is stated for the method on the site; the S/4HANA guide states a hypercare length for that migration only. (line 419)
- what a quarterly business review covers (agenda, who attends, which measures), so this section can describe yours and not only reviews in general. (line 427)
- how the seven phases are sized on a short pilot (which are combined, which gates remain), so this answer can say. (line 450)
- how a change request is priced and how it moves dates, and who sits on the change-control board. No commercial terms are on record, so none are stated here. (line 455)
- the roles on a typical engagement team (titles, who is onshore, who is offshore) and whether the client meets the engagement lead before signing. (line 460)
- the description printed at the top of this page says the framework "keeps ERP, cloud, and AI programs on time and on budget"; this answer, lower on the same page, says no method can promise that. Readers see both. Either change the description (for example "A seven-phase agile framework for running ERP, cloud, and AI programs without disrupting operations") or supply a proof point that can be published. The ERP service page lists "On-time, on-budget go-lives" as an outcome and the SAP Solutions page lists "On-time, on-budget SAP go-lives"; both have the same question to answer. (line 465)
- buyers with a project management office will ask how the method's phase gates, change-control board, and steering committee fit inside their own governance. Supply the answer and it becomes a fifth question. (line 469)

**/resources/five-signs-your-erp-is-costing-too-much/** (3)

- how your application managed services takes over knowledge from a client's departing expert (shadowing, documented procedures, a handover period), if you want this section to say what Vibrant does. Nothing on the site describes it. (line 503)
- an anonymized example of an optimization pass (what was retired, what changed for the client), if one can be published. None is on record, so none is cited. (line 523)
- what your ERP assessment needs from the client and who runs it. The article says only that it takes two weeks and produces an inventory, a cost baseline, and a keep/fix/replace map, so this answer does not describe the outside option further. (line 541)

**/resources/genai-start-with-the-workflow/** (3)

- how you build and grade test sets on client pilots, and any evaluation tooling you use, if you want this described as Vibrant's own practice. None is named on the site, so the section is written as general practice. (line 600)
- a before-and-after measurement from a real pilot (anonymized if needed), if one can be published. No figure is given here because none is on record for this kind of work. (line 608)
- typical length and team shape of a generative AI pilot. components/vibrant-method.tsx mentions "a 4-week pilot" as one end of a range of engagements; confirm whether that can be stated here as typical. Also a real workflow you have delivered (client type, the step, what changed), if one can be published. (line 648)

**/resources/zero-trust-is-a-roadmap/** (4)

- name the directory and identity platforms you deliver on, if you want them listed here. None are named on the site today. (line 658)
- an anonymized example of attack paths closed in one phase of a real program, if one can be published. (line 693)
- typical length of the mapping and roadmap work and of the first identity phase, if you want to state one. No duration is given on the site today. (line 719)
- the call to action under each article says "principal architect" and the home page says "senior advisor". Confirm which title to use for the 30-minute call; this answer names neither. (line 745)

**/resources/clean-core-discipline/** (4)

- the BTP runtimes and services you build extensions on, if you want them named here. The site lists BTP architecture design, Cloud Integration Suite and workflow automation, but no extension runtime. (line 774)
- a real example of upgrade effort before and after clean core work, if one can be published. The Global Manufacturer case study in content/site-content.ts mentions custom-code cleanup and clean core; nothing from it is used here. (line 782)
- whether Vibrant sits on a client's design authority during or after a project, and in what role. Nothing on the site says, so this section describes the client's own governance only. (line 796)
- what a clean core assessment delivers (the report, how custom objects are classified, the tooling used) and how long one typically takes, if you want them stated. Only the name of the service is on the site today. (line 833)

### Everything else

- `content/site-content.ts:101`: confirm you control that Clutch profile (a claimed profile can be kept accurate; an unclaimed one cannot), and that its details are current.
- `content/site-content.ts:104`: add the Crunchbase company page URL, if there is one.
- `content/site-content.ts:105`: add the G2 seller or product page URL, if there is one.
- `content/site-content.ts:106`: add the YouTube channel URL, if there is one.
- `content/site-content.ts:107`: add the GitHub organization URL, if there is one.
- `content/site-content.ts:108`: add the Google Business Profile link (Share > copy link on the profile) for the Princeton office.
- `content/site-content.ts:1798`: each guide needs two facts only Vibrant can supply, and until they are filled in the page shows no byline and no "Published" date: authorId which leader wrote or reviewed it (an id from `leadership`) published the day it was first published For reference, all five guides first appear in this repository on 2026-07-20; that is when the text was written, not necessarily when it was published.
- `content/site-content.ts:2079`: each article needs `authorId` (which leader wrote or reviewed it) and `published` (the exact day; today only the month in `date` is recorded). Until then the page shows the month, no byline, and the structured data declares no publication day.
- `content/legal.ts:71`: before Google Analytics is switched on (NEXT_PUBLIC_GA_ID), the "Cookies and analytics" section below has to be rewritten by Vibrant: today it says the site sets no tracking cookies and that this policy will be updated before analytics is introduced. GA4 sets its own cookies. Once that section and legalLastUpdated above say what is collected, set this to true. Until then a build with NEXT_PUBLIC_GA_ID set stops with an error, so the site cannot publish a privacy statement that is no longer true.
- `components/analytics.tsx:13`: legal review. analytics_storage is left at Google's default (granted), so GA4 sets its first-party cookies for every visitor. If visitors from the EEA or the UK matter, that needs a consent banner and analytics_storage: "denied" until they agree.
- `scripts/htaccess.mjs:36`: to enforce it, (1) add a reporting endpoint (report-to / report-uri), (2) run Report-Only for a few weeks and read the reports, (3) rename the header to Content-Security-Policy. Until step 3 this header protects nothing; it only measures.
- `scripts/htaccess.mjs:66`: switch HSTS_STAGE to "full" once both of these are true: (1) certificate renewal for vibrantinc.com is automatic. It was not on 2026-12-24, when the certificate expired and the site showed a warning until it was renewed by hand in the hosting account; under "full" that lapse would have locked out every returning visitor until it was fixed. (2) every subdomain people use (mail, webmail, any portal) serves valid HTTPS, because includeSubDomains applies the rule to all of them.
- `scripts/htaccess.mjs:73`: "preload" is left off on purpose. Add it, and submit the domain at hstspreload.org, only after "full" has run without trouble for some months; preloading is slow to undo.
- `scripts/security-txt.mjs:11`: the Contact below is the general address from the site footer. Replace it with a mailbox that security reports should go to (for example a security@ address that is actually monitored), or add a second Contact line. The RFC allows mailto:, https: and tel: URIs.
- `scripts/security-txt.mjs:15`: if Vibrant publishes a vulnerability disclosure policy, add it as a "Policy:" line with its URL.
