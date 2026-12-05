import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ARCLogo } from './ARCLogo';
import { CALENDLY_URL } from '../content/site';

const LINKS = [
  { to: '/', label: 'The problem', end: true },
  { to: '/pricing', label: 'Services & pricing' },
  { to: '/agents', label: 'Agents & security' },
  { to: '/what-you-need', label: 'What you need' },
  { to: '/how-we-work', label: 'How we work' },
  { to: '/tools', label: 'Free tools' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div id="scroll-progress" style={{ width: '0%' }} />
      <nav id="navbar" className={scrolled ? 'scrolled' : ''} aria-label="Main">
        <div className="container">
          <div className="nav-inner">
            <Link to="/" className="nav-logo" aria-label="ARCReady home">
              <ARCLogo width={30} height={26} />
              <div className="nav-wordmark">
                <span className="nav-wordmark-name">ARCReady</span>
                <span className="nav-wordmark-sub">Audit · Risk · Compliance</span>
              </div>
            </Link>

            <ul className="nav-links">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end} className={({ isActive }) => `nav-route${isActive ? ' active' : ''}`}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="nav-cta-btn">
              Book a call
            </a>
            <button className="hamburger" onClick={() => setMobile((o) => !o)} aria-label="Menu" aria-expanded={mobileOpen}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setMobile(false)}>{l.label}</NavLink>
        ))}
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold-light)' }}>Book a call</a>
      </div>
    </>
  );
}
