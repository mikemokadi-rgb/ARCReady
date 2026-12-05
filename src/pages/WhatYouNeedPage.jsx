import { Link } from 'react-router-dom';
import { PageHero, CTABand } from '../components/ui';
import { usePageMeta } from '../lib/helpers';
import { requirements } from '../content/site';

function Block({ title, items }) {
  return (
    <>
      <h4>{title}</h4>
      <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </>
  );
}

export function WhatYouNeedPage() {
  usePageMeta(
    'What you need to provide | ARCReady',
    'Exactly which documents, data, people and time each ARCReady package needs from you, and how we handle your data under POPIA.'
  );

  return (
    <div className="pg">
      <PageHero
        kicker="What you need to provide"
        title="No surprises. Here is exactly what each package needs from you."
        lead="The documents, data, people and time your team commits, and the expertise we bring in return. You never need to buy software or AI licences."
      />

      <section className="pg-section pg-section--tint">
        <div className="container pg-grid pg-grid-3" style={{ alignItems: 'stretch' }}>
          {requirements.map((r) => (
            <article className="pg-card pg-req" key={r.pkg}>
              <h2 className="pg-h3" style={{ fontSize: 22 }}>{r.pkg}</h2>
              <Block title="Documents" items={r.documents} />
              <Block title="Data" items={r.data} />
              <Block title="People and time" items={r.people} />
              <Block title="What we bring" items={r.expertise} />
            </article>
          ))}
        </div>
      </section>

      <section className="pg-section pg-section--white">
        <div className="container pg-grid pg-grid-2" style={{ gap: 48 }}>
          <div>
            <div className="pg-kicker">Your data</div>
            <h2 className="pg-h2">We collect the minimum, and we delete it.</h2>
            <p>
              An access review needs usernames, roles, last logon and termination dates from each layer
              (application, database, operating system, directory). We never ask for salaries or ID numbers.
            </p>
            <ul className="pg-list" style={{ marginTop: 20 }}>
              <li>A POPIA data processing addendum is signed before any data moves.</li>
              <li>Client data is deleted after 90 days by default.</li>
              <li>Every agent step is logged, so the trail itself can be audited.</li>
              <li>Regulated clients can keep everything inside their own cloud.</li>
            </ul>
          </div>
          <div>
            <div className="pg-kicker">Plain-English glossary</div>
            <h2 className="pg-h2">Terms you will see</h2>
            <dl className="pg-faq">
              {[
                ['ITGC', 'IT general controls: the controls over access, change and IT operations that auditors rely on.'],
                ['SoD', 'Segregation of duties: making sure no one person can both make and approve a sensitive change.'],
                ['IPE', 'Information produced by the entity: system reports your auditor relies on. They need a timestamp and proof they are complete.'],
                ['PBC', 'Prepared by Client: the list of documents and reports your auditor asks you to prepare.'],
                ['JML', 'Joiner, mover, leaver: the process that gives, changes and removes access as people start, move or leave.'],
              ].map(([t, d]) => (
                <div key={t} style={{ padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                  <dt style={{ fontWeight: 700, color: 'var(--royal)' }}>{t}</dt>
                  <dd style={{ color: 'var(--ink-mid)', fontSize: 16 }}>{d}</dd>
                </div>
              ))}
            </dl>
            <div style={{ marginTop: 24 }}>
              <Link to="/how-we-work" className="pg-btn pg-btn--outline">How we deliver</Link>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
