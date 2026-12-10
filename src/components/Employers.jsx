import { useMemo } from 'react';
import { ArrowDown, ArrowRight, Check, Star, Video } from 'lucide-react';
import { EMPLOYER_STEPS, FIGURES, PRICING, ROUTES } from '../data/content.js';
import { useStored } from '../lib/storage.js';
import { AudienceSwitch } from './Hero.jsx';
import { Folder, Section, SectionHead, Seg } from './ui.jsx';

const WINDOW = { asap: 12, six: 26, flex: 52 };
const RANK = { best: 3, good: 2, maybe: 1, no: 0 };
const FIT = {
  best: { label: 'Best fit', cls: 'bg-brand text-brand-on', bar: 'bg-brand' },
  good: { label: 'Good fit', cls: 'bg-brand-soft text-brand-ink', bar: 'bg-brand' },
  maybe: { label: 'Possible', cls: 'bg-honey-soft text-honey-ink', bar: 'bg-honey' },
  no: { label: 'Not a fit', cls: 'bg-surface-2 text-muted', bar: 'bg-line' },
};
const AXIS = 28;

function evaluate(route, f) {
  let fit; let why;
  switch (route.id) {
    case 'blue':
      if (f.recognition === 'partial') { fit = 'no'; why = 'Regulated roles need recognition before a Blue Card.'; }
      else if (f.recognition === 'vocational') { fit = 'no'; why = 'Needs a university degree (IT specialists with three years\' experience excepted).'; }
      else if (f.salary === 'below') { fit = 'maybe'; why = 'Below the Blue Card threshold. A regular skilled-worker permit (§18b) may still work.'; }
      else if (f.recognition === 'unchecked') { fit = 'maybe'; why = 'Check the degree in anabin first. If it matches, this is the fast lane.'; }
      else { fit = 'good'; why = f.salary === 'reduced' ? 'Works at the reduced threshold for shortage roles and recent graduates.' : 'Recognised degree and a salary above the threshold: the fast lane.'; }
      break;
    case 'partner':
      if (f.recognition === 'recognised') { fit = 'no'; why = 'Not needed: the qualification is already recognised.'; }
      else if (f.german === 'a1') { fit = 'maybe'; why = 'Needs A2 German first. A short course closes that gap.'; }
      else if (f.recognition === 'unchecked') { fit = 'maybe'; why = 'Possible if the recognition check shows gaps.'; }
      else { fit = 'good'; why = 'Made for this: start work now, close the gaps on the job.'; }
      break;
    case 'chance':
      if (f.inGermany) { fit = 'no'; why = 'Not needed: the candidate already lives in Germany.'; }
      else if (f.urgency === 'asap') { fit = 'no'; why = 'Too slow for an urgent hire: the candidate applies on their own first.'; }
      else if (f.german === 'a1') { fit = 'maybe'; why = 'Works with B2 English instead of German. Good for a trial before you commit.'; }
      else { fit = f.urgency === 'flex' ? 'good' : 'maybe'; why = 'Good for trial work before you commit to a hire.'; }
      break;
    default:
      if (f.inGermany) { fit = 'best'; why = 'Fastest: no embassy step, only a status switch.'; }
      else { fit = 'no'; why = 'Only for candidates who already live in Germany.'; }
  }
  let late = null;
  if (fit !== 'no') {
    if (route.weeks[0] > WINDOW[f.urgency]) {
      late = 'Likely slower than your deadline.';
      fit = fit === 'best' ? 'good' : fit === 'good' ? 'maybe' : fit;
    } else if (route.weeks[1] > WINDOW[f.urgency]) {
      late = 'May run past your deadline.';
    }
  }
  return { fit, why, late };
}

const FILTERS = [
  { key: 'urgency', label: 'When do you need them?', options: [{ value: 'asap', label: 'Within 3 months' }, { value: 'six', label: '3–6 months' }, { value: 'flex', label: 'Flexible' }] },
  { key: 'recognition', label: 'Degree or qualification', options: [{ value: 'recognised', label: 'Recognised degree' }, { value: 'partial', label: 'Regulated, gaps to close' }, { value: 'vocational', label: 'Vocational training' }, { value: 'unchecked', label: 'Not checked yet' }] },
  { key: 'german', label: 'Candidate\'s German', options: [{ value: 'a1', label: 'A1 or none' }, { value: 'a2', label: 'A2' }, { value: 'b1', label: 'B1' }, { value: 'b2', label: 'B2+' }] },
  { key: 'salary', label: `Gross salary a year (from ${FIGURES.blueCardFrom})`, options: [{ value: 'above', label: `${FIGURES.blueCard} or more` }, { value: 'reduced', label: '€48,109+ shortage role' }, { value: 'below', label: 'Below that' }] },
];

function Comparator({ onBook }) {
  const [f, setF] = useStored('employer-filters', { urgency: 'six', recognition: 'recognised', german: 'b1', salary: 'above', inGermany: false });
  const results = useMemo(() => ROUTES.map((r) => ({ ...r, ...evaluate(r, f) })), [f]);
  const best = [...results].filter((r) => r.fit !== 'no').sort((a, b) => RANK[b.fit] - RANK[a.fit] || a.weeks[0] - b.weeks[0])[0];
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  const pct = (w) => `${Math.min(100, (w / AXIS) * 100)}%`;
  const deadline = WINDOW[f.urgency];

  return (
    <div id="routes" className="scroll-mt-24">
      <div className="grid gap-6 rounded-[26px] bg-surface p-5 shadow-lift sm:p-7 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
        <div className="grid content-start gap-4">
          <h2 className="text-[22px] font-extrabold">Hiring route comparator</h2>
          {FILTERS.map((q) => (
            <div key={q.key}>
              <div className="field-label">{q.label}</div>
              <Seg options={q.options} value={f[q.key]} onChange={(v) => set(q.key, v)} label={q.label} size="sm" />
            </div>
          ))}
          <button type="button" role="switch" aria-checked={f.inGermany} onClick={() => set('inGermany', !f.inGermany)} className="flex min-h-[44px] items-center gap-3 text-left text-[15px] font-semibold">
            <span className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${f.inGermany ? 'bg-brand' : 'bg-line'}`}>
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-[left] ${f.inGermany ? 'left-6' : 'left-1'}`} />
            </span>
            The candidate already lives in Germany
          </button>
        </div>

        <div className="flex flex-col">
          {best && (
            <div className="rounded-2xl bg-brand-soft p-4 text-brand-ink">
              <div className="flex items-center gap-2 text-[13px] font-bold"><Star size={15} aria-hidden="true" /> Recommended for this role</div>
              <div className="mt-1 text-[24px] font-extrabold leading-tight">{best.name}</div>
              <p className="text-[15px]">{best.why} Typically <span className="num font-bold">{best.weeks[0]}–{best.weeks[1]} weeks</span> to a first working day.</p>
            </div>
          )}
          <div className="mt-5 grid gap-3" aria-label="Time to a first working day, in weeks">
            {results.map((r) => (
              <div key={r.id} className="grid grid-cols-[minmax(0,128px)_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[minmax(0,170px)_minmax(0,1fr)]">
                <span className={`text-[14px] font-bold leading-tight ${r.fit === 'no' ? 'text-muted' : ''}`}>{r.name}</span>
                <span className="relative h-8 rounded-full bg-surface-2">
                  <span className={`absolute inset-y-0 left-0 rounded-full opacity-35 ${FIT[r.fit].bar}`} style={{ width: pct(r.weeks[1]) }} />
                  <span className={`absolute inset-y-0 left-0 rounded-full ${FIT[r.fit].bar}`} style={{ width: pct(r.weeks[0]) }} />
                  <span className="num absolute inset-y-0 flex items-center px-2 text-[12px] font-bold"
                    style={r.weeks[1] / AXIS > 0.62 ? { right: `${100 - (r.weeks[1] / AXIS) * 100}%` } : { left: pct(r.weeks[1]) }}>
                    {r.weeks[0]}–{r.weeks[1]} wk
                  </span>
                </span>
              </div>
            ))}
            <div className="grid grid-cols-[minmax(0,128px)_minmax(0,1fr)] gap-3 sm:grid-cols-[minmax(0,170px)_minmax(0,1fr)]">
              <span />
              <div className="relative h-6 text-[12px] text-muted">
                {[0, 8, 16, 24].map((w) => <span key={w} className="num absolute -translate-x-1/2" style={{ left: pct(w) }}>{w === 0 ? 'offer' : `${w} wk`}</span>)}
              </div>
            </div>
          </div>
          <p className="mt-1 text-[13px] text-muted">
            {deadline <= AXIS ? <>Your deadline: about <span className="num font-bold text-ink">{deadline} weeks</span>. </> : 'No fixed deadline. '}
            Dark bar: fastest typical case; light bar: slower cases. From signed offer to first working day, with good paperwork.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-x-5 gap-y-8 md:grid-cols-2 xl:grid-cols-4">
        {results.map((r) => {
          const Icon = r.icon;
          return (
            <Folder key={r.id} tone={r.fit === 'no' ? 'paper' : r.id === best?.id ? 'brand' : 'paper'} tab={r.tagline} icon={Icon} className={r.fit === 'no' ? 'opacity-70' : ''} bodyClass="flex h-full flex-col p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`chip ${FIT[r.fit].cls}`}>{FIT[r.fit].label}</span>
                {r.id === best?.id && <span className="chip bg-honey-soft text-honey-ink"><Star size={13} aria-hidden="true" /> Recommended</span>}
              </div>
              <h3 className="mt-3 text-[20px] font-extrabold leading-tight">{r.name}</h3>
              <p className="mt-1 text-[14px] font-semibold">{r.why}</p>
              {r.late && <p className="mt-1 text-[14px] font-semibold text-clay-ink">{r.late}</p>}
              <dl className="mt-4 grid gap-3 border-t border-line pt-4 text-[14px]">
                {[['Suits', r.who], ['What you do', r.you], ['What they need', r.needs], ['Watch out', r.watch]].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-bold">{k}</dt>
                    <dd className="text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            </Folder>
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-primary" onClick={() => onBook({ role: 'employer', topic: 'Hiring internationally', note: best ? `Route comparator suggests: ${best.name}.` : '' })}>
          <Video size={17} aria-hidden="true" /> Check this route with us, free
        </button>
        <p className="text-[13px] text-muted">General guidance, not legal advice. Figures checked December 2026.</p>
      </div>
    </div>
  );
}

export default function Employers({ view, onSwitch, onBook, go }) {
  return (
    <>
      <section id="employers-top" className="band !pb-8 scroll-mt-24">
        <div className="wrap">
          <AudienceSwitch view={view} onSwitch={onSwitch} />
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
            <div>
              <h1 className="h-display max-w-[17ch]">Hire international talent who arrive ready to work.</h1>
              <p className="lede mt-5">
                Pre-screened candidates with checked German levels, and the right route mapped before you commit. You pay a fixed fee per role. Candidates never pay.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary" onClick={() => onBook({ role: 'employer', topic: 'Hiring internationally' })}>
                  <Video size={17} aria-hidden="true" /> Book a free hiring call
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => go('pricing')}>See pricing <ArrowDown size={16} aria-hidden="true" /></button>
              </div>
            </div>
            <Folder tone="honey" tab="In your free first call" bodyClass="p-5">
              <ul className="grid gap-2.5 text-[15px]">
                {['Is this role a Blue Card, a Recognition Partnership or an Opportunity Card hire?', 'A realistic timeline from offer to first day', 'What the candidate pays: nothing, ever'].map((t) => (
                  <li key={t} className="flex gap-2.5"><Check size={18} className="mt-0.5 shrink-0" aria-hidden="true" />{t}</li>
                ))}
              </ul>
              <p className="mt-3 text-[13px]">20 minutes, in English or German.</p>
            </Folder>
          </div>
        </div>
      </section>

      <Section className="!pt-4">
        <Comparator onBook={onBook} />
      </Section>

      <Section className="bg-surface-2">
        <SectionHead title="How hiring with us works" lede="One team from the first call to your hire's first quarter, in English or German." />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EMPLOYER_STEPS.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="relative rounded-3xl bg-surface p-5">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand-ink"><Icon size={20} aria-hidden="true" /></span>
                {i < EMPLOYER_STEPS.length - 1 && <ArrowRight size={18} className="hidden text-muted lg:block" aria-hidden="true" />}
              </div>
              <h3 className="mt-4 text-[18px] font-extrabold">{title}</h3>
              <p className="mt-1 text-[15px] text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="pricing" className="scroll-mt-20">
        <SectionHead title="Transparent pricing" lede="Fees are agreed in writing before we start, and only employers pay them." />
        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {PRICING.map((p) => (
            <Folder key={p.id} tone={p.tone} tab={p.featured ? 'Most employers start here' : p.name} bodyClass="flex h-full flex-col p-5 sm:p-6">
              <h3 className="text-[18px] font-extrabold">{p.name}</h3>
              <div className="mt-3 text-[34px] font-extrabold leading-none tracking-tight">{p.price}</div>
              <div className="mt-1 text-[14px] text-muted">{p.unit}</div>
              <ul className="mt-4 grid gap-2 text-[15px]">
                {p.points.map((pt) => <li key={pt} className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{pt}</li>)}
              </ul>
              <div className="mt-auto pt-5">
                {p.cta ? (
                  <button type="button" className={`btn btn-sm ${p.featured ? 'btn-primary' : 'btn-ghost'}`} onClick={() => onBook({ role: 'employer', topic: 'Hiring internationally', note: `Interested in: ${p.name}.` })}>
                    {p.cta} <ArrowRight size={15} aria-hidden="true" />
                  </button>
                ) : (
                  <p className="text-[14px] font-bold text-honey-ink">Our promise to every candidate.</p>
                )}
              </div>
            </Folder>
          ))}
        </div>
      </Section>
    </>
  );
}
