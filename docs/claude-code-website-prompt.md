# Claude Code prompt: ARCReady website redesign

Paste everything below the line into Claude Code, run from the root of the `mikemokadi-rgb/ARCReady` repo.

---

You are redesigning the ARCReady website (React 19 + Vite + react-router-dom, deployed on Vercel). The goal: a CFO or CISO lands on any page and within five seconds recognises their own problem, then sees exactly what ARCReady does about it, what it costs and what they need to provide.

## The problem we solve (lead with this everywhere)

**Certified, not operated.** Mid-market organisations buy frameworks and certifications, then nobody runs the controls between audits. The certificate is real; the operating is absent.

- Preventive controls work: access is requested, approved and provisioned. Nobody looks back afterwards.
- Typical findings: no periodic user access review at application, database, OS or directory level; no review of privileged activity; leavers still active, sometimes logging in after they left; large dormant account populations; developer access held outside the platform team; segregation of duties conflicts nobody sees; extractions with no timestamp or completeness evidence.
- Roughly a third of findings trace to one missing review control.
- The tell: a high share of repeat findings. Items get fixed every year, the review never gets built, the same list comes back.
- The stated blocker: no GRC tool, the manual review is enormous, and tooling plus licensing plus configuration has been quoted at eight to twelve months.

**The offer:** "Don't buy a GRC platform. Operate the control now, without one."

## Readers and their language

- **CFO:** repeat audit findings, management letter points, audit overruns, fee pressure, audit committee questions. Wants cost, time and certainty.
- **CISO / IT head:** access reviews, leavers, dormant accounts, privileged access, SoD, evidence that controls ran during the period, certification renewal. Wants it done without a 12-month tooling project.
- Every page has a "For CFOs" and "For CISOs" line or toggle where the problem is stated in their own words.

## Pages and routes

Keep `/assessment` (existing framework self-assessment), the Calendly embed (`https://calendly.com/michael-arcready/30min`), Google Tag Manager in `index.html`, and everything in `/api`. Do not change `vercel.json` rewrites.

1. `/` **Home.** Hero: "Certified. Not operated." Sub: "Your controls passed the audit. Then nobody ran them. ARCReady operates the review layer now, without a GRC platform." CTAs: "Take the free ITGC Health Check" and "See pricing". Then: "Sound familiar?" six symptoms (CFO and CISO wording); "Why the findings keep coming back"; three steps (Diagnose, Operate access, Operate all) linking to pricing; the three rules; free tools strip; short founder block; contact (Calendly + message form).
2. `/services` **Service inventory.** Grouped Entry / Core / Add-ons. Each item: the problem it solves (one line), what the client receives, the outcome, price.
3. `/pricing` **Pricing.** Three packages, a comparison table, how the variable fee works, VAT note, FAQ.
4. `/what-you-need` **What you need to provide.** Per package: documents, data, people and time the client commits; what data we handle and how (POPIA); what each package takes from ARCReady (expertise, not hours).
5. `/how-we-work` **How we work.** The three rules, the three delivery models, a simple data-flow diagram (CSS or inline SVG), security and data handling.
6. `/tools` **Free tools hub**, plus one route per tool (below).

Navigation: Problem (home), Services, Pricing, What you need, How we work, Free tools, and a gold "Book a call" button. Mobile menu mirrors it. Use real routes, not hash links, except within the home page.

## Content

### Three rules (show on Home and How we work)
- **Operate or assure, never both.** We pick one side per client and say so in the proposal. Whoever operates a control cannot assure it.
- **The agent does the mechanics. A named person makes the judgement.** Our agents pull, reconcile, package and chase. Whether access is appropriate is decided by your named owner, because that is where accountability sits. We do not claim fully automated reviews.
- **We never implement controls for an organisation we have audited.**

### Service inventory (prices excl. VAT, ZAR)
| Code | Name | Problem it solves | Client receives | Outcome | Price |
|---|---|---|---|---|---|
| Free | ITGC Health Check | "We don't know how bad it is" | Online score in minutes | A first view of your ITGC gaps | Free (https://arcready-itgc.vercel.app) |
| E1 | ITGC Diagnostic | "We keep fixing findings and they come back" | Finding set, root-cause map, readiness score, remediation scope priced against your own tooling estimate | You know what is broken and why before committing money | R42,000 fixed |
| O1 | Operating Model | "Nobody owns the review" | Who reviews what, how often, what evidence is kept, what happens on an exception, escalation when a reviewer goes quiet | Findings close and stay closed | Included in Medium and Large; R28,000 alone |
| P1 | User Access Review agent | "The access review is too big to do manually" | Listings pulled from application, database, OS and directory; reconciled to HR; review packs by business owner; chasing; evidence pack with extraction screenshots and timestamps | The review runs every cycle and evidence findings close as a side effect | From R7,500/month per system |
| P2 | Control Exception Triage agent | "Our automated scripts fail silently" | Reconciliation of dormant-account and joiner-mover-leaver outputs; only exceptions raised | Failures caught when they happen | From R6,500/month |
| P3 | Issue Tracker Chaser agent | "The same findings repeat every year" | Finding register, risk acceptance register, owner chasing, closure evidence | Repeat findings stop | From R5,500/month |
| P4 | Owner View dashboard | "The audit committee only sees the certificate" | Review status, open findings, accepted risks | The committee sees controls operating | Included with P1 to P3 |
| A1 | Period evidence pack | "Auditors challenge whether controls ran during the period" | Indexed evidence by control and period | Recertification survives the challenge | Scoped on request |
| A2 | Audit readiness and PBC calendar | "Our audit overruns and fees keep rising" | Readiness score, dated PBC calendar, fee brief | Evidence-based fee conversation | R38,000 fixed |
| A3 | AI Governance Starter | "The board asks how we control AI" | AI use-case register, AI policy, AI risk assessment aligned to ISO 42001 and King V | The committee can answer the question | R55,000 fixed |
| A4 | Point remediation | "We need specific control gaps fixed" | Redesigned controls and procedures | Fewer design findings | Fixed fee after scoping |

### Packages
| | Small: Diagnose | Medium: Operate Access | Large: Operate All |
|---|---|---|---|
| For | Repeat ITGC findings, want the root cause first | Access findings dominate the management letter | Repeat findings across access, automation and issue closure; audit committee wants to see operation |
| Includes | E1 diagnostic and root-cause map | O1 operating model, P1 across up to 4 layers, first review cycle run with your owners, P4 | Everything in Medium, plus P2, P3, risk acceptance register, annual evidence cycle |
| Setup time | 3 weeks | 8 weeks | 12 weeks |
| Setup fee | R42,000 | R120,000 | R220,000 |
| Monthly | None | R9,500 (quarterly review cycles, 12 months) | R18,500 (12 months) |
| Variable | None | 15% of setup fee, only if agreed targets are met at your next audit | Same |
| Upgrade | 50% credited to Medium or Large within 60 days | Add P2 and P3 any time | Renews yearly |

Variable fee explained: targets are agreed at signing (typically in-scope findings closed and not repeated, and the ITGC rating moving up). Measured from your auditor's next management letter. No target met, no variable. We never agree any fee arrangement with your auditor, and we decline the variable entirely where there is any connection between us and your auditor.

Comparison line for the pricing hero: "Quoted 8 to 12 months for a GRC platform? We start operating the review in weeks."

International clients: "Outside South Africa? We quote in USD, GBP or AUD."

### What the client provides
- **Small:** prior-year management letter and finding history, IT policies, three one-hour interviews (CFO or IT head, an application owner, HR).
- **Medium:** named business owner per application; user listings from each layer with last logon; HR leavers file; an SoD ruleset or the role design to build one; about 2 hours per owner per review cycle.
- **Large:** everything in Medium, plus automation output files, the existing issue log, a CFO-level sponsor and a slot at the audit committee.
- **Data we handle:** usernames, roles, last logon, termination dates. Never salaries or ID numbers. Deleted after 90 days by default. POPIA data processing addendum signed before any data moves.

### Delivery models
- **Advisory:** workshops and documents in your SharePoint or Drive. No technology needed.
- **ARCReady-managed (default for agents):** you upload exports each cycle to a secure folder (later, a read-only connection). We run the agents and hold the AI keys. You receive Owner View access, review packs and evidence packs. Every agent step is logged.
- **Client-hosted:** for regulated clients, the agents run in your own cloud under your own keys.
Data flow: Client systems, secure intake, fixed pipeline, bounded agent, owner signs off (no: back for rework), evidence pack and Owner View, auditor.

## Free tools (one per service line)

All run in the browser, no login, no data leaves the page. Each ends with a result, the matching package, and a "Book a call" CTA.

1. **ITGC Health Check** (Entry / E1): link out to https://arcready-itgc.vercel.app.
2. **Access Review Effort Calculator** (P1, Medium): inputs: applications in scope, average users per application, layers per application (1 to 4), reviews per year, minutes per user per review, internal hourly cost. Outputs: manual hours per year, manual cost per year, and the comparison with Medium (R120,000 setup + R9,500 a month) and with an 8 to 12 month platform project.
3. **Repeat Findings Test** (O1 + P3): eight yes/no questions (for example: "Did more than a third of last year's findings repeat?", "Is there a named owner for the user access review?", "Is there a risk acceptance register the audit committee has approved?"). Score out of 8 with three bands: Operated, Partly operated, Certified not operated.
4. **Silent Automation Check** (P2): checklist of automated controls (dormant account disable script, leaver deprovisioning, joiner provisioning, mover access change, password policy enforcement, backup jobs, batch job monitoring) with "Does someone read the output?" for each. Result lists the unmonitored ones.
5. **Did It Run? Evidence Check** (A1): checklist per control of whether period evidence exists (dated, system-generated, complete, retained). Result: evidence gaps a certification auditor would challenge.
6. **PBC Calendar Template** (A2): download a CSV with columns Item, Owner, Due, Format, Status, pre-filled with 20 common PBC items.
7. **AI Use Register Template** (A3): download a CSV with columns Use case, Owner, System or model, Data used, Risk rating, Human oversight, Approved by, Review date.
8. **Framework Self-Assessment**: link to the existing `/assessment`.

Routes: `/tools`, `/tools/access-review-calculator`, `/tools/repeat-findings-test`, `/tools/silent-automation-check`, `/tools/evidence-check`.

## Design and readability rules

- Brand: deep navy `#1B3A6B` (deeper `#0E1F3D` for heroes), gold `#B8963E` for accents and buttons only, warm white `#F8F5F0` page background. Keep the existing fonts (Montserrat headings, Inter body).
- Readable first: body text 17 to 18px at weight 400, line-height 1.6, max 70 characters per line. No body text below 15px. Labels no smaller than 13px. No light-grey text on white below 4.5:1 contrast.
- Every section opens with a plain sentence that states the point. No jargon without a one-line explanation (explain PBC, IPE, SoD, JML where they first appear).
- Prices visible, never "contact us for pricing".
- No em-dashes anywhere in copy. No emoji. No invented statistics, testimonials or client logos.
- Do not publish internal business data: no hourly rates, cost floors, capacity, hours per package, associate arrangements or employer names.
- Accessible: real links and buttons, labels on inputs, visible focus, works at 375px width.
- Each page sets its own `<title>` and meta description.

## Done means

- `npm run build` and `npm run lint` pass.
- All routes render, including direct loads (Vercel rewrite already handles SPA routing).
- Calculator and tests produce correct results for sample inputs.
- No em-dash characters in `src/`.
- Work on a branch `website-redesign`, commit, push, and deploy a Vercel preview. Do not deploy to production.

## Revision 2 (applied)

- Services and pricing merged into one `/pricing` page with anchors `#packages` and `#services`; `/services` redirects there.
- New `/agents` page: the three-layer agent architecture, what each agent reads, does, produces and never does, and nine data security commitments mapped to framework controls.
- Every free-tool question, checklist item and template row carries framework references (ISO/IEC 27001:2022, ISO/IEC 42001:2023, NIST CSF 2.0, NIST AI RMF, SOC 2 TSC, COBIT 2019, COSO 2013) from `src/content/frameworks.js`. Clause and control numbers only, no page numbers.
- The ITGC Health Check now lives on-site at `/health-check`: 12 questions across 4 domains, no sign-in, results on screen, and the PDF report downloads only after a business email (personal domains rejected) and contact consent. Leads post to `/api/lead`.
