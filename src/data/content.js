import {
  Plane, Earth, MapPin, Cpu, Stethoscope, GraduationCap, Briefcase, Wrench, FlaskConical,
  House, FileCheck2, ShieldCheck, Languages, Video, Users, BadgeEuro, Handshake, Search,
  TrainFront, FileText, Building2, HeartHandshake, Scale, Coffee,
} from 'lucide-react';

/* ------------------------------------------------------------------ links */
export const LINKS = {
  exzellent: 'https://www.exzellent.co',
  languageLab: 'https://www.exzellent.co/language.html',
  recognitionFinder: 'https://www.anerkennung-in-deutschland.de',
  anabin: 'https://anabin.kmk.org',
  zab: 'https://www.kmk.org/zab',
  makeIt: 'https://www.make-it-in-germany.com/en',
  jobboard: 'https://www.arbeitsagentur.de/jobsuche',
};
export const EMAIL = 'expats@exzellent.co';
/** Web3Forms access key (same account as Sprach Café). Public by design: it can only deliver to that inbox. */
export const WEB3FORMS_KEY = 'b40366d5-7a75-413f-aa33-ed6a06e05c46';

/* Figures that change every year. Checked 10 Dec 2026. */
export const FIGURES = {
  blueCard: '€53,100',
  blueCardReduced: '€48,108.60',
  blueCardFrom: '1 Jan 2027',
  chanceFunds: '€1,091',
  chanceFundsYear: '2026',
  dTicket: '€63',
  dTicketNext: '€66.80 from Jan 2027',
  zabFee: '€200',
  fastTrackFee: '€411',
};

/* ------------------------------------------------------------------ hero */
export const GREETINGS = [
  { text: 'Willkommen in Deutschland', lang: 'de', name: 'German', line: 'Every expert here was new once' },
  { text: 'Welcome to Germany', lang: 'en', name: 'English', line: 'Your experience counts here' },
  { text: 'जर्मनी में आपका स्वागत है', lang: 'hi', name: 'Hindi', line: 'Bring your skills, we bring the map' },
  { text: 'Bienvenido a Alemania', lang: 'es', name: 'Spanish', line: 'Small steps still move you forward' },
  { text: 'أهلاً بك في ألمانيا', lang: 'ar', name: 'Arabic', dir: 'rtl', line: 'Ask early, worry less' },
  { text: 'ജർമ്മനിയിലേക്ക് സ്വാഗതം', lang: 'ml', name: 'Malayalam', line: 'Home is something you build' },
  { text: "Almanya'ya hoş geldiniz", lang: 'tr', name: 'Turkish', line: 'You do not have to do this alone' },
  { text: 'Ласкаво просимо до Німеччини', lang: 'uk', name: 'Ukrainian', line: 'New city, steady steps' },
  { text: 'Maligayang pagdating sa Germany', lang: 'fil', name: 'Filipino', line: 'Your skills are wanted here' },
  { text: 'Bem-vindo à Alemanha', lang: 'pt', name: 'Portuguese', line: 'Forms first, then the good part' },
  { text: 'Chào mừng bạn đến Đức', lang: 'vi', name: 'Vietnamese', line: 'One checklist at a time' },
];

/** Hero photo card, in order. Files live in src/photos (credits in src/data/photos.js). */
export const HERO_SLIDES = [
  { photo: 'berlin', place: 'Berlin' },
  { photo: 'frankfurt', place: 'Frankfurt am Main' },
  { photo: 'cottbus', place: 'Cottbus, our home base' },
  { photo: 'munich', place: 'Munich' },
  { photo: 'hamburg', place: 'Hamburg' },
  { photo: 'leipzig', place: 'Leipzig' },
];

/** Globe: German cities we cover (lat, lon). */
export const GLOBE_CITIES = [
  { id: 'cottbus', name: 'Cottbus', lat: 51.756, lon: 14.333, home: true },
  { id: 'berlin', name: 'Berlin', lat: 52.52, lon: 13.405 },
  { id: 'hamburg', name: 'Hamburg', lat: 53.551, lon: 9.994 },
  { id: 'munich', name: 'Munich', lat: 48.137, lon: 11.575 },
  { id: 'frankfurt', name: 'Frankfurt', lat: 50.11, lon: 8.682 },
  { id: 'leipzig', name: 'Leipzig', lat: 51.34, lon: 12.375 },
];

/** Globe before live data is connected: common home countries of people moving to Germany for work. */
export const COMMON_ORIGINS = ['IN', 'TR', 'UA', 'PH', 'BR', 'NG', 'VN', 'CO', 'EG', 'PK', 'MA', 'ID', 'MX', 'KE'];

export const PULSE = [
  { icon: MapPin, label: '30+ German cities covered' },
  { icon: Video, label: 'Free 20-min human orientation' },
  { icon: ShieldCheck, label: 'Candidates never pay' },
  { icon: Languages, label: 'Support in English & German' },
];

/* ------------------------------------------------------------------ wizard */
export const LEVELS = [
  { value: 'a1', label: 'A1', sub: 'None or first words' },
  { value: 'a2', label: 'A2', sub: 'Everyday basics' },
  { value: 'b1', label: 'B1', sub: 'Get by at work' },
  { value: 'b2', label: 'B2', sub: 'Work in German' },
  { value: 'c1', label: 'C1', sub: 'Fluent, nuanced' },
];

export const FIELDS = {
  'eng-it': { label: 'Engineering & IT', icon: Cpu, target: 'b1', hint: 'IT is not regulated. Most engineering jobs are not either, but the job title "Ingenieur" is protected, so check before you use it.' },
  health: { label: 'Healthcare & nursing', icon: Stethoscope, target: 'b2', hint: 'Nursing, medicine, pharmacy and physiotherapy are regulated: you need recognition before you can work under the title.' },
  education: { label: 'Teaching & education', icon: GraduationCap, target: 'c1', hint: 'Teaching at state schools is regulated. Private schools, early-years and adult education often are not.' },
  business: { label: 'Business, finance & admin', icon: Briefcase, target: 'b2', hint: 'Usually not regulated. Exceptions include tax advisors, auditors and lawyers.' },
  trades: { label: 'Skilled trades', icon: Wrench, target: 'b1', hint: 'Most trades are not regulated for employees, but a non-EU visa usually needs your training recognised, for example through IHK FOSA.' },
  other: { label: 'Hospitality, science & other', icon: FlaskConical, target: 'b1', hint: 'Most jobs are not regulated. If you are unsure, our plan adds a two-minute check.' },
};

export const WIZARD = [
  {
    key: 'location', title: 'Where are you right now?', help: 'This decides whether you need a visa, and which one.',
    options: [
      { value: 'abroad-nonEU', label: 'Outside the EU', sub: 'Non-EU passport, living abroad', icon: Plane },
      { value: 'abroad-EU', label: 'EU, EEA or Swiss citizen', sub: 'Free to move and work in Germany', icon: Earth },
      { value: 'in-germany', label: 'Already in Germany', sub: 'Student, job-seeker or other permit', icon: MapPin },
    ],
  },
  {
    key: 'field', title: 'What is your field?', help: 'We use it to spot regulated professions and the right employers.',
    options: Object.entries(FIELDS).map(([value, f]) => ({ value, label: f.label, icon: f.icon })),
  },
  {
    key: 'regulated', title: 'Is your profession regulated in Germany?', help: null,
    options: [
      { value: 'yes', label: 'Yes, it is regulated', sub: 'You need recognition or a licence to work in it' },
      { value: 'no', label: 'No, it is not', sub: 'You can apply to jobs directly' },
      { value: 'unsure', label: 'I am not sure', sub: 'Your plan starts with a two-minute check' },
    ],
  },
  { key: 'german', title: 'How is your German today?', help: 'Be honest. Your plan adds the right amount of practice time.', options: LEVELS },
  {
    key: 'goal', title: 'What matters most right now?', help: 'We put the steps for this first.',
    options: [
      { value: 'job', label: 'Land a job in Germany', icon: Briefcase },
      { value: 'recognition', label: 'Get my qualification recognised', icon: FileCheck2 },
      { value: 'move', label: 'Plan my move and first weeks', icon: House },
      { value: 'stay', label: 'Stay on after my studies', icon: GraduationCap },
    ],
  },
];

export const EXAMPLE_ANSWERS = { location: 'abroad-nonEU', field: 'health', regulated: 'yes', german: 'b1', goal: 'recognition' };

/* ------------------------------------------------------------------ pillars */
export const PILLARS = [
  {
    id: 'studio', tone: 'honey', icon: FileText, tab: 'Application Studio', photo: 'paperwork', pill: 'German CV, done right',
    title: 'Career & German Application Studio',
    body: 'We rebuild your CV into a German Lebenslauf and Anschreiben, put your Zeugnisse in order, and rehearse interviews and salary talks with you.',
    points: ['Lebenslauf + Anschreiben', 'Zeugnisse in one clean PDF', 'Interview & salary rehearsal'],
    cta: { label: 'Open the studio', go: 'studio' },
  },
  {
    id: 'german', tone: 'sage', icon: Languages, tab: 'Workplace German', photo: 'people', pill: 'B1 for most jobs',
    title: 'Workplace German',
    body: 'Practical German for meetings, shifts and phone calls, matched to the level your job or recognition needs. Your plan tells you whether you need it.',
    points: ['B1 for most jobs', 'B2 for nursing & client roles', 'C1 for teaching & medicine'],
    cta: { label: 'See if I need it', go: 'copilot', lab: true },
  },
  {
    id: 'recognition', tone: 'clay', icon: Scale, tab: 'Recognition', photo: 'signing', pill: 'Regulated or not?',
    title: 'Qualification Recognition (Anerkennung)',
    body: 'Regulated or not? ZAB statement or full recognition? We find your competent body and walk you through partial equivalence and how to close the gaps.',
    points: ['Regulated vs. non-regulated', 'anabin & ZAB statement', 'Partial recognition explained'],
    cta: { label: 'Run the Quick-Check', go: 'quickcheck' },
  },
  {
    id: 'network', tone: 'brand', icon: Handshake, tab: 'Employer network', photo: 'office', pill: 'Free for candidates',
    title: 'Employer Network & Introductions',
    body: 'A human introduction to German employers who are open to international hires and understand the paperwork. Always free for you.',
    points: ['Matched by a person, not a job board', 'Employers who know the routes', '€0 for candidates, always'],
    cta: { label: 'Book a free call', go: 'book' },
  },
];

/* ------------------------------------------------------------------ checklists */
export const CHECKLISTS = [
  {
    id: 'recognition', num: '01', title: 'Recognition & Documents', tone: 'sage',
    items: [
      { id: 'r-regulated', title: 'Find out if your profession is regulated', detail: 'Use the official Recognition Finder. Regulated means you need recognition before you can work in the job or use its title.', high: true, link: { href: LINKS.recognitionFinder, label: 'Recognition Finder' }, match: (a) => a.regulated === 'unsure' },
      { id: 'r-originals', title: 'Gather your originals', detail: 'Degree certificate, transcript of records, vocational certificates, passport. Scan everything once, in colour.', high: true },
      { id: 'r-translations', title: 'Get certified copies and sworn translations', detail: 'Authorities want translations by a sworn translator (beeidigte Übersetzung). Ask the authority first, some accept English.', high: true, match: (a) => a.regulated === 'yes' || a.location !== 'abroad-EU' },
      { id: 'r-anabin', title: 'Look up your university and degree in anabin', detail: 'An "H+" university and a degree listed as equivalent is often enough for a visa.', link: { href: LINKS.anabin, label: 'anabin database' }, match: (a) => a.regulated !== 'yes' && a.location === 'abroad-nonEU' },
      { id: 'r-zab', title: 'Apply for a ZAB Statement of Comparability if needed', detail: `For non-regulated degrees that anabin does not clearly cover. Costs ${FIGURES.zabFee}; plan for a few months.`, link: { href: LINKS.zab, label: 'ZAB' }, match: (a) => a.regulated === 'no' && a.location === 'abroad-nonEU' },
      { id: 'r-apply', title: 'Submit your recognition application (Anerkennung)', detail: 'To the competent body in the state where you want to work. The authority has three months to decide once your file is complete.', high: true, match: (a) => a.regulated === 'yes' },
      { id: 'r-gaps', title: 'Understand partial recognition', detail: 'A Defizitbescheid lists your gaps. You close them with an adaptation course or a knowledge exam, often while working.', match: (a) => a.regulated === 'yes' },
      { id: 'r-refs', title: 'Collect proof of work experience', detail: 'Experience letters with dates, duties and hours. They can close gaps in a recognition decision.' },
    ],
  },
  {
    id: 'cv', num: '02', title: 'German CV & Job Search', tone: 'honey',
    items: [
      { id: 'c-lebenslauf', title: 'Rebuild your CV as a German Lebenslauf', detail: 'Two pages, reverse-chronological, dates as MM/YYYY, languages on CEFR levels. A photo is optional.', high: true },
      { id: 'c-anschreiben', title: 'Write an Anschreiben for each role', detail: 'One page. Why this company, why you, when you can start, and your visa or recognition status in one honest line.', high: true },
      { id: 'c-zeugnisse', title: 'Put your Zeugnisse and certificates in one PDF', detail: 'Cover letter, Lebenslauf, then certificates, newest first. One file under 5 MB.' },
      { id: 'c-german', title: 'Reach B1/B2 workplace German', detail: 'B1 opens most jobs, B2 is needed for nursing and client-facing roles.', high: true, lab: true, match: (a) => ['a1', 'a2', 'b1'].includes(a.german) },
      { id: 'c-profiles', title: 'Set up LinkedIn and XING in German and English', detail: 'Same dates and titles as your Lebenslauf. Recruiters in Germany still use XING.' },
      { id: 'c-targets', title: 'Shortlist 15 employers open to international hires', detail: 'Start with the Make it in Germany job board and the Federal Employment Agency job search.', link: { href: LINKS.jobboard, label: 'Jobsuche' } },
      { id: 'c-rehearse', title: 'Rehearse your interview and salary talk', detail: 'German offers quote gross annual salary (Bruttojahresgehalt). Know your number and the Blue Card threshold.' },
      { id: 'c-intro', title: 'Ask for an employer introduction', detail: 'Through the Exzellent network. Free for candidates, always.', high: true, book: true },
    ],
  },
  {
    id: 'visa', num: '03', title: 'Visa & Arrival', tone: 'clay',
    items: [
      { id: 'v-route', title: 'Choose your route', detail: 'EU Blue Card, Recognition Partnership, Opportunity Card, or a status switch if you are already here. EU citizens need no visa.', high: true, match: (a) => a.location !== 'abroad-EU' },
      { id: 'v-appointment', title: 'Book your embassy or Ausländerbehörde appointment early', detail: 'Waiting times vary from weeks to months by country and city. Book as soon as you know your route.', high: true, match: (a) => a.location !== 'abroad-EU' },
      { id: 'v-funds', title: 'Prepare proof of funds if your route needs it', detail: `The Opportunity Card asks for about ${FIGURES.chanceFunds} a month (${FIGURES.chanceFundsYear} rate), usually in a blocked account.`, match: (a) => a.location === 'abroad-nonEU' },
      { id: 'v-insurance', title: 'Sort health insurance from day one', detail: 'Travel health insurance for the visa, then public (gesetzlich) or private insurance once you start work.' },
      { id: 'v-flat', title: 'Find a first home and get the landlord form', detail: 'You need the Wohnungsgeberbestätigung from your landlord to register. Short-term furnished flats are fine to start.', high: true },
      { id: 'v-anmeldung', title: 'Register your address (Anmeldung) within 14 days', detail: 'At the Bürgeramt. Bring your passport, the landlord form and a booked appointment.', high: true },
      { id: 'v-taxid', title: 'Wait for your tax ID by post', detail: 'The Steuer-ID arrives a few weeks after Anmeldung. Your employer needs it for payroll.' },
      { id: 'v-bank', title: 'Open a bank account and get a Deutschlandticket', detail: `An IBAN for your salary and rent. The Deutschlandticket costs ${FIGURES.dTicket} a month (${FIGURES.dTicketNext}).` },
      { id: 'v-peers', title: 'Join your city circle for the first 90 days', detail: 'People who arrived last year know which Bürgeramt has appointments.', join: true },
    ],
  },
];

/* ------------------------------------------------------------------ CV studio */
export const CV_DIFFS = [
  { id: 'objective', home: 'Career objective: "Seeking a challenging position in a reputed organisation…"', de: 'A two-line profile (Kurzprofil) written for this one job', why: 'German recruiters skip generic objectives. Two specific lines get read.' },
  { id: 'dates', home: 'Dates as years: 2019 – Present', de: 'Dates as months: 03/2019 – heute, with no unexplained gaps', why: 'Gaps of more than three months raise questions. Name them: language course, relocation, family.' },
  { id: 'skills', home: 'Skill bars and star ratings', de: 'Concrete tools and CEFR levels: Deutsch B1 (Goethe, 2026)', why: 'Stars mean nothing to a German reader. CEFR levels and named tools do.' },
  { id: 'refs', home: '"References available on request"', de: 'Arbeitszeugnisse and certificates attached', why: 'In Germany, written references travel with the application.' },
  { id: 'length', home: 'Three pages or more', de: 'Two pages, tabular, reverse-chronological', why: 'A tidy table beats paragraphs. Newest first.' },
  { id: 'status', home: 'No word on visa or degree status', de: 'One line: "Abschluss anerkannt (ZAB, 2026)" or "Blue Card eligible"', why: 'It answers the employer\'s first worry before they ask.' },
];

export const CV_CHECKS = [
  'Fits on two pages',
  'Reverse-chronological, dates as MM/YYYY',
  'Gaps over three months explained',
  'Languages shown as CEFR levels',
  'One-page Anschreiben written for this role',
  'Zeugnisse and certificates in one PDF',
  'Recognition or visa status in one line',
  'German version read by a native speaker',
];

/* ------------------------------------------------------------------ cities */
// Rough 2026 estimates, rounded. flat = 1-bed flat, warm rent, new lease; room = room in a shared flat (WG);
// living = monthly costs for one person without rent (food, phone, transport, leisure).
export const CITIES = [
  { id: 'berlin', name: 'Berlin', state: 'Berlin', flat: 1150, room: 690, living: 950, english: 5, vibe: 'Startups, tech, research and the creative industries. The easiest city to work in English, and the hardest to find a flat.', sectors: ['Tech & startups', 'Research', 'Media & creative', 'Public sector'], goodFor: 'English-first jobs and big communities' },
  { id: 'munich', name: 'Munich', state: 'Bavaria', flat: 1450, room: 820, living: 1000, english: 4, vibe: 'Engineering, automotive, insurance and chips. Top salaries, the highest rents in the country.', sectors: ['Automotive & engineering', 'Insurance & finance', 'Semiconductors & IT', 'Medtech'], goodFor: 'Engineers with a strong offer' },
  { id: 'hamburg', name: 'Hamburg', state: 'Hamburg', flat: 1150, room: 650, living: 950, english: 3, vibe: 'Port and logistics, aviation, media and renewables. Calmer than Berlin, very international by trade.', sectors: ['Logistics & port', 'Aviation', 'Media', 'Wind & renewables'], goodFor: 'Logistics, aviation and energy' },
  { id: 'frankfurt', name: 'Frankfurt', state: 'Hesse', flat: 1200, room: 700, living: 980, english: 4, vibe: 'Banking, consulting, the airport and pharma. Small city, global offices.', sectors: ['Banking & fintech', 'Consulting', 'Airport & logistics', 'Pharma'], goodFor: 'Finance and corporate roles' },
  { id: 'leipzig', name: 'Leipzig', state: 'Saxony', flat: 700, room: 420, living: 880, english: 3, vibe: 'Logistics hubs, car plants and a growing tech scene. Affordable and young.', sectors: ['Logistics', 'Automotive', 'Healthcare', 'Tech & creative'], goodFor: 'Saving money in a lively city' },
  { id: 'cottbus', name: 'Cottbus', state: 'Brandenburg', flat: 520, room: 330, living: 820, english: 2, vibe: 'Lusatia\'s energy transition, a new medical university, BTU Cottbus–Senftenberg and rail. Quiet, green, about 1.5 hours from Berlin. Our home base.', sectors: ['Energy transition', 'Healthcare & medicine', 'Rail & industry', 'University & research'], goodFor: 'Healthcare, engineering and a calm start' },
];

/* ------------------------------------------------------------------ community */
export const STORIES = [
  {
    id: 'engineer', name: 'Arjun', role: 'Mechanical engineer', from: 'Mumbai', to: 'Cottbus', route: 'EU Blue Card', german: 'A2 → B1', span: 'about 6–9 months', tone: 'brand',
    portrait: { skin: '#A8714C', hair: '#1E1A18', hairStyle: 'short', shirt: '#813EEB', bg: '#E6DAFB' },
    steps: ['ZAB statement for his degree', 'Lebenslauf rebuilt for energy-sector roles', 'Introduction to a Lausitz energy employer', 'Blue Card through the fast-track procedure'],
    note: 'Smaller cities in Brandenburg hire engineers for the energy transition, and the rent leaves room to save.',
  },
  {
    id: 'nurse', name: 'Maria', role: 'Registered nurse', from: 'Manila', to: 'Leipzig', route: 'Recognition Partnership', german: 'B1 → B2', span: 'about 12–18 months', tone: 'clay',
    portrait: { skin: '#C38E68', hair: '#2B1D16', hairStyle: 'bun', shirt: '#C15F27', bg: '#FBDCC8' },
    steps: ['Recognition application in Saxony', 'Started on the ward as a nursing assistant', 'Adaptation course alongside work', 'Full licence as Pflegefachfrau'],
    note: 'Partial recognition is normal for nurses. You can work while you close the gap.',
  },
  {
    id: 'graduate', name: 'Chidi', role: 'International graduate', from: 'Lagos', to: 'Berlin', route: 'Already in Germany', german: 'B1 → B2', span: 'about 3–6 months', tone: 'honey',
    portrait: { skin: '#6B4430', hair: '#141110', hairStyle: 'fade', shirt: '#0E8A68', bg: '#F8EBC2' },
    steps: ['Master\'s degree at BTU Cottbus–Senftenberg', '18-month job-search permit after graduating', 'Lebenslauf rebuilt for data roles', 'Switched to a Blue Card with his first offer'],
    note: 'German graduates have one of the easiest paths. Start before your student permit ends.',
  },
];

// Monthly rhythm used for the sample schedule: weekday 0=Sun … 6=Sat; n = nth weekday, -1 = last.
export const EVENTS = [
  { id: 'briefing', title: 'Monthly live briefing: recognition & visas', where: 'Online', length: '60 min', weekday: 4, n: 1, time: '18:00', icon: Video, featured: true, desc: 'What changed this month in recognition and visa rules, then open questions. English, with the German words you will need.' },
  { id: 'clinic', title: 'Lebenslauf clinic', where: 'Online', length: '45 min', weekday: 2, n: 3, time: '17:30', icon: FileText, desc: 'Bring your CV. We rework one live, with permission, and answer questions.' },
  { id: 'meetup', title: 'Cottbus newcomer meetup', where: 'Cottbus', length: '2 h', weekday: 6, n: -1, time: '15:00', icon: Coffee, desc: 'Coffee, a walk through the old town, and people who arrived last year.' },
];

export const CIRCLES = {
  cities: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Leipzig', 'Cottbus & Brandenburg', 'Not in Germany yet'],
  interests: ['Engineering & IT', 'Healthcare & nursing', 'Graduates in Germany', 'Partners & families', 'Monthly live briefing'],
};

export const BOUNDARIES = [
  { icon: ShieldCheck, title: 'Candidates never pay', body: 'No fees for introductions or placements, ever. Employers fund the service.' },
  { icon: Scale, title: 'Not a law firm', body: 'We explain routes and prepare your file. When your case needs a lawyer, we tell you so.' },
  { icon: Search, title: 'No visa guarantees', body: 'Embassies and authorities decide. We make your application clear and complete.' },
  { icon: MapPin, title: 'Based in Cottbus, Brandenburg', body: 'A real team in Germany, with support in English and German.' },
];

/* ------------------------------------------------------------------ employers */
export const ROUTES = [
  {
    id: 'blue', name: 'EU Blue Card', icon: BadgeEuro, weeks: [8, 16], tagline: 'Recognised degree, qualified salary',
    who: 'Graduates whose degree is recognised or comparable',
    you: `Offer a contract at or above the threshold. The fast-track procedure (§81a, ${FIGURES.fastTrackFee} fee) saves weeks.`,
    needs: 'An anabin "H+" match or a ZAB statement. No German required by law.',
    watch: `From ${FIGURES.blueCardFrom}: ${FIGURES.blueCard} gross a year, or ${FIGURES.blueCardReduced} for shortage roles and recent graduates.`,
  },
  {
    id: 'partner', name: 'Recognition Partnership', icon: Handshake, weeks: [10, 20], tagline: 'Start work, finish recognition in Germany',
    who: 'Skilled workers in regulated or vocational roles with gaps to close',
    you: 'Sign a contract and commit to support recognition (§16d AufenthG). The Federal Employment Agency checks the job.',
    needs: 'A qualification recognised in their home country (degree or 2+ years of training) and A2 German.',
    watch: 'The permit runs for one year and can be extended up to three while recognition is completed.',
  },
  {
    id: 'chance', name: 'Opportunity Card', icon: Search, weeks: [12, 26], tagline: 'Chancenkarte: search and trial work on the ground',
    who: 'Candidates still choosing, or roles where a trial makes sense',
    you: 'Offer trial work (up to two weeks) or part-time work up to 20 hours a week, then sponsor a skilled-worker permit.',
    needs: `Six points or full recognition, A1 German or B2 English, and about ${FIGURES.chanceFunds} a month in funds (${FIGURES.chanceFundsYear}).`,
    watch: 'The candidate applies on their own, so timing depends on their embassy.',
  },
  {
    id: 'inde', name: 'Already in Germany', icon: TrainFront, weeks: [3, 8], tagline: 'Graduates, job-seekers and status switchers',
    who: 'German-university graduates, Opportunity Card holders, students finishing',
    you: 'Make an offer. The candidate switches status at the local Ausländerbehörde.',
    needs: 'A valid current permit and a job that matches their qualification.',
    watch: 'Appointment waits differ a lot between cities. Ask early.',
  },
];

export const EMPLOYER_STEPS = [
  { icon: Video, title: 'Free first call', body: '20 minutes on the role, the likely route and an honest timeline.' },
  { icon: Users, title: 'Pre-screened shortlist', body: 'Candidates with checked German levels and reviewed documents.' },
  { icon: FileCheck2, title: 'Route & paperwork', body: 'Recognition, the fast-track procedure and the Agency\'s approval, coordinated.' },
  { icon: HeartHandshake, title: 'Arrival & first 90 days', body: 'Anmeldung, bank, housing pointers and a peer circle for your hire.' },
];

export const PRICING = [
  { id: 'call', name: 'Free first call', price: '€0', unit: '20 minutes', tone: 'paper', points: ['Role and salary sense-check', 'Likely route and timeline', 'No obligation'], cta: 'Book the call' },
  { id: 'role', name: 'Per-role search & procedure', price: 'Fixed fee', unit: 'per role, agreed before we start', tone: 'brand', featured: true, points: ['Sourcing and pre-screening', 'Recognition and visa file coordinated', 'Fast-track procedure support', 'Arrival support for your hire'], cta: 'Ask for a quote' },
  { id: 'retained', name: 'Retained partnership', price: 'Monthly', unit: 'for three or more hires a year', tone: 'paper', points: ['A steady pipeline of candidates', 'Recurring Recognition Partnerships', 'Onboarding and workplace German for new hires', 'Quarterly hiring review'], cta: 'Talk partnership' },
  { id: 'candidates', name: 'Charged to candidates', price: '€0', unit: 'always', tone: 'honey', points: ['No placement fees', 'No introduction fees', 'No "visa agent" extras'], cta: null },
];

export const ROLES = [
  { value: 'moving', label: 'I am moving to Germany', icon: Plane },
  { value: 'here', label: 'I am already in Germany', icon: MapPin },
  { value: 'employer', label: 'I am hiring in Germany', icon: Building2 },
];

export const TOPICS = ['Recognition', 'CV & applications', 'Visa route', 'Relocation', 'Hiring internationally'];
