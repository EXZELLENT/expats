import { ArrowRight, ArrowUpRight, Clock, Languages, Star, UserRound, Users, Video } from 'lucide-react';
import { LINKS, PILLARS } from '../data/content.js';
import { durationLabel, levelLabel, planToText, weekLabel } from '../lib/plan.js';
import { Photo } from './Photo.jsx';
import { CopyButton, Ext, Folder, Section, SectionHead } from './ui.jsx';

/** Runs a plan step's shortcut. Language Lab is an outside link, so it is rendered as one. */
export function ToolButton({ tool, go, onBook, className = 'btn btn-ghost btn-sm max-w-full whitespace-normal text-left' }) {
  if (tool.kind === 'lab') {
    return (
      <a href={LINKS.languageLab} target="_blank" rel="noopener noreferrer" className={className}>
        <Languages size={15} aria-hidden="true" /> {tool.label} <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    );
  }
  const run = () => {
    if (tool.kind === 'book') return onBook();
    if (tool.kind === 'checklist') return go('checklists', { tab: tool.tab });
    if (tool.kind === 'quickcheck') return go('quickcheck');
    if (tool.kind === 'studio') return go('studio');
    if (tool.kind === 'city') return go('cities');
    if (tool.kind === 'community') return go('community');
    return null;
  };
  return (
    <button type="button" className={className} onClick={run}>
      {tool.label} <ArrowRight size={15} aria-hidden="true" />
    </button>
  );
}

export default function PlanView({ plan, isExample, go, onBook }) {
  return (
    <Section id="plan" className="scroll-mt-20 bg-surface-2">
      <SectionHead
        title={isExample ? 'What a personal plan looks like' : 'Your Germany Action Plan'}
        lede={isExample
          ? `An example for a nurse outside the EU with B1 German. Answer the five questions above and this becomes yours, saved in this browser.`
          : `${plan.persona}. ${plan.summary}`}
        aside={(
          <div className="rounded-3xl bg-surface px-5 py-4 shadow-soft">
            <div className="text-[13px] font-bold text-muted">Estimated time</div>
            <div className="num text-[40px] font-extrabold leading-none tracking-tight">{plan.monthsLo}–{plan.monthsHi} <span className="text-[18px]">months</span></div>
            <div className="mt-1 text-[13px] text-muted">Route: <strong className="text-ink">{plan.route}</strong></div>
          </div>
        )}
      />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
        <ol className="relative grid gap-4 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-[3px] before:rounded-full before:bg-[color:var(--quiet)] before:content-['']">
          {plan.steps.map((s, i) => (
            <li key={s.id} className="relative grid grid-cols-[34px_minmax(0,1fr)] gap-3 sm:gap-4">
              <span className={`relative z-[1] mt-4 grid h-[34px] w-[34px] place-items-center rounded-full border-[3px] text-[14px] font-extrabold ${s.focus ? 'border-[color:var(--honey)] bg-honey text-[#3a2604]' : 'border-[color:var(--brand)] bg-surface text-brand-ink'}`}>{i + 1}</span>
              <div className="rounded-3xl bg-surface p-4 shadow-soft sm:p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip bg-brand-soft text-brand-ink"><Clock size={13} aria-hidden="true" /> {weekLabel(s)}</span>
                  <span className="chip bg-surface-2 text-muted">{durationLabel(s.weeks)}</span>
                  <span className="chip bg-surface-2 text-muted"><UserRound size={13} aria-hidden="true" /> {s.who}</span>
                  {s.focus && <span className="chip bg-honey-soft text-honey-ink"><Star size={13} aria-hidden="true" /> Your focus</span>}
                </div>
                <h3 className="mt-3 text-[18px] font-extrabold leading-snug">{s.title}</h3>
                <p className="mt-1.5 text-[15px] text-muted">{s.detail}</p>
                <div className="mt-3"><ToolButton tool={s.tool} go={go} onBook={onBook} /></div>
              </div>
            </li>
          ))}
          <li className="relative grid grid-cols-[34px_minmax(0,1fr)] gap-3 sm:gap-4">
            <span className="relative z-[1] mt-4 grid h-[34px] w-[34px] place-items-center rounded-full border-[3px] border-[color:var(--sage)] bg-surface text-sage-ink"><Users size={15} aria-hidden="true" /></span>
            <div className="rounded-3xl border-2 border-dashed border-line p-4 sm:p-5">
              <span className="chip bg-sage-soft text-sage-ink">Anytime</span>
              <h3 className="mt-3 text-[18px] font-extrabold">Find your people</h3>
              <p className="mt-1.5 text-[15px] text-muted">Join the peer circle for your city or field, and the monthly live briefing.</p>
              <div className="mt-3"><ToolButton tool={{ kind: 'community', label: 'See the community' }} go={go} onBook={onBook} /></div>
            </div>
          </li>
        </ol>

        <div className="grid content-start gap-6 lg:sticky lg:top-24">
          <Timeline plan={plan} />
          {plan.needsGerman && (
            <Folder tone="sage" tab="Workplace German" icon={Languages} bodyClass="p-5">
              <h3 className="text-[18px] font-extrabold">Your plan needs {levelLabel(plan.target)} German</h3>
              <p className="mt-1.5 text-[15px]">
                Exzellent&rsquo;s Language Lab teaches the German of real workplaces: shift handovers, meetings and phone calls, at the level your route asks for.
              </p>
              <div className="mt-3"><Ext href={LINKS.languageLab}>Continue at Exzellent Language Lab</Ext></div>
            </Folder>
          )}
          <div className="rounded-3xl bg-surface p-5 shadow-soft">
            <h3 className="text-[16px] font-extrabold">Shortcuts for this plan</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {plan.tools.map((t) => <ToolButton key={t.kind + (t.tab ?? '')} tool={t} go={go} onBook={onBook} className="btn btn-soft btn-sm" />)}
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
              <CopyButton text={planToText(plan)} label="Copy my plan" />
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onBook({ note: `My plan: ${plan.route}, about ${plan.monthsLo}–${plan.monthsHi} months.` })}>
                <Video size={15} aria-hidden="true" /> Talk it through, free
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Timeline({ plan }) {
  const total = plan.maxWeeks;
  const months = Math.ceil(total / 4.345);
  const every = months <= 6 ? 1 : months <= 12 ? 2 : 3;
  const ticks = [];
  for (let m = 0; m <= months; m += every) ticks.push(m);
  const pct = (w) => `${Math.min(100, (w / total) * 100)}%`;
  return (
    <div className="rounded-3xl bg-surface p-5 shadow-soft">
      <h3 className="text-[16px] font-extrabold">Week by week</h3>
      <p className="text-[13px] text-muted">Overlapping bars run at the same time.</p>
      <div className="mt-4 grid gap-2.5">
        {plan.steps.map((s) => (
          <div key={s.id} className="grid grid-cols-[minmax(0,104px)_minmax(0,1fr)] items-center gap-3">
            <span className="truncate text-[13px] font-semibold" title={s.title}>{s.short}</span>
            <span className="relative h-6 rounded-full bg-surface-2">
              <span className="absolute inset-y-0 rounded-full" style={{ left: pct(s.startMin), width: `calc(${pct(s.endMax - s.startMin)} )`, background: 'color-mix(in srgb, var(--brand) 32%, transparent)' }} />
              <span className={`absolute inset-y-0 rounded-full ${s.focus ? 'bg-honey' : 'bg-brand'}`} style={{ left: pct(s.startMin), width: `max(8px, ${pct(s.endMin - s.startMin)})` }} />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-[minmax(0,104px)_minmax(0,1fr)] gap-3">
        <span />
        <div className="relative h-5 text-[12px] text-muted">
          {ticks.map((m) => (
            <span key={m} className="num absolute -translate-x-1/2" style={{ left: pct(m * 4.345) }}>{m === 0 ? 'now' : `${m} mo`}</span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-5 rounded-full bg-brand" /> likely</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-5 rounded-full" style={{ background: 'color-mix(in srgb, var(--brand) 32%, transparent)' }} /> could take until</span>
      </div>
      <p className="mt-3 text-[13px] text-muted">Typical ranges, not promises. Embassy and authority waits differ a lot by country and city.</p>
    </div>
  );
}

export function Pillars({ plan, hasPlan, go, onBook }) {
  return (
    <Section id="help">
      <SectionHead
        title="Four ways we help, by people who have done it"
        lede="Pick one or use all four. Each starts with a free 20-minute conversation, in English or German."
      />
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
        {PILLARS.map((p) => {
          const Icon = p.icon;
          const showLab = p.cta.lab && hasPlan && plan.needsGerman;
          return (
            <Folder key={p.id} tone={p.tone} tab={p.tab} icon={Icon} bodyClass="flex flex-col p-3 pb-5 sm:pb-6">
              {p.photo && (
                <div className="relative -mt-0.5 aspect-[16/10] overflow-hidden rounded-[18px] bg-surface-2">
                  <Photo id={p.photo} sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 92vw" />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[color:var(--fc)] px-3 py-1 text-[12px] font-bold text-[color:var(--fi)] shadow-soft">{p.pill}</span>
                </div>
              )}
              <div className="flex flex-1 flex-col px-2 pt-4 sm:px-3">
              <h3 className="text-[19px] font-extrabold leading-snug">{p.title}</h3>
              <p className="mt-2 text-[15px]">{p.body}</p>
              <ul className="mt-3 grid gap-1.5 text-[14px] font-semibold">
                {p.points.map((pt) => <li key={pt} className="flex gap-2"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--fi)]" />{pt}</li>)}
              </ul>
              <div className="mt-auto pt-5">
                {showLab ? (
                  <Ext href={LINKS.languageLab}>Your plan needs {levelLabel(plan.target)}: Language Lab</Ext>
                ) : (
                  <button type="button" className="inline-flex min-h-[44px] items-center gap-1.5 font-bold underline decoration-2 underline-offset-4" onClick={() => (p.cta.go === 'book' ? onBook() : go(p.cta.go))}>
                    {p.cta.label} <ArrowRight size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
              </div>
            </Folder>
          );
        })}
      </div>
    </Section>
  );
}
