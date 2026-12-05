import { PageHero, CTABand, BookCallButton } from '../components/ui';
import { Picture } from '../components/media';
import { Pipeline } from '../components/Pipeline';
import { usePageMeta, breadcrumb } from '../lib/helpers';
import { rules } from '../content/site';

const MODELS = [
  { name: 'Advisory', usedFor: 'Diagnostic, operating model and add-ons', pipeline: 'No pipeline. We work in workshops and deliver documents into your SharePoint or Google Drive.', signs: 'Your named owner signs off every decision.', you: 'Attend sessions and supply documents.' },
  { name: 'ARCReady-managed', tag: 'Default for agents', usedFor: 'The three agents and the Owner View dashboard', pipeline: 'We run the pipeline and hold the AI keys. You upload exports each cycle, or later give a read-only connection.', signs: 'Your named owner signs off every result before it becomes evidence.', you: 'Run a few exports per cycle and review the results.' },
  { name: 'Client-hosted', usedFor: 'Regulated or large organisations', pipeline: 'The pipeline runs inside your own cloud, under your own keys. We deploy and support it.', signs: 'Your named owner signs off, as in every model.', you: 'Security review, cloud setup and access approvals.' },
];

const JSONLD = breadcrumb('How we work', '/how-we-work');

export function HowWeWorkPage() {
  usePageMeta(
    'How we work: one review cycle | ARCReady',
    'Seven steps from your systems to your auditor. Agents do the mechanics, a named person makes the judgement. Three delivery models and three rules.',
    { path: '/how-we-work', jsonLd: JSONLD, image: '/assets/img/how-review-cycle-1600x900.png', imageAlt: 'A ring of seven steps in one review cycle, with the owner sign-off step highlighted in gold and a gold seal at the centre.' }
  );

  return (
    <div className="pg">
      <PageHero
        kicker="How we work"
        title="Agents do the mechanics. A named person makes the judgement."
        lead="We take on the pulling, reconciling, packaging and chasing that make a manual review impossible. The decision stays with a named owner at your organisation, because that is where accountability sits."
        image={{ src: 'how-hero-team-review-1920x1080.webp', mobile: 'how-hero-team-review-1080x1350.webp', alt: 'Two colleagues review printed schedules together at a long table with the Johannesburg skyline behind them.' }}
      >
        <BookCallButton />
      </PageHero>

      <section className="pg-section pg-section--dark" aria-labelledby="cycle-h">
        <div className="container">
          <p className="pg-kicker">One review cycle</p>
          <h2 className="pg-h2" id="cycle-h">Seven steps, one gold gate</h2>
          <p className="pg-lead">Nothing reaches your evidence pack or your auditor until your owner has signed it off.</p>
          <Pipeline />
        </div>
      </section>

      <section className="pg-section pg-section--white" aria-labelledby="models-h">
        <div className="container">
          <p className="pg-kicker">Delivery models</p>
          <h2 className="pg-h2" id="models-h">Three ways to deliver. The owner is always yours.</h2>
          <div className="pg-media" style={{ margin: 'var(--arc-s5) 0' }}>
            <Picture src="how-delivery-models-1600x900.webp" alt="Three delivery models side by side. In each one the named owner stays inside the client boundary while the pipeline runs with ARCReady or with the client." />
          </div>
          <div className="pg-grid pg-grid-3">
            {MODELS.map((m) => (
              <article className="pg-card pg-req" key={m.name}>
                {m.tag && <p className="pg-tool-line">{m.tag}</p>}
                <h3 className="pg-h3">{m.name}</h3>
                <h4>Used for</h4><p>{m.usedFor}</p>
                <h4>Who runs the pipeline</h4><p>{m.pipeline}</p>
                <h4>Who signs off</h4><p>{m.signs}</p>
                <h4>Your effort</h4><p>{m.you}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--dark" aria-labelledby="rules-h">
        <div className="container">
          <p className="pg-kicker">In every proposal</p>
          <h2 className="pg-h2" id="rules-h">Three rules</h2>
          <ol className="rules-list" style={{ marginTop: 'var(--arc-s6)' }}>
            {rules.map((r) => (
              <li key={r.title}><div><strong>{r.title}</strong><span>{r.body}</span></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pg-section pg-section--tint" aria-labelledby="auditor-h">
        <div className="container pg-split">
          <div className="pg-media">
            <Picture src="how-evidence-pack-1600x900.webp" alt="A closed navy leather folder with a small gold check-mark seal on its flap, resting on a dark desk beside two blank cards." />
          </div>
          <div>
            <p className="pg-kicker">What the auditor receives</p>
            <h2 className="pg-h2" id="auditor-h">Signed evidence, filed by control and period</h2>
            <ul className="checklist">
              <li>The review pack each owner signed, with their decisions and comments.</li>
              <li>Extraction screenshots and timestamps that prove each listing was complete.</li>
              <li>The exception log and how each exception was resolved.</li>
              <li>A log of every agent step, so the trail itself can be audited.</li>
            </ul>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
