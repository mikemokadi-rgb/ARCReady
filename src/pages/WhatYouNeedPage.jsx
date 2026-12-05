import { Link } from 'react-router-dom';
import { PageHero, CTABand } from '../components/ui';
import { Picture, LoopMedia } from '../components/media';
import { usePageMeta } from '../lib/helpers';
import { requirements, INFORMATION_OFFICER, CLIENT_DATA_RETENTION, CONTACT_EMAIL } from '../content/site';

const GLOSSARY = [
  ['ITGC: IT general controls', 'The controls over access, change and IT operations that auditors rely on.'],
  ['SoD: segregation of duties', 'Making sure no one person can both make and approve a sensitive change.'],
  ['IPE: information produced by the entity', 'System reports your auditor relies on. Each needs a timestamp and proof it is complete.'],
  ['PBC: Prepared by Client', 'The list of documents and reports your auditor asks you to prepare.'],
  ['JML: joiner, mover, leaver', 'The process that gives, changes and removes access as people start, move or leave.'],
];

export function WhatYouNeedPage() {
  usePageMeta(
    'What you need to provide | ARCReady',
    'The documents, data, people and time each ARCReady package needs from you, in order, and how we handle your data under POPIA.',
    { path: '/what-you-need-to-provide' }
  );

  return (
    <div className="pg">
      <PageHero
        kicker="What you need to provide"
        title="What to hand over, and in what order"
        lead="No surprises. Here are the documents, data, people and time each package needs from you. You never need to buy software or AI licences."
        image={{ src: 'need-hero-handover-box-1920x1080.webp', mobile: 'need-hero-handover-box-1080x1350.webp', alt: 'An open navy archive box with a brass latch, a few blank sheets and a small brass key on a dark walnut table.' }}
      >
        <a href="#packages" className="pg-btn pg-btn--gold">See the checklists</a>
      </PageHero>

      <section className="pg-section pg-section--white" id="packages" aria-labelledby="lists-h">
        <div className="container">
          <h2 className="pg-h2" id="lists-h">Your checklist for each package</h2>
          <p className="pg-lead">Terms such as segregation of duties (SoD) and information produced by the entity (IPE) are explained in the glossary below.</p>
          <div className="pg-grid pg-grid-3">
            {requirements.map((r) => (
              <article className="pg-card pg-req" key={r.pkg}>
                <h3 className="pg-h3">{r.pkg}</h3>
                <h4>Documents</h4><ul>{r.documents.map((i) => <li key={i}>{i}</li>)}</ul>
                <h4>Data</h4><ul>{r.data.map((i) => <li key={i}>{i}</li>)}</ul>
                <h4>People and time</h4><ul>{r.people.map((i) => <li key={i}>{i}</li>)}</ul>
                <h4>What we bring</h4><ul>{r.expertise.map((i) => <li key={i}>{i}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--tint" aria-labelledby="minimum-h">
        <div className="container pg-split">
          <div>
            <p className="pg-kicker">Your data</p>
            <h2 className="pg-h2" id="minimum-h">We collect the minimum, and we delete it</h2>
            <p>An access review needs usernames, roles, last logon and termination dates from each layer: application, database, operating system and directory. We never ask for salaries or ID numbers.</p>
            <ul className="checklist" style={{ marginTop: 'var(--arc-s4)' }}>
              <li>A POPIA data processing addendum is signed before any data moves.</li>
              <li>Client data is deleted after {CLIENT_DATA_RETENTION} by default.</li>
              <li>Every agent step is logged, so the trail can be audited.</li>
              <li>Regulated clients can keep everything inside their own cloud.</li>
            </ul>
          </div>
          <div className="pg-media">
            <LoopMedia name="need-secure-intake-loop" poster="need-secure-intake-loop-poster-1920x1080.jpg" posterAlt="A large cloud of data squeezes through a gold gate. A few items pass through and later fade away." />
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--white" aria-labelledby="glossary-h">
        <div className="container">
          <p className="pg-kicker">Plain-English glossary</p>
          <h2 className="pg-h2" id="glossary-h">Five terms you will see</h2>
          <div className="pg-split" style={{ marginTop: 'var(--arc-s5)', alignItems: 'start' }}>
            <dl className="glossary" style={{ gridTemplateColumns: '1fr' }}>
              {GLOSSARY.map(([t, d]) => (
                <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </dl>
            <div className="pg-media">
              <Picture src="need-glossary-constellation-1600x900.webp" alt="Five linked boxes with one gold box at the centre, standing for the plain-English glossary terms." />
            </div>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--tint" aria-labelledby="popia-h">
        <div className="container">
          <p className="pg-kicker">POPIA</p>
          <h2 className="pg-h2" id="popia-h">Your personal information</h2>
          <p>We handle personal information under the Protection of Personal Information Act (POPIA). Our Information Officer is {INFORMATION_OFFICER}. To see, correct or delete what we hold about you, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          <div className="actions" style={{ marginTop: 'var(--arc-s5)' }}>
            <Link to="/privacy" className="pg-btn pg-btn--outline">Read the privacy notice</Link>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
