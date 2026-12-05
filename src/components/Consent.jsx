import { Link } from 'react-router-dom';

export function ConsentBanner({ open, decide }) {
  if (!open) return null;
  return (
    <div className="consent" role="region" aria-labelledby="consent-h">
      <div className="consent-inner">
        <div>
          <p id="consent-h"><strong>Analytics cookies</strong></p>
          <p>We would like to measure how the site is used. Nothing loads until you agree. <Link to="/privacy">Read our privacy notice</Link>.</p>
        </div>
        <div className="actions">
          <button type="button" className="pg-btn pg-btn--navy" onClick={() => decide('granted')}>Accept analytics</button>
          <button type="button" className="pg-btn pg-btn--outline" onClick={() => decide('denied')}>Decline</button>
        </div>
      </div>
    </div>
  );
}
