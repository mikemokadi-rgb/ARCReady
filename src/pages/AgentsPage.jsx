import { Link } from 'react-router-dom';
import { PageHero, CTABand } from '../components/ui';
import { usePageMeta } from '../lib/helpers';
import { REFS } from '../content/frameworks';
import { FrameworkRefs } from '../components/FrameworkRefs';

const LAYERS = [
  { name: 'Fixed pipeline', tag: 'Workflow layer', body: 'The same steps run in the same order every cycle: receive the exports, validate them, map the fields. Nothing is improvised.' },
  { name: 'Bounded agent', tag: 'Task layer', body: 'AI does one defined job inside the pipeline, such as comparing a user list to HR. It only sees the files for that cycle and cannot reach anything else.' },
  { name: 'Decision gate', tag: 'Control layer', body: 'Hardcoded checks, then a named person at your organisation signs off. Nothing becomes evidence until they do. Rejected items go back for rework.' },
];

const AGENTS = [
  {
    name: 'User Access Review agent',
    reads: 'User listings from application, database, operating system and directory, plus the HR leavers file and your segregation of duties ruleset.',
    does: 'Reconciles every account to HR, flags leavers, dormant accounts, SoD conflicts and developer access outside the platform team, packages the review by business owner, and chases responses.',
    produces: 'A review pack per owner, the exception list, and an evidence pack with extraction screenshots and timestamps.',
    never: 'Grants, changes or removes access, or decides whether access is appropriate. Your owner decides.',
    refs: REFS.accessReview,
  },
  {
    name: 'Control Exception Triage agent',
    reads: 'Output files from dormant-account scripts, joiner-mover-leaver processes, and backup and batch job logs.',
    does: 'Checks that each automated control ran when it should have, groups and ranks the failures, and drafts the likely root cause and owner follow-up.',
    produces: 'A monthly exception log with proposed actions.',
    never: 'Re-runs jobs, changes configuration or closes an exception on its own.',
    refs: REFS.monitoring,
  },
  {
    name: 'Issue Tracker Chaser agent',
    reads: 'Audit findings, internal findings and risk acceptances.',
    does: 'Keeps the finding register current, chases owners by email on a schedule, and collects closure evidence.',
    produces: 'A finding register, a risk acceptance register and weekly owner reminders.',
    never: 'Closes a finding without evidence and owner confirmation, or accepts a risk on your behalf.',
    refs: REFS.findings,
  },
  {
    name: 'Owner View dashboard',
    reads: 'The outputs of the three agents.',
    does: 'Shows review status, open findings, accepted risks and readiness in one place.',
    produces: 'The view your CFO and audit committee use between audits.',
    never: 'Shows one client’s data to another. Each client has separate access for named users only.',
    refs: null,
  },
];

const SECURITY = [
  { t: 'We collect the minimum', b: 'An access review needs usernames, roles, last logon and termination dates. We never ask for salaries or ID numbers.', refs: { iso27001: ['A.5.34'], soc2: ['CC6.1'] } },
  { t: 'Read-only, never inside your systems', b: 'You send exports, or later give a read-only connection. The agents cannot create, change or delete anything in your environment.', refs: { iso27001: ['A.8.3'], nist: ['PR.AA-05'], soc2: ['CC6.3'], cobit: ['DSS05.04'] } },
  { t: 'Encrypted in transit and at rest', b: 'Data moves over encrypted connections and is stored encrypted.', refs: { iso27001: ['A.8.24'], nist: ['PR.DS-01', 'PR.DS-02'], soc2: ['CC6.7'] } },
  { t: 'Separated per client', b: 'Each client’s data and dashboard are isolated. Only named ARCReady staff can reach them, with multi-factor sign-in.', refs: { iso27001: ['A.5.15', 'A.8.2'], soc2: ['CC6.1'] } },
  { t: 'Every agent step is logged', b: 'Each run records what went in, what came out and who signed off, so the trail itself can be audited.', refs: { iso27001: ['A.8.15'], nist: ['DE.CM-03'], soc2: ['CC7.2'] } },
  { t: 'Your data does not train AI models', b: 'We use AI under commercial terms that do not allow the provider to train models on customer content.', link: { href: 'https://www.anthropic.com/legal/commercial-terms', label: 'Read the AI provider’s commercial terms' }, refs: { iso42001: ['A.7', 'A.10'] } },
  { t: 'Deleted on schedule', b: 'Client data is deleted after 90 days by default. The period is written into your data processing addendum.', refs: { iso27001: ['A.8.10'], soc2: ['C1.2'] } },
  { t: 'POPIA by contract', b: 'A POPIA data processing addendum is signed before any data moves. We act as your operator and tell you without undue delay if anything goes wrong.', refs: { iso27001: ['A.5.34'] } },
  { t: 'Hosted where you need it', b: 'South African hosting is available. Regulated clients can keep everything inside their own cloud, under their own keys.', refs: { iso27001: ['A.5.23'] } },
];

export function AgentsPage() {
  usePageMeta(
    'Agents and data security | ARCReady',
    'How ARCReady’s access review, exception triage and issue tracker agents work, what they can never do, and how we secure your data under POPIA.'
  );

  return (
    <div className="pg">
      <PageHero
        kicker="Agents and data security"
        title="Agents do the legwork. Your people make the call. Your data stays protected."
        lead="Our agents remove the pulling, reconciling, packaging and chasing that make manual reviews impossible. Here is exactly what each one reads, does and produces, what it can never do, and how we look after your data."
      />

      <section className="pg-section pg-section--tint">
        <div className="container">
          <h2 className="pg-h2">Every agent is built in three layers</h2>
          <p className="pg-lead">Predictable steps, a narrow AI task, and a human gate. That is what makes the output something an auditor can rely on.</p>
          <div className="pg-grid pg-grid-3">
            {LAYERS.map((l) => (
              <div className="pg-card" key={l.name}>
                <span className="pg-tool-line">{l.tag}</span>
                <h3 className="pg-h3">{l.name}</h3>
                <p>{l.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--white">
        <div className="container">
          <h2 className="pg-h2">The agents</h2>
          <div className="pg-grid pg-grid-2" style={{ marginTop: 24 }}>
            {AGENTS.map((a) => (
              <article className="pg-card pg-req" key={a.name}>
                <h3 className="pg-h3" style={{ fontSize: 22 }}>{a.name}</h3>
                <h4>Reads</h4><p>{a.reads}</p>
                <h4>Does</h4><p>{a.does}</p>
                <h4>Produces</h4><p>{a.produces}</p>
                <h4>Never</h4><p>{a.never}</p>
                {a.refs && <FrameworkRefs refs={a.refs} />}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--dark">
        <div className="container">
          <div className="pg-kicker">How we secure your data</div>
          <h2 className="pg-h2">Nine commitments in every engagement</h2>
          <p className="pg-lead">Each one is written into your contract and data processing addendum, and mapped to the controls your own auditors will recognise.</p>
          <div className="pg-grid pg-grid-3" style={{ marginTop: 24 }}>
            {SECURITY.map((s) => (
              <div className="pg-card pg-card--dark" key={s.t}>
                <h3 className="pg-h3">{s.t}</h3>
                <p>{s.b}</p>
                {s.link && (
                  <p style={{ marginTop: 8 }}>
                    <a href={s.link.href} target="_blank" rel="noopener noreferrer" style={{ color: '#E3C77F', textDecoration: 'underline' }}>{s.link.label}</a>
                  </p>
                )}
                <div className="pg-result" style={{ background: 'transparent', padding: 0 }}>
                  <FrameworkRefs refs={s.refs} compact />
                </div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 28 }}>We do not claim certifications we do not hold. Ask us for our current security pack before you sign.</p>
          <div className="pg-hero-actions" style={{ marginTop: 16 }}>
            <Link to="/how-we-work" className="pg-btn pg-btn--ghost">See the three delivery models</Link>
            <Link to="/what-you-need" className="pg-btn pg-btn--ghost">What data we need from you</Link>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
