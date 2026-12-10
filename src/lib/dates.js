// Local-date helpers. Dates are built from parts, never parsed from strings, so
// nothing shifts by a day in timezones west of UTC.

export function today() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function addDays(date, n) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
}

/** nth weekday of a month (n = 1..4), or the last one when n = -1. */
export function nthWeekday(year, month, weekday, n) {
  if (n === -1) {
    const last = new Date(year, month + 1, 0);
    const back = (last.getDay() - weekday + 7) % 7;
    return new Date(year, month, last.getDate() - back);
  }
  const first = new Date(year, month, 1);
  const offset = (weekday - first.getDay() + 7) % 7;
  return new Date(year, month, 1 + offset + (n - 1) * 7);
}

/** Next date (today or later) for a monthly rule. */
export function nextOccurrence(rule, from = today()) {
  for (let i = 0; i < 3; i++) {
    const d = nthWeekday(from.getFullYear(), from.getMonth() + i, rule.weekday, rule.n);
    if (d >= from) return d;
  }
  return null;
}

/** The next `count` working days (Mon–Fri), starting tomorrow. */
export function nextWorkingDays(count, from = today()) {
  const out = [];
  let d = addDays(from, 1);
  while (out.length < count) {
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(d);
    d = addDays(d, 1);
  }
  return out;
}

/** A Date for a wall-clock time in Berlin on a given local calendar day. */
export function berlinTime(day, hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const guess = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
  try {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
        .formatToParts(new Date(guess))
        .map((p) => [p.type, p.value]),
    );
    const asUTC = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
    return new Date(guess - (asUTC - guess));
  } catch {
    return new Date(guess - 60 * 60 * 1000);
  }
}

export const fmtDay = (d, opts = { weekday: 'short', day: 'numeric', month: 'short' }) => d.toLocaleDateString('en-GB', opts);
export const fmtTime = (d) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export function localZoneDiffers() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone !== 'Europe/Berlin';
  } catch {
    return true;
  }
}
