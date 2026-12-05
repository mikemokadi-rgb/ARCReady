import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, BookCallButton, CTABand } from '../../components/ui';
import { usePageMeta } from '../../lib/helpers';
import { calcAccessReview } from '../../lib/scoring';
import { REFS } from '../../content/frameworks';
import { FrameworkRefs, FrameworkRefTable } from '../../components/FrameworkRefs';

const MEDIUM_YEAR_ONE = 120000 + 12 * 9500;

const FIELDS = [
  { key: 'apps', label: 'Applications in scope', help: 'Systems your auditor tests, for example ERP, payroll, banking.', min: 1, step: 1 },
  { key: 'users', label: 'Average users per application', help: 'Active accounts on a typical in-scope system.', min: 1, step: 1 },
  { key: 'layers', label: 'Layers reviewed per application', help: 'Application, database, operating system, directory: 1 to 4.', min: 1, max: 4, step: 1 },
  { key: 'reviews', label: 'Reviews per year', help: 'Quarterly is 4, half-yearly is 2.', min: 1, max: 12, step: 1 },
  { key: 'minutes', label: 'Owner minutes per user, per review', help: 'Time for a business owner to check one user’s access.', min: 0, step: 0.5 },
  { key: 'prep', label: 'Preparation hours per application, per layer, per review', help: 'Extracting listings, reconciling to HR, building review packs, chasing sign-off.', min: 0, step: 0.5 },
  { key: 'rate', label: 'Internal cost per hour (R)', help: 'Blended cost of the IT and business staff involved.', min: 0, step: 50 },
];

const fmtR = (n) => 'R' + Math.round(n).toLocaleString('en-ZA');
const fmtH = (n) => Math.round(n).toLocaleString('en-ZA');

export function AccessReviewCalculator() {
  usePageMeta(
    'Access Review Effort Calculator | ARCReady',
    'Work out what a manual user access review costs you each year, and compare it with an operated review from ARCReady.'
  );
  const [v, setV] = useState({ apps: 5, users: 150, layers: 3, reviews: 4, minutes: 2, prep: 3, rate: 650 });
  const r = calcAccessReview(v);

  const set = (k) => (e) => {
    const n = Number(e.target.value);
    setV((old) => ({ ...old, [k]: Number.isFinite(n) && n >= 0 ? n : 0 }));
  };

  return (
    <div className="pg">
      <PageHero
        kicker="Free tool: User Access Review"
        title="What does your manual access review cost?"
        lead="Change the numbers to match your organisation. The defaults are an example, not a benchmark. Nothing you type leaves this page."
      />
      <section className="pg-section pg-section--tint">
        <div className="container pg-grid pg-grid-2" style={{ gap: 'var(--arc-s7)', alignItems: 'start' }}>
          <form className="pg-form" onSubmit={(e) => e.preventDefault()}>
            {FIELDS.map((f) => (
              <div className="pg-field" key={f.key}>
                <label htmlFor={f.key}>{f.label}</label>
                <input id={f.key} type="number" inputMode="decimal" min={f.min} max={f.max} step={f.step} value={v[f.key]} onChange={set(f.key)} />
                <small>{f.help}</small>
              </div>
            ))}
          </form>
          <div className="pg-result" aria-live="polite">
            <h2 className="pg-h3">Your manual review, per year</h2>
            <div className="pg-result-big">{fmtR(r.totalCost)}</div>
            <p>{fmtH(r.totalHours)} hours of staff time</p>
            <dl>
              <dt>Owner review time</dt><dd>{fmtH(r.reviewHours)} hours</dd>
              <dt>Preparation and chasing</dt><dd>{fmtH(r.prepHours)} hours</dd>
              <dt>ARCReady Medium, year one</dt><dd>{fmtR(MEDIUM_YEAR_ONE)}</dd>
            </dl>
            <p>
              Medium is R120,000 to set up plus R9,500 a month, excl. VAT. Our agent removes the preparation and chasing.
              Your owners still make the access decisions, because that is where accountability sits.
            </p>
            <p style={{ marginTop: 'var(--arc-s3)' }}>
              The other comparison: a governance, risk and compliance (GRC) platform is often quoted at 8 to 12 months of licensing and configuration before the first review runs.
              We start operating the review within weeks.
            </p>
            <div className="pg-hero-actions" style={{ marginTop: 'var(--arc-s5)' }}>
              <BookCallButton label="Discuss your result" />
              <Link to="/services-and-pricing" className="pg-btn pg-btn--ghost">See pricing</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="pg-section pg-section--white">
        <div className="container">
          <h2 className="pg-h2">Which controls a periodic access review satisfies</h2>
          <p className="pg-lead">A signed, evidenced access review is the control behind these requirements. Without it, expect findings against all of them at once.</p>
          <FrameworkRefs refs={REFS.accessReview} />
          <div style={{ marginTop: 'var(--arc-s5)' }}>
            <FrameworkRefTable refsList={[REFS.accessReview, REFS.leavers, REFS.privileged]} />
          </div>
        </div>
      </section>
      <CTABand />
    </div>
  );
}
