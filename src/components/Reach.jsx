import { useEffect, useMemo, useRef, useState } from 'react';
import { Earth, MapPin } from 'lucide-react';
import { COMMON_ORIGINS, GLOBE_CITIES } from '../data/content.js';
import { Section, SectionHead, Seg, useReducedMotion } from './ui.jsx';

const regionName = (() => {
  try { const d = new Intl.DisplayNames(['en'], { type: 'region' }); return (code) => d.of(code) ?? code; } catch { return (code) => code; }
})();
const fmt = (n) => n.toLocaleString('en');

/**
 * Loads the globe (three.js + map data, a content-hashed file from build.mjs) once, on demand.
 * The Pages CDN has served empty copies of files, so a load that defines nothing is tried once more.
 */
const GLOBE_URL = typeof __GLOBE_URL__ !== 'undefined' ? __GLOBE_URL__ : 'globe.js';
let globeScript;
function addGlobeScript(url) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = url;
    s.async = true;
    s.onload = () => (window.ExpatsGlobe ? resolve(window.ExpatsGlobe) : reject(new Error('globe missing')));
    s.onerror = () => reject(new Error('globe failed to load'));
    document.head.appendChild(s);
  });
}
function loadGlobe() {
  if (window.ExpatsGlobe) return Promise.resolve(window.ExpatsGlobe);
  globeScript ??= addGlobeScript(GLOBE_URL)
    .catch(() => addGlobeScript(`${GLOBE_URL}?retry=${Date.now()}`))
    .catch((e) => { globeScript = undefined; throw e; });
  return globeScript;
}

function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

/**
 * reach.json is written at deploy time from analytics (scripts/reach.mjs). It only holds
 * country-level counts. Without it the globe shows common routes into Germany and no numbers.
 */
function useReach() {
  const [reach, setReach] = useState(null);
  useEffect(() => {
    let live = true;
    fetch('reach.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (live && j?.scopes) setReach(j); })
      .catch(() => {});
    return () => { live = false; };
  }, []);
  return reach;
}

export default function Reach() {
  const reduced = useReducedMotion();
  const reach = useReach();
  const scopes = reach ? Object.entries(reach.scopes).filter(([, s]) => s?.total > 0) : [];
  const [scopeId, setScopeId] = useState('all');
  const scope = scopes.find(([id]) => id === scopeId)?.[1] ?? scopes[0]?.[1] ?? null;

  const origins = useMemo(
    () => (scope ? scope.countries.filter((c) => c.code !== 'DE').map((c) => ({ code: c.code, value: c.visitors })) : COMMON_ORIGINS.map((code) => ({ code }))),
    [scope],
  );

  const box = useRef(null);
  const handle = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | loading | ready | off
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    if (!webglOk()) { setStatus('off'); return undefined; }
    let cancelled = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setStatus('loading');
      loadGlobe()
        .then((G) => {
          if (cancelled) return;
          handle.current = G.mount(el, { cities: GLOBE_CITIES, origins, reduced });
          setStatus('ready');
        })
        .catch(() => !cancelled && setStatus('off'));
    }, { rootMargin: '300px' });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); handle.current?.destroy(); handle.current = null; };
    // Mount once; data and motion changes go through update() below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { handle.current?.update({ origins, reduced }); }, [origins, reduced]);

  const top = scope ? scope.countries.filter((c) => c.code !== 'DE').slice(0, 6) : [];
  const updated = reach?.updated ? new Date(reach.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

  return (
    <Section id="reach" className="scroll-mt-20 overflow-hidden">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
        <div>
          {scope ? (
            <>
              <SectionHead
                title="People find us from all over the world"
                lede={`Where visitors to ${scope.label} came from ${reach.period}. Counted without cookies, by country only.`}
              />
              {scopes.length > 1 && (
                <div className="-mt-3 mb-6">
                  <Seg size="sm" label="Which sites" value={scopeId} onChange={setScopeId} options={scopes.map(([id, s]) => ({ value: id, label: s.short }))} />
                </div>
              )}
              <dl className="grid max-w-[460px] grid-cols-2 gap-3">
                <div className="rounded-2xl bg-surface p-4 shadow-soft">
                  <dt className="text-[13px] font-semibold text-muted">Visitors</dt>
                  <dd className="num text-[32px] font-bold leading-tight">{fmt(scope.total)}</dd>
                </div>
                <div className="rounded-2xl bg-surface p-4 shadow-soft">
                  <dt className="text-[13px] font-semibold text-muted">Countries</dt>
                  <dd className="num text-[32px] font-bold leading-tight">{fmt(scope.countryCount ?? scope.countries.length)}</dd>
                </div>
              </dl>
              <h3 className="mt-7 text-[15px] font-bold">Most visitors from outside Germany</h3>
              <ol className="mt-3 grid max-w-[460px] gap-1.5">
                {top.map((c, i) => (
                  <li key={c.code} className="grid grid-cols-[22px_minmax(0,1fr)_auto] items-center gap-3 text-[15px]">
                    <span className="num text-[13px] font-bold text-muted">{i + 1}</span>
                    <span className="relative h-8 overflow-hidden rounded-lg bg-surface-2">
                      <span className="absolute inset-y-0 left-0 rounded-lg bg-clay-soft" style={{ width: `${(c.visitors / top[0].visitors) * 100}%` }} />
                      <span className="relative flex h-full items-center px-3 font-semibold">{regionName(c.code)}</span>
                    </span>
                    <span className="num w-[56px] text-right font-bold">{fmt(c.visitors)}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-[13px] text-muted">Source: {reach.source}, updated {updated}. Countries with fewer than {reach.minPerCountry ?? 3} visitors are left out.</p>
            </>
          ) : (
            <>
              <SectionHead
                title="From anywhere to Germany"
                lede="People reach Germany from every continent. These are some of the most common routes in, and they all end somewhere on our map of German cities."
              />
              <ul className="flex max-w-[520px] flex-wrap gap-2">
                {COMMON_ORIGINS.map((code) => <li key={code} className="chip bg-surface shadow-soft">{regionName(code)}</li>)}
              </ul>
            </>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px]">
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-honey" aria-hidden="true" /> Cottbus, our home base</span>
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[color:var(--clay)]" aria-hidden="true" /> {scope ? 'Visitors by country' : 'Common home countries'}</span>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[560px]">
          <div ref={box} className="absolute inset-0" />
          {status !== 'ready' && (
            <div className="pointer-events-none absolute inset-[9%] grid place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--brand-soft),var(--surface-2)_70%)]" aria-hidden="true">
              {status === 'off' ? <Earth size={72} className="text-brand opacity-60" /> : <span className="h-10 w-10 animate-spin rounded-full border-4 border-[color:var(--brand)] border-t-transparent opacity-60" />}
            </div>
          )}
          <p className="absolute bottom-0 right-0 flex items-center gap-1.5 text-[12px] text-muted"><MapPin size={13} aria-hidden="true" /> {status === 'ready' && !reduced ? 'Drag to turn the globe' : 'Map data: Natural Earth'}</p>
        </div>
      </div>
    </Section>
  );
}
