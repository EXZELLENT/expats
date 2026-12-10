import { useEffect, useState } from 'react';
import { ArrowRight, Building2, Globe, Plane, Video } from 'lucide-react';
import { CITIES, GREETINGS, PULSE } from '../data/content.js';
import { Landmark } from './Art.jsx';
import CoPilot from './CoPilot.jsx';
import { useReducedMotion } from './ui.jsx';

export function AudienceSwitch({ view, onSwitch }) {
  const items = [
    { value: 'internationals', label: 'I am building my life in Germany', short: 'Internationals', icon: Plane },
    { value: 'employers', label: 'I am hiring in Germany', short: 'Employers', icon: Building2 },
  ];
  return (
    <div className="seg !rounded-2xl sm:!rounded-full" role="radiogroup" aria-label="Who is this for?">
      {items.map((it) => {
        const Icon = it.icon;
        return (
          <button key={it.value} type="button" role="radio" aria-checked={view === it.value} onClick={() => onSwitch(it.value)} className="inline-flex items-center gap-2">
            <Icon size={15} aria-hidden="true" />
            <span className="sm:hidden">{it.short}</span>
            <span className="hidden sm:inline">{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function Greeting() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % GREETINGS.length), 2400);
    return () => clearInterval(t);
  }, [reduced]);
  const g = GREETINGS[i];
  return (
    <div className="flex min-h-[40px] flex-wrap items-center gap-x-3 gap-y-1">
      <Globe size={20} className="text-brand" aria-hidden="true" />
      <span key={g.text} lang={g.lang} dir={g.dir ?? 'ltr'} className="fade-swap text-[24px] font-extrabold text-brand-ink" aria-hidden="true">{g.text}</span>
      <span key={`${g.text}-n`} className="fade-swap text-[14px] font-semibold text-muted" aria-hidden="true">{g.name}</span>
      <span className="sr-only">{GREETINGS.map((x) => x.text).join(' · ')}</span>
    </div>
  );
}

export default function Hero({ view, onSwitch, answers, plan, onComplete, onReset, go, onBook }) {
  return (
    <section id="top" className="band !pb-10 scroll-mt-24">
      <div className="wrap">
        <div className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)]">
          <div className="lg:col-start-1 lg:row-start-1 lg:pt-6">
            <AudienceSwitch view={view} onSwitch={onSwitch} />
            <div className="mt-8"><Greeting /></div>
            <h1 className="h-display mt-3 max-w-[15ch]">Your career and life in Germany, without the guesswork.</h1>
            <p className="lede mt-5">
              Five questions give you a personal route: recognition, a German CV, the right visa and your first weeks. Real people help when it gets tricky, and candidates never pay.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" className="btn btn-primary" onClick={() => go('copilot')}>
                Start my plan <ArrowRight size={17} aria-hidden="true" />
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => onBook()}>
                <Video size={17} aria-hidden="true" /> Talk to a person, free
              </button>
            </div>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <CoPilot answers={answers} plan={plan} onComplete={onComplete} onReset={onReset} go={go} />
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <ul className="grid max-w-[560px] grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PULSE.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 rounded-2xl bg-surface px-3.5 py-2.5 text-[14px] font-semibold shadow-soft">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-ink"><Icon size={16} aria-hidden="true" /></span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <CityRail go={go} />
      </div>
    </section>
  );
}

function CityRail({ go }) {
  return (
    <div className="mt-14">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-[18px] font-extrabold">Six cities, side by side</h2>
        <p className="text-[14px] text-muted">Tap a city to compare rent, budget and job scene.</p>
      </div>
      <div className="relative">
        <ul className="hscroll sm:!grid sm:grid-cols-3 sm:!overflow-visible lg:grid-cols-6">
          {CITIES.map((c) => (
            <li key={c.id} className="w-[42vw] max-w-[200px] sm:w-auto sm:max-w-none">
            <button type="button" onClick={() => go('cities', { city: c.id })} aria-label={`Compare ${c.name}: 1-bed flat about €${c.flat.toLocaleString('en')} a month`}
              className="group relative w-full rounded-2xl px-2 pb-3 pt-1 text-left transition-colors hover:bg-surface">
              <Landmark city={c.id} className="h-[84px] w-full transition-transform group-hover:-translate-y-0.5" />
              <span className="relative mt-1 block h-[3px] rounded-full bg-line" aria-hidden="true">
                <span className={`absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] ${c.id === 'cottbus' ? 'border-[color:var(--clay)] bg-honey' : 'border-[color:var(--brand)] bg-bg'}`} />
              </span>
              <span className="mt-3 block text-center text-[16px] font-extrabold">{c.name}</span>
              <span className="block text-center text-[13px] text-muted">
                {c.id === 'cottbus' ? 'Our home base · ' : ''}1-bed about <span className="num">€{c.flat.toLocaleString('en')}</span>
              </span>
            </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
