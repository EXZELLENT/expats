import { useEffect, useState } from 'react';
import { ArrowRight, Building2, Plane, Video } from 'lucide-react';
import { CITIES, GREETINGS, HERO_SLIDES, PULSE } from '../data/content.js';
import CoPilot from './CoPilot.jsx';
import { Photo, PhotoStage } from './Photo.jsx';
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
    const t = setInterval(() => { if (!document.hidden) setI((n) => (n + 1) % GREETINGS.length); }, 3200);
    return () => clearInterval(t);
  }, [reduced]);
  const g = GREETINGS[i];
  return (
    <div className="min-h-[64px]" aria-hidden="true">
      <div key={g.text} className="fade-swap">
        <p lang={g.lang} dir={g.dir ?? 'ltr'} className="text-[clamp(22px,2.4vw,28px)] font-bold leading-tight text-brand-ink">{g.text}</p>
        <p className="mt-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted">{g.line}<span className="ml-2 font-semibold normal-case tracking-normal opacity-80">· {g.name}</span></p>
      </div>
    </div>
  );
}

export default function Hero({ view, onSwitch, answers, plan, onComplete, onReset, go, onBook }) {
  return (
    <section id="top" className="band !pb-10 !pt-8 scroll-mt-24 sm:!pt-10">
      <div className="wrap">
        <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]">
          <div className="min-w-0">
            <AudienceSwitch view={view} onSwitch={onSwitch} />
            <div className="mt-7"><Greeting /></div>
            <p className="sr-only">Welcome to Germany, in {GREETINGS.length} languages.</p>
            <h1 className="h-display mt-3 max-w-[17ch]">Your career and life in Germany, without the guesswork.</h1>
            <PhotoStage slides={HERO_SLIDES} className="mt-7 min-h-[360px]">
              <div className="max-w-[440px] px-6 pb-14 pt-12 text-white sm:px-8 sm:pt-14">
                <p className="text-[17px] leading-relaxed sm:text-[18px]">
                  Five questions give you a <strong className="font-semibold">personal route</strong>: recognition, a German CV, the right visa and your first weeks. Real people help when it gets tricky, and <strong className="font-semibold">candidates never pay</strong>.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" className="btn btn-primary" onClick={() => go('copilot')}>
                    Start my plan <ArrowRight size={17} aria-hidden="true" />
                  </button>
                  <button type="button" className="btn border-[1.5px] border-white/70 text-white hover:bg-white/10" onClick={() => onBook()}>
                    <Video size={17} aria-hidden="true" /> Talk to a person, free
                  </button>
                </div>
              </div>
            </PhotoStage>
          </div>
          <div className="lg:pt-[52px]">
            <CoPilot answers={answers} plan={plan} onComplete={onComplete} onReset={onReset} go={go} />
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {PULSE.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 rounded-2xl bg-surface px-3.5 py-2.5 text-[14px] font-semibold shadow-soft">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-ink"><Icon size={16} aria-hidden="true" /></span>
              {label}
            </li>
          ))}
        </ul>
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
              className="group relative w-full rounded-2xl p-2 pb-3 text-left transition-colors hover:bg-surface">
              <span className="block aspect-[4/3] overflow-hidden rounded-xl bg-surface-2">
                <Photo id={c.id} sizes="200px" className="transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[16px] font-extrabold">{c.id === 'cottbus' && <span className="h-2 w-2 rounded-full bg-honey" aria-hidden="true" />}{c.name}</span>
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
