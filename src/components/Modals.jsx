import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarCheck, Check, LoaderCircle, Mail, MessageCircle, Send, TriangleAlert, Users } from 'lucide-react';
import { CIRCLES, EMAIL, ROLES, TOPICS } from '../data/content.js';
import { berlinTime, fmtDay, fmtTime, localZoneDiffers, nextWorkingDays } from '../lib/dates.js';
import { sendForm, track } from '../lib/send.js';
import { mailto } from '../lib/storage.js';
import { CopyButton, Modal, Seg, StepDots } from './ui.jsx';

const SLOTS = ['09:30', '11:00', '14:00', '16:30'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-[13px] text-muted">{hint}</p>}
      {error && <p className="mt-1 text-[13px] font-semibold text-clay-ink" id={`${id}-err`}>{error}</p>}
    </div>
  );
}

function Consent({ checked, onChange, error }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-[14px]">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[color:var(--brand)]" />
        <span>You may contact me about this request. My details reach our team inbox through our form service, Web3Forms, and are used for nothing else.</span>
      </label>
      {error && <p className="mt-1 text-[13px] font-semibold text-clay-ink">{error}</p>}
    </div>
  );
}

/** Final step for both forms: review, send through Web3Forms, and fall back to email if that fails. */
function SendStep({ heading, sentHeading, sentNote, summary, subject, body, payload, event, onBack, onDone }) {
  const [state, setState] = useState('ready'); // ready | sending | sent | failed
  const [trap, setTrap] = useState(false);
  const send = async () => {
    setState('sending');
    const ok = await sendForm({ ...payload, subject, botcheck: trap });
    setState(ok ? 'sent' : 'failed');
    if (ok) track(event);
  };

  if (state === 'sent') {
    return (
      <div className="fade-swap" role="status">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sage text-white"><Check size={26} strokeWidth={3} aria-hidden="true" /></span>
          <div>
            <h3 className="text-[22px] font-extrabold leading-tight">{sentHeading}</h3>
            <p className="text-[14px] text-muted">{sentNote}</p>
          </div>
        </div>
        <p className="mt-5 rounded-2xl bg-surface p-4 text-[14px]">Nothing arrived within two working days? Check your spam folder, or write to <strong className="select-all">{EMAIL}</strong>.</p>
        <div className="mt-5 flex justify-end"><button type="button" className="btn btn-primary btn-sm" onClick={onDone}>Done</button></div>
      </div>
    );
  }

  return (
    <div className="fade-swap">
      <h3 className="text-[22px] font-extrabold leading-tight">{heading}</h3>
      <p className="text-[14px] text-muted">Check the details, then send. A person reads every request.</p>
      <dl className="mt-5 grid gap-2 rounded-2xl bg-surface p-4 text-[15px]">
        {summary.filter(([, v]) => v).map(([k, v]) => (
          <div key={k} className="grid grid-cols-[minmax(0,110px)_minmax(0,1fr)] gap-3">
            <dt className="font-bold text-muted">{k}</dt>
            <dd className="break-words">{v}</dd>
          </div>
        ))}
      </dl>
      {/* Honeypot: people never see or tick this; bots that fill every field do. */}
      <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        Leave this empty <input type="checkbox" tabIndex={-1} checked={trap} onChange={(e) => setTrap(e.target.checked)} />
      </label>

      {state === 'failed' && (
        <div className="mt-4 rounded-2xl border-[1.5px] border-[color:var(--clay)] bg-clay-soft p-4 text-[14px]" role="alert">
          <p className="flex items-start gap-2 font-semibold text-clay-ink"><TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> That did not go through. Try again, or send it from your own email.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a className="btn btn-ghost btn-sm" href={mailto(EMAIL, subject, body)}><Mail size={15} aria-hidden="true" /> Send by email</a>
            <CopyButton text={`To: ${EMAIL}\nSubject: ${subject}\n\n${body}`} label="Copy request" className="btn btn-ghost btn-sm" />
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onBack} disabled={state === 'sending'}><ArrowLeft size={15} aria-hidden="true" /> Back</button>
        <button type="button" className="btn btn-primary" onClick={send} disabled={state === 'sending'} aria-busy={state === 'sending'}>
          {state === 'sending' ? <><LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> Sending…</> : <><Send size={17} aria-hidden="true" /> {state === 'failed' ? 'Try again' : 'Send request'}</>}
        </button>
      </div>
    </div>
  );
}

export function BookingModal({ open, preset, onClose }) {
  return open ? <BookingForm key={JSON.stringify(preset ?? {})} preset={preset ?? {}} onClose={onClose} /> : null;
}

function BookingForm({ preset, onClose }) {
  const days = useMemo(() => nextWorkingDays(8), []);
  const [step, setStep] = useState(0);
  const [f, setF] = useState({
    role: preset.role === 'employer' ? 'employer' : preset.role ?? 'moving',
    lang: 'en',
    topics: preset.topic ? [preset.topic] : [],
    day: 0,
    time: '',
    name: '', email: '', where: '',
    summary: preset.note ? `${preset.note}\n` : '',
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const set = (k, v) => { setF((s) => ({ ...s, [k]: v })); setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e)); };
  const toggleTopic = (t) => set('topics', f.topics.includes(t) ? f.topics.filter((x) => x !== t) : [...f.topics, t]);
  const showLocal = localZoneDiffers();
  const slot = f.time ? berlinTime(days[f.day], f.time) : null;

  const next = () => {
    const e = {};
    if (step === 1 && !f.time) e.time = 'Pick a time that suits you.';
    if (step === 2) {
      if (!f.name.trim()) e.name = 'Please tell us your name.';
      if (!EMAIL_RE.test(f.email.trim())) e.email = 'We need a valid email to confirm your slot.';
      if (f.summary.trim().length < 10) e.summary = 'A sentence or two helps us prepare.';
      if (!f.consent) e.consent = 'Please confirm we may contact you.';
    }
    setErrors(e);
    if (!Object.keys(e).length) setStep((s) => s + 1);
  };

  const roleLabel = ROLES.find((r) => r.value === f.role)?.label;
  const when = slot ? `${fmtDay(days[f.day], { weekday: 'long', day: 'numeric', month: 'long' })}, ${f.time} Berlin time${showLocal ? ` (${fmtTime(slot)} your time)` : ''}` : '';
  const subject = `[Expats] Orientation call: ${f.name.trim() || 'request'}`;
  const body = [
    `Hello Exzellent Expats team,`, '',
    `I would like a free 20-minute orientation call.`, '',
    `Name: ${f.name.trim()}`, `Email: ${f.email.trim()}`, `About me: ${roleLabel}`,
    f.where.trim() ? `Based in: ${f.where.trim()}` : null,
    `Preferred slot: ${when}`, `Language: ${f.lang === 'de' ? 'Deutsch' : 'English'}`,
    f.topics.length ? `Topics: ${f.topics.join(', ')}` : null, '', 'My situation:', f.summary.trim(),
  ].filter((x) => x != null).join('\n');

  return (
    <Modal open onClose={onClose} title="Book a free 20-minute orientation" subtitle="A real person, in English or German. No cost, no obligation.">
      {step < 3 && <div className="mb-5"><StepDots total={3} current={step} labels={['About you', 'Time', 'Your situation']} /></div>}

      {step === 0 && (
        <div className="fade-swap grid gap-5">
          <div>
            <div className="field-label">Who is booking?</div>
            <div className="grid gap-2" role="radiogroup" aria-label="Who is booking?">
              {ROLES.map((r) => {
                const Icon = r.icon;
                return (
                  <button key={r.value} type="button" role="radio" aria-checked={f.role === r.value} className="opt !items-center" onClick={() => set('role', r.value)}>
                    <span className={`grid h-9 w-9 place-items-center rounded-xl ${f.role === r.value ? 'bg-brand text-brand-on' : 'bg-surface-2 text-brand-ink'}`}><Icon size={17} aria-hidden="true" /></span>
                    <span className="flex-1 font-bold">{r.label}</span>
                    {f.role === r.value && <Check size={18} className="text-brand" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <div className="field-label">Call language</div>
            <Seg options={[{ value: 'en', label: 'English' }, { value: 'de', label: 'Deutsch' }]} value={f.lang} onChange={(v) => set('lang', v)} label="Call language" />
          </div>
          <div>
            <div className="field-label">What would you like to talk about? <span className="font-normal text-muted">(optional)</span></div>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button key={t} type="button" aria-pressed={f.topics.includes(t)} onClick={() => toggleTopic(t)}
                  className={`chip min-h-[38px] border-[1.5px] !px-3.5 ${f.topics.includes(t) ? 'border-[color:var(--brand)] bg-brand-soft text-brand-ink' : 'border-line'}`}>
                  {f.topics.includes(t) && <Check size={14} aria-hidden="true" />}{t}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="fade-swap grid gap-5">
          <div>
            <div className="field-label">Pick a day</div>
            <div className="hscroll !gap-2" role="radiogroup" aria-label="Day">
              {days.map((d, i) => (
                <button key={d.toDateString()} type="button" role="radio" aria-checked={f.day === i} onClick={() => set('day', i)}
                  className={`w-[72px] rounded-2xl border-[1.5px] py-2.5 text-center ${f.day === i ? 'border-[color:var(--brand)] bg-brand-soft' : 'border-line hover:border-[color:var(--brand)]'}`}>
                  <span className="block text-[12px] font-bold text-muted">{fmtDay(d, { weekday: 'short' })}</span>
                  <span className="num block text-[22px] font-extrabold leading-tight">{d.getDate()}</span>
                  <span className="block text-[12px] font-semibold">{fmtDay(d, { month: 'short' })}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="field-label">Pick a time <span className="font-normal text-muted">(Berlin time)</span></div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Time">
              {SLOTS.map((t) => {
                const local = berlinTime(days[f.day], t);
                return (
                  <button key={t} type="button" role="radio" aria-checked={f.time === t} onClick={() => set('time', t)}
                    className={`rounded-2xl border-[1.5px] px-3 py-3 text-center ${f.time === t ? 'border-[color:var(--brand)] bg-brand-soft' : 'border-line hover:border-[color:var(--brand)]'}`}>
                    <span className="num block text-[18px] font-extrabold">{t}</span>
                    {showLocal && <span className="num block text-[12px] text-muted">{fmtTime(local)} your time</span>}
                  </button>
                );
              })}
            </div>
            {errors.time && <p className="mt-2 text-[13px] font-semibold text-clay-ink">{errors.time}</p>}
          </div>
          <p className="flex items-start gap-2 rounded-2xl bg-surface p-3.5 text-[14px] text-muted"><CalendarCheck size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> This is your preferred slot. An advisor confirms it, or suggests the nearest free one, by email.</p>
        </div>
      )}

      {step === 2 && (
        <div className="fade-swap grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="bk-name" label="Your name" error={errors.name}>
              <input id="bk-name" className="input" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} />
            </Field>
            <Field id="bk-email" label="Email" error={errors.email}>
              <input id="bk-email" className="input" type="email" autoComplete="email" inputMode="email" value={f.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} />
            </Field>
          </div>
          <Field id="bk-where" label={f.role === 'employer' ? 'Company and city' : 'Where are you now?'} hint="Optional">
            <input id="bk-where" className="input" value={f.where} onChange={(e) => set('where', e.target.value)} placeholder={f.role === 'employer' ? 'e.g. Pflegeheim Spreewald, Cottbus' : 'e.g. Pune, India'} />
          </Field>
          <Field id="bk-summary" label="Your situation in a few lines" error={errors.summary} hint={`${f.summary.length}/600`}>
            <textarea id="bk-summary" className="input min-h-[120px] resize-y" maxLength={600} value={f.summary} onChange={(e) => set('summary', e.target.value)} aria-invalid={!!errors.summary}
              placeholder={f.role === 'employer' ? 'Role, salary band, start date, German level you need…' : 'Your field, degree, German level, and what you want to happen next…'} />
          </Field>
          <Consent checked={f.consent} onChange={(v) => set('consent', v)} error={errors.consent} />
        </div>
      )}

      {step === 3 && (
        <SendStep
          heading={`Almost there, ${f.name.trim().split(' ')[0]}`}
          sentHeading="Request sent"
          sentNote={`An advisor confirms your slot by email at ${f.email.trim()}, usually within one working day.`}
          summary={[['Name', f.name.trim()], ['Email', f.email.trim()], ['When', when], ['Language', f.lang === 'de' ? 'Deutsch' : 'English'], ['About you', roleLabel], ['Topics', f.topics.join(', ')]]}
          subject={subject}
          body={body}
          event="Booking request"
          payload={{
            name: f.name.trim(), email: f.email.trim(),
            fields: {
              form: 'Orientation call', about: roleLabel, based_in: f.where.trim() || '-', preferred_slot: when,
              language: f.lang === 'de' ? 'Deutsch' : 'English', topics: f.topics.join(', ') || '-', situation: f.summary.trim(),
            },
          }}
          onBack={() => setStep(2)}
          onDone={onClose}
        />
      )}

      {step < 3 && (
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => (step ? setStep(step - 1) : onClose())}>
            {step ? <><ArrowLeft size={15} aria-hidden="true" /> Back</> : 'Cancel'}
          </button>
          <button type="button" className="btn btn-primary" onClick={next}>
            {step === 2 ? 'Review my request' : 'Continue'} <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
      {step < 3 && <p className="mt-3 text-[13px] text-muted">Prefer email? Write to <strong className="select-all text-ink">{EMAIL}</strong>.</p>}
    </Modal>
  );
}

export function JoinModal({ open, preset, onClose }) {
  return open ? <JoinForm key={JSON.stringify(preset ?? {})} preset={preset ?? {}} onClose={onClose} /> : null;
}

function JoinForm({ preset, onClose }) {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({
    city: preset.city ?? '',
    interests: preset.interest ? [preset.interest] : [],
    channel: 'whatsapp',
    name: '', email: '', consent: false,
  });
  const [errors, setErrors] = useState({});
  const set = (k, v) => { setF((s) => ({ ...s, [k]: v })); setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e)); };
  const toggle = (t) => set('interests', f.interests.includes(t) ? f.interests.filter((x) => x !== t) : [...f.interests, t]);

  const next = () => {
    const e = {};
    if (step === 0 && !f.city) e.city = 'Pick the city circle that fits you best.';
    if (step === 1) {
      if (!f.name.trim()) e.name = 'Please tell us your name.';
      if (!EMAIL_RE.test(f.email.trim())) e.email = 'We send your invite link here.';
      if (!f.consent) e.consent = 'Please confirm we may contact you.';
    }
    setErrors(e);
    if (!Object.keys(e).length) setStep((s) => s + 1);
  };

  const channelLabel = f.channel === 'whatsapp' ? 'WhatsApp community' : 'Monthly email digest';
  const subject = `[Expats] Community join: ${f.city}`;
  const body = [
    'Hello Exzellent Expats team,', '',
    'I would like to join the peer community.', '',
    `Name: ${f.name.trim()}`, `Email: ${f.email.trim()}`, `City circle: ${f.city}`,
    `Interests: ${f.interests.join(', ') || 'none picked'}`, `Channel: ${channelLabel}`,
  ].join('\n');

  return (
    <Modal open onClose={onClose} title="Join the peer community" subtitle="Circles by city and field, a monthly live briefing, and newcomer meetups. Free.">
      {step < 2 && <div className="mb-5"><StepDots total={2} current={step} labels={['Your circles', 'Your details']} /></div>}

      {step === 0 && (
        <div className="fade-swap grid gap-5">
          <div>
            <div className="field-label">Your city circle</div>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="City circle">
              {CIRCLES.cities.map((c) => (
                <button key={c} type="button" role="radio" aria-checked={f.city === c} onClick={() => set('city', c)}
                  className={`chip min-h-[40px] border-[1.5px] !px-3.5 ${f.city === c ? 'border-[color:var(--brand)] bg-brand-soft text-brand-ink' : 'border-line'}`}>
                  {f.city === c && <Check size={14} aria-hidden="true" />}{c}
                </button>
              ))}
            </div>
            {errors.city && <p className="mt-2 text-[13px] font-semibold text-clay-ink">{errors.city}</p>}
          </div>
          <div>
            <div className="field-label">Also interested in <span className="font-normal text-muted">(optional)</span></div>
            <div className="flex flex-wrap gap-2">
              {CIRCLES.interests.map((t) => (
                <button key={t} type="button" aria-pressed={f.interests.includes(t)} onClick={() => toggle(t)}
                  className={`chip min-h-[40px] border-[1.5px] !px-3.5 ${f.interests.includes(t) ? 'border-[color:var(--brand)] bg-brand-soft text-brand-ink' : 'border-line'}`}>
                  {f.interests.includes(t) && <Check size={14} aria-hidden="true" />}{t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="field-label">How should we keep in touch?</div>
            <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Channel">
              {[{ v: 'whatsapp', l: 'WhatsApp community', s: 'Chat with your circle', i: MessageCircle }, { v: 'email', l: 'Email digest', s: 'Once a month, no spam', i: Mail }].map(({ v, l, s, i: Icon }) => (
                <button key={v} type="button" role="radio" aria-checked={f.channel === v} className="opt !items-center" onClick={() => set('channel', v)}>
                  <Icon size={20} className="shrink-0 text-brand" aria-hidden="true" />
                  <span><span className="block font-bold">{l}</span><span className="block text-[13px] text-muted">{s}</span></span>
                </button>
              ))}
            </div>
          </div>
          <p className="flex items-start gap-2 rounded-2xl bg-surface p-3.5 text-[14px] text-muted"><Users size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> We add people by hand and send your invite link by email. That keeps the circles free of spam and paid &ldquo;agents&rdquo;.</p>
        </div>
      )}

      {step === 1 && (
        <div className="fade-swap grid gap-4">
          <Field id="jn-name" label="Your name" error={errors.name}>
            <input id="jn-name" className="input" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} />
          </Field>
          <Field id="jn-email" label="Email" error={errors.email} hint="Your invite link comes here.">
            <input id="jn-email" className="input" type="email" autoComplete="email" inputMode="email" value={f.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} />
          </Field>
          <Consent checked={f.consent} onChange={(v) => set('consent', v)} error={errors.consent} />
        </div>
      )}

      {step === 2 && (
        <SendStep
          heading={`Nearly in, ${f.name.trim().split(' ')[0]}`}
          sentHeading={`Welcome in, ${f.name.trim().split(' ')[0]}`}
          sentNote={`We add you by hand and send your invite link to ${f.email.trim()} within two working days.`}
          summary={[['Name', f.name.trim()], ['Email', f.email.trim()], ['Circle', f.city], ['Interests', f.interests.join(', ')], ['Channel', channelLabel]]}
          subject={subject}
          body={body}
          event="Community join"
          payload={{
            name: f.name.trim(), email: f.email.trim(),
            fields: { form: 'Peer community', city_circle: f.city, interests: f.interests.join(', ') || '-', channel: channelLabel },
          }}
          onBack={() => setStep(1)}
          onDone={onClose}
        />
      )}

      {step < 2 && (
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => (step ? setStep(step - 1) : onClose())}>
            {step ? <><ArrowLeft size={15} aria-hidden="true" /> Back</> : 'Cancel'}
          </button>
          <button type="button" className="btn btn-primary" onClick={next}>
            {step === 1 ? 'Review my request' : 'Continue'} <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </Modal>
  );
}
