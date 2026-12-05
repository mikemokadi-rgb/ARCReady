import { Link } from 'react-router-dom';
import { CALENDLY_URL } from '../content/site';
import { Picture, LoopMedia } from './media';

export function CheckIcon({ label = 'Included' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B3A6B" strokeWidth="2.5" strokeLinecap="square" role="img" aria-label={label}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function DashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A5568" strokeWidth="2.5" role="img" aria-label="Not included">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function AlertIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B5316" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" /><line x1="12" y1="7.5" x2="12" y2="13" /><line x1="12" y1="16" x2="12" y2="16.5" />
    </svg>
  );
}

// Hero band. image: { src, mobile, alt } renders a photographic background under the navy overlay.
export function PageHero({ kicker, title, lead, children, image, stage }) {
  return (
    <section className={`pg-hero${image ? ' pg-hero--overlay' : ''}`}>
      {image && (
        <div className="hero-bg">
          <Picture src={image.src} mobile={image.mobile} alt={image.alt} width={1920} height={1080} eager />
        </div>
      )}
      <div className="container pg-hero__inner">
        {kicker && <p className="pg-kicker">{kicker}</p>}
        <h1 className="pg-h1">{title}</h1>
        {lead && <p className="pg-lead">{lead}</p>}
        {children && <div className="pg-hero-actions">{children}</div>}
      </div>
      {stage && <div className="hero-stage">{stage}</div>}
    </section>
  );
}

export function BookCallButton({ variant = 'gold', label = 'Book a call' }) {
  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener" className={`pg-btn pg-btn--${variant}`}>
      {label}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// Closing call to action, identical on every page.
export function CTABand() {
  return (
    <section className="cta-band" aria-labelledby="cta-band-h">
      <div className="cta-bg">
        <LoopMedia name="shared-ambient-grid-loop" poster="shared-ambient-grid-loop-poster-1920x1080.jpg" />
      </div>
      <div className="container">
        <h2 id="cta-band-h" className="pg-h2">Ready to operate the control, not just certify it?</h2>
        <p className="pg-lead">Book a 30-minute call. We will tell you whether we can help, and which package fits.</p>
        <div className="pg-hero-actions">
          <BookCallButton />
          <Link to="/free-tools" className="pg-btn pg-btn--ghost">Try a free tool</Link>
        </div>
      </div>
    </section>
  );
}

export function SectionHead({ kicker, title, lead, id }) {
  return (
    <>
      {kicker && <p className="pg-kicker">{kicker}</p>}
      <h2 className="pg-h2" id={id}>{title}</h2>
      {lead && <p className="pg-lead">{lead}</p>}
    </>
  );
}
