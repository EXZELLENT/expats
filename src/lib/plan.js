import { FIELDS, LEVELS, FIGURES, WIZARD } from '../data/content.js';

const ORDER = LEVELS.map((l) => l.value);
export const rank = (level) => ORDER.indexOf(level);
export const levelLabel = (level) => LEVELS.find((l) => l.value === level)?.label ?? level;
export const germanTarget = (a) => FIELDS[a?.field]?.target ?? 'b1';
export const isComplete = (a) => !!a && WIZARD.every((q) => a[q.key]);
export const optionLabel = (key, value) => WIZARD.find((q) => q.key === key)?.options.find((o) => o.value === value)?.label ?? '';

// Steps that start together are ordered by what the person said matters most.
const PRIORITY = {
  job: ['check', 'cv', 'zab', 'recog', 'german', 'interview', 'employer', 'visa', 'status', 'arrival'],
  recognition: ['check', 'recog', 'zab', 'german', 'cv', 'interview', 'employer', 'visa', 'status', 'arrival'],
  move: ['check', 'visa', 'status', 'arrival', 'zab', 'recog', 'german', 'cv', 'interview', 'employer'],
  stay: ['status', 'check', 'cv', 'employer', 'interview', 'german', 'zab', 'recog', 'visa', 'arrival'],
};
const FOCUS = {
  job: ['cv', 'employer', 'interview'],
  recognition: ['check', 'recog', 'zab'],
  move: ['visa', 'arrival', 'status'],
  stay: ['status', 'employer'],
};

export function buildPlan(a) {
  const nonEU = a.location === 'abroad-nonEU';
  const eu = a.location === 'abroad-EU';
  const inDE = a.location === 'in-germany';
  const unsure = a.regulated === 'unsure';
  const regulated = a.regulated === 'yes' || (unsure && (a.field === 'health' || a.field === 'education'));
  const tradeNeedsRecog = !regulated && a.field === 'trades' && nonEU;
  const needsRecog = regulated || tradeNeedsRecog;
  const target = germanTarget(a);
  const gap = Math.max(0, rank(target) - rank(a.german));
  const S = {};

  if (unsure) {
    S.check = {
      short: 'Regulated?', title: 'Check whether your profession is regulated', weeks: [0.5, 1], deps: [], who: 'You',
      detail: 'Two minutes with the official Recognition Finder, or our Quick-Check, tells you whether you need formal recognition before you can work.',
      tool: { kind: 'quickcheck', label: 'Run the Quick-Check' },
    };
  }

  if (needsRecog) {
    const detail = tradeNeedsRecog
      ? 'Non-EU vocational training usually needs an equivalence decision, for example from IHK FOSA or the Chamber of Crafts, before a skilled-worker visa.'
      : a.field === 'health'
        ? 'The authority in your future state compares your training with the German one. Most nurses get partial recognition first: a notice (Defizitbescheid) listing the gaps, closed by an adaptation course or a knowledge exam.'
        : 'The competent body in your future state compares your qualification with the German one. You get full recognition, or a notice (Defizitbescheid) listing gaps you can close with a course or an exam.';
    S.recog = {
      short: 'Recognition', title: tradeNeedsRecog ? 'Get your training recognised for the visa' : 'Apply for recognition (Anerkennung)',
      weeks: [10, 16], deps: unsure ? ['check'] : [], who: 'You + advisor', detail,
      tool: { kind: 'checklist', tab: 'recognition', label: 'Recognition checklist' },
    };
  } else if (nonEU || a.goal === 'recognition') {
    S.zab = {
      short: 'Degree check', weeks: eu ? [4, 10] : [6, 14], deps: unsure ? ['check'] : [], who: 'You',
      title: eu ? 'Optional: a ZAB statement for your degree' : 'Confirm your degree: anabin first, ZAB if needed',
      detail: nonEU
        ? `If your university is rated "H+" in anabin and your degree is listed as equivalent, that is often enough for a visa. If not, apply for a ZAB Statement of Comparability (${FIGURES.zabFee}; plan for a few months).`
        : 'You need no visa, but a ZAB statement helps German employers read a foreign degree at a glance.',
      tool: { kind: 'quickcheck', label: 'Run the Quick-Check' },
    };
  }

  S.cv = {
    short: 'Lebenslauf', title: 'Rebuild your CV as a German Lebenslauf', weeks: [1, 3], deps: [], who: 'You + advisor',
    detail: 'Two pages, reverse-chronological, dates as MM/YYYY and languages on CEFR levels. Add a one-page Anschreiben per role and your Zeugnisse in one PDF.',
    tool: { kind: 'studio', label: 'Open the Application Studio' },
  };

  if (gap > 0) {
    const extra = a.field === 'health'
      ? ' Nurses usually need B2 for recognition; doctors also need C1 medical German.'
      : a.field === 'education' ? ' Schools usually ask for C1.' : '';
    const partnerNote = needsRecog && nonEU && a.german === 'a1' ? ' A Recognition Partnership needs A2 before you apply.' : '';
    S.german = {
      short: `German to ${levelLabel(target)}`, title: `Reach ${levelLabel(target)} workplace German`, weeks: [gap * 8, gap * 12], deps: [], who: 'You',
      detail: `From ${levelLabel(a.german)} to ${levelLabel(target)} is ${gap} level${gap > 1 ? 's' : ''}. With 8 to 10 hours a week, plan roughly ${gap * 2} to ${gap * 3} months.${extra}${partnerNote}`,
      tool: { kind: 'lab', label: 'Workplace German at Language Lab' },
    };
  } else {
    S.interview = {
      short: 'Interview prep', title: 'Rehearse interviews and salary talks in German', weeks: [1, 2], deps: ['cv'], who: 'You + advisor',
      detail: 'Practise the questions German recruiters really ask, and know your number as a gross annual salary (Bruttojahresgehalt).',
      tool: { kind: 'studio', label: 'Open the Application Studio' },
    };
  }

  S.employer = {
    short: 'Employer intros', title: 'Meet employers through our network', weeks: [4, 12], deps: ['cv'], who: 'Exzellent network',
    detail: 'A person, not a job board, introduces you to employers who are open to international hires and know the paperwork. Free for you: candidates never pay.',
    tool: { kind: 'book', label: 'Book a free 20-min call' },
  };

  if (nonEU) {
    S.visa = needsRecog
      ? {
        short: 'Visa', title: 'Come over on a Recognition Partnership', weeks: [8, 16], deps: ['employer'], who: 'You + employer',
        detail: 'With a job contract and A2 German you can move to Germany and finish recognition while you work (§16d AufenthG). The permit runs for a year and can be extended up to three.',
        tool: { kind: 'checklist', tab: 'visa', label: 'Visa & arrival checklist' },
      }
      : {
        short: 'Visa', title: 'Apply for your visa: Blue Card or Opportunity Card', weeks: [6, 16], deps: S.zab ? ['employer', 'zab'] : ['employer'], who: 'You + employer',
        detail: `With an offer of at least ${FIGURES.blueCard} a year (${FIGURES.blueCardReduced} for shortage roles and recent graduates, from ${FIGURES.blueCardFrom}), the EU Blue Card is the fast lane. No offer yet? The Opportunity Card lets you search on the ground for up to a year.`,
        tool: { kind: 'checklist', tab: 'visa', label: 'Visa & arrival checklist' },
      };
  }

  if (inDE) {
    S.status = {
      short: 'Status switch', title: a.goal === 'stay' ? 'Line up your permit after graduation' : 'Switch your residence status in Germany', weeks: [4, 10], deps: ['employer'], who: 'You',
      detail: 'After a German degree you can get an 18-month job-search permit. With an offer, switch to a skilled-worker permit or a Blue Card at your Ausländerbehörde. Book the appointment early.',
      tool: { kind: 'checklist', tab: 'visa', label: 'Visa & arrival checklist' },
    };
  }

  S.arrival = inDE
    ? {
      short: 'Settle in', title: 'Settle the basics', weeks: [1, 3], deps: [], who: 'You',
      detail: 'If anything is still open: Anmeldung, tax ID, bank account, health insurance and a Deutschlandticket.',
      tool: { kind: 'city', label: 'Compare cities' },
    }
    : {
      short: 'Arrival', title: 'Land well: your first two weeks', weeks: [2, 4], deps: nonEU ? ['visa'] : ['employer'], who: 'You',
      detail: `Register your address (Anmeldung) within 14 days; your tax ID then comes by post. Open a bank account, sort health insurance and get a Deutschlandticket (${FIGURES.dTicket} a month).`,
      tool: { kind: 'city', label: 'Compare cities' },
    };

  const lo = schedule(S, 0);
  const hi = schedule(S, 1);
  const prio = PRIORITY[a.goal] ?? PRIORITY.job;
  const focus = FOCUS[a.goal] ?? [];

  const steps = Object.keys(S)
    .map((id) => ({ id, ...S[id], startMin: lo.start[id], endMin: lo.end[id], startMax: hi.start[id], endMax: hi.end[id], focus: focus.includes(id) }))
    .sort((x, y) => x.startMin - y.startMin || prio.indexOf(x.id) - prio.indexOf(y.id));

  const minWeeks = Math.max(...steps.map((s) => s.endMin));
  const maxWeeks = Math.max(...steps.map((s) => s.endMax));
  const monthsLo = Math.max(1, Math.round(minWeeks / 4.345));
  const monthsHi = Math.max(monthsLo + 1, Math.ceil(maxWeeks / 4.345));

  let route; let summary;
  if (nonEU && needsRecog) {
    route = 'Recognition Partnership';
    summary = 'Recognition comes first, and a Recognition Partnership lets you start working in Germany while you finish it.';
  } else if (nonEU) {
    route = 'EU Blue Card or Opportunity Card';
    summary = 'With a job offer, the EU Blue Card is your fast lane. Without one yet, the Opportunity Card lets you search on the ground.';
  } else if (eu) {
    route = 'No visa needed';
    summary = 'You can move and work freely. Your plan is about a strong German application, the right employer and, where needed, recognition.';
  } else {
    route = 'Status switch in Germany';
    summary = 'No embassy needed: once you have an offer, you switch your status at the local Ausländerbehörde.';
  }

  const seen = new Set();
  const tools = [];
  for (const s of steps) {
    const key = s.tool.kind + (s.tool.tab ?? '');
    if (!seen.has(key)) { seen.add(key); tools.push(s.tool); }
  }
  if (!seen.has('community')) tools.push({ kind: 'community', label: 'Join a peer circle' });

  return {
    answers: a, steps, route, summary, minWeeks, maxWeeks, monthsLo, monthsHi, tools,
    needsGerman: gap > 0, target, regulated: needsRecog,
    persona: `${FIELDS[a.field]?.label ?? ''} · ${levelLabel(a.german)} German · ${optionLabel('location', a.location)}`,
  };
}

function schedule(S, pick) {
  const start = {};
  const end = {};
  const visit = (id) => {
    if (end[id] != null) return end[id];
    const s = S[id];
    const st = Math.max(0, ...s.deps.filter((d) => S[d]).map(visit));
    start[id] = st;
    end[id] = st + s.weeks[pick];
    return end[id];
  };
  Object.keys(S).forEach(visit);
  return { start, end };
}

export function weekLabel(s) {
  if (s.startMin < 1) return 'Start now';
  return `From week ${Math.round(s.startMin)}`;
}

export function planToText(plan) {
  const lines = [
    'My Germany Action Plan (expats.exzellent.co)',
    plan.persona,
    `Likely route: ${plan.route}`,
    `Estimated time: about ${plan.monthsLo} to ${plan.monthsHi} months`,
    '',
    ...plan.steps.map((s, i) => `${i + 1}. ${s.title} (${weekLabel(s).toLowerCase()}, ${durationLabel(s.weeks)})\n   ${s.detail}`),
    `${plan.steps.length + 1}. Find your people: join a peer circle for your city or field (anytime)`,
    '',
    'Timelines are typical ranges, not promises. Free 20-min orientation call: expats@exzellent.co',
  ];
  return lines.join('\n');
}

export function durationLabel([lo, hi]) {
  if (hi <= 1) return 'about a week';
  if (hi <= 4) return `${Math.max(1, Math.round(lo))}–${hi} weeks`;
  return `${Math.max(1, Math.round(lo / 4.345))}–${Math.ceil(hi / 4.345)} months`;
}
