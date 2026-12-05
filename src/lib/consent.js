import { useEffect, useState } from 'react';

const KEY = 'arc-consent';
// TODO(owner): audit this Google Tag Manager container before launch and remove any tag you cannot name.
const GTM_ID = 'GTM-M3DLRHNL';

function read() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
function write(v) {
  try { localStorage.setItem(KEY, v); } catch { /* storage unavailable */ }
}

function loadGtm() {
  if (window.__gtmLoaded) return;
  window.__gtmLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

// Analytics load only after the visitor accepts.
export function useConsent() {
  const [choice, setChoice] = useState(read);
  const [open, setOpen] = useState(() => read() === null);
  useEffect(() => { if (choice === 'granted') loadGtm(); }, [choice]);
  const decide = (v) => { write(v); setChoice(v); setOpen(false); };
  return { open, setOpen, decide };
}

