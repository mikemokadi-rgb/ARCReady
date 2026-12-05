import { Link } from 'react-router-dom';
import { PageHero, CTABand, CheckIcon, DashIcon, BookCallButton } from '../components/ui';
import { Picture, LoopMedia } from '../components/media';
import { usePageMeta } from '../lib/helpers';
import { packages, comparisonRows, pricingFaq, serviceGroups } from '../content/site';

const COLS = ['Small: Diagnose', 'Medium: Operate Access', 'Large: Operate All'];

function Cell({ v }) {
  if (v === true) return <CheckIcon />;
  if (v === false) return <DashIcon />;
  return <span className="num">{v}</span>;
}

const offer = (name, setup, monthly) => ({
  '@type': 'Service',
  name,
  provider: { '@type': 'ProfessionalService', name: 'ARCReady', url: 'https://arcready.co.za' },
  areaServed: { '@type': 'Country', name: 'South Africa' },
  offers: {
    '@type': 'Offer',
    priceCurrency: 'ZAR',
    price: setup,
    priceSpecification: [
      { '@type': 'UnitPriceSpecification', name: 'Setup fee, excluding VAT', price: setup, priceCurrency: 'ZAR' },
      ...(monthly ? [{ '@type': 'UnitPriceSpecification', name: 'Monthly fee, excluding VAT', price: monthly, priceCurrency: 'ZAR', unitCode: 'MON' }] : []),
    ],
  },
});

const JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'ARCReady packages',
  itemListElement: [
    { '@type': 'ListItem', position: 1, item: offer('Diagnose', 42000) },
    { '@type': 'ListItem', position: 2, item: offer('Operate Access', 120000, 9500) },
    { '@type': 'ListItem', position: 3, item: offer('Operate All', 220000, 18500) },
  ],
};

export function ServicesPricingPage() {
  usePageMeta(
    'Services and pricing | ARCReady',
    'Fixed prices for IT audit readiness: Diagnose R42,000; Operate Access R120,000 plus R9,500 a month; Operate All R220,000 plus R18,500 a month. Excl. VAT.',
    { path: '/services-and-pricing', jsonLd: JSONLD }
  );

  return (
    <div className="pg">
      <PageHero
        kicker="Services and pricing"
        title="Fixed prices. Operating in weeks, not months."
        lead="Three packages for IT general controls (ITGC) readiness, then every service on its own with the problem it solves. All prices exclude VAT."
        stage={<Picture src="services-hero-tiers-1920x1080.webp" mobile="services-hero-tiers-1080x1350.webp" alt="Three navy glass blocks of rising height with gold edges, one for each ARCReady package." width={1920} height={1080} eager />}
      >
        <a href="#packages" className="pg-btn pg-btn--gold">See the packages</a>
        <a href="#services" className="text-link">Every service</a>
      </PageHero>

      <section className="pg-section pg-section--white" id="packages" aria-labelledby="packages-h">
        <div className="container">
          <p className="pg-kicker">Packages</p>
          <h2 className="pg-h2" id="packages-h">Start small, grow when it works</h2>
          <div className="pg-grid pg-grid-3" style={{ marginTop: 'var(--arc-s5)' }}>
            {packages.map((p) => (
              <article key={p.id} className={`pg-price-card${p.featured ? ' pg-price-card--featured' : ''}`}>
                {p.featured && <span className="pg-badge">Recommended</span>}
                <p className="pg-price-tier">{p.tier}</p>
                <h3 className="pg-price-name">{p.name}</h3>
                <p className="pg-price-amount">{p.setupFee}</p>
                <p className="pg-price-sub">{p.monthly ? `Setup, then ${p.monthly}` : 'Fixed fee, once-off'}</p>
                <p className="pg-note">{p.duration}</p>
                <p className="pg-price-for"><strong>For you if:</strong> {p.forWho}</p>
                <ul className="pg-list">
                  {p.includes.map((i) => <li key={i}><CheckIcon />{i}</li>)}
                </ul>
                {p.variable && <p className="pg-note" style={{ marginBottom: 'var(--arc-s4)' }}>Plus a variable fee of 15% of setup, if agreed targets are met at your next audit.</p>}
                <BookCallButton variant={p.featured ? 'navy' : 'outline'} label={`Discuss ${p.name}`} />
              </article>
            ))}
          </div>
          <p className="pg-note" style={{ marginTop: 'var(--arc-s5)' }}>
            Not sure where you stand? Start with the free <Link to="/free-tools/itgc-health-check">ITGC Health Check</Link>. Outside South Africa? We quote in USD, GBP or AUD.
          </p>
        </div>
      </section>

      <section className="pg-section pg-section--tint" aria-labelledby="compare-h">
        <div className="container">
          <h2 className="pg-h2" id="compare-h">Packages side by side</h2>
          <div className="pg-table-wrap" style={{ marginTop: 'var(--arc-s5)' }}>
            <table className="pg-table">
              <caption>What each package includes. Operate Access is the recommended package.</caption>
              <thead>
                <tr>
                  <th scope="col">What you get</th>
                  {COLS.map((c, i) => <th key={c} scope="col" className={i === 1 ? 'is-featured' : undefined}>{c}{i === 1 && ' (recommended)'}</th>)}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map(([label, ...vals]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {vals.map((v, i) => <td key={COLS[i]} data-label={COLS[i]}><Cell v={v} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--dark" aria-labelledby="weeks-h">
        <div className="container pg-split">
          <div>
            <p className="pg-kicker">Why not a platform</p>
            <h2 className="pg-h2" id="weeks-h">Quoted 8 to 12 months for a GRC platform? We start operating the review in weeks.</h2>
            <p>A governance, risk and compliance (GRC) platform needs licensing and configuration before the first review runs. We run the review now, and the operating model we build moves into any platform you buy later.</p>
          </div>
          <div className="pg-media">
            <LoopMedia name="services-review-matrix-loop" poster="services-review-matrix-loop-poster-1920x1080.jpg" posterAlt="An access review table with a gold scan line. Most rows pass and two are flagged in gold for an owner to decide." />
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--white" aria-labelledby="every-h">
        <div className="container">
          <p className="pg-kicker">In every package</p>
          <h2 className="pg-h2" id="every-h">Three things you always get</h2>
          <div className="pg-grid pg-grid-3" style={{ marginTop: 'var(--arc-s5)' }}>
            <div className="pg-card"><h3 className="pg-h3">A named owner for every decision</h3><p>Agents do the mechanics, a named person makes the judgement. That person sits in your organisation.</p></div>
            <div className="pg-card"><h3 className="pg-h3">An evidence pack your auditor can test</h3><p>Signed results, extraction screenshots and timestamps, filed by control and period.</p></div>
            <div className="pg-card"><h3 className="pg-h3">Nine data commitments</h3><p>We collect the minimum, and we delete it. <Link to="/agents-and-security">Read the nine commitments</Link>.</p></div>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--tint" id="services" aria-labelledby="services-h">
        <div className="container">
          <p className="pg-kicker">Service inventory</p>
          <h2 className="pg-h2" id="services-h">Every service, the problem it solves, and the price</h2>
          <p className="pg-lead">The packages bundle these. You can buy most of them on their own.</p>
          {serviceGroups.map((g) => (
            <div key={g.group} style={{ marginTop: 'var(--arc-s7)' }}>
              <h3 className="pg-h3">{g.group}</h3>
              <p style={{ color: 'var(--arc-text-muted)', marginBottom: 'var(--arc-s4)' }}>{g.intro}</p>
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
                      {s.href && <div className="actions" style={{ marginTop: 'var(--arc-s4)' }}><Link to={s.href} className="pg-btn pg-btn--navy">Run the free check</Link></div>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pg-section pg-section--white" aria-labelledby="fee-h">
        <div className="container pg-split" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="pg-h2" id="fee-h">How the variable fee works</h2>
            <p>Part of our fee depends on results your auditor can see.</p>
            <ol className="checklist" style={{ marginTop: 'var(--arc-s4)' }}>
              <li><strong>At signing</strong> we agree targets, for example in-scope findings closed and not repeated, and your ITGC rating moving up.</li>
              <li><strong>After your next audit</strong> we measure against the auditor's management letter, not our own view.</li>
              <li><strong>If targets are met</strong> the variable is 15% of the setup fee: R18,000 on Operate Access, R33,000 on Operate All.</li>
              <li><strong>If not,</strong> there is no variable fee.</li>
            </ol>
            <p className="pg-note" style={{ marginTop: 'var(--arc-s4)' }}>We never agree any fee arrangement with your audit firm. If there is any connection between us and your auditor, we drop the variable fee.</p>
          </div>
          <div className="pg-faq">
            <h2 className="pg-h2">Questions</h2>
            {pricingFaq.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
            <div className="actions" style={{ marginTop: 'var(--arc-s5)' }}>
              <Link to="/what-you-need-to-provide" className="pg-btn pg-btn--outline">What you need to provide</Link>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
