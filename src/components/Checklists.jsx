import { useMemo, useState } from 'react';
import { ArrowRight, Check, Flag, Languages, RotateCcw, Sparkles, Users, Video } from 'lucide-react';
import { CHECKLISTS, LINKS } from '../data/content.js';
import { Ext, Progress, Section, SectionHead, Seg } from './ui.jsx';

const TONE_BG = { sage: 'bg-sage-soft', honey: 'bg-honey-soft', clay: 'bg-clay-soft' };
const TONE_INK = { sage: 'text-sage-ink', honey: 'text-honey-ink', clay: 'text-clay-ink' };

export default function Checklists({ answers, tab, setTab, checks, setChecks, onBook, onJoin }) {
  const [filter, setFilter] = useState('all');
  const list = CHECKLISTS.find((c) => c.id === tab) ?? CHECKLISTS[0];
  const allItems = CHECKLISTS.flatMap((c) => c.items);
  const doneAll = allItems.filter((i) => checks[i.id]).length;
  const doneHere = list.items.filter((i) => checks[i.id]).length;
  const matches = (item) => !!answers && !!item.match?.(answers);

  const filters = [
    { value: 'all', label: 'All steps' },
    { value: 'high', label: 'High priority' },
    { value: 'todo', label: 'To do' },
    ...(answers ? [{ value: 'mine', label: 'In my plan' }] : []),
  ];
  const activeFilter = filters.some((f) => f.value === filter) ? filter : 'all';

  const shown = useMemo(() => list.items.filter((i) => {
    if (activeFilter === 'high') return i.high;
    if (activeFilter === 'todo') return !checks[i.id];
    if (activeFilter === 'mine') return matches(i) || i.high;
    return true;
  }), [list, activeFilter, checks, answers]);

  const toggle = (id) => setChecks((c) => {
    const next = { ...c };
    if (next[id]) delete next[id]; else next[id] = true;
    return next;
  });
  const resetTab = () => setChecks((c) => {
    const next = { ...c };
    list.items.forEach((i) => delete next[i.id]);
    return next;
  });

  return (
    <Section id="checklists" className="scroll-mt-20">
      <SectionHead
        title="Journey checklists"
        lede="Every step newcomers trip over, in the order that saves you time. Ticks stay saved in this browser."
        aside={(
          <div className="w-[260px] max-w-full">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[14px] font-bold">Whole journey</span>
              <span className="num text-[14px] font-bold">{doneAll} of {allItems.length} steps done</span>
            </div>
            <div className="mt-2"><Progress value={doneAll} max={allItems.length} label="Whole journey progress" /></div>
          </div>
        )}
      />

      <div className="flex items-stretch gap-1.5" role="tablist" aria-label="Checklist sections">
        {CHECKLISTS.map((c) => {
          const done = c.items.filter((i) => checks[i.id]).length;
          const active = c.id === list.id;
          return (
            <button key={c.id} type="button" role="tab" aria-selected={active} aria-controls={`panel-${c.id}`} id={`tab-${c.id}`} onClick={() => setTab(c.id)}
              className={`flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 rounded-t-[18px] px-3 pb-2.5 pt-3 text-left transition-colors sm:px-5 lg:flex-none ${active ? `${TONE_BG[c.tone]} ${TONE_INK[c.tone]}` : 'bg-surface-2 text-muted hover:text-ink'}`}>
              <span className="text-[13px] font-extrabold opacity-80">{c.num}</span>
              <span className="text-[14px] font-extrabold leading-tight sm:text-[15px]">{c.title}</span>
              <span className={`num rounded-full px-2 py-0.5 text-[12px] font-bold ${active ? 'bg-surface text-ink' : 'bg-surface'}`}>{done}/{c.items.length}</span>
            </button>
          );
        })}
      </div>

      <div id={`panel-${list.id}`} role="tabpanel" aria-labelledby={`tab-${list.id}`} className={`rounded-b-[26px] rounded-tr-[26px] p-4 sm:p-7 ${TONE_BG[list.tone]}`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-[220px] flex-1">
            <div className={`flex items-baseline justify-between gap-3 ${TONE_INK[list.tone]}`}>
              <span className="text-[15px] font-extrabold">{list.title}</span>
              <span className="num text-[15px] font-extrabold" aria-live="polite">{doneHere} of {list.items.length} steps done</span>
            </div>
            <div className="mt-2 max-w-[520px]"><Progress value={doneHere} max={list.items.length} label={`${list.title} progress`} /></div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Seg options={filters} value={activeFilter} onChange={setFilter} label="Filter steps" size="sm" />
            <button type="button" className="btn btn-ghost btn-sm !bg-surface" onClick={resetTab} disabled={!doneHere}>
              <RotateCcw size={14} aria-hidden="true" /> Reset
            </button>
          </div>
        </div>

        <ul className="mt-5 grid gap-2.5 lg:grid-cols-2">
          {shown.map((item) => {
            const done = !!checks[item.id];
            const mine = matches(item);
            return (
              <li key={item.id} className={`flex gap-3 rounded-2xl bg-surface p-3.5 transition-opacity sm:p-4 ${done ? 'opacity-75' : ''}`}>
                <button type="button" role="checkbox" aria-checked={done} onClick={() => toggle(item.id)} aria-label={item.title}
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 transition-colors ${done ? 'border-[color:var(--brand)] bg-brand text-brand-on' : 'border-line hover:border-[color:var(--brand)]'}`}>
                  {done && <Check size={22} strokeWidth={3} aria-hidden="true" />}
                </button>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.high && <span className="chip !py-0.5 bg-clay-soft text-clay-ink"><Flag size={12} aria-hidden="true" /> High priority</span>}
                    {mine && <span className="chip !py-0.5 bg-brand-soft text-brand-ink"><Sparkles size={12} aria-hidden="true" /> In your plan</span>}
                  </div>
                  <h3 className={`mt-1 text-[16px] font-bold leading-snug ${done ? 'line-through decoration-2' : ''}`}>{item.title}</h3>
                  <p className="mt-1 text-[14px] text-muted">{item.detail}</p>
                  {(item.link || item.lab || item.book || item.join) && (
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px]">
                      {item.link && <Ext href={item.link.href}>{item.link.label}</Ext>}
                      {item.lab && <Ext href={LINKS.languageLab}><Languages size={14} aria-hidden="true" /> Workplace German at Language Lab</Ext>}
                      {item.book && <button type="button" className="inline-flex min-h-[32px] items-center gap-1 font-semibold underline decoration-2 underline-offset-4 decoration-[color:var(--honey)]" onClick={() => onBook({ topic: 'CV & applications' })}><Video size={14} aria-hidden="true" /> Book a free call</button>}
                      {item.join && <button type="button" className="inline-flex min-h-[32px] items-center gap-1 font-semibold underline decoration-2 underline-offset-4 decoration-[color:var(--honey)]" onClick={() => onJoin()}><Users size={14} aria-hidden="true" /> Join a circle</button>}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        {shown.length === 0 && (
          <p className="mt-5 rounded-2xl bg-surface p-5 text-center font-semibold">
            Nothing left in this view. Nice work. <button type="button" className="ml-1 inline-flex items-center gap-1 underline" onClick={() => setFilter('all')}>Show all steps <ArrowRight size={14} aria-hidden="true" /></button>
          </p>
        )}
      </div>
    </Section>
  );
}
