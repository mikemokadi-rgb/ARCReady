import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { ContactSection } from '../components/ContactSection';
import { AlertIcon, BookCallButton } from '../components/ui';
import { usePageMeta } from '../lib/helpers';
import { symptoms, rules, tools, HEALTH_CHECK_URL } from '../content/site';

export function HomePage() {
  useReveal();
  usePageMeta(
    'ARCReady | Certified, not operated? We run the controls between audits',
    'Repeat audit findings, unreviewed user access, leavers still active. ARCReady operates the review layer now, without a GRC platform. Fixed prices, from R42,000.'
  );
  const [audience, setAudience] = useState('cfo');

  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    const update = () => {
      const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      if (bar) bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div className="pg">
      {/* HERO */}
      <section className="pg-hero" id="top">
        <div className="container">
          <div className="pg-kicker">ITGC and GRC audit readiness</div>
          <h1 className="pg-h1">Certified.<br />Not operated.</h1>
          <p className="pg-lead">
            Your controls passed the audit. Then nobody ran them, and the same findings came back.
            ARCReady operates the review layer now, without a GRC platform.
          </p>
          <div className="pg-hero-actions">
            <a href={HEALTH_CHECK_URL} target="_blank" rel="noopener noreferrer" className="pg-btn pg-btn--gold">
              Take the free ITGC Health Check
            </a>
            <Link to="/pricing" className="pg-btn pg-btn--ghost">See pricing</Link>
          </div>
        </div>
      </section>

      {/* SYMPTOMS */}
      <section className="pg-section pg-section--tint">
        <div className="container">
          <div className="pg-kicker">Sound familiar?</div>
          <h2 className="pg-h2">If two of these are true, you have the problem we solve.</h2>
          <div className="pg-toggle" role="group" aria-label="Show symptoms for">
            <button type="button" aria-pressed={audience === 'cfo'} onClick={() => setAudience('cfo')}>I'm a CFO</button>
            <button type="button" aria-pressed={audience === 'ciso'} onClick={() => setAudience('ciso')}>I'm a CISO or IT head</button>
          </div>
          <div className="pg-grid pg-grid-2">
            {symptoms.map((s, i) => (
              <div className="pg-symptom" key={i}>
                <AlertIcon />
                <span>{audience === 'cfo' ? s.cfo : s.ciso}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="pg-section pg-section--white">
        <div className="container pg-grid pg-grid-2" style={{ alignItems: 'center', gap: 48 }}>
          <div>
            <div className="pg-kicker">Why the findings keep coming back</div>
            <h2 className="pg-h2">The items get fixed. The review never gets built.</h2>
            <p>
              Access is requested, approved and provisioned properly. What is missing is anyone looking back afterwards:
              a periodic access review, a check on privileged activity, someone reading the output of the leaver script.
            </p>
            <p style={{ marginTop: 16 }}>
              So each year the individual findings are closed, nobody operates the review that would have caught them,
              and the same list returns. In our experience, roughly a third of ITGC findings trace back to that one missing control.
            </p>
          </div>
          <div className="pg-callout">
            <strong>The usual blocker:</strong> "We have no GRC tool, the manual review is enormous, and the platform quote was 8 to 12 months."
            <br /><br />
            <strong>Our answer:</strong> don't wait for a platform. We operate the control now, and the operating model moves into any platform you buy later.
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="pg-section pg-section--tint">
        <div className="container">
          <div className="pg-kicker">What we do</div>
          <h2 className="pg-h2">Three steps. Fixed prices.</h2>
          <div className="pg-grid pg-grid-3 pg-steps" style={{ marginTop: 32 }}>
            <div className="pg-card pg-step">
              <h3 className="pg-h3">Diagnose</h3>
              <p>We find every gap and, more importantly, the root cause behind the repeats. You get a scope priced against your own tooling estimate.</p>
              <div className="pg-step-price">R42,000 · 3 weeks</div>
            </div>
            <div className="pg-card pg-step">
              <h3 className="pg-h3">Operate access</h3>
              <p>We set up who reviews what, then our agent runs your user access review across every layer, chases your owners and keeps the evidence.</p>
              <div className="pg-step-price">R120,000 setup + R9,500 a month</div>
            </div>
            <div className="pg-card pg-step">
              <h3 className="pg-h3">Operate all</h3>
              <p>Add exception triage for silent automation and an issue tracker that stops repeat findings, with a dashboard for your audit committee.</p>
              <div className="pg-step-price">R220,000 setup + R18,500 a month</div>
            </div>
          </div>
          <div className="pg-hero-actions" style={{ marginTop: 32 }}>
            <Link to="/pricing" className="pg-btn pg-btn--navy">Compare packages</Link>
            <Link to="/what-you-need" className="pg-btn pg-btn--outline">What you need to provide</Link>
          </div>
        </div>
      </section>

      {/* RULES */}
      <section className="pg-section pg-section--dark">
        <div className="container">
          <div className="pg-kicker">Why you can trust the result</div>
          <h2 className="pg-h2">Three rules we put in every proposal.</h2>
          <div className="pg-grid pg-grid-3" style={{ marginTop: 28 }}>
            {rules.map((r) => (
              <div className="pg-card pg-card--dark" key={r.title}>
                <h3 className="pg-h3">{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="pg-section pg-section--white">
        <div className="container">
          <div className="pg-kicker">Free tools</div>
          <h2 className="pg-h2">Check where you stand. No sign-up, nothing leaves your browser.</h2>
          <div className="pg-grid pg-grid-4" style={{ marginTop: 28 }}>
            {tools.slice(0, 4).map((t) => (
              t.external ? (
                <a key={t.slug} href={t.href} target="_blank" rel="noopener noreferrer" className="pg-tool-card">
                  <span className="pg-tool-line">{t.line}</span>
                  <span className="pg-h3">{t.name}</span>
                  <span style={{ fontSize: 16, color: 'var(--ink-mid)' }}>{t.blurb}</span>
                  <span className="pg-tool-go">Open the tool</span>
                </a>
              ) : (
                <Link key={t.slug} to={t.href} className="pg-tool-card">
                  <span className="pg-tool-line">{t.line}</span>
                  <span className="pg-h3">{t.name}</span>
                  <span style={{ fontSize: 16, color: 'var(--ink-mid)' }}>{t.blurb}</span>
                  <span className="pg-tool-go">Open the tool</span>
                </Link>
              )
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <Link to="/tools" className="pg-btn pg-btn--outline">See all free tools</Link>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="pg-section pg-section--tint">
        <div className="container pg-grid pg-grid-2" style={{ gap: 48, alignItems: 'center' }}>
          <div>
            <div className="pg-kicker">Who you work with</div>
            <h2 className="pg-h2">Built by an IT auditor, not a software vendor.</h2>
            <p>
              ARCReady is led by Michael Mokadi CA(SA), with experience across external audit, audit data analytics and
              information systems audit. We know what auditors test, what evidence they reject, and why findings repeat.
            </p>
          </div>
          <div className="pg-callout">
            Every engagement is delivered by a chartered accountant with IT audit experience. No junior resources,
            no off-the-shelf checklists, and no claim that software replaces judgement.
            <div style={{ marginTop: 16 }}><BookCallButton variant="navy" /></div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
