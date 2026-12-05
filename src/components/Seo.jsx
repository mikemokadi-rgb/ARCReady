import { useEffect } from 'react';

const ORIGIN = 'https://arcready.co.za';

function upsertMeta(selector, create) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
}

export function Seo({ title, description, path, noindex = false }) {
  useEffect(() => {
    const url = path === '/' ? `${ORIGIN}/` : `${ORIGIN}${path}`;
    document.title = title;

    upsertMeta('meta[name="description"]', () => {
      const el = document.createElement('meta');
      el.setAttribute('name', 'description');
      return el;
    }).setAttribute('content', description);

    upsertMeta('link[rel="canonical"]', () => {
      const el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      return el;
    }).setAttribute('href', url);

    const pairs = [
      ['meta[property="og:title"]', 'property', 'og:title', title],
      ['meta[property="og:description"]', 'property', 'og:description', description],
      ['meta[property="og:url"]', 'property', 'og:url', url],
      ['meta[name="twitter:title"]', 'name', 'twitter:title', title],
      ['meta[name="twitter:description"]', 'name', 'twitter:description', description],
    ];

    pairs.forEach(([selector, attr, key, value]) => {
      upsertMeta(selector, () => {
        const el = document.createElement('meta');
        el.setAttribute(attr, key);
        return el;
      }).setAttribute('content', value);
    });

    const robots = upsertMeta('meta[name="robots"]', () => {
      const el = document.createElement('meta');
      el.setAttribute('name', 'robots');
      return el;
    });
    robots.setAttribute('content', noindex ? 'noindex, follow' : 'index, follow');
  }, [title, description, path, noindex]);

  return null;
}
