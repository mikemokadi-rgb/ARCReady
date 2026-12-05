// Single source of truth for ARCReady service, pricing and tool content.
// Prices in ZAR, excluding VAT. Keep copy free of em-dashes.

export const CALENDLY_URL = 'https://calendly.com/michael-arcready/30min';
export const HEALTH_CHECK_URL = '/free-tools/itgc-health-check';
export const INFORMATION_OFFICER = 'Michael Mokadi';
export const LEAD_RETENTION = '12 months';
// TODO(owner): confirm the default retention period for client engagement data in the data processing addendum.
export const CLIENT_DATA_RETENTION = '90 days';
export const CONTACT_EMAIL = 'hello@arcready.co.za';

export const symptoms = [
  {
    cfo: 'The same findings are back in this year’s management letter.',
    ciso: 'Nobody has reviewed user access at application, database or OS level this year.',
  },
  {
    cfo: 'The audit overran and the fee went up.',
    ciso: 'Leavers are still active. Some logged in after they left.',
  },
  {
    cfo: 'The audit committee sees a certificate, not evidence the controls ran.',
    ciso: 'Thousands of dormant accounts, against a policy that says delete them.',
  },
  {
    cfo: 'We were quoted 8 to 12 months for a GRC platform.',
    ciso: 'Developers hold production access outside the platform team.',
  },
  {
    cfo: 'Finance staff spend weeks pulling evidence for the auditors.',
    ciso: 'Segregation of duties conflicts that no review would ever surface.',
  },
  {
    cfo: 'Nobody can say who owns closing the findings.',
    ciso: 'System extracts with no timestamp, so the auditor rejects the evidence.',
  },
];

export const rules = [
  {
    title: 'Operate or assure, never both',
    body: 'We pick one side per client and say so in the proposal. Whoever operates a control cannot also assure it.',
  },
  {
    title: 'The agent does the mechanics. A named person makes the judgement.',
    body: 'Our agents pull, reconcile, package and chase. Whether access is appropriate is decided by your named owner, because that is where accountability sits. We do not claim automated reviews that need no person.',
  },
  {
    title: 'We never implement controls for an organisation we have audited',
    body: 'Designing controls you then audit is a self-review threat. We stay clear of it.',
  },
];

export const serviceGroups = [
  {
    group: 'Entry',
    intro: 'Find out what is broken and why, before you commit to a remediation scope.',
    items: [
      {
        code: 'Free',
        name: 'ITGC Health Check',
        problem: '“We don’t know how bad it is.”',
        receives: 'An online score of your IT general controls in a few minutes.',
        outcome: 'A first view of your gaps, at no cost.',
        price: 'Free',
        href: HEALTH_CHECK_URL,
      },
      {
        code: 'E1',
        name: 'ITGC Diagnostic',
        problem: '“We keep fixing findings and they come back.”',
        receives: 'The full finding set, a root-cause map, a readiness score, and a remediation scope priced against your own tooling estimate.',
        outcome: 'You know what is broken and why before you spend money fixing it.',
        price: 'R42,000 fixed',
      },
    ],
  },
  {
    group: 'Core: we operate the control',
    intro: 'Three agents plus the operating model that makes them stick.',
    items: [
      {
        code: 'O1',
        name: 'Operating Model',
        problem: '“Nobody owns the review.”',
        receives: 'Who reviews what, how often, what evidence is kept, what happens on an exception, and the escalation when a reviewer goes quiet.',
        outcome: 'Findings close and stay closed instead of repeating.',
        price: 'Included in Medium and Large. R28,000 on its own.',
      },
      {
        code: 'P1',
        name: 'User Access Review agent',
        problem: '“The access review is too big to do by hand.”',
        receives: 'User listings pulled from application, database, OS and directory, reconciled to HR, packaged by business owner, with chasing and an evidence pack that includes extraction screenshots and timestamps.',
        outcome: 'The review runs every cycle, and findings on information produced by the entity (IPE) close as a side effect.',
        price: 'From R7,500 a month per system',
      },
      {
        code: 'P2',
        name: 'Control Exception Triage agent',
        problem: '“Our automated scripts fail and nobody notices.”',
        receives: 'Reconciliation of dormant-account and joiner-mover-leaver outputs, raising the exceptions and nothing else.',
        outcome: 'Automation failures are caught when they happen, not at year-end.',
        price: 'From R6,500 a month',
      },
      {
        code: 'P3',
        name: 'Issue Tracker Chaser agent',
        problem: '“The same findings repeat every year.”',
        receives: 'A finding register and a risk acceptance register, owner chasing and closure evidence.',
        outcome: 'Repeat findings stop.',
        price: 'From R5,500 a month',
      },
      {
        code: 'P4',
        name: 'Owner View dashboard',
        problem: '“The audit committee sees the certificate and nothing more.”',
        receives: 'One screen with review status, open findings and accepted risks.',
        outcome: 'The committee sees controls operating, month by month.',
        price: 'Included with P1 to P3',
      },
    ],
  },
  {
    group: 'Add-ons',
    intro: 'Bolt-ons for specific pressures.',
    items: [
      {
        code: 'A1',
        name: 'Period evidence pack',
        problem: '“The auditor challenges whether our controls ran during the period.”',
        receives: 'Evidence indexed by control and by period, in the form certification auditors accept.',
        outcome: 'Your recertification survives the “did it run” challenge.',
        price: 'Scoped on request',
      },
      {
        code: 'A2',
        name: 'Audit readiness and PBC calendar',
        problem: '“Our audit overruns and the fee keeps rising.”',
        receives: 'A readiness score, a dated PBC calendar (the auditor’s Prepared by Client list, with owners and due dates) and a fee brief.',
        outcome: 'A fee conversation backed by evidence.',
        price: 'R38,000 fixed',
      },
      {
        code: 'A3',
        name: 'AI Governance Starter',
        problem: '“The board asks how we control AI.”',
        receives: 'An AI use-case register, an AI policy and an AI risk assessment, aligned to ISO 42001 and King V.',
        outcome: 'The audit committee can answer the question.',
        price: 'R55,000 fixed',
      },
      {
        code: 'A4',
        name: 'Point remediation',
        problem: '“We need specific control gaps fixed.”',
        receives: 'Redesigned controls and procedures for the gaps found in the diagnostic.',
        outcome: 'Fewer control design findings.',
        price: 'Fixed fee after scoping',
      },
    ],
  },
];

export const packages = [
  {
    id: 'small',
    tier: 'Small',
    name: 'Diagnose',
    forWho: 'You have repeat ITGC findings and want the root cause before you spend.',
    setupFee: 'R42,000',
    monthly: null,
    duration: '3 weeks',
    includes: [
      'ITGC Diagnostic (E1)',
      'Full finding set and root-cause map',
      'Readiness score',
      'Remediation scope priced against your tooling estimate',
    ],
    outcome: 'You know what is broken, why, and what fixing it costs.',
    upgrade: '50% of the fee is credited if you move to Medium or Large within 60 days.',
  },
  {
    id: 'medium',
    tier: 'Medium',
    name: 'Operate Access',
    featured: true,
    forWho: 'Access review findings dominate your management letter.',
    setupFee: 'R120,000',
    monthly: 'R9,500 a month',
    duration: '8 weeks to set up, then quarterly review cycles for 12 months',
    includes: [
      'Operating Model (O1)',
      'User Access Review agent (P1) across up to 4 layers: application, database, OS, directory',
      'First review cycle run alongside your owners',
      'Owner View dashboard (P4)',
    ],
    outcome: 'Your access review runs on cadence, with owner sign-off and evidence the auditor accepts.',
    upgrade: 'Add the triage and chaser agents at any time.',
    variable: true,
  },
  {
    id: 'large',
    tier: 'Large',
    name: 'Operate All',
    forWho: 'Repeat findings across access, automation and issue closure, and an audit committee that wants to see operation.',
    setupFee: 'R220,000',
    monthly: 'R18,500 a month',
    duration: '12 weeks to set up, then 12 months of operation',
    includes: [
      'Everything in Medium',
      'Control Exception Triage agent (P2)',
      'Issue Tracker Chaser agent (P3)',
      'Risk acceptance register',
      'Annual evidence cycle',
    ],
    outcome: 'Repeat findings stop, and the committee sees controls operating month by month.',
    upgrade: 'Renews yearly.',
    variable: true,
  },
];

export const comparisonRows = [
  ['Root-cause diagnostic', true, 'Recommended first', 'Recommended first'],
  ['Operating model (who reviews what, when, escalation)', false, true, true],
  ['User access review agent, up to 4 layers', false, true, true],
  ['Evidence pack with screenshots and timestamps', false, true, true],
  ['Owner View dashboard', false, true, true],
  ['Control exception triage agent', false, 'Add-on', true],
  ['Issue tracker and risk acceptance register', false, 'Add-on', true],
  ['Annual evidence cycle', false, false, true],
  ['Setup time', '3 weeks', '8 weeks', '12 weeks'],
  ['Setup fee (excl. VAT)', 'R42,000', 'R120,000', 'R220,000'],
  ['Monthly (12 months)', 'None', 'R9,500', 'R18,500'],
  ['Variable fee', 'None', '15% of setup, if targets are met', '15% of setup, if targets are met'],
];

export const pricingFaq = [
  {
    q: 'How does the variable fee work?',
    a: 'We agree targets at signing, for example in-scope findings closed and not repeated, and your ITGC rating moving up. We measure them from your auditor’s next management letter. If the targets are not met, there is no variable fee. On Medium that is R18,000; on Large R33,000.',
  },
  {
    q: 'Why not buy a governance, risk and compliance (GRC) platform?',
    a: 'You may want one in time. Platforms are often quoted at 8 to 12 months of licensing and configuration before the first review runs. We start operating the review within weeks, and the operating model we build moves straight into any platform you buy later.',
  },
  {
    q: 'Do we need to buy any software or AI licences?',
    a: 'No. In our default model we run the agents and hold the AI keys. You upload data exports each cycle and receive review packs, evidence packs and dashboard access.',
  },
  {
    q: 'Can you work with our auditor?',
    a: 'We work alongside your auditor, never for them. We never agree any fee arrangement with your audit firm, and we drop the variable fee if there is any connection between us and your auditor.',
  },
  {
    q: 'We are outside South Africa. Can you help?',
    a: 'Yes. We work across time zones by video call and quote in USD, GBP or AUD.',
  },
  {
    q: 'What happens after the 12 months?',
    a: 'You can renew the operation, take it in-house using the operating model and evidence templates, or move it onto a platform. Everything we build is yours.',
  },
];

export const requirements = [
  {
    pkg: 'Small: Diagnose',
    documents: ['Prior-year management letter and finding history', 'IT policies and procedures'],
    data: ['None beyond the documents'],
    people: ['Three one-hour interviews: CFO or IT head, an application owner, HR'],
    expertise: ['ITGC and ICFR testing', 'Root-cause analysis of repeat findings', 'Remediation scoping'],
  },
  {
    pkg: 'Medium: Operate Access',
    documents: ['Everything in Small, or an equivalent recent finding set', 'Role design or an existing segregation of duties (SoD) ruleset'],
    data: ['User listings from each layer (application, database, OS, directory) with last logon', 'The HR leavers file, each cycle'],
    people: ['A named business owner per application', 'About 2 hours per owner per review cycle', 'An IT contact to run the exports'],
    expertise: ['Operating model design', 'Access review and SoD analysis', 'Audit evidence (IPE) standards', 'Agent configuration'],
  },
  {
    pkg: 'Large: Operate All',
    documents: ['Everything in Medium', 'Your existing issue log'],
    data: ['Everything in Medium', 'Output files from automated controls (dormant-account scripts, joiner-mover-leaver processes)'],
    people: ['A CFO-level sponsor', 'A slot at the audit committee for the risk acceptance register'],
    expertise: ['Everything in Medium', 'Joiner-mover-leaver process review', 'Issue and risk acceptance management', 'Audit committee reporting'],
  },
];

export const deliveryModels = [
  {
    name: 'Advisory',
    usedFor: 'Diagnostic, operating model, add-ons',
    how: 'Workshops and documents delivered into your SharePoint or Google Drive.',
    you: 'Attend sessions, supply documents.',
    tech: 'None needed.',
  },
  {
    name: 'ARCReady-managed',
    tag: 'Default for agents',
    usedFor: 'The three agents and Owner View',
    how: 'You upload exports to a secure folder each cycle (later, a read-only connection). We run the agents and hold the AI keys. Every agent step is logged.',
    you: 'Run a few exports per cycle, sign off the results.',
    tech: 'Nothing to install or license.',
  },
  {
    name: 'Client-hosted',
    usedFor: 'Regulated or large organisations',
    how: 'The agents run inside your own cloud, under your own keys. We deploy and support.',
    you: 'Security review, cloud setup, access approvals.',
    tech: 'Your AWS or Azure environment.',
  },
];

export const tools = [
  {
    slug: 'health-check',
    name: 'ITGC Health Check',
    line: 'Entry: ITGC Diagnostic',
    blurb: 'Twelve questions, about five minutes. Score your IT general controls and download a report.',
    href: HEALTH_CHECK_URL,
    refKey: 'health',
  },
  {
    slug: 'access-review-calculator',
    name: 'Access Review Effort Calculator',
    line: 'User Access Review agent',
    blurb: 'See what a manual access review costs you each year.',
    href: '/free-tools/access-review-calculator',
    refKey: 'accessReview',
  },
  {
    slug: 'repeat-findings-test',
    name: 'Repeat Findings Test',
    line: 'Operating model and issue tracking',
    blurb: 'Eight questions: are your controls operated, or certified and left alone?',
    href: '/free-tools/repeat-findings-test',
    refKey: 'findings',
  },
  {
    slug: 'silent-automation-check',
    name: 'Silent Automation Check',
    line: 'Control exception triage',
    blurb: 'Find the automated controls nobody is watching.',
    href: '/free-tools/silent-automation-check',
    refKey: 'monitoring',
  },
  {
    slug: 'evidence-check',
    name: 'Did It Run? Evidence Check',
    line: 'Period evidence pack',
    blurb: 'Spot the evidence gaps a certification auditor will challenge.',
    href: '/free-tools/evidence-check',
    refKey: 'ipe',
  },
  {
    slug: 'pbc-template',
    name: 'PBC Calendar Template',
    line: 'Audit readiness',
    blurb: 'A ready-made list of 20 common audit requests, with owners and due dates to fill in.',
    download: 'pbc',
    refKey: 'ipe',
  },
  {
    slug: 'ai-register',
    name: 'AI Use Register Template',
    line: 'AI governance',
    blurb: 'The register your audit committee will ask for, ready to fill in.',
    download: 'ai',
    refKey: 'aiRegister',
  },
  {
    slug: 'self-assessment',
    name: 'Framework Self-Assessment',
    line: 'All frameworks',
    blurb: 'Gap analysis across ISO 27001, ISO 42001, NIST CSF, SOC 2 and more.',
    href: '/assessment',
  },
];

export const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/services-and-pricing', label: 'Services and pricing' },
  { to: '/how-we-work', label: 'How we work' },
  { to: '/agents-and-security', label: 'Agents and security' },
  { to: '/free-tools', label: 'Free tools' },
  { to: '/what-you-need-to-provide', label: 'What you need to provide' },
];

