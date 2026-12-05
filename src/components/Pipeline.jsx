// Seven-step review cycle. Text carries the meaning; motion is decoration and stops under reduced motion.
const STEPS = [
  { t: 'Your systems', d: 'You export user, HR and log files from the systems in scope.', delay: 0 },
  { t: 'Secure intake', d: 'Files arrive in an encrypted folder with access logs.', delay: 1.925 },
  { t: 'Fixed pipeline', d: 'The same steps validate and map the data every cycle.', delay: 3.85 },
  { t: 'Bounded agent', d: 'AI does one defined job, such as comparing accounts to HR.', delay: 5.775 },
  { t: 'Your owner signs off', d: 'A named person at your organisation decides. Rejected items go back for rework.', delay: 7.7, gate: true },
  { t: 'Evidence pack', d: 'Signed results, screenshots and timestamps, ready to test.', delay: 11.2 },
  { t: 'Your auditor', d: 'Tests the signed evidence, not a promise.', delay: 13.3 },
];

export function Pipeline({ describe = true }) {
  return (
    <ol className="arc-pipeline__steps">
      {STEPS.map((s, i) => (
        <li key={s.t} className={`arc-step${s.gate ? ' arc-step--gate' : ''}`} style={{ '--t': s.delay }}>
          <span className="arc-step__n">{String(i + 1).padStart(2, '0')}</span>
          <span className="arc-step__t">{s.t}{s.gate && <span className="sr-only"> (the decision gate)</span>}</span>
          {describe && <span className="arc-step__d">{s.d}</span>}
        </li>
      ))}
    </ol>
  );
}

const AGENTS = [
  { name: 'User Access Review', state: 'Running', kind: 'run', off: '0s', sr: 'Step 5 of 7' },
  { name: 'Control Exception Triage', state: 'Waiting for owner', kind: 'wait', off: '0s', sr: 'Step 7 of 7, waiting for the named owner' },
  { name: 'Issue Tracker Chaser', state: 'Running', kind: 'run', off: '2.7s', sr: 'Step 3 of 7' },
  { name: 'Owner View dashboard', state: 'Updated', kind: 'done', off: '0s', sr: 'All 7 steps complete' },
];

export function AgentStatus() {
  return (
    <ul className="arc-agents__list">
      {AGENTS.map((a) => (
        <li key={a.name} className={`arc-agent arc-agent--${a.kind}`} style={{ '--off': a.off }}>
          <span className="arc-agent__dot" aria-hidden="true" />
          <span className="arc-agent__name">{a.name}</span>
          <span className="arc-agent__state">{a.state}</span>
          <span className="arc-agent__segs" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => <b key={i} />)}
          </span>
          <span className="sr-only">{a.sr}</span>
        </li>
      ))}
    </ul>
  );
}
