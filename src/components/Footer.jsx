import { Link } from 'react-router-dom';
import { ARCLogo } from './ARCLogo';
import { CONTACT_EMAIL, INFORMATION_OFFICER, NAV } from '../content/site';

export function Footer({ onCookieSettings }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="logo" aria-label="ARCReady home">
              <ARCLogo width={26} height={23} />
              <span className="logo-name">ARCReady</span>
            </Link>
            <p style={{ marginTop: 'var(--arc-s3)' }}>IT audit readiness and governance. Agents do the mechanics, a named person makes the judgement.</p>
          </div>
          <div>
            <h2>Pages</h2>
            <ul>
              {NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
              <li><Link to="/privacy">Privacy and POPIA</Link></li>
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li>POPIA Information Officer: {INFORMATION_OFFICER}</li>
              <li><button type="button" onClick={onCookieSettings} className="pg-btn pg-btn--ghost" style={{ marginTop: 'var(--arc-s2)' }}>Cookie settings</button></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ARCReady. Prices exclude VAT.</p>
          <p className="ai-note">Parts of this material were drafted with AI assistance and reviewed by a named ARCReady professional.</p>
        </div>
      </div>
    </footer>
  );
}
