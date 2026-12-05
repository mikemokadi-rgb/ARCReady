import { Link } from 'react-router-dom';
import { PageHero, CTABand } from '../components/ui';
import { Picture, LoopMedia } from '../components/media';
import { AgentStatus } from '../components/Pipeline';
import { FrameworkRefs } from '../components/FrameworkRefs';
import { usePageMeta, breadcrumb } from '../lib/helpers';
import { REFS } from '../content/frameworks';
import { INFORMATION_OFFICER, CLIENT_DATA_RETENTION } from '../content/site';

const PRINCIPLES = [
  { tag: 'Workflow layer', name: 'Fixed pipeline', body: 'The same steps run in the same order every cycle: receive the exports, validate them, map the fields. Nothing is improvised.' },
  { tag: 'Task layer', name: 'Bounded agent', body: 'AI does one defined job inside the pipeline, such as comparing a user list to HR. It sees the files for that cycle and nothing else.' },
  { tag: 'Control layer', name: 'Control decision gates', body: 'Hardcoded checks, then a named person at your organisation signs off. Nothing becomes evidence until they do.' },
];

const AGENTS = [
  { name: 'User Access Review agent', does: 'Pulls user listings from application, database, operating system and directory, reconciles them to HR, flags leavers, dormant accounts, segregation of duties (SoD) conflicts and developer access, then packages the review by owner and chases responses.', decides: 'Whether each person keeps their access.', never: 'Grants, changes or removes access.', refs: REFS.accessReview },
  { name: 'Control Exception Triage agent', does: 'Checks that each automated control ran when it should have, such as dormant-account scripts and joiner, mover and leaver (JML) processes, and drafts the likely cause of each failure.', decides: 'What action to take on each exception.', never: 'Re-runs jobs, changes configuration or closes an exception.', refs: REFS.monitoring },
  { name: 'Issue Tracker Chaser agent', does: 'Keeps the finding register and the risk acceptance register current, chases owners by email on a schedule and collects closure evidence.', decides: 'Whether a finding is closed, and whether a risk is accepted.', never: 'Closes a finding without evidence or accepts a risk on your behalf.', refs: REFS.findings },
  { name: 'Owner View dashboard', does: 'Shows review status, open findings, accepted risks and readiness in one place, for the CFO and audit committee.', decides: 'What the committee asks next.', never: 'Shows one client’s data to another. Each client has separate access for named users.', refs: null },
];

const COMMITMENTS = [
  { t: 'We collect the minimum.', b: 'An access review needs usernames, roles, last logon and termination dates. We never ask for salaries or ID numbers.' },
  { t: 'Read-only, never inside your systems.', b: 'You send exports, or give a read-only connection. The agents cannot create, change or delete anything in your environment.' },
  { t: 'Encrypted in transit and at rest.', b: 'Data moves over encrypted connections and is stored encrypted.' },
  { t: 'Separated per client.', b: 'Each client’s data and dashboard are isolated. Named ARCReady staff reach them with multi-factor sign-in.' },
  { t: 'Every agent step is logged.', b: 'Each run records what went in, what came out and who signed off, so the trail can be audited.' },
  { t: 'Your data does not train AI models.', b: 'We use AI under commercial terms that do not allow the provider to train models on customer content.', link: true },
  { t: 'Deleted on schedule.', b: `Client data is deleted after ${CLIENT_DATA_RETENTION} by default. The period is written into your data processing addendum.` },
  { t: 'POPIA by contract.', b: 'A POPIA data processing addendum is signed before any data moves. We act as your operator and tell you without delay if anything goes wrong.' },
  { t: 'Hosted where you need it.', b: 'South African hosting is available. Regulated clients can keep everything inside their own cloud, under their own keys.' },
];

const JSONLD = breadcrumb('Agents and security', '/agents-and-security');

export function AgentsSecurityPage() {
  usePageMeta(
    'Agents and data security | ARCReady',
    'How our user access review, exception triage and issue tracker agents work, what a named person decides, and nine commitments on your data under POPIA.',
    { path: '/agents-and-security', jsonLd: JSONLD }
  );

  return (
    <div className="pg">
      <PageHero
        kicker="Agents and security"
        title="A fixed pipeline, a bounded agent, and a gate a person must open"
        lead="Here is what each agent does, what a named person at your organisation decides, and how we look after your data."
        image={{ src: 'agents-hero-corridor-1920x1080.webp', mobile: 'agents-hero-corridor-1080x1350.webp', alt: 'A dark navy corridor of glass planes with thin gold lines and small gold lights moving along a fixed path.' }}
      >
        <a href="#commitments" className="pg-btn pg-btn--gold">Read the nine commitments</a>
      </PageHero>

      <section className="pg-section pg-section--white" aria-labelledby="principles-h">
        <div className="container">
          <p className="pg-kicker">Three principles</p>
          <h2 className="pg-h2" id="principles-h">Every agent is built in three layers</h2>
          <div className="pg-split" style={{ marginTop: 'var(--arc-s5)' }}>
            <div className="pg-grid">
              {PRINCIPLES.map((p) => (
                <div className="pg-card" key={p.name}>
                  <p className="pg-tool-line">{p.tag}</p>
                  <h3 className="pg-h3">{p.name}</h3>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
            <div className="pg-media">
              <Picture src="agents-decision-gates-1600x900.webp" alt="Three gold control gates in a row. Work waits at each gate until a named person approves it." />
            </div>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--dark" aria-labelledby="agents-h">
        <div className="container">
          <p className="pg-kicker">Agents at work</p>
          <h2 className="pg-h2" id="agents-h">Four agents, one named owner for every decision</h2>
          <div className="pg-split" style={{ marginTop: 'var(--arc-s5)' }}>
            <AgentStatus />
            <div className="pg-media">
              <LoopMedia name="agents-status-loop" poster="agents-status-loop-poster-1920x1080.jpg" posterAlt="Four agent rows showing progress through seven steps, with one row waiting for its owner, next to a small owner dashboard." />
            </div>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--tint" aria-labelledby="detail-h">
        <div className="container">
          <h2 className="pg-h2" id="detail-h">What each agent does, and what a person decides</h2>
          <div className="pg-grid pg-grid-2" style={{ marginTop: 'var(--arc-s5)' }}>
            {AGENTS.map((a) => (
              <article className="pg-card pg-req" key={a.name}>
                <h3 className="pg-h3">{a.name}</h3>
                <h4>Does</h4><p>{a.does}</p>
                <h4>A named person decides</h4><p>{a.decides}</p>
                <h4>Never</h4><p>{a.never}</p>
                {a.refs && <FrameworkRefs refs={a.refs} />}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--dark" id="commitments" aria-labelledby="commit-h">
        <div className="container pg-split" style={{ alignItems: 'start' }}>
          <div>
            <p className="pg-kicker">How we secure your data</p>
            <h2 className="pg-h2" id="commit-h">Nine commitments in every engagement</h2>
            <ol className="commit-list" style={{ marginTop: 'var(--arc-s5)' }}>
              {COMMITMENTS.map((c) => (
                <li key={c.t}>
                  <div>
                    <strong>{c.t}</strong>
                    <p>{c.b}{c.link && <> <a href="https://www.anthropic.com/legal/commercial-terms" target="_blank" rel="noopener" style={{ color: 'var(--arc-gold-light)' }}>Read the AI provider's commercial terms (opens in a new tab)</a>.</>}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="pg-media">
              <Picture src="agents-secure-intake-1600x900.webp" alt="Documents pass one at a time through a narrow gold gate with a lock bar, while a stream of gold points waits outside." />
            </div>
            <div className="pg-callout" style={{ marginTop: 'var(--arc-s5)' }}>
              <p>Our POPIA Information Officer is {INFORMATION_OFFICER}. <Link to="/privacy" style={{ color: 'var(--arc-gold-light)' }}>Read the privacy notice</Link>, or ask us for our security pack before you sign. We do not claim certifications we do not hold.</p>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
