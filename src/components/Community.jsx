import { ArrowRight, CalendarDays, Clock, MapPin, MessageCircle, Users } from 'lucide-react';
import { BOUNDARIES, EVENTS, STORIES } from '../data/content.js';
import { fmtDay, nextOccurrence } from '../lib/dates.js';
import { Portrait } from './Art.jsx';
import { Folder, Section, SectionHead } from './ui.jsx';

function StoryCard({ s }) {
  return (
    <Folder tone={s.tone} tab={s.route} icon={MapPin} bodyClass="grid h-full content-start gap-x-8 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-1">
      <div>
        <div className="flex items-center gap-4">
          <Portrait {...s.portrait} size={84} label={`Illustration of ${s.name}`} />
          <div>
            <h3 className="text-[20px] font-extrabold leading-tight">{s.name}</h3>
            <p className="text-[14px] font-semibold">{s.role}</p>
            <p className="mt-1 text-[14px]">{s.from} <ArrowRight size={13} className="inline align-[-1px]" aria-hidden="true" /> {s.to}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="chip bg-surface">German {s.german}</span>
          <span className="chip bg-surface"><Clock size={13} aria-hidden="true" /> {s.span}</span>
        </div>
        <p className="mt-4 hidden text-[15px] font-semibold sm:block lg:hidden">{s.note}</p>
      </div>
      <div>
        <ol className="mt-4 grid gap-0 border-l-[3px] border-[color:var(--fi)] pl-4 sm:mt-1 lg:mt-4">
          {s.steps.map((st) => (
            <li key={st} className="relative pb-2.5 text-[14px] last:pb-0">
              <span className="absolute -left-[23.5px] top-[5px] h-3 w-3 rounded-full border-[3px] border-[color:var(--fi)] bg-surface" aria-hidden="true" />
              {st}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[15px] font-semibold sm:hidden lg:block">{s.note}</p>
      </div>
    </Folder>
  );
}

export default function Community({ onJoin, onBook }) {
  const events = EVENTS.map((e) => ({ ...e, date: nextOccurrence(e) })).filter((e) => e.date).sort((a, b) => a.date - b.date);
  const featured = events.find((e) => e.featured) ?? events[0];
  const rest = events.filter((e) => e !== featured);
  const FIcon = featured.icon;

  return (
    <Section id="community" className="scroll-mt-20 bg-surface-2">
      <SectionHead
        title="You are not the first, and you will not be alone"
        lede="Three routes newcomers take most often, a monthly live briefing, and peer circles by city and field."
        aside={<button type="button" className="btn btn-primary" onClick={() => onJoin()}><Users size={17} aria-hidden="true" /> Join the peer community</button>}
      />

      <div className="grid gap-x-5 gap-y-8 lg:grid-cols-3">
        {STORIES.map((s) => <StoryCard key={s.id} s={s} />)}
      </div>
      <p className="mt-3 text-[13px] text-muted">Illustrative journeys built from common routes to Germany; names and people are fictional. Real member stories will appear here with their permission.</p>

      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="rounded-[26px] bg-brand p-6 text-brand-on sm:p-8">
          <span className="chip bg-[color:var(--on-brand)] text-brand"><span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--honey)] opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[color:var(--honey)]" /></span> Next live session</span>
          <div className="mt-4 flex flex-wrap items-end gap-x-5 gap-y-2">
            <div className="leading-none">
              <div className="text-[15px] font-bold opacity-90">{fmtDay(featured.date, { weekday: 'long' })}</div>
              <div className="num text-[52px] font-extrabold tracking-tight">{fmtDay(featured.date, { day: 'numeric', month: 'short' })}</div>
            </div>
            <div className="pb-1 text-[15px] font-semibold opacity-90">{featured.time} Berlin time · {featured.where} · {featured.length}</div>
          </div>
          <h3 className="mt-4 flex items-start gap-2 text-[24px] font-extrabold leading-tight"><FIcon size={24} className="mt-0.5 shrink-0" aria-hidden="true" />{featured.title}</h3>
          <p className="mt-2 max-w-[52ch] text-[15px] opacity-95">{featured.desc}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" className="btn bg-[color:var(--on-brand)] text-brand hover:opacity-90" onClick={() => onJoin({ interest: 'Monthly live briefing' })}>Save my seat <ArrowRight size={16} aria-hidden="true" /></button>
            <button type="button" className="btn border-[1.5px] border-[color:var(--on-brand)] text-brand-on hover:opacity-90" onClick={() => onBook()}>Prefer 1:1? Free call</button>
          </div>
        </div>

        <div className="grid content-start gap-3">
          <h3 className="flex items-center gap-2 text-[18px] font-extrabold"><CalendarDays size={19} aria-hidden="true" /> Also coming up</h3>
          {rest.map((e) => {
            const Icon = e.icon;
            return (
              <div key={e.id} className="grid grid-cols-[64px_minmax(0,1fr)] gap-4 rounded-2xl bg-surface p-4">
                <div className="rounded-xl bg-honey-soft py-2 text-center text-honey-ink">
                  <div className="text-[12px] font-bold">{fmtDay(e.date, { month: 'short' })}</div>
                  <div className="num text-[24px] font-extrabold leading-none">{e.date.getDate()}</div>
                  <div className="text-[12px] font-semibold">{fmtDay(e.date, { weekday: 'short' })}</div>
                </div>
                <div>
                  <h4 className="flex items-center gap-1.5 text-[16px] font-bold"><Icon size={16} aria-hidden="true" /> {e.title}</h4>
                  <p className="text-[13px] font-semibold text-muted">{e.time} · {e.where} · {e.length}</p>
                  <p className="mt-1 text-[14px]">{e.desc}</p>
                  <button type="button" className="mt-1 inline-flex min-h-[36px] items-center gap-1 text-[14px] font-bold underline decoration-2 underline-offset-4 decoration-[color:var(--honey)]" onClick={() => onJoin({ city: e.id === 'meetup' ? 'Cottbus & Brandenburg' : undefined })}>
                    I&rsquo;d like to come <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
          <div className="flex items-start gap-3 rounded-2xl border-2 border-dashed border-line p-4 text-[14px]">
            <MessageCircle size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
            <p><strong>House rules in every circle:</strong> be kind, share what worked, and no paid &ldquo;visa agents&rdquo; or job-for-fee offers.</p>
          </div>
          <p className="text-[13px] text-muted">Sample schedule for this preview, on a monthly rhythm.</p>
        </div>
      </div>
    </Section>
  );
}

export function Boundaries({ employer = false }) {
  const items = employer
    ? BOUNDARIES.map((b) => (b.title === 'No visa guarantees' ? { ...b, body: 'Authorities decide. We make the file complete and the timeline honest, so you can plan.' } : b))
    : BOUNDARIES;
  return (
    <Section className="!py-12">
      <h2 className="text-[24px] font-extrabold">Straight talk, up front</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-ink"><Icon size={19} aria-hidden="true" /></span>
            <div>
              <h3 className="text-[16px] font-extrabold">{title}</h3>
              <p className="mt-0.5 text-[14px] text-muted">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
