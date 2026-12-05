import { Link } from 'react-router-dom';
import { PageHero, CTABand } from '../components/ui';
import { usePageMeta } from '../lib/helpers';
import { serviceGroups } from '../content/site';

export function ServicesPage() {
  usePageMeta(
    'Services | ARCReady',
    'Every ARCReady service, the problem it solves, what you receive and what it costs. From a free ITGC Health Check to operated access reviews.'
  );

  return (
    <div className="pg">
      <PageHero
        kicker="Service inventory"
        title="Every service, the problem it solves, and the price."
        lead="Start with the free Health Check or the diagnostic. The core services operate your controls between audits. Add-ons handle specific pressures. All prices exclude VAT."
      >
        <Link to="/pricing" className="pg-btn pg-btn--gold">See the packages</Link>
      </PageHero>

      {serviceGroups.map((g, gi) => (
        <section key={g.group} className={`pg-section ${gi % 2 === 0 ? 'pg-section--tint' : 'pg-section--white'}`}>
          <div className="container">
            <h2 className="pg-h2">{g.group}</h2>
            <p className="pg-lead">{g.intro}</p>
            <div className="pg-grid">
              {g.items.map((s) => (
                <article className="pg-svc" key={s.code}>
                  <div className="pg-svc-code" aria-label={`Code ${s.code}`}>{s.code}</div>
                  <div>
                    <h3 className="pg-h3">{s.name}</h3>
                    <p className="pg-svc-problem">{s.problem}</p>
                    <dl>
                      <dt>You receive</dt><dd>{s.receives}</dd>
                      <dt>Outcome</dt><dd>{s.outcome}</dd>
                      <dt>Price</dt><dd className="pg-svc-price">{s.price}</dd>
                    </dl>
                    {s.href && (
                      <div style={{ marginTop: 14 }}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="pg-btn pg-btn--navy">Start the free Health Check</a>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CTABand />
    </div>
  );
}
