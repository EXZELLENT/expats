import { useState } from 'react';
import { ArrowRight, CircleCheck, FileCheck2, MapPin, Scale, Search, Users, Video } from 'lucide-react';
import { CITIES, FIGURES, LINKS } from '../data/content.js';
import { Photo, PhotoCredit } from './Photo.jsx';
import { Ext, Section, SectionHead, Seg } from './ui.jsx';

const Q = [
  { key: 'passport', label: 'Your passport', options: [{ value: 'other', label: 'Non-EU' }, { value: 'eu', label: 'EU, EEA or Swiss' }] },
  { key: 'qual', label: 'Your qualification', options: [{ value: 'degree', label: 'University degree' }, { value: 'vocational', label: 'Vocational training' }, { value: 'none', label: 'No formal one' }] },
  { key: 'regulated', label: 'Is the profession regulated in Germany?', options: [{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }, { value: 'unsure', label: 'Not sure' }] },
  { key: 'anabin', label: 'What does anabin say about your degree?', options: [{ value: 'match', label: 'Listed as equivalent, H+ uni' }, { value: 'nomatch', label: 'Not listed' }, { value: 'unknown', label: 'Not checked' }], when: (a) => a.qual === 'degree' && a.regulated === 'no' && a.passport === 'other' },
];

const finder = { href: LINKS.recognitionFinder, label: 'Recognition Finder' };
const anabin = { href: LINKS.anabin, label: 'anabin' };
const zab = { href: LINKS.zab, label: 'ZAB' };

function verdict(a) {
  const nonEU = a.passport === 'other';
  if (a.regulated === 'unsure') {
    return { tone: 'honey', icon: Search, head: 'Check first', title: 'Find out if your profession is regulated', body: 'Two minutes with the official Recognition Finder answers it. Search your job title, note the competent body, then come back and pick yes or no.', links: [finder] };
  }
  if (a.regulated === 'yes') {
    return { tone: 'clay', icon: Scale, head: 'Formal recognition', title: 'You need Anerkennung before you work in it', body: `A German authority compares your qualification with the German one, then gives full recognition or a notice listing gaps you can close.${nonEU ? ' A Recognition Partnership lets you start working in Germany while you finish.' : ''}`, steps: ['Find your competent body', 'Certified copies and sworn translations', 'Apply; the authority decides within three months of a complete file'], links: [finder] };
  }
  if (a.qual === 'degree') {
    if (!nonEU) return { tone: 'brand', icon: CircleCheck, head: 'Apply directly', title: 'You can apply to jobs directly', body: 'No visa and no recognition needed for non-regulated jobs. A ZAB statement is optional, but it helps employers read a foreign degree at a glance.', links: [zab] };
    if (a.anabin === 'match') return { tone: 'brand', icon: CircleCheck, head: 'Apply directly', title: 'You can apply directly', body: 'An H+ university and a degree listed as equivalent usually cover the Blue Card or a skilled-worker visa. A ZAB statement is optional.', steps: ['Save the anabin entries for your university and degree', `Aim for an offer at or above ${FIGURES.blueCard} (${FIGURES.blueCardReduced} for shortage roles)`], links: [anabin] };
    return { tone: 'honey', icon: FileCheck2, head: 'ZAB check', title: 'Get a ZAB Statement of Comparability', body: `When anabin does not clearly list your degree, a ZAB statement proves it for the visa. It costs ${FIGURES.zabFee}; plan for a few months.`, steps: ['Check anabin once more for your exact degree name', 'Apply online at ZAB with your certificates', 'Keep applying to jobs while you wait'], links: [anabin, zab] };
  }
  if (a.qual === 'vocational') {
    if (!nonEU) return { tone: 'brand', icon: CircleCheck, head: 'Apply directly', title: 'You can apply directly', body: 'EU citizens need no recognition for non-regulated trades. A recognition decision can still help with pay grades.', links: [finder] };
    return { tone: 'honey', icon: FileCheck2, head: 'Recognition for the visa', title: 'Your training usually needs recognising', body: 'Non-EU vocational training is normally checked by IHK FOSA or the Chamber of Crafts before a skilled-worker visa. Alternatives: a Recognition Partnership, or the experience route with two years\' experience, a state-recognised qualification and a minimum salary.', links: [finder] };
  }
  if (!nonEU) return { tone: 'brand', icon: CircleCheck, head: 'Apply directly', title: 'You can apply directly', body: 'EU citizens can take any non-regulated job. Workplace German opens the most doors.' };
  return { tone: 'clay', icon: Scale, head: 'Talk to us first', title: 'Routes are limited, but not closed', body: 'Most work visas need a recognised qualification. One exception: IT specialists with at least three years\' experience in the last seven can get a Blue Card without a degree, at the reduced salary threshold.' };
}

const TONES = {
  brand: { box: 'bg-brand-soft', ink: 'text-brand-ink', dot: 'bg-brand text-brand-on' },
  honey: { box: 'bg-honey-soft', ink: 'text-honey-ink', dot: 'bg-honey text-[#3a2604]' },
  clay: { box: 'bg-clay-soft', ink: 'text-clay-ink', dot: 'bg-clay text-white' },
};

function QuickCheck({ onBook }) {
  const [a, setA] = useState({ passport: 'other', qual: 'degree', regulated: 'no', anabin: 'unknown' });
  const v = verdict(a);
  const t = TONES[v.tone];
  const Icon = v.icon;
  return (
    <div id="quickcheck" className="scroll-mt-24 grid gap-5 rounded-[26px] bg-surface p-5 shadow-soft sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        <h3 className="text-[22px] font-extrabold">Recognition & visa Quick-Check</h3>
        <p className="mt-1 text-[15px] text-muted">Do you need formal Anerkennung, a ZAB statement, or can you apply directly?</p>
        <div className="mt-5 grid gap-4">
          {Q.filter((q) => !q.when || q.when(a)).map((q) => (
            <div key={q.key}>
              <div className="field-label">{q.label}</div>
              <Seg options={q.options} value={a[q.key]} onChange={(val) => setA((s) => ({ ...s, [q.key]: val }))} label={q.label} size="sm" />
            </div>
          ))}
        </div>
      </div>
      <div className={`flex flex-col rounded-3xl p-5 sm:p-6 ${t.box}`} aria-live="polite">
        <span className={`chip self-start bg-surface ${t.ink}`}><Icon size={15} aria-hidden="true" /> {v.head}</span>
        <h4 key={v.title} className={`fade-swap mt-3 text-[24px] font-extrabold leading-tight ${t.ink}`}>{v.title}</h4>
        <p className="mt-2 text-[15px]">{v.body}</p>
        {v.steps && (
          <ol className="mt-3 grid gap-2">
            {v.steps.map((s, i) => (
              <li key={s} className="flex gap-2.5 text-[15px]"><span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] font-bold ${t.dot}`}>{i + 1}</span>{s}</li>
            ))}
          </ol>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-[15px]">
          {v.links?.map((l) => <Ext key={l.href} href={l.href}>{l.label}</Ext>)}
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onBook({ topic: 'Recognition' })}><Video size={15} aria-hidden="true" /> Ask an advisor</button>
        </div>
        <p className="mt-4 text-[13px] opacity-80">General guidance, not legal advice. Rules differ by state and profession.</p>
      </div>
    </div>
  );
}

const METRICS = [
  { value: 'flat', label: '1-bed flat', get: (c) => c.flat, note: 'warm rent, new lease' },
  { value: 'room', label: 'Room in a shared flat', get: (c) => c.room, note: 'WG room, warm rent' },
  { value: 'budget', label: 'Monthly budget', get: (c) => c.flat + c.living, note: '1-bed flat plus day-to-day costs, one person' },
];

function CitySnapshot({ city, setCity, onJoin }) {
  const [metric, setMetric] = useState('flat');
  const m = METRICS.find((x) => x.value === metric);
  const max = Math.max(...CITIES.map(m.get));
  const rows = [...CITIES].sort((x, y) => m.get(y) - m.get(x));
  const c = CITIES.find((x) => x.id === city) ?? CITIES[5];
  const eur = (n) => `€${n.toLocaleString('en')}`;
  return (
    <div id="cities" className="scroll-mt-24 grid gap-5 rounded-[26px] bg-surface p-5 shadow-soft sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        <h3 className="text-[22px] font-extrabold">City cost & lifestyle snapshot</h3>
        <p className="mt-1 text-[15px] text-muted">Per month, {m.note}. Tap a city for its job scene.</p>
        <div className="mt-4"><Seg options={METRICS} value={metric} onChange={setMetric} label="Compare by" size="sm" /></div>
        <ul className="mt-5 grid gap-1.5">
          {rows.map((r) => {
            const on = r.id === c.id;
            return (
              <li key={r.id}>
                <button type="button" aria-pressed={on} onClick={() => setCity(r.id)}
                  className={`grid w-full grid-cols-[minmax(0,92px)_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors ${on ? 'bg-brand-soft' : 'hover:bg-surface-2'}`}>
                  <span className={`truncate text-[14px] ${on ? 'font-extrabold' : 'font-semibold'}`}>{r.name}</span>
                  <span className="h-3.5 rounded-full bg-surface-2">
                    <span className={`block h-full rounded-full transition-[width] duration-500 ${on ? 'bg-brand' : r.id === 'cottbus' ? 'bg-honey' : 'bg-quiet'}`} style={{ width: `${(m.get(r) / max) * 100}%` }} />
                  </span>
                  <span className="num w-[64px] text-right text-[14px] font-bold">{eur(m.get(r))}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-[13px] text-muted">Rough 2026 estimates, rounded. Check current listings before you decide.</p>
      </div>

      <div key={c.id} className="fade-swap flex flex-col rounded-3xl bg-surface-2 p-5 sm:p-6">
        <div className="relative -mx-2 -mt-2 mb-4 aspect-[16/8] overflow-hidden rounded-2xl sm:-mx-3 sm:-mt-3">
          <Photo id={c.id} sizes="(min-width: 1024px) 560px, 92vw" />
          <PhotoCredit id={c.id} className="absolute bottom-1.5 right-2.5 rounded-full bg-black/45 px-2 py-0.5 text-[10.5px] text-white/90" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip bg-surface"><MapPin size={14} aria-hidden="true" /> {c.state}</span>
          {c.id === 'cottbus' && <span className="chip bg-honey-soft text-honey-ink">Our home base</span>}
        </div>
        <h4 className="mt-2 text-[30px] font-extrabold leading-tight">{c.name}</h4>
        <p className="mt-1.5 text-[15px]">{c.vibe}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[['1-bed flat', c.flat], ['Day-to-day', c.living], ['Together', c.flat + c.living]].map(([l, n]) => (
            <div key={l} className="rounded-2xl bg-surface px-2 py-3">
              <div className="num text-[19px] font-extrabold">{eur(n)}</div>
              <div className="text-[12px] text-muted">{l}</div>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <div className="text-[13px] font-bold text-muted">Where the jobs are</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">{c.sectors.map((s) => <span key={s} className="chip bg-surface">{s}</span>)}</div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[14px]">
          <span className="inline-flex items-center gap-2">
            <span className="font-bold text-muted">English at work</span>
            <span className="inline-flex gap-1" role="img" aria-label={`${c.english} of 5`}>
              {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-2.5 w-5 rounded-full ${n <= c.english ? 'bg-brand' : 'bg-line'}`} />)}
            </span>
          </span>
          <span><span className="font-bold text-muted">Good for:</span> {c.goodFor}</span>
        </div>
        <p className="mt-3 text-[13px] text-muted">Deutschlandticket: {FIGURES.dTicket} a month for all local and regional transport ({FIGURES.dTicketNext}).</p>
        <div className="mt-auto pt-4">
          <button type="button" className="btn btn-soft btn-sm" onClick={() => onJoin({ city: c.id === 'cottbus' ? 'Cottbus & Brandenburg' : c.name })}>
            <Users size={15} aria-hidden="true" /> Join the {c.name} circle <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Tools({ city, setCity, onBook, onJoin }) {
  return (
    <Section id="tools" className="scroll-mt-20 bg-surface-2">
      <SectionHead title="Two quick checks before you spend money" lede="Find out which paperwork you really need, and what a month costs in the city you have in mind." />
      <div className="grid gap-6">
        <QuickCheck onBook={onBook} />
        <CitySnapshot city={city} setCity={setCity} onJoin={onJoin} />
      </div>
    </Section>
  );
}
