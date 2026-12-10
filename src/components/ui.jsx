import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { copyText } from '../lib/storage.js';

export function Section({ id, className = '', children, ...rest }) {
  return (
    <section id={id} className={`band ${className}`} {...rest}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({ title, lede, aside, id }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
      <div className="max-w-[720px]">
        <h2 id={id} className="h-section">{title}</h2>
        {lede && <p className="lede mt-3">{lede}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}

export function Folder({ tone = 'paper', tab, icon: Icon, children, className = '', bodyClass = 'p-5 sm:p-7', as: Tag = 'div', ...rest }) {
  return (
    <Tag className={`folder flex flex-col ${className}`} data-tone={tone} {...rest}>
      <div className="folder-tab self-start">
        {Icon && <Icon size={15} aria-hidden="true" />}
        <span className="truncate">{tab}</span>
      </div>
      <div className={`folder-body flex-1 ${bodyClass}`}>{children}</div>
    </Tag>
  );
}

export function Ext({ href, children, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 font-semibold underline decoration-2 underline-offset-4 decoration-[color:var(--honey)] hover:text-brand-ink ${className}`}>
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** Segmented single-choice control. */
export function Seg({ options, value, onChange, label, size = 'md' }) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={size === 'sm' ? '!min-h-[34px] !px-3 !text-[13px]' : ''}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Progress({ value, max, label }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div>
      <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label}>
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function CopyButton({ text, label = 'Copy', className = 'btn btn-ghost btn-sm' }) {
  const [state, setState] = useState('idle');
  useEffect(() => {
    if (state === 'idle') return undefined;
    const t = setTimeout(() => setState('idle'), 2200);
    return () => clearTimeout(t);
  }, [state]);
  return (
    <button type="button" className={className} onClick={async () => setState((await copyText(text)) ? 'ok' : 'fail')}>
      {state === 'ok' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-live="polite">{state === 'ok' ? 'Copied' : state === 'fail' ? 'Copy blocked here' : label}</span>
    </button>
  );
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
  });
  useEffect(() => {
    let mq;
    try { mq = window.matchMedia('(prefers-reduced-motion: reduce)'); } catch { return undefined; }
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return reduced;
}

export function Modal({ open, onClose, title, subtitle, children, wide = false }) {
  const panel = useRef(null);
  const lastFocus = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return undefined;
    lastFocus.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => {
      const first = panel.current?.querySelector('[data-autofocus], input, textarea, button:not([data-close])');
      (first || panel.current)?.focus();
    }, 30);
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key === 'Tab' && panel.current) {
        const f = [...panel.current.querySelectorAll('a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])')];
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      lastFocus.current?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <div className="absolute inset-0 bg-[rgba(20,22,20,.55)]" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={`modal-in relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[26px] bg-bg shadow-lift sm:rounded-[26px] ${wide ? 'sm:max-w-[760px]' : 'sm:max-w-[620px]'}`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 pb-4 pt-5 sm:px-7">
          <div>
            <h2 className="text-[22px] font-extrabold leading-tight">{title}</h2>
            {subtitle && <p className="mt-1 text-[14px] text-muted">{subtitle}</p>}
          </div>
          <button type="button" data-close onClick={onClose} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-surface-2" aria-label="Close">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-5 sm:px-7">{children}</div>
      </div>
    </div>
  );
}

export function StepDots({ total, current, labels }) {
  return (
    <ol className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-muted" aria-label="Progress">
      {Array.from({ length: total }, (_, i) => (
        <li key={i} className="flex items-center gap-2">
          <span className={`grid h-7 w-7 place-items-center rounded-full text-[12px] ${i < current ? 'bg-brand text-brand-on' : i === current ? 'bg-brand-soft text-brand-ink ring-2 ring-[color:var(--brand)]' : 'bg-surface-2'}`} aria-current={i === current ? 'step' : undefined}>
            {i < current ? <Check size={14} aria-hidden="true" /> : i + 1}
          </span>
          <span className={`hidden sm:inline ${i === current ? 'text-ink' : ''}`}>{labels[i]}</span>
          {i < total - 1 && <span className="h-px w-4 bg-line" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}
