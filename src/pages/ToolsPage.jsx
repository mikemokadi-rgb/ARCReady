import { Link } from 'react-router-dom';
import { PageHero, CTABand } from '../components/ui';
import { usePageMeta, downloadCsv, PBC_TEMPLATE, AI_REGISTER_TEMPLATE } from '../lib/helpers';
import { tools } from '../content/site';
import { REFS } from '../content/frameworks';
import { FrameworkRefs } from '../components/FrameworkRefs';

function ToolCard({ t }) {
  const body = (
    <>
      <span className="pg-tool-line">For: {t.line}</span>
      <span className="pg-h3">{t.name}</span>
      <span style={{ fontSize: 16, color: 'var(--ink-mid)' }}>{t.blurb}</span>
      {t.refKey && <FrameworkRefs refs={REFS[t.refKey]} compact />}
      <span className="pg-tool-go">{t.download ? 'Download CSV' : 'Open the tool'}</span>
    </>
  );
  if (t.download) {
    const onClick = () => t.download === 'pbc'
      ? downloadCsv('ARCReady PBC calendar template.csv', PBC_TEMPLATE)
      : downloadCsv('ARCReady AI use register template.csv', AI_REGISTER_TEMPLATE);
    return <button type="button" className="pg-tool-card" onClick={onClick}>{body}</button>;
  }
  if (t.external) return <a href={t.href} target="_blank" rel="noopener noreferrer" className="pg-tool-card">{body}</a>;
  return <Link to={t.href} className="pg-tool-card">{body}</Link>;
}

export function ToolsPage() {
  usePageMeta(
    'Free tools | ARCReady',
    'Free ITGC Health Check, access review effort calculator, repeat findings test, silent automation check, evidence check, and PBC and AI register templates.'
  );

  return (
    <div className="pg">
      <PageHero
        kicker="Free tools"
        title="Find out where you stand, for free."
        lead="One tool for each of our service lines, each question cross-referenced to ISO 27001, ISO 42001, NIST CSF, SOC 2, COBIT and COSO. No sign-up."
      />
      <section className="pg-section pg-section--tint">
        <div className="container pg-grid pg-grid-3" style={{ alignItems: 'stretch' }}>
          {tools.map((t) => <ToolCard key={t.slug} t={t} />)}
        </div>
      </section>
      <CTABand title="Got a result that worries you?" lead="Book a 30-minute call and bring your result. We will tell you what it means and what to do first." />
    </div>
  );
}
