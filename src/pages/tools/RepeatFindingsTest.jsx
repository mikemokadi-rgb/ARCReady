import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, BookCallButton, CTABand } from '../../components/ui';
import { usePageMeta } from '../../lib/helpers';
import { scoreRepeatFindings } from '../../lib/scoring';
import { REFS } from '../../content/frameworks';
import { FrameworkRefs, FrameworkRefTable } from '../../components/FrameworkRefs';

const QUESTIONS = [
  { q: 'Did fewer than a third of last year\u2019s audit findings come back this year?', refs: REFS.findings },
  { q: 'Is there a named owner for the user access review on each key system?', refs: REFS.owner },
  { q: 'Was a user access review completed and signed off in the last six months?', refs: REFS.accessReview },
  { q: 'Is privileged or administrator activity reviewed by someone independent?', refs: REFS.privileged },
  { q: 'Are leavers\u2019 accounts disabled within the time your policy requires?', refs: REFS.leavers },
  { q: 'Does someone read and act on the output of your automated access scripts?', refs: REFS.monitoring },
  { q: 'Is there a finding register with owners, due dates and closure evidence?', refs: REFS.findings },
  { q: 'Has your audit committee approved a register of accepted risks?', refs: REFS.riskAcceptance },
];

export function RepeatFindingsTest() {
  usePageMeta(
    'Repeat Findings Test | ARCReady',
    'Eight questions to find out whether your controls are operated between audits, or just certified.'
  );
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));
  const done = answers.every((a) => a !== null);
  const result = done ? scoreRepeatFindings(answers) : null;

  const pick = (i, val) => setAnswers((old) => old.map((a, j) => (j === i ? val : a)));

  return (
    <div className="pg">
      <PageHero
        kicker="Free tool: operating model and issue tracking"
        title="Are your controls operated, or just certified?"
        lead="Answer eight questions. 'Not sure' counts as no, because an auditor would treat it that way."
      />
      <section className="pg-section pg-section--tint">
        <div className="container pg-grid pg-grid-2" style={{ gap: 'var(--arc-s7)', alignItems: 'start' }}>
          <div className="pg-form">
            {QUESTIONS.map(({ q, refs }, i) => (
              <fieldset className="pg-q" key={q}>
                <legend>{i + 1}. {q}</legend>
                <div className="pg-q-options">
                  {[['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']].map(([val, label]) => (
                    <label key={val}>
                      <input type="radio" name={`q${i}`} value={val} checked={answers[i] === val} onChange={() => pick(i, val)} />
                      {label}
                    </label>
                  ))}
                </div>
                <FrameworkRefs refs={refs} />
              </fieldset>
            ))}
          </div>
          <div className="pg-result sticky-result" aria-live="polite">
            {result ? (
              <>
                <h2 className="pg-h3">Your score: {result.score} out of 8</h2>
                <div className="pg-result-big">{result.band}</div>
                <p style={{ marginTop: 'var(--arc-s3)' }}>{result.text}</p>
                {answers.some((a) => a !== 'yes') && (
                  <>
                    <p style={{ marginTop: 'var(--arc-s3)', fontWeight: 700 }}>Your gaps and where the frameworks expect them:</p>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--arc-s3)', marginTop: 'var(--arc-s2)' }}>
                      {QUESTIONS.map((x, i) => answers[i] !== 'yes' && (
                        <li key={x.q}>{x.q}<FrameworkRefs refs={x.refs} compact /></li>
                      ))}
                    </ul>
                  </>
                )}
                <div className="pg-hero-actions" style={{ marginTop: 'var(--arc-s5)' }}>
                  <BookCallButton label="Discuss your result" />
                  <Link to={result.next.to} className="pg-btn pg-btn--ghost">{result.next.label}</Link>
                </div>
              </>
            ) : (
              <>
                <h2 className="pg-h3">Your result appears here</h2>
                <p>{answers.filter((a) => a !== null).length} of 8 answered.</p>
              </>
            )}
          </div>
        </div>
      </section>
      <section className="pg-section pg-section--white">
        <div className="container">
          <h2 className="pg-h2">Framework references used in this test</h2>
          <FrameworkRefTable refsList={QUESTIONS.map((x) => x.refs)} />
        </div>
      </section>
      <CTABand />
    </div>
  );
}
