import { PageHero, CTABand } from '../components/ui';
import { usePageMeta } from '../lib/helpers';
import { rules, deliveryModels } from '../content/site';

const FLOW = [
  { t: 'Your systems', s: 'ERP, HR, directory' },
  { t: 'Secure intake', s: 'Exports each cycle' },
  { t: 'Fixed pipeline', s: 'Validate and map data' },
  { t: 'Bounded agent', s: 'Compare, flag, draft' },
  { t: 'Your owner signs off', s: 'Rejected items go back for rework', gate: true },
  { t: 'Evidence pack', s: 'Owner View updated', out: true },
  { t: 'Your auditor', s: 'Tests signed evidence' },
];

export function HowWeWorkPage() {
  usePageMeta(
    'How we work | ARCReady',
    'How ARCReady operates your controls: three rules, three delivery models, and a sign-off gate so a named person always makes the judgement.'
  );

  return (
    <div className="pg">
      <PageHero
        kicker="How we work"
        title="Agents do the mechanics. Your people make the call."
        lead="We automate the pulling, reconciling, packaging and chasing that makes a manual review impossible. The judgement stays with a named owner at your organisation, because that is where accountability sits."
      />

      <section className="pg-section pg-section--tint">
        <div className="container">
          <h2 className="pg-h2">One review cycle, step by step</h2>
          <p className="pg-lead">Nothing reaches your evidence pack or your auditor until your control owner has signed it off.</p>
          <div className="pg-flow" role="list">
            {FLOW.map((f, i) => (
              <div key={f.t} style={{ display: 'contents' }}>
                <div role="listitem" className={`pg-flow-step${f.gate ? ' pg-flow-step--gate' : ''}${f.out ? ' pg-flow-step--out' : ''}`}>
                  <strong>{f.t}</strong>
                  <span>{f.s}</span>
                </div>
                {i < FLOW.length - 1 && <span className="pg-flow-arrow" aria-hidden="true">→</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--white">
        <div className="container">
          <h2 className="pg-h2">Three ways to deliver</h2>
          <p className="pg-lead">Most clients start with advisory and the ARCReady-managed model. Regulated organisations can keep everything in their own cloud.</p>
          <div className="pg-grid pg-grid-3" style={{ alignItems: 'stretch' }}>
            {deliveryModels.map((m) => (
              <article className="pg-card pg-req" key={m.name}>
                {m.tag && <span className="pg-tool-line">{m.tag}</span>}
                <h3 className="pg-h3" style={{ fontSize: 22 }}>{m.name}</h3>
                <h4>Used for</h4><p>{m.usedFor}</p>
                <h4>How it works</h4><p>{m.how}</p>
                <h4>Your effort</h4><p>{m.you}</p>
                <h4>Technology</h4><p>{m.tech}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--dark">
        <div className="container">
          <h2 className="pg-h2">Three rules we put in every proposal</h2>
          <div className="pg-grid pg-grid-3" style={{ marginTop: 28 }}>
            {rules.map((r) => (
              <div className="pg-card pg-card--dark" key={r.title}>
                <h3 className="pg-h3">{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
          <div className="pg-callout" style={{ marginTop: 32 }}>
            Why this matters: where the same provider both runs a security function and tests it, the testing is worth nothing.
            We choose one side per client, in writing.
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
