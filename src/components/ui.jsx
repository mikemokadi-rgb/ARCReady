import { Link } from 'react-router-dom';
import { CALENDLY_URL } from '../content/site';

export function CheckIcon({ color = '#1B3A6B' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function AlertIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B8963E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

export function PageHero({ kicker, title, lead, children }) {
  return (
    <section className="pg-hero pg">
      <div className="container">
        {kicker && <div className="pg-kicker">{kicker}</div>}
        <h1 className="pg-h1">{title}</h1>
        {lead && <p className="pg-lead">{lead}</p>}
        {children && <div className="pg-hero-actions">{children}</div>}
      </div>
    </section>
  );
}

export function BookCallButton({ variant = 'gold', label = 'Book a 30-minute call' }) {
  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`pg-btn pg-btn--${variant}`}>
      {label}
    </a>
  );
}

export function CTABand({ title = 'Ready to operate the control, not just certify it?', lead = 'Book a 30-minute call. We will tell you honestly whether we can help, and which package fits.' }) {
  return (
    <section className="pg-section pg-section--dark pg">
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 className="pg-h2">{title}</h2>
        <p className="pg-lead" style={{ marginInline: 'auto' }}>{lead}</p>
        <div className="pg-hero-actions" style={{ justifyContent: 'center' }}>
          <BookCallButton />
          <Link to="/tools" className="pg-btn pg-btn--ghost">Try a free tool first</Link>
        </div>
      </div>
    </section>
  );
}
