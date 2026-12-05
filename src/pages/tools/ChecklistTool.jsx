import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, BookCallButton, CTABand } from '../../components/ui';
import { usePageMeta } from '../../lib/helpers';
import { REFS } from '../../content/frameworks';
import { FrameworkRefs, FrameworkRefTable } from '../../components/FrameworkRefs';

function Checklist({ meta, kicker, title, lead, items, checkedLabel, gapTitle, allClearText, service }) {
  usePageMeta(meta.title, meta.description);
  const [checked, setChecked] = useState(() => items.map(() => false));
  const gaps = items.filter((_, i) => !checked[i]);
  const toggle = (i) => setChecked((old) => old.map((c, j) => (j === i ? !c : c)));

  return (
    <div className="pg">
      <PageHero kicker={kicker} title={title} lead={lead} />
      <section className="pg-section pg-section--tint">
        <div className="container pg-grid pg-grid-2" style={{ gap: 'var(--arc-s7)', alignItems: 'start' }}>
          <div className="pg-form">
            <p style={{ fontWeight: 700 }}>{checkedLabel}</p>
            {items.map((item, i) => (
              <label className="pg-check" key={item.text}>
                <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} />
                <span className="pg-check-body">
                  <span>{item.text}</span>
                  <FrameworkRefs refs={item.refs} />
                </span>
              </label>
            ))}
          </div>
          <div className="pg-result sticky-result" aria-live="polite">
            <h2 className="pg-h3">{gaps.length === 0 ? 'No gaps ticked' : `${gaps.length} of ${items.length}: ${gapTitle}`}</h2>
            {gaps.length === 0 ? (
              <p>{allClearText}</p>
            ) : (
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--arc-s3)', margin: 'var(--arc-s3) 0' }}>
                {gaps.map((g) => (
                  <li key={g.text}>{g.text}<FrameworkRefs refs={g.refs} compact /></li>
                ))}
              </ul>
            )}
            <p style={{ marginTop: 'var(--arc-s3)' }}>{service.text}</p>
            <div className="pg-hero-actions" style={{ marginTop: 'var(--arc-s5)' }}>
              <BookCallButton label="Discuss your result" />
              <Link to={service.to} className="pg-btn pg-btn--ghost">{service.label}</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="pg-section pg-section--white">
        <div className="container">
          <h2 className="pg-h2">Framework references used in this check</h2>
          <FrameworkRefTable refsList={items.map((x) => x.refs)} />
        </div>
      </section>
      <CTABand />
    </div>
  );
}

export function SilentAutomationCheck() {
  return (
    <Checklist
      meta={{ title: 'Silent Automation Check | ARCReady', description: 'Find the automated access and IT controls nobody is watching, mapped to ISO 27001, NIST CSF, SOC 2, COBIT and COSO.' }}
      kicker="Free tool: control exception triage"
      title="Which of your automated controls is nobody watching?"
      lead="Automated controls fail without a sound. A script that stops running looks the same as a script that found nothing. Tick each one where a named person reads the output and acts on failures."
      checkedLabel="Tick if someone reads the output and acts on failures:"
      gapTitle="unwatched automated controls"
      allClearText="Every listed automation has someone reading its output. Make sure that review leaves evidence your auditor can test."
      items={[
        { text: 'Dormant account disable script', refs: REFS.accessReview },
        { text: 'Leaver deprovisioning from HR termination', refs: REFS.leavers },
        { text: 'Joiner provisioning from HR start date', refs: REFS.joiner },
        { text: 'Mover access change when someone changes role', refs: REFS.mover },
        { text: 'Password and lockout policy enforcement', refs: REFS.auth },
        { text: 'Scheduled backup jobs', refs: REFS.backup },
        { text: 'Batch and interface job monitoring', refs: REFS.jobs },
        { text: 'Privileged account password rotation', refs: REFS.privPassword },
      ]}
      service={{ text: 'Our Control Exception Triage agent reconciles these outputs every cycle and raises the exceptions and nothing else.', label: 'See services and pricing', to: '/services-and-pricing#services' }}
    />
  );
}

export function EvidenceCheck() {
  return (
    <Checklist
      meta={{ title: 'Did It Run? Evidence Check | ARCReady', description: 'Check whether you can prove your controls ran throughout the period, mapped to ISO 27001, NIST CSF, SOC 2, COBIT and COSO.' }}
      kicker="Free tool: period evidence"
      title="Can you prove your controls ran all year?"
      lead="A certificate shows a control was designed. More auditors now ask for evidence it operated throughout the period. Tick each one where you hold dated, system-generated evidence for the whole period."
      checkedLabel="Tick if you hold evidence for the whole period:"
      gapTitle="evidence gaps an auditor will challenge"
      allClearText="You hold period evidence for every listed control. Check that each extract carries a timestamp and proof it is complete."
      items={[
        { text: 'User access reviews: a dated sign-off for every cycle', refs: REFS.accessReview },
        { text: 'Leavers: the removal date for every leaver, against their termination date', refs: REFS.leavers },
        { text: 'Changes: approval before deployment for every production change', refs: REFS.change },
        { text: 'Backups: job logs for the whole period, plus a restore test', refs: REFS.backup },
        { text: 'Privileged activity: a review record for every period', refs: REFS.privileged },
        { text: 'Security awareness training: completion records', refs: REFS.training },
        { text: 'Vulnerability scans: results and remediation records', refs: REFS.vulns },
        { text: 'Incidents: a log reviewed at a set interval', refs: REFS.incidents },
        { text: 'Third-party and consultant access: periodic reviews', refs: REFS.suppliers },
        { text: 'System extracts: timestamps and completeness evidence on each one', refs: REFS.ipe },
      ]}
      service={{ text: 'Our period evidence pack indexes this evidence by control and period, in the form certification auditors accept.', label: 'See services and pricing', to: '/services-and-pricing#services' }}
    />
  );
}
