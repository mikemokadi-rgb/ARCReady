import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ARCLogo } from './ARCLogo';

const LINKS = [
  { id: 'services', href: '/#services', label: 'Services' },
  { id: 'approach', href: '/#approach', label: 'How we work' },
  { id: 'credentials', href: '/#credentials', label: 'Credentials' },
  { id: 'contact', href: '/#contact', label: 'Contact' },
];

const HEALTH_CHECK = 'https://arcready-itgc.vercel.app';

export function Navbar() {
  const location = useLocation();
  const locationKey = `${location.pathname}${location.hash}`;
  const [menu, setMenu] = useState({ key: locationKey, open: false });
  const open = menu.key === locationKey && menu.open;
  const [observed, setObserved] = useState('');
  const active = location.pathname === '/' ? observed : '';

  function setOpen(next) {
    setMenu((current) => {
      const currentOpen = current.key === locationKey && current.open;
      const open = typeof next === 'function' ? next(currentOpen) : next;
      return { key: locationKey, open };
    });
  }

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') setMenu((current) => ({ ...current, open: false }));
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    if (location.pathname !== '/') return undefined;

    const sections = LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setObserved(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  function onSectionClick(event, id) {
    if (location.pathname !== '/') return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
    setOpen(false);
    window.history.replaceState(null, '', `/#${id}`);
  }

  return (
    <header className="site-header on-navy">
      <div className="container header-inner">
        <a className="brand" href="/" onClick={() => setOpen(false)}>
          <ARCLogo />
          <span>
            <span className="brand-name">ARCReady</span>
            <span className="brand-tag">Audit, risk, compliance</span>
          </span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'} aria-label="Primary">
          <ul>
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={active === link.id ? 'true' : undefined}
                  onClick={(event) => onSectionClick(event, link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                className="nav-cta"
                href={HEALTH_CHECK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ITGC Health Check, opens in a new tab"
                onClick={() => setOpen(false)}
              >
                Health Check
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
