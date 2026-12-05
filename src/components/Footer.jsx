const HEALTH_CHECK = 'https://arcready-itgc.vercel.app';

export function Footer() {
  return (
    <footer className="site-footer on-navy">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">ARCReady</p>
          <p>Audit readiness before the auditors arrive.</p>
          <p className="footer-meta">South Africa</p>
        </div>
        <div>
          <nav className="footer-nav" aria-label="Footer">
            <a href="/#services">Services</a>
            <a href="/#approach">How we work</a>
            <a href="/#credentials">Credentials</a>
            <a href={HEALTH_CHECK} target="_blank" rel="noopener noreferrer">
              ITGC Health Check
            </a>
            <a href="/#contact">Contact</a>
            <a href="/privacy">Privacy notice</a>
          </nav>
          <p className="footer-email">
            <a href="mailto:hello@arcready.co.za">hello@arcready.co.za</a>
          </p>
          <p className="footer-meta">© {new Date().getFullYear()} ARCReady. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
