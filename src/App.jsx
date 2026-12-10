import { useCallback, useEffect, useMemo, useState } from 'react';
import { EXAMPLE_ANSWERS } from './data/content.js';
import { buildPlan, isComplete } from './lib/plan.js';
import { useStored } from './lib/storage.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import PlanView, { Pillars } from './components/PlanView.jsx';
import Checklists from './components/Checklists.jsx';
import Tools from './components/Tools.jsx';
import Studio from './components/Studio.jsx';
import Community, { Boundaries } from './components/Community.jsx';
import Employers from './components/Employers.jsx';
import Footer, { CtaBand } from './components/Footer.jsx';
import { BookingModal, JoinModal } from './components/Modals.jsx';
import Reach from './components/Reach.jsx';
import { useReducedMotion } from './components/ui.jsx';

const EMPLOYER_TARGETS = { employers: 'employers-top', 'employers-top': 'employers-top', routes: 'routes', pricing: 'pricing' };
const viewFromHash = () => (window.location.hash === '#employers' ? 'employers' : 'internationals');

function writeHash(view) {
  try {
    window.history.replaceState(null, '', view === 'employers' ? '#employers' : window.location.pathname + window.location.search);
  } catch {
    try { window.location.hash = view === 'employers' ? 'employers' : ''; } catch { /* ignore */ }
  }
}

export default function App() {
  const [view, setView] = useState(viewFromHash);
  const [pending, setPending] = useState(null);
  const [answers, setAnswers] = useStored('answers', null);
  const [checks, setChecks] = useStored('checks', {});
  const [cvChecks, setCvChecks] = useStored('cv', {});
  const [checkTab, setCheckTab] = useStored('tab', 'recognition');
  const [city, setCity] = useStored('city', 'cottbus');
  const [modal, setModal] = useState(null);
  const reduced = useReducedMotion();

  const complete = isComplete(answers);
  const plan = useMemo(() => buildPlan(complete ? answers : EXAMPLE_ANSWERS), [answers, complete]);

  useEffect(() => {
    const onHash = () => setView(viewFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const scrollToId = useCallback((id) => {
    if (id === 'top' || id === 'employers-top') { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [reduced]);

  useEffect(() => {
    if (!pending) return undefined;
    const raf = requestAnimationFrame(() => { scrollToId(pending); setPending(null); });
    return () => cancelAnimationFrame(raf);
  }, [pending, view, scrollToId]);

  const openBook = useCallback((preset) => setModal({ type: 'book', preset }), []);
  const openJoin = useCallback((preset) => setModal({ type: 'join', preset }), []);
  const closeModal = useCallback(() => setModal(null), []);

  const switchView = useCallback((v) => {
    setView(v);
    writeHash(v);
    window.scrollTo({ top: 0 });
  }, []);

  const go = useCallback((target, opts = {}) => {
    if (target === 'book') { openBook(); return; }
    if (target === 'join') { openJoin(); return; }
    if (opts.tab) setCheckTab(opts.tab);
    if (opts.city) setCity(opts.city);
    const employer = target in EMPLOYER_TARGETS;
    const id = employer ? EMPLOYER_TARGETS[target] : target;
    const nextView = employer ? 'employers' : 'internationals';
    if (nextView !== view) {
      setView(nextView);
      writeHash(nextView);
      if (id === 'top' || id === 'employers-top') window.scrollTo({ top: 0 });
      else setPending(id);
    } else {
      scrollToId(id);
    }
  }, [view, openBook, openJoin, setCheckTab, setCity, scrollToId]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-on">Skip to content</a>
      <Header view={view} onNav={go} onBook={openBook} />
      <main id="main">
        {view === 'internationals' ? (
          <>
            <Hero view={view} onSwitch={switchView} answers={complete ? answers : null} plan={plan} onComplete={setAnswers} onReset={() => setAnswers(null)} go={go} onBook={openBook} />
            <Pillars plan={plan} hasPlan={complete} go={go} onBook={openBook} />
            <PlanView plan={plan} isExample={!complete} go={go} onBook={openBook} />
            <Checklists answers={complete ? answers : null} tab={checkTab} setTab={setCheckTab} checks={checks} setChecks={setChecks} onBook={openBook} onJoin={openJoin} />
            <Tools city={city} setCity={setCity} onBook={openBook} onJoin={openJoin} />
            <Studio cvChecks={cvChecks} setCvChecks={setCvChecks} onBook={openBook} />
            <Community onJoin={openJoin} onBook={openBook} />
            <Reach />
            <Boundaries />
            <CtaBand onBook={openBook} onJoin={openJoin} />
          </>
        ) : (
          <>
            <Employers view={view} onSwitch={switchView} onBook={openBook} go={go} />
            <Boundaries employer />
            <CtaBand employer onBook={openBook} onJoin={openJoin} />
          </>
        )}
      </main>
      <Footer onNav={go} />
      <BookingModal open={modal?.type === 'book'} preset={modal?.preset} onClose={closeModal} />
      <JoinModal open={modal?.type === 'join'} preset={modal?.preset} onClose={closeModal} />
    </>
  );
}
