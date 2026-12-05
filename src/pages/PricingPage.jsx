import { Link } from 'react-router-dom';
import { PageHero, CTABand, CheckIcon, BookCallButton } from '../components/ui';
import { usePageMeta } from '../lib/helpers';
import { packages, comparisonRows, pricingFaq, serviceGroups } from '../content/site';

function Cell({ v }) {
  if (v === true) return <span aria-label="Included"><CheckIcon /></span>;
  if (v === false) return <span aria-label="Not included" style={{ color: 'var(--ink-light)' }}>Not included</span>;
  return <span>{v}</span>;
}

export function PricingPage() {
  usePageMeta(
    'Services and pricing | ARCReady',
    'Every ARCReady service and package with fixed prices: Diagnose R42,000, Operate Access R120,000 + R9,500 a month, Operate All R220,000 + R18,500 a month. Excl. VAT.'
  );

  return (
    <div className="pg">
      <PageHero
        kicker="Services and pricing"
        title="Quoted 8 to 12 months for a GRC platform? We start operating the review in weeks."
        lead="Three packages with fixed prices, then every service on its own with the problem it solves. Small finds the root cause. Medium runs your access review. Large runs all three agents and the annual evidence cycle. All prices exclude VAT."
      >
        <a href="#packages" className="pg-btn pg-btn--gold">Packages</a>
        <a href="#services" className="pg-btn pg-btn--ghost">Every service</a>
      </PageHero>

      <section className="pg-section pg-section--tint" id="packages">
        <div className="container">
          <h2 className="pg-h2">Packages</h2>
          <div className="pg-grid pg-grid-3" style={{ alignItems: 'stretch', marginTop: 24 }}>
            {packages.map((p) => (
              <article key={p.id} className={`pg-price-card${p.featured ? ' pg-price-card--featured' : ''}`}>
                {p.featured && <span className="pg-badge">Most common starting point after diagnosis</span>}
                <div className="pg-price-tier">{p.tier}</div>
                <h3 className="pg-price-name">{p.name}</h3>
                <div className="pg-price-amount">{p.setupFee}</div>
                <div className="pg-price-sub">{p.monthly ? `setup, then ${p.monthly}` : 'fixed fee, once-off'}</div>
                <div className="pg-note">{p.duration}</div>
                <p className="pg-price-for"><strong>For you if:</strong> {p.forWho}</p>
                <ul className="pg-list">
                  {p.includes.map((i) => (
                    <li key={i}><CheckIcon />{i}</li>
                  ))}
                </ul>
                <p className="pg-note" style={{ marginBottom: 8 }}><strong>Outcome:</strong> {p.outcome}</p>
                {p.variable && <p className="pg-note" style={{ marginBottom: 8 }}>Plus a variable fee of 15% of setup, only if agreed targets are met at your next audit.</p>}
                <p className="pg-note" style={{ marginBottom: 20 }}>{p.upgrade}</p>
                <BookCallButton variant={p.featured ? 'navy' : 'outline'} label={`Discuss ${p.name}`} />
              </article>
            ))}
          </div>
          <p className="pg-note" style={{ marginTop: 20 }}>
            Not sure where you stand? Start with the free <Link to="/health-check" style={{ color: 'var(--royal)', textDecoration: 'underline' }}>ITGC Health Check</Link>.
            Outside South Africa? We quote in USD, GBP or AUD.
          </p>
        </div>
      </section>

      <section className="pg-section pg-section--white">
        <div className="container">
          <h2 className="pg-h2">Packages side by side</h2>
          <div className="pg-table-wrap">
            <table className="pg-table">
              <thead>
                <tr><th scope="col">What you get</th><th scope="col">Small: Diagnose</th><th scope="col">Medium: Operate Access</th><th scope="col">Large: Operate All</th></tr>
              </thead>
              <tbody>
                {comparisonRows.map(([label, s, m, l]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td><Cell v={s} /></td><td><Cell v={m} /></td><td><Cell v={l} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--tint" id="services">
        <div className="container">
          <h2 className="pg-h2">Every service, the problem it solves, and the price</h2>
          <p className="pg-lead">The packages bundle these. You can also buy most of them on their own.</p>
          {serviceGroups.map((g) => (
            <div key={g.group} style={{ marginTop: 36 }}>
              <h3 className="pg-h3" style={{ fontSize: 24 }}>{g.group}</h3>
              <p style={{ color: 'var(--ink-mid)', marginBottom: 16 }}>{g.intro}</p>
              <div className="pg-grid">
                {g.items.map((s) => (
                  <article className="pg-svc" key={s.code}>
                    <div className="pg-svc-code" aria-label={`Code ${s.code}`}>{s.code}</div>
                    <div>
                      <h4 className="pg-h3">{s.name}</h4>
                      <p className="pg-svc-problem">{s.problem}</p>
                      <dl>
                        <dt>You receive</dt><dd>{s.receives}</dd>
                        <dt>Outcome</dt><dd>{s.outcome}</dd>
                        <dt>Price</dt><dd className="pg-svc-price">{s.price}</dd>
                      </dl>
                      {s.href && (
                        <div style={{ marginTop: 14 }}>
                          <Link to={s.href} className="pg-btn pg-btn--navy">Start the free Health Check</Link>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <p style={{ marginTop: 28 }}>
            <Link to="/agents" className="pg-btn pg-btn--outline">How the agents work and how we secure your data</Link>
          </p>
        </div>
      </section>

      <section className="pg-section pg-section--white">
        <div className="container pg-grid pg-grid-2" style={{ gap: 48 }}>
          <div>
            <h2 className="pg-h2">How the variable fee works</h2>
            <p>Part of our fee depends on results your auditor can see, so we only earn it if your audit improves.</p>
            <ol className="pg-list" style={{ marginTop: 20, listStyle: 'decimal', paddingLeft: 22 }}>
              <li style={{ display: 'list-item' }}><strong>At signing</strong> we agree targets, typically in-scope findings closed and not repeated, and your ITGC rating moving up.</li>
              <li style={{ display: 'list-item' }}><strong>After your next audit</strong> we measure against the auditor's management letter, not our own view.</li>
              <li style={{ display: 'list-item' }}><strong>If targets are met</strong> the variable is 15% of the setup fee: R18,000 on Medium, R33,000 on Large.</li>
              <li style={{ display: 'list-item' }}><strong>If not,</strong> there is no variable fee.</li>
            </ol>
            <p className="pg-note">We never agree any fee arrangement with your audit firm. If there is any connection between us and your auditor, we drop the variable fee entirely.</p>
          </div>
          <div className="pg-faq">
            <h2 className="pg-h2">Questions</h2>
            {pricingFaq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
            <div style={{ marginTop: 24 }}>
              <Link to="/what-you-need" className="pg-btn pg-btn--outline">See what you need to provide</Link>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
