import { ArrowUpRight, Mail, MapPin, Users, Video } from 'lucide-react';
import { EMAIL, LINKS } from '../data/content.js';
import { PHOTOS } from '../data/photos.js';
import { LogoMark } from './Art.jsx';

export function CtaBand({ employer, onBook, onJoin }) {
  return (
    <section className="band bg-brand text-brand-on">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <h2 className="h-section max-w-[20ch]">{employer ? 'Tell us about the role. 20 minutes, free.' : 'Talk to a person. 20 minutes, free.'}</h2>
          <p className="mt-3 max-w-[60ch] text-[17px] opacity-90">
            {employer
              ? 'We tell you which route fits, how long it really takes, and what it costs, before you commit to anything.'
              : 'Bring your questions about recognition, your CV, visas or your first weeks. In English or German. Candidates never pay.'}
          </p>
          <p className="mt-3 text-[15px] opacity-90">Or write to <strong className="select-all">{EMAIL}</strong></p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn bg-[color:var(--on-brand)] text-brand hover:opacity-90" onClick={() => onBook(employer ? { role: 'employer', topic: 'Hiring internationally' } : undefined)}>
            <Video size={17} aria-hidden="true" /> {employer ? 'Book a hiring call' : 'Book my free call'}
          </button>
          {!employer && (
            <button type="button" className="btn border-[1.5px] border-[color:var(--on-brand)] text-brand-on hover:opacity-90" onClick={() => onJoin()}>
              <Users size={17} aria-hidden="true" /> Join the community
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Footer({ onNav }) {
  const links = [['copilot', 'Co-Pilot'], ['checklists', 'Checklists'], ['tools', 'Quick-Check & cities'], ['studio', 'Application Studio'], ['community', 'Community & Stories'], ['employers', 'For Employers']];
  return (
    <footer className="band !pb-10 border-t border-line">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark />
              <span className="text-[20px] font-extrabold">Expats <span className="text-[14px] font-semibold text-muted">by Exzellent</span></span>
            </div>
            <p className="mt-3 max-w-[40ch] text-[15px] text-muted">Career and relocation help for internationals in Germany, and a straight path for the employers who hire them.</p>
            <a href={LINKS.exzellent} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold underline decoration-2 underline-offset-4 decoration-[color:var(--honey)]">
              Part of Exzellent <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <nav aria-label="Footer">
            <h2 className="text-[14px] font-extrabold">Explore</h2>
            <ul className="mt-3 grid gap-1">
              {links.map(([id, label]) => (
                <li key={id}><button type="button" className="min-h-[36px] text-[15px] text-muted hover:text-ink" onClick={() => onNav(id)}>{label}</button></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-[14px] font-extrabold">Contact</h2>
            <ul className="mt-3 grid gap-2.5 text-[15px] text-muted">
              <li className="flex items-center gap-2"><Mail size={16} aria-hidden="true" /><span className="select-all text-ink">{EMAIL}</span></li>
              <li className="flex items-center gap-2"><MapPin size={16} aria-hidden="true" />Cottbus, Brandenburg, Germany</li>
              <li>Support in English and German</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-[13px] text-muted">
          <p>General information, not legal advice. Salary thresholds and fees checked December 2026.</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <a href={`${LINKS.exzellent}/impressum`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">Impressum</a>
            <a href={`${LINKS.exzellent}/privacy`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">Privacy</a>
            <span>© 2026 Exzellent · expats.exzellent.co</span>
          </p>
        </div>
        <details className="mt-4 text-[12.5px] text-muted">
          <summary className="cursor-pointer font-semibold hover:text-ink">Photo credits</summary>
          <ul className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {Object.values(PHOTOS).map((p) => (
              <li key={p.id}>
                {p.alt}: <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">{p.artist}</a>, {p.licenseUrl ? <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">{p.license}</a> : p.license}, via Wikimedia Commons{/BY/.test(p.license) ? ', resized' : ''}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  );
}
