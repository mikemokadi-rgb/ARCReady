import { useEffect, useRef, useState } from 'react';

const IMG = '/assets/img/';
const VID = '/assets/video/';
const png = (f) => f.replace(/\.webp$/, '.png');

// Responsive picture. Pass mobile for a 1080x1350 crop used at 700px and below.
export function Picture({ src, mobile, alt, width = 1600, height = 900, eager = false, className }) {
  return (
    <picture className={className}>
      {mobile && <source media="(max-width: 700px)" type="image/webp" srcSet={IMG + mobile} />}
      {mobile && <source media="(max-width: 700px)" type="image/png" srcSet={IMG + png(mobile)} />}
      <source type="image/webp" srcSet={IMG + src} />
      <img
        src={IMG + png(src)}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}

function motionAllowed() {
  if (typeof window === 'undefined') return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conn = navigator.connection || {};
  const saver = conn.saveData || /2g/.test(conn.effectiveType || '');
  return !reduce && !saver;
}

// Decorative loop over a poster. Sources attach only when visible and when motion and bandwidth allow.
// A visible Pause motion button covers WCAG 2.2.2.
export function LoopMedia({ name, poster, posterMobile, mobileName, posterAlt = '', eager = false, width = 1920, height = 1080, className = '' }) {
  const ref = useRef(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [canMove] = useState(motionAllowed);

  useEffect(() => {
    const v = ref.current;
    if (!v || !canMove) return undefined;
    const mobile = window.matchMedia('(max-width: 700px)').matches;
    const base = mobile && mobileName ? mobileName : name;
    let attached = false;
    const attach = () => {
      if (attached) return;
      attached = true;
      [['video/webm', `${VID}${base}.webm`], ['video/mp4', `${VID}${base}.mp4`]].forEach(([type, src]) => {
        const s = document.createElement('source');
        s.type = type;
        s.src = src;
        v.appendChild(s);
      });
      v.load();
    };
    const play = () => {
      if (paused) return;
      attach();
      const p = v.play();
      if (p && p.then) p.then(() => setReady(true)).catch(() => {});
    };
    if (paused) { v.pause(); return undefined; }
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) play(); else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [name, mobileName, paused, canMove]);

  return (
    <div className={`loop-wrap ${className}`}>
      <picture>
        {posterMobile && <source media="(max-width: 700px)" srcSet={VID + posterMobile} />}
        <img
          className="stage-media"
          src={VID + poster}
          alt={posterAlt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          fetchpriority={eager ? 'high' : undefined}
          decoding="async"
        />
      </picture>
      {canMove && (
        <>
          <video
            ref={ref}
            className={`stage-media stage-video loop${ready && !paused ? ' is-ready' : ''}`}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            disablePictureInPicture
            width={width}
            height={height}
          />
          <button type="button" className="motion-toggle" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
            {paused ? 'Play motion' : 'Pause motion'}
          </button>
        </>
      )}
    </div>
  );
}
