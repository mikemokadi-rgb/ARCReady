import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, CTABand, BookCallButton, AlertIcon } from '../components/ui';
import { Picture, LoopMedia } from '../components/media';
import { ContactSection } from '../components/ContactSection';
import { FrameworkRefs } from '../components/FrameworkRefs';
import { usePageMeta } from '../lib/helpers';
import { REFS } from '../content/frameworks';
import { symptoms, tools } from '../content/site';

export function HomePage() {
  usePageMeta(
    'IT audit readiness: certified, not operated | ARCReady',
    'Repeat audit findings, unreviewed user access, leavers still active. ARCReady operates the review layer now, without a GRC platform. Fixed prices.',
    { path: '/' }
  );
  const [audience, setAudience] = useState('cfo');
  const teaser = tools.slice(0, 3);

  return (
    <div className="pg">
      <PageHero
        kicker="Audit readiness"
        title="Certified. Not operated."
        lead="Your controls passed the audit, then nobody ran them, and the same findings came back. We operate the review layer for you. Agents do the mechanics, a named person makes the judgement."
        stage={(
          <LoopMedia
            name="home-hero-pipeline-flow-loop"
            mobileName="home-hero-pipeline-flow-loop-portrait-1080x1350"
            poster="home-hero-pipeline-flow-loop-poster-1920x1080.jpg"
            posterMobile="home-hero-pipeline-flow-loop-portrait-poster-1080x1350.jpg"
            posterAlt="Seven connected steps from your systems to your auditor, with a gold checkpoint where a named owner signs off."
            eager
          />
        )}
      >
        <BookCallButton />
        <Link to="/free-tools" className="text-link">Try the free tools</Link>
      </PageHero>

      <section className="pg-section pg-section--white" aria-labelledby="symptoms-h">
        <div className="container">
          <p className="pg-kicker">Sound familiar?</p>
          <h2 className="pg-h2" id="symptoms-h">If two of these are true, you have the problem we solve</h2>
          <div className="pg-toggle" role="group" aria-label="Show the symptoms for">
            <button type="button" aria-pressed={audience === 'cfo'} onClick={() => setAudience('cfo')}>I am a CFO</button>
            <button type="button" aria-pressed={audience === 'ciso'} onClick={() => setAudience('ciso')}>I am a CISO or IT head</button>
          </div>
          <div className="pg-grid pg-grid-2">
            {symptoms.map((s) => (
              <div className="pg-symptom" key={s.cfo}>
                <AlertIcon />
                <span>{audience === 'cfo' ? s.cfo : s.ciso}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--tint" aria-labelledby="problem-h">
        <div className="container pg-split">
          <div>
            <p className="pg-kicker">Why findings repeat</p>
            <h2 className="pg-h2" id="problem-h">The items get fixed. The review never gets built.</h2>
            <p>Access is requested, approved and provisioned. What is missing is anyone looking back afterwards: a periodic access review, a check on privileged activity, someone reading the output of the leaver script.</p>
            <p style={{ marginTop: 'var(--arc-s4)' }}>So each year the findings close, nobody operates the review that would have caught them, and the same list returns. In our experience, about a third of IT general controls (ITGC) findings trace back to that one missing review.</p>
          </div>
          <div className="pg-media">
            <Picture src="home-signoff-seal-1600x900.webp" alt="A gold sign-off seal with a check mark resting on dark navy paper." />
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--white" aria-labelledby="steps-h">
        <div className="container">
          <p className="pg-kicker">What we do</p>
          <h2 className="pg-h2" id="steps-h">Three steps, fixed prices</h2>
          <ol className="pg-grid pg-grid-3 pg-steps" style={{ marginTop: 'var(--arc-s5)' }}>
            <li className="pg-card">
              <span className="pg-step-n">01</span>
              <h3 className="pg-h3">Diagnose</h3>
              <p>We find every gap and the root cause behind the repeats, with a scope priced against your own tooling estimate.</p>
              <p className="pg-step-price">R42,000, once-off</p>
            </li>
            <li className="pg-card pg-card--featured">
              <span className="pg-step-n">02</span>
              <h3 className="pg-h3">Operate Access</h3>
              <p>We set out who reviews what. Our agent runs your user access review across every layer, chases owners and keeps the evidence.</p>
              <p className="pg-step-price">R120,000 setup, then R9,500 a month</p>
            </li>
            <li className="pg-card">
              <span className="pg-step-n">03</span>
              <h3 className="pg-h3">Operate All</h3>
              <p>Add exception triage for silent automation and an issue tracker that stops repeat findings, with a dashboard for your audit committee.</p>
              <p className="pg-step-price">R220,000 setup, then R18,500 a month</p>
            </li>
          </ol>
          <div className="actions" style={{ marginTop: 'var(--arc-s6)' }}>
            <Link to="/services-and-pricing" className="pg-btn pg-btn--navy">See the packages</Link>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--tint" aria-labelledby="evidence-h">
        <div className="container pg-split">
          <div className="pg-media">
            <Picture src="home-evidence-pack-1600x900.webp" alt="An evidence folder with loose sheets, a gold sign-off seal and a checklist with five of six items done." />
          </div>
          <div>
            <p className="pg-kicker">What your auditor receives</p>
            <h2 className="pg-h2" id="evidence-h">An evidence pack they can test</h2>
            <p>Every cycle ends with signed reviews, extraction screenshots and timestamps, filed by control and period.</p>
            <p style={{ marginTop: 'var(--arc-s4)' }}>Your auditor tests what ran, signed by the person accountable for it.</p>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--white" aria-labelledby="tools-h">
        <div className="container">
          <p className="pg-kicker">Free tools</p>
          <h2 className="pg-h2" id="tools-h">Check where you stand, with no sign-up</h2>
          <div className="pg-grid pg-grid-3" style={{ marginTop: 'var(--arc-s5)' }}>
            {teaser.map((t, i) => (
              <Link key={t.slug} to={t.href} className="pg-tool-card">
                <span className="pg-tool-line">Tool {String(i + 1).padStart(2, '0')}</span>
                <span className="pg-h3">{t.name}</span>
                <span>{t.blurb}</span>
                {t.refKey && <FrameworkRefs refs={REFS[t.refKey]} compact />}
                <span className="pg-tool-go">Open the tool</span>
              </Link>
            ))}
          </div>
          <div className="actions" style={{ marginTop: 'var(--arc-s5)' }}>
            <Link to="/free-tools" className="pg-btn pg-btn--outline">See all eight tools</Link>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--tint" aria-labelledby="who-h">
        <div className="container pg-split">
          <div>
            <p className="pg-kicker">Who you work with</p>
            <h2 className="pg-h2" id="who-h">Built by an IT auditor, not a software vendor</h2>
            {/* TODO(owner): confirm in writing the credentials shown here. */}
            <ul className="checklist" style={{ marginTop: 'var(--arc-s4)' }}>
              <li>Every engagement is led by a chartered accountant, CA(SA), with IT audit experience.</li>
              <li>We know what auditors test, which evidence they reject, and why findings repeat.</li>
              <li>No junior staff learning on your audit, and no claim that software replaces judgement.</li>
            </ul>
          </div>
          <div className="pg-media">
            <Picture src="home-owner-review-1600x900.webp" alt="A control owner in a navy blazer reviews a clear dashboard at her desk in a Johannesburg office." />
          </div>
        </div>
      </section>

      <ContactSection />
      <CTABand />
    </div>
  );
}
