import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, BookCallButton } from '../../components/ui';
import { usePageMeta } from '../../lib/helpers';
import { scoreRepeatFindings } from '../../lib/scoring';

const QUESTIONS = [
  'Did fewer than a third of last year’s audit findings come back this year?',
  'Is there a named owner for the user access review on each key system?',
  'Was a user access review completed and signed off in the last six months?',
  'Is privileged or administrator activity reviewed by someone independent?',
  'Are leavers’ accounts disabled within the time your policy requires?',
  'Does someone read and act on the output of your automated access scripts?',
  'Is there a finding register with owners, due dates and closure evidence?',
  'Has your audit committee approved a register of accepted risks?',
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
        <div className="container pg-grid pg-grid-2" style={{ gap: 40, alignItems: 'start' }}>
          <div className="pg-form">
            {QUESTIONS.map((q, i) => (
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
              </fieldset>
            ))}
          </div>
          <div className="pg-result" aria-live="polite" style={{ position: 'sticky', top: 'calc(var(--nav-h) + 24px)' }}>
            {result ? (
              <>
                <h2 className="pg-h3">Your score: {result.score} out of 8</h2>
                <div className="pg-result-big">{result.band}</div>
                <p style={{ marginTop: 12 }}>{result.text}</p>
                <div className="pg-hero-actions" style={{ marginTop: 20 }}>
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
    </div>
  );
}
