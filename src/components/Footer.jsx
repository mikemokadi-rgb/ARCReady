import { Link } from 'react-router-dom';
import { ARCLogo } from './ARCLogo';
import { CONTACT_EMAIL } from '../content/site';

export function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-logo">
            <ARCLogo width={28} height={25} />
            <div>
              <div className="footer-logo-name">ARCReady</div>
              <div className="footer-logo-sub">Audit · Risk · Compliance</div>
            </div>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <Link to="/pricing">Services and pricing</Link>
            <Link to="/agents">Agents and security</Link>
            <Link to="/health-check">Free Health Check</Link>
            <Link to="/what-you-need">What you need</Link>
            <Link to="/how-we-work">How we work</Link>
            <Link to="/tools">Free tools</Link>
            <Link to="/#contact">Contact</Link>
          </nav>
          <a href={`mailto:${CONTACT_EMAIL}`} className="footer-email">{CONTACT_EMAIL}</a>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">© {new Date().getFullYear()} ARCReady. All rights reserved. Prices exclude VAT.</p>
          <p className="footer-tagline">Audit readiness before the auditors arrive.</p>
        </div>
      </div>
    </footer>
  );
}
