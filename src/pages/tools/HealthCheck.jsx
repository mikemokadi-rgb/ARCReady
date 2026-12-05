import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, BookCallButton, CTABand } from '../../components/ui';
import { usePageMeta } from '../../lib/helpers';
import { DOMAINS, HC_QUESTIONS, scoreHealthCheck, emailProblem, buildHealthCheckPdf } from '../../lib/healthCheck';
import { FrameworkRefs } from '../../components/FrameworkRefs';

const RISK_COLOR = { High: '#F2A3A3', Medium: '#E8C77A', Low: '#9FD8B5' };

export function HealthCheck() {
  usePageMeta(
    'Free ITGC Health Check | ARCReady',
    'Twelve questions, about five minutes, no sign-up. Score your IT general controls against ISO 27001, NIST CSF, SOC 2, COBIT and COSO, then download your report.'
  );
  const [answers, setAnswers] = useState({});
  const [form, setForm] = useState({ email: '', name: '', company: '', consent: false });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');

  const count = Object.keys(answers).length;
  const done = count === HC_QUESTIONS.length;
  const result = done ? scoreHealthCheck(answers) : null;

  const pick = (id, idx) => setAnswers((a) => ({ ...a, [id]: idx }));

  async function download(e) {
    e.preventDefault();
    const problem = emailProblem(form.email);
    if (problem) { setError(problem); return; }
    if (!form.consent) { setError('Please confirm we may contact you about your result.'); return; }
    setError('');
    setStatus('working');
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim() || form.email.trim(),
          company: form.company.trim() || form.email.split('@')[1],
          email: form.email.trim(),
          industry: 'Not asked',
          size: 'Not asked',
          frameworks: ['ITGC Health Check'],
          answers,
          report: { pct: result.pct, band: result.band, domains: result.domains.map(({ name, pct, risk }) => ({ name, pct, risk })), next: result.next.pkg },
        }),
      });
    } catch {
      // The report still downloads if lead capture is unavailable.
    }
    try {
      const { jsPDF } = await import('jspdf');
      const doc = buildHealthCheckPdf(jsPDF, { answers, result, name: form.name.trim(), company: form.company.trim() });
      doc.save('ARCReady ITGC Health Check report.pdf');
      setStatus('done');
    } catch {
      setStatus('idle');
      setError('The report could not be generated. Please try again or email hello@arcready.co.za.');
    }
  }

  return (
    <div className="pg">
      <PageHero
        kicker="Free ITGC Health Check"
        title="Where would your auditor find gaps?"
        lead="Twelve questions across the four IT general controls (ITGC) domains, about five minutes. No sign-up. Your score appears at the end, and you can download the full report with your business email."
      />

      <section className="pg-section pg-section--tint">
        <div className="container" style={{ maxWidth: '54rem' }}>
          <div className="hc-progress" role="status" aria-live="polite">
            <div className="hc-progress-bar"><span style={{ width: `${(count / HC_QUESTIONS.length) * 100}%` }} /></div>
            <span>{count} of {HC_QUESTIONS.length} answered</span>
          </div>

          {DOMAINS.map((d) => (
            <div key={d.id} style={{ marginTop: 'var(--arc-s6)' }}>
              <h2 className="pg-h3" style={{ }}>{d.name}</h2>
              <div className="pg-form" style={{ marginTop: 'var(--arc-s3)' }}>
                {HC_QUESTIONS.filter((q) => q.domain === d.id).map((q) => (
                  <fieldset className="pg-q" key={q.id}>
                    <legend>{q.id}. {q.text}</legend>
                    <div className="hc-options">
                      {q.options.map((o, i) => (
                        <label key={o.label} className={answers[q.id] === i ? 'is-picked' : ''}>
                          <input type="radio" name={`hc${q.id}`} checked={answers[q.id] === i} onChange={() => pick(q.id, i)} />
                          <span>{o.label}</span>
                        </label>
                      ))}
                    </div>
                    <FrameworkRefs refs={q.refs} />
                  </fieldset>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pg-section pg-section--white" id="result">
        <div className="container" style={{ maxWidth: '54rem' }}>
          {!result ? (
            <div className="pg-card">
              <h2 className="pg-h3">Your result appears here</h2>
              <p>Answer all twelve questions to see your score. {HC_QUESTIONS.length - count} to go.</p>
            </div>
          ) : (
            <>
              <div className="pg-result">
                <h2 className="pg-h3">Your ITGC Health Check score</h2>
                <div className="pg-result-big">{result.pct}% · {result.band}</div>
                <dl>
                  {result.domains.map((d) => (
                    <div key={d.id} style={{ display: 'contents' }}>
                      <dt>{d.name}</dt>
                      <dd><span style={{ color: RISK_COLOR[d.risk] }}>{d.risk} risk</span> · {d.pct}%</dd>
                    </div>
                  ))}
                </dl>
                <p><strong>Recommended next step: {result.next.pkg}.</strong> {result.next.why}</p>
                {result.gaps.length > 0 && (
                  <>
                    <p style={{ marginTop: 'var(--arc-s4)', fontWeight: 700 }}>Your biggest gaps:</p>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--arc-s3)', marginTop: 'var(--arc-s2)' }}>
                      {result.gaps.slice(0, 4).map((g) => (
                        <li key={g.q.id}>{g.q.text} <em>({g.opt.score === 0 ? 'absent' : 'partial'})</em><FrameworkRefs refs={g.q.refs} compact /></li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              <div className="pg-card" style={{ marginTop: 'var(--arc-s5)' }}>
                <h2 className="pg-h3">Download your full report</h2>
                <p>A PDF with your score, every answer, its rating, and the ISO 27001, NIST CSF, SOC 2, COBIT and COSO references for each question.</p>
                {status === 'done' ? (
                  <p style={{ marginTop: 'var(--arc-s3)', fontWeight: 700, color: 'var(--arc-navy)' }}>Your report has downloaded. Check your downloads folder.</p>
                ) : (
                  <form className="pg-form" style={{ marginTop: 'var(--arc-s4)' }} onSubmit={download} noValidate>
                    <div className="pg-field">
                      <label htmlFor="hc-email">Business email (required)</label>
                      <input id="hc-email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!error} aria-describedby="hc-error" />
                    </div>
                    <div className="pg-grid pg-grid-2">
                      <div className="pg-field">
                        <label htmlFor="hc-name">Name (optional)</label>
                        <input id="hc-name" type="text" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                      </div>
                      <div className="pg-field">
                        <label htmlFor="hc-company">Company (optional)</label>
                        <input id="hc-company" type="text" autoComplete="organization" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                      </div>
                    </div>
                    <label className="pg-check" style={{ }}>
                      <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} />
                      <span>ARCReady may email me about this result. My details will not be shared with anyone else.</span>
                    </label>
                    {error && <p id="hc-error" role="alert" style={{ color: 'var(--arc-danger)', fontWeight: 700 }}>{error}</p>}
                    <button type="submit" className="pg-btn pg-btn--navy" disabled={status === 'working'}>
                      {status === 'working' ? 'Preparing your report...' : 'Download my report (PDF)'}
                    </button>
                  </form>
                )}
                <div className="pg-hero-actions" style={{ marginTop: 'var(--arc-s5)' }}>
                  <BookCallButton variant="outline" label="Discuss your result" />
                  <Link to="/services-and-pricing" className="pg-btn pg-btn--outline">See services and pricing</Link>
                </div>
              </div>
            </>
          )}
          <p className="pg-note" style={{ marginTop: 'var(--arc-s5)' }}>
            This self-assessment rests on your answers alone and is not an audit opinion. Framework references are ARCReady's indicative mapping.
          </p>
        </div>
      </section>
      <CTABand />
    </div>
  );
}
