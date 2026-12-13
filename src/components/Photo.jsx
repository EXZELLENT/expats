import { useEffect, useState } from 'react';
import { PHOTOS } from '../data/photos.js';
import { useReducedMotion } from './ui.jsx';

// build.mjs gives each photo a content-hashed name and passes the map in as __PHOTO_URLS__.
const URLS = typeof __PHOTO_URLS__ !== 'undefined' ? __PHOTO_URLS__ : {};
const src = (id, small) => { const k = `${id}${small ? '-sm' : ''}`; return URLS[k] ?? `photos/${k}.webp`; };

/**
 * Responsive photo from src/photos (a 820px and a 1600px WebP).
 * If a file arrives broken (the Pages CDN has served empty copies), it tries the other size,
 * then hides itself so the card shows its plain background instead of broken-image alt text.
 */
export function Photo({ id, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', eager = false, alt }) {
  const p = PHOTOS[id];
  const [step, setStep] = useState(0); // 0 srcset · 1 the large file only · 2 gave up
  if (step === 2) return null;
  return (
    <img
      key={step}
      src={step === 0 ? src(id, true) : src(id)}
      srcSet={step === 0 ? `${src(id, true)} 820w, ${src(id)} 1600w` : undefined}
      sizes={step === 0 ? sizes : undefined}
      onError={() => setStep((s) => s + 1)}
      alt={alt ?? p?.alt ?? ''}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

/** "Photo: name · licence" with a link to the source page, as CC BY / BY-SA ask. */
export function PhotoCredit({ id, className = '' }) {
  const p = PHOTOS[id];
  if (!p) return null;
  const free = /CC0|Public domain/i.test(p.license);
  return (
    <a href={p.source} target="_blank" rel="noopener noreferrer" className={`hover:underline ${className}`}>
      Photo: {p.artist}{free ? '' : ` · ${p.license}`}
    </a>
  );
}

/**
 * Folder-shaped photo card (raised tab on the left) that cross-fades through slides with a slow zoom.
 * Children sit on top of the photos, over a dark wash for contrast.
 */
export function PhotoStage({ slides, interval = 5200, children, className = '' }) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(() => new Set([0]));
  useEffect(() => {
    if (reduced || slides.length < 2) return undefined;
    const t = setInterval(() => {
      if (document.hidden) return;
      setI((n) => {
        const next = (n + 1) % slides.length;
        setSeen((s) => (s.has(next) && s.has((next + 1) % slides.length) ? s : new Set([...s, next, (next + 1) % slides.length])));
        return next;
      });
    }, interval);
    return () => clearInterval(t);
  }, [reduced, slides.length, interval]);
  const cur = slides[i];

  return (
    <div className={`photo-stage relative isolate overflow-hidden rounded-[28px] bg-[#0F1220] ${className}`}>
      {slides.map((s, n) => (
        <div key={s.photo} className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${n === i ? 'opacity-100' : 'opacity-0'}`} aria-hidden={n !== i}>
          {seen.has(n) && <Photo id={s.photo} eager={n === 0} className={n === i && !reduced ? 'kenburns' : ''} sizes="(min-width: 1024px) 640px, 100vw" />}
        </div>
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(11,14,30,.86)_0%,rgba(11,14,30,.6)_48%,rgba(11,14,30,.12)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgba(11,14,30,.75),transparent)]" />
      <span className="stage-notch" aria-hidden="true" />
      <div className="relative z-[1]">{children}</div>
      <div className="absolute bottom-3 right-4 z-[1] flex items-center gap-2 text-[11px] text-white/75">
        <span className="font-semibold text-white/90">{cur.place}</span>
        <span aria-hidden="true">·</span>
        <PhotoCredit id={cur.photo} />
      </div>
    </div>
  );
}
