import { useState } from 'react';
import { Check, FileText, RotateCcw, Video } from 'lucide-react';
import { CV_CHECKS, CV_DIFFS } from '../data/content.js';
import { Section, SectionHead, Seg } from './ui.jsx';

const Mark = ({ n }) => (
  <span className="mr-1.5 inline-grid h-5 w-5 shrink-0 place-items-center rounded-full bg-honey align-[1px] text-[11px] font-extrabold text-[#3a2604]" aria-label={`note ${n}`}>{n}</span>
);

function HomeCV() {
  return (
    <div className="grid gap-3 text-[13px] leading-snug">
      <div className="text-center">
        <div className="text-[18px] font-extrabold tracking-wide">PRIYA MENON</div>
        <div className="text-[12px] text-muted">Curriculum Vitae · Chennai · +91 ··· · priya@…</div>
      </div>
      <div><Mark n={1} /><strong>Career objective:</strong> Seeking a challenging position in a reputed organisation where I can utilise my skills for the growth of the company.</div>
      <div>
        <div className="font-bold">Professional experience</div>
        <div className="flex justify-between gap-2"><span>Senior Design Engineer, Larsen Engineering</span><span className="num"><Mark n={2} />2019 – Present</span></div>
        <div className="flex justify-between gap-2"><span>Design Engineer, Coastal Pumps Ltd.</span><span className="num">2016 – 2019</span></div>
      </div>
      <div>
        <div className="font-bold"><Mark n={3} />Skills</div>
        {[['AutoCAD', 4], ['SolidWorks', 3], ['Leadership', 5]].map(([s, n]) => (
          <div key={s} className="flex items-center justify-between gap-2"><span>{s}</span><span className="tracking-[2px] text-honey-ink" aria-label={`${n} of 5 stars`}>{'★'.repeat(n)}{'☆'.repeat(5 - n)}</span></div>
        ))}
      </div>
      <div className="italic"><Mark n={4} />References available on request.</div>
      <div className="flex items-center justify-between border-t border-dashed border-line pt-2 text-[12px] text-muted">
        <span><Mark n={6} />No word on visa or degree status</span>
        <span className="num"><Mark n={5} />Page 1 of 3</span>
      </div>
    </div>
  );
}

function GermanCV() {
  return (
    <div className="grid gap-3 text-[13px] leading-snug">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[18px] font-extrabold">Lebenslauf</div>
          <div className="font-bold">Priya Menon</div>
          <div className="text-[12px] text-muted">Konstrukteurin Maschinenbau · priya@… · +91 ···</div>
          <div className="mt-1 text-[12px] font-semibold text-brand-ink"><Mark n={6} />Abschluss vergleichbar (ZAB, 2026) · Blue Card berechtigt</div>
        </div>
        <div className="grid h-[58px] w-[46px] shrink-0 place-items-center rounded-md bg-surface-2 text-[10px] text-muted">Foto optional</div>
      </div>
      <div><Mark n={1} /><strong>Kurzprofil:</strong> Konstrukteurin mit 10 Jahren Erfahrung im Pumpen- und Anlagenbau, SolidWorks-Expertin, Deutsch B1.</div>
      <div>
        <div className="font-bold">Berufserfahrung</div>
        <div className="grid grid-cols-[auto_1fr] gap-x-3"><span className="num"><Mark n={2} />03/2019 – heute</span><span>Senior Design Engineer, Larsen Engineering, Chennai</span></div>
        <div className="grid grid-cols-[auto_1fr] gap-x-3"><span className="num pl-[26px]">07/2016 – 02/2019</span><span>Design Engineer, Coastal Pumps Ltd.</span></div>
      </div>
      <div><Mark n={3} /><strong>Sprachen & Tools:</strong> Deutsch B1 (Goethe-Zertifikat, 2026), Englisch C1 · SolidWorks, AutoCAD, Teamcenter</div>
      <div><Mark n={4} /><strong>Anlagen:</strong> Arbeitszeugnisse, Hochschulzeugnis, ZAB-Bescheinigung</div>
      <div className="flex items-center justify-between border-t border-dashed border-line pt-2 text-[12px] text-muted">
        <span>Cottbus, 10.12.2026 (Unterschrift optional)</span>
        <span className="num"><Mark n={5} />Seite 1 von 2</span>
      </div>
    </div>
  );
}

export default function Studio({ cvChecks, setCvChecks, onBook }) {
  const [version, setVersion] = useState('de');
  const done = CV_CHECKS.filter((_, i) => cvChecks[i]).length;
  const pct = done / CV_CHECKS.length;
  const verdict = done >= 7 ? ['Ready to send', 'Have one German reader check it, then apply.'] : done >= 4 ? ['Getting close', 'A few fixes and German recruiters will read it the way you mean it.'] : ['Needs a rebuild, and that is normal', 'Most CVs from abroad do. Start with length, dates and languages.'];
  const R = 46;
  const C = 2 * Math.PI * R;

  return (
    <Section id="studio" className="scroll-mt-20">
      <SectionHead
        title="Application Studio: from home CV to German Lebenslauf"
        lede="The same person, read two ways. Switch between the versions and see the six changes German recruiters notice first."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
        <div>
          <Seg label="CV version" value={version} onChange={setVersion} options={[{ value: 'home', label: 'Home-country CV' }, { value: 'de', label: 'German Lebenslauf' }]} />
          <div className="mt-4 rounded-[18px] bg-surface p-5 shadow-lift sm:p-6" style={{ aspectRatio: 'auto' }}>
            <div key={version} className="fade-swap">{version === 'home' ? <HomeCV /> : <GermanCV />}</div>
          </div>
          <p className="mt-2 text-[13px] text-muted">Sample CV for illustration.</p>
        </div>

        <ol className="grid content-start gap-2.5">
          {CV_DIFFS.map((d, i) => (
            <li key={d.id} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 rounded-2xl bg-surface p-4">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-honey text-[13px] font-extrabold text-[#3a2604]">{i + 1}</span>
              <div>
                <div className="grid gap-1 sm:grid-cols-2 sm:gap-4">
                  <p className={`text-[14px] ${version === 'home' ? 'font-semibold text-clay-ink' : 'text-muted line-through decoration-[color:var(--clay)]'}`}>{d.home}</p>
                  <p className={`text-[14px] ${version === 'de' ? 'font-semibold text-brand-ink' : 'text-muted'}`}>{d.de}</p>
                </div>
                <p className="mt-1.5 text-[14px]">{d.why}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 grid gap-6 rounded-[26px] bg-surface p-5 shadow-soft sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
        <div>
          <h3 className="flex items-center gap-2 text-[22px] font-extrabold"><FileText size={22} className="text-brand" aria-hidden="true" /> Lebenslauf readiness check</h3>
          <p className="mt-1 text-[15px] text-muted">Tick what is true for your CV today. Saved in this browser.</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {CV_CHECKS.map((label, i) => {
              const on = !!cvChecks[i];
              return (
                <li key={label}>
                  <button type="button" role="checkbox" aria-checked={on} onClick={() => setCvChecks((c) => ({ ...c, [i]: !c[i] }))}
                    className={`flex min-h-[48px] w-full items-center gap-3 rounded-2xl border-[1.5px] px-3.5 py-2 text-left text-[15px] font-semibold transition-colors ${on ? 'border-[color:var(--brand)] bg-brand-soft' : 'border-line hover:border-[color:var(--brand)]'}`}>
                    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 ${on ? 'border-[color:var(--brand)] bg-brand text-brand-on' : 'border-line'}`}>{on && <Check size={15} strokeWidth={3} aria-hidden="true" />}</span>
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl bg-surface-2 p-5 text-center">
          <svg width="128" height="128" viewBox="0 0 120 120" role="img" aria-label={`${done} of ${CV_CHECKS.length} ready`}>
            <circle cx="60" cy="60" r={R} fill="none" stroke="var(--line)" strokeWidth="12" />
            <circle cx="60" cy="60" r={R} fill="none" stroke={done >= 7 ? 'var(--brand)' : done >= 4 ? 'var(--honey)' : 'var(--clay)'} strokeWidth="12" strokeLinecap="round"
              strokeDasharray={`${C * pct} ${C}`} transform="rotate(-90 60 60)" style={{ transition: 'stroke-dasharray .4s ease' }} />
            <text x="60" y="58" textAnchor="middle" fontSize="30" fontWeight="800" fill="var(--ink)">{done}/{CV_CHECKS.length}</text>
            <text x="60" y="78" textAnchor="middle" fontSize="12" fill="var(--muted)">ready</text>
          </svg>
          <div>
            <div className="text-[18px] font-extrabold" aria-live="polite">{verdict[0]}</div>
            <p className="mt-1 text-[14px] text-muted">{verdict[1]}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onBook({ topic: 'CV & applications', note: `Lebenslauf check: ${done} of ${CV_CHECKS.length} ready.` })}>
              <Video size={15} aria-hidden="true" /> Book a CV review
            </button>
            {done > 0 && <button type="button" className="btn btn-ghost btn-sm" onClick={() => setCvChecks({})}><RotateCcw size={14} aria-hidden="true" /> Reset</button>}
          </div>
        </div>
      </div>
    </Section>
  );
}
