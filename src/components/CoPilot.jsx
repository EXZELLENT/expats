import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Check, Info, RotateCcw, Route, PenLine } from 'lucide-react';
import { FIELDS, LINKS, WIZARD } from '../data/content.js';
import { germanTarget, isComplete, levelLabel, planToText } from '../lib/plan.js';
import { CopyButton, Ext } from './ui.jsx';

const TAB_LABELS = ['Where', 'Field', 'Rules', 'German', 'Goal'];
const DONE = WIZARD.length;

export default function CoPilot({ answers, plan, onComplete, onReset, go }) {
  const [draft, setDraft] = useState(() => answers ?? {});
  const [step, setStep] = useState(() => (isComplete(answers) ? DONE : 0));
  const timer = useRef(null);
  const heading = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!answers) { setDraft({}); setStep(0); }
  }, [answers]);

  const firstOpen = WIZARD.findIndex((q) => !draft[q.key]);
  const reachable = firstOpen === -1 ? DONE : firstOpen;
  const q = WIZARD[step];

  const jump = (i) => { clearTimeout(timer.current); setStep(i); requestAnimationFrame(() => heading.current?.focus()); };

  const choose = (value) => {
    const next = { ...draft, [q.key]: value };
    if (q.key === 'field' && draft.field !== value && draft.regulated) {
      // a new field changes the regulation hint, so ask again
      delete next.regulated;
    }
    setDraft(next);
    if (step < WIZARD.length - 1) {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => jump(step + 1), 220);
    }
  };

  const finish = () => {
    if (!isComplete(draft)) return;
    onComplete(draft);
    setStep(DONE);
  };

  return (
    <div id="copilot" className="scroll-mt-24">
      <div className="flex items-end gap-1 overflow-x-auto" role="tablist" aria-label="Co-Pilot questions">
        {TAB_LABELS.map((t, i) => {
          const answered = !!draft[WIZARD[i].key];
          const active = i === step;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={i > reachable}
              onClick={() => jump(i)}
              className={`flex shrink-0 items-center gap-1.5 rounded-t-2xl px-3 pb-2 pt-2.5 text-[13px] font-bold transition-colors sm:px-4 ${active ? 'bg-surface text-ink' : 'bg-surface-2 text-muted hover:text-ink'} disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {answered && !active ? <Check size={14} className="text-brand" aria-hidden="true" /> : <span className="text-[12px] opacity-70">{i + 1}</span>}
              {t}
            </button>
          );
        })}
      </div>

      <div className="relative min-h-[460px] rounded-b-[26px] rounded-tr-[26px] bg-surface p-5 shadow-lift sm:p-7">
        {step < DONE ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-2 text-[13px] font-bold text-brand-ink">
              <Route size={16} aria-hidden="true" /> Route Co-Pilot · question {step + 1} of {WIZARD.length}
            </div>
            <h2 ref={heading} tabIndex={-1} className="mt-2 text-[24px] font-extrabold leading-tight outline-none sm:text-[26px]">{q.title}</h2>
            {q.help && <p className="mt-1 text-[15px] text-muted">{q.help}</p>}

            {q.key === 'regulated' && draft.field && (
              <div className="mt-3 flex gap-2.5 rounded-2xl bg-honey-soft p-3.5 text-[14px] text-honey-ink">
                <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p>
                  {FIELDS[draft.field].hint}{' '}
                  <Ext href={LINKS.recognitionFinder}>Recognition Finder</Ext>
                </p>
              </div>
            )}

            <div className="mt-5" key={q.key}>
              {q.key === 'german' ? (
                <GermanScale value={draft.german} onChange={choose} target={draft.field ? germanTarget(draft) : null} />
              ) : (
                <div className={`fade-swap grid gap-2.5 ${q.key === 'field' ? 'sm:grid-cols-2' : ''}`} role="radiogroup" aria-label={q.title}>
                  {q.options.map((o) => {
                    const Icon = o.icon;
                    const on = draft[q.key] === o.value;
                    return (
                      <button key={o.value} type="button" role="radio" aria-checked={on} className="opt" onClick={() => choose(o.value)}>
                        {Icon && (
                          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${on ? 'bg-brand text-brand-on' : 'bg-surface-2 text-brand-ink'}`}>
                            <Icon size={19} aria-hidden="true" />
                          </span>
                        )}
                        <span className="flex-1 self-center">
                          <span className="block text-[16px] font-bold leading-snug">{o.label}</span>
                          {o.sub && <span className="block text-[14px] text-muted">{o.sub}</span>}
                        </span>
                        {on && <Check size={20} className="shrink-0 self-center text-brand" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 pt-6">
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => jump(step - 1)} disabled={step === 0}>
                <ArrowLeft size={16} aria-hidden="true" /> Back
              </button>
              {step < WIZARD.length - 1 ? (
                <button type="button" className="btn btn-soft btn-sm" onClick={() => jump(step + 1)} disabled={!draft[q.key]}>
                  Next <ArrowRight size={16} aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={finish} disabled={!isComplete(draft)}>
                  Build my plan <ArrowRight size={17} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <PlanReady plan={plan} go={go} onEdit={() => jump(0)} onReset={onReset} />
        )}
      </div>
    </div>
  );
}

function GermanScale({ value, onChange, target }) {
  return (
    <div className="fade-swap">
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2" role="radiogroup" aria-label="German level">
        {WIZARD[3].options.map((o, i) => {
          const on = value === o.value;
          return (
            <button key={o.value} type="button" role="radio" aria-checked={on} aria-label={`${o.label}: ${o.sub}`} onClick={() => onChange(o.value)}
              className={`flex flex-col items-center justify-end gap-1 rounded-2xl border-[1.5px] px-1 pb-3 pt-2 transition-colors ${on ? 'border-[color:var(--brand)] bg-brand-soft' : 'border-line bg-surface hover:border-[color:var(--brand)]'}`}>
              <span className="flex h-[52px] items-end" aria-hidden="true">
                <span className={`block w-3 rounded-full ${on ? 'bg-brand' : 'bg-quiet'}`} style={{ height: `${14 + i * 9}px` }} />
              </span>
              <span className="text-[18px] font-extrabold">{o.label}</span>
              <span className="hidden text-center text-[12px] leading-tight text-muted sm:block">{o.sub}</span>
            </button>
          );
        })}
      </div>
      {target && (
        <p className="mt-3 text-[14px] text-muted">
          Jobs in your field usually ask for <strong className="text-ink">{levelLabel(target)}</strong>. Below that is fine to start: your plan adds the practice time.
        </p>
      )}
    </div>
  );
}

function PlanReady({ plan, go, onEdit, onReset }) {
  const first = plan.steps.slice(0, 3);
  return (
    <div className="fade-swap flex h-full flex-col">
      <span className="chip self-start bg-brand-soft text-brand-ink"><Check size={15} aria-hidden="true" /> Your plan is ready</span>
      <p className="mt-3 text-[14px] font-semibold text-muted">{plan.persona}</p>
      <h2 className="mt-1 text-[26px] font-extrabold leading-tight">{plan.route}</h2>
      <p className="mt-2 text-[15px] text-muted">{plan.summary}</p>

      <div className="mt-4 flex items-baseline gap-2 rounded-2xl bg-surface-2 px-4 py-3">
        <span className="num text-[30px] font-extrabold leading-none">{plan.monthsLo}–{plan.monthsHi}</span>
        <span className="text-[15px] font-semibold">months, roughly, to your first day at work</span>
      </div>

      <ol className="mt-4 grid gap-2">
        {first.map((s, i) => (
          <li key={s.id} className="flex items-start gap-3 text-[15px]">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-[12px] font-bold text-brand-on">{i + 1}</span>
            <span className="font-semibold">{s.title}</span>
          </li>
        ))}
      </ol>

      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        <button type="button" className="btn btn-primary" onClick={() => go('plan')}>
          See my full plan <ArrowDown size={17} aria-hidden="true" />
        </button>
        <CopyButton text={planToText(plan)} label="Copy plan" />
        <button type="button" className="btn btn-ghost btn-sm" onClick={onEdit}><PenLine size={15} aria-hidden="true" /> Edit answers</button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}><RotateCcw size={15} aria-hidden="true" /> Start over</button>
      </div>
    </div>
  );
}
