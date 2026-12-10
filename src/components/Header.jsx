import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, Video, X } from 'lucide-react';
import { LogoMark } from './Art.jsx';
import { LINKS } from '../data/content.js';
import { load, save } from '../lib/storage.js';

const NAV = [
  { id: 'copilot', label: 'Co-Pilot' },
  { id: 'checklists', label: 'Checklists & Tools' },
  { id: 'community', label: 'Community & Stories' },
];

function effectiveTheme() {
  const t = document.documentElement.dataset.theme;
  if (t === 'dark' || t === 'light') return t;
  try { return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch { return 'light'; }
}

/** Light / night-navy toggle that also follows the viewer's own theme until the person picks one. */
function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = load('theme', null);
    if (saved) document.documentElement.dataset.theme = saved;
    return effectiveTheme();
  });
  useEffect(() => {
    const sync = () => setTheme(effectiveTheme());
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    let mq;
    try { mq = window.matchMedia('(prefers-color-scheme: dark)'); mq.addEventListener?.('change', sync); } catch { /* ignore */ }
    return () => { observer.disconnect(); mq?.removeEventListener?.('change', sync); };
  }, []);
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    save('theme', next);
    setTheme(next);
  };
  return [theme, toggle];
}

export default function Header({ view, onNav, onBook }) {
  const [open, setOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const go = (id) => { setOpen(false); onNav(id); };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const linkCls = (active) => `whitespace-nowrap rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${active ? 'bg-brand-soft text-brand-ink' : 'text-ink hover:bg-surface-2'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line" style={{ background: 'color-mix(in srgb, var(--bg) 90%, transparent)', backdropFilter: 'saturate(1.4) blur(12px)', WebkitBackdropFilter: 'saturate(1.4) blur(12px)' }}>
      <div className="gutter">
        <div className="wrap flex h-[68px] items-center gap-3">
          <a href="#internationals" onClick={(e) => { e.preventDefault(); go('top'); }} className="flex items-center gap-2.5 rounded-xl" aria-label="Exzellent Expats, home">
            <LogoMark />
            <span className="flex flex-col leading-none">
              <span className="text-[20px] font-extrabold tracking-tight">Expats</span>
              <span className="mt-1 text-[12px] font-semibold text-muted">by Exzellent</span>
            </span>
          </a>

          <nav className="ml-6 hidden items-center gap-1 xl:flex" aria-label="Main">
            {NAV.map((n) => (
              <button key={n.id} type="button" className={linkCls(false)} onClick={() => go(n.id)}>{n.label}</button>
            ))}
            <button type="button" className={linkCls(view === 'employers')} aria-current={view === 'employers' ? 'page' : undefined} onClick={() => go(view === 'employers' ? 'employers-top' : 'employers')}>
              For Employers
            </button>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button type="button" onClick={toggleTheme} className="grid h-11 w-11 place-items-center rounded-full border border-line hover:bg-surface-2" aria-label={theme === 'dark' ? 'Switch to warm light mode' : 'Switch to soft dark mode'} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
              {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
            </button>
            <button type="button" className="btn btn-primary hidden sm:inline-flex" onClick={() => onBook()}>
              <Video size={17} aria-hidden="true" /> Free 20-Min Call
            </button>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-line hover:bg-surface-2 xl:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="gutter border-t border-line bg-bg pb-5 pt-3 xl:hidden">
          <nav className="wrap grid gap-1" aria-label="Main, mobile">
            {NAV.map((n) => (
              <button key={n.id} type="button" className="rounded-2xl px-4 py-3 text-left text-[17px] font-bold hover:bg-surface-2" onClick={() => go(n.id)}>{n.label}</button>
            ))}
            <button type="button" className={`rounded-2xl px-4 py-3 text-left text-[17px] font-bold ${view === 'employers' ? 'bg-brand-soft text-brand-ink' : 'hover:bg-surface-2'}`} onClick={() => go('employers')}>For Employers</button>
            <div className="mt-2 flex flex-wrap items-center gap-3 px-1">
              <button type="button" className="btn btn-primary" onClick={() => { setOpen(false); onBook(); }}>
                <Video size={17} aria-hidden="true" /> Free 20-Min Call
              </button>
              <a href={LINKS.exzellent} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[14px] font-semibold text-muted hover:text-ink">
                Part of Exzellent <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
