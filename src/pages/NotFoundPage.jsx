import { Link } from 'react-router-dom';
import { PageHero, CTABand } from '../components/ui';
import { NAV } from '../content/site';
import { usePageMeta } from '../lib/helpers';

export function NotFoundPage() {
  usePageMeta('Page not found | ARCReady', 'The page you asked for does not exist. Here are the six main pages of the ARCReady site.');
  return (
    <div className="pg">
      <PageHero kicker="Page not found" title="We could not find that page" lead="It may have moved when we updated the site. These are the main pages." />
      <section className="pg-section pg-section--white">
        <div className="container">
          <ul className="pg-grid pg-grid-3" style={{ listStyle: 'none' }}>
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="pg-tool-card"><span className="pg-h3">{n.label}</span><span className="pg-tool-go">Go to page</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <CTABand />
    </div>
  );
}
