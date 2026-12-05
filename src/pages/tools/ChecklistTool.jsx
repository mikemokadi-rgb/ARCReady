import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, BookCallButton } from '../../components/ui';
import { usePageMeta } from '../../lib/helpers';

function Checklist({ meta, kicker, title, lead, items, checkedLabel, gapTitle, allClearText, service }) {
  usePageMeta(meta.title, meta.description);
  const [checked, setChecked] = useState(() => items.map(() => false));
  const gaps = items.filter((_, i) => !checked[i]);
  const toggle = (i) => setChecked((old) => old.map((c, j) => (j === i ? !c : c)));

  return (
    <div className="pg">
      <PageHero kicker={kicker} title={title} lead={lead} />
      <section className="pg-section pg-section--tint">
        <div className="container pg-grid pg-grid-2" style={{ gap: 40, alignItems: 'start' }}>
          <div className="pg-form">
            <p style={{ fontWeight: 600 }}>{checkedLabel}</p>
            {items.map((item, i) => (
              <label className="pg-check" key={item}>
                <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} />
                <span>{item}</span>
              </label>
            ))}
          </div>
          <div className="pg-result" aria-live="polite" style={{ position: 'sticky', top: 'calc(var(--nav-h) + 24px)' }}>
            <h2 className="pg-h3">{gaps.length === 0 ? 'No gaps ticked' : `${gaps.length} of ${items.length}: ${gapTitle}`}</h2>
            {gaps.length === 0 ? (
              <p>{allClearText}</p>
            ) : (
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: '12px 0', paddingLeft: 18, listStyle: 'disc' }}>
                {gaps.map((g) => <li key={g}>{g}</li>)}
              </ul>
            )}
            <p style={{ marginTop: 12 }}>{service.text}</p>
            <div className="pg-hero-actions" style={{ marginTop: 20 }}>
              <BookCallButton label="Discuss your result" />
              <Link to={service.to} className="pg-btn pg-btn--ghost">{service.label}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function SilentAutomationCheck() {
  return (
    <Checklist
      meta={{ title: 'Silent Automation Check | ARCReady', description: 'Find the automated access and IT controls nobody is watching, before your auditor does.' }}
      kicker="Free tool: control exception triage"
      title="Which of your automated controls is nobody watching?"
      lead="Automated controls fail silently. A script that stops running looks exactly like a script that found nothing. Tick each one where a named person reads the output and acts on failures."
      checkedLabel="Tick if someone reads the output and acts on failures:"
      gapTitle="unwatched automated controls"
      allClearText="Every listed automation has someone reading its output. Make sure that review leaves evidence your auditor can test."
      items={[
        'Dormant account disable script',
        'Leaver deprovisioning from HR termination',
        'Joiner provisioning from HR start date',
        'Mover access change when someone changes role',
        'Password and lockout policy enforcement',
        'Scheduled backup jobs',
        'Batch and interface job monitoring',
        'Privileged account password rotation',
      ]}
      service={{ text: 'Our Control Exception Triage agent reconciles these outputs every cycle and raises only the exceptions.', label: 'See the service', to: '/services' }}
    />
  );
}

export function EvidenceCheck() {
  return (
    <Checklist
      meta={{ title: 'Did It Run? Evidence Check | ARCReady', description: 'Check whether you can prove your controls ran throughout the period, the challenge certification auditors make most.' }}
      kicker="Free tool: period evidence"
      title="Can you prove your controls ran all year?"
      lead="A certificate shows a control was designed. Auditors increasingly ask for evidence it operated throughout the period. Tick each one where you hold dated, system-generated evidence for the whole period."
      checkedLabel="Tick if you hold evidence for the whole period:"
      gapTitle="evidence gaps an auditor will challenge"
      allClearText="You hold period evidence for every listed control. Check that each extract carries a timestamp and proof it is complete."
      items={[
        'User access reviews: a dated sign-off for every cycle',
        'Leavers: the removal date for every leaver, against their termination date',
        'Changes: approval before deployment for every production change',
        'Backups: job logs for the whole period, plus a restore test',
        'Privileged activity: a review record for every period',
        'Security awareness training: completion records',
        'Vulnerability scans: results and remediation records',
        'Incidents: a log reviewed at a set interval',
        'Third-party and consultant access: periodic reviews',
        'System extracts: timestamps and completeness evidence on each one',
      ]}
      service={{ text: 'Our period evidence pack indexes this evidence by control and period, in the form certification auditors accept.', label: 'See the service', to: '/services' }}
    />
  );
}
