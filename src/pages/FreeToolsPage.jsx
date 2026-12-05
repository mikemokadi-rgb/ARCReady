import { Link } from 'react-router-dom';
import { PageHero, CTABand } from '../components/ui';
import { Picture } from '../components/media';
import { FrameworkRefs } from '../components/FrameworkRefs';
import { usePageMeta, downloadCsv, PBC_TEMPLATE, AI_REGISTER_TEMPLATE } from '../lib/helpers';
import { REFS, FRAMEWORKS } from '../content/frameworks';
import { tools } from '../content/site';

const FW_COLS = ['iso27001', 'iso42001', 'nist', 'soc2', 'cobit', 'coso'];
const SITE = 'https://arcready.co.za';

const JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'ARCReady free tools',
  itemListElement: tools.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.name,
    url: SITE + (t.href || '/free-tools'),
  })),
};

function ToolCard({ t, n }) {
  const body = (
    <>
      <span className="pg-tool-line">Tool {String(n).padStart(2, '0')} · {t.line}</span>
      <span className="pg-h3">{t.name}</span>
      <span>{t.blurb}</span>
      {t.refKey ? <FrameworkRefs refs={REFS[t.refKey]} compact /> : <span className="pg-note">Covers ISO 27001, ISO 42001, NIST CSF, SOC 2, COBIT and COSO.</span>}
      <span className="pg-tool-go">{t.download ? 'Download the CSV' : 'Open the tool'}</span>
    </>
  );
  if (t.download) {
    const onClick = () => (t.download === 'pbc'
      ? downloadCsv('ARCReady PBC calendar template.csv', PBC_TEMPLATE)
      : downloadCsv('ARCReady AI use register template.csv', AI_REGISTER_TEMPLATE));
    return <button type="button" className="pg-tool-card" onClick={onClick}>{body}</button>;
  }
  return <Link to={t.href} className="pg-tool-card">{body}</Link>;
}

export function FreeToolsPage() {
  usePageMeta(
    'Free IT audit readiness tools | ARCReady',
    'Eight free tools, no sign-up: ITGC Health Check, access review calculator, repeat findings test, evidence check, PBC and AI register templates.',
    { path: '/free-tools', jsonLd: JSONLD }
  );

  return (
    <div className="pg">
      <PageHero
        kicker="Free tools"
        title="Eight free tools. No sign-up."
        lead="One tool for each of our service lines. Each question is cross-referenced to ISO 27001, ISO 42001, NIST CSF, SOC 2, COBIT and COSO. Nothing you type leaves your browser, except the email you choose to give for a Health Check report."
        image={{ src: 'tools-hero-toolkit-1920x1080.webp', mobile: 'tools-hero-toolkit-1080x1350.webp', alt: 'A navy notebook, gold pen, magnifying glass, index cards and a blank planner card laid out on a dark navy desk.' }}
      >
        <Link to="/free-tools/itgc-health-check" className="pg-btn pg-btn--gold">Run the free check</Link>
      </PageHero>

      <section className="pg-section pg-section--white" aria-labelledby="tools-h">
        <div className="container">
          <h2 className="pg-h2" id="tools-h">Pick a tool</h2>
          <p className="pg-lead">The IT general controls (ITGC) Health Check is the place to start. The PBC (Prepared by Client) calendar and AI use register are spreadsheets you can download and fill in.</p>
          <div className="pg-media" style={{ marginBottom: 'var(--arc-s6)' }}>
            <Picture src="tools-grid-1600x900.webp" alt="Eight tool tiles in two rows, each with a simple line icon. The ITGC Health Check tile is outlined in gold." />
          </div>
          <div className="pg-grid pg-grid-4">
            {tools.map((t, i) => <ToolCard key={t.slug} t={t} n={i + 1} />)}
          </div>
          <p style={{ marginTop: 'var(--arc-s6)' }}>
            Each tool ends with the package that fits your result. If the result worries you, <Link to="/services-and-pricing">see the packages</Link> or book a call. There is no obligation.
          </p>
        </div>
      </section>

      <section className="pg-section pg-section--tint" aria-labelledby="xref-h">
        <div className="container">
          <p className="pg-kicker">Framework cross-reference</p>
          <h2 className="pg-h2" id="xref-h">Which framework controls each tool checks</h2>
          <div className="pg-media" style={{ margin: 'var(--arc-s5) 0' }}>
            <Picture src="tools-framework-crossref-1600x900.webp" alt="Eight tool boxes on the left linked by thin lines to five framework boxes on the right." />
          </div>
          <div className="pg-table-wrap">
            <table className="pg-table">
              <caption>Clause, control and criterion numbers each tool maps to. Indicative mapping by ARCReady.</caption>
              <thead>
                <tr>
                  <th scope="col">Tool</th>
                  {FW_COLS.map((f) => <th key={f} scope="col">{FRAMEWORKS[f].short}</th>)}
                </tr>
              </thead>
              <tbody>
                {tools.map((t) => {
                  const refs = t.refKey ? REFS[t.refKey] : null;
                  return (
                    <tr key={t.slug}>
                      <th scope="row">{t.name}</th>
                      {FW_COLS.map((f) => (
                        <td key={f} data-label={FRAMEWORKS[f].short}>
                          {refs ? (refs[f]?.join(', ') || <span className="pg-note">Not mapped</span>) : 'Whole framework'}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
