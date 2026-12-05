import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ARCLogo } from './ARCLogo';
import { CALENDLY_URL, NAV } from '../content/site';


export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <div className="container hdr-inner">
          <Link to="/" className="logo" aria-label="ARCReady home">
            <ARCLogo width={28} height={25} />
            <span className="logo-name">ARCReady</span>
          </Link>
          <nav aria-label="Primary">
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="nav-panel"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? 'Close' : 'Menu'}
            </button>
            <div id="nav-panel" className={`nav-panel${open ? ' is-open' : ''}`}>
              <ul className="nav-list">
                {NAV.map((n) => (
                  <li key={n.to}>
                    <NavLink to={n.to} end={n.end} onClick={() => setOpen(false)}>{n.label}</NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <a href={CALENDLY_URL} target="_blank" rel="noopener" className="pg-btn pg-btn--gold btn-book">
            Book a call<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </header>
    </>
  );
}
