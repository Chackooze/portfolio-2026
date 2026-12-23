import { AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import About from "./components/About";
import Code from "./components/Code";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Leadership from "./components/Leadership";
import Intro from "./components/Intro";
import Nav from "./components/Nav";
import ProjectModal from "./components/ProjectModal";
import Services from "./components/Services";
import Works from "./components/Works";
import { projects, type Project } from "./data/projects";
import { focus } from "./data/focus";
import { site } from "./data/site";
import { Marquee } from "./components/ui";
import { initSmoothScroll, lockScroll } from "./lib/scroll";
import { initLayers } from "./lib/layers";

const HASH = "#/work/";
const fromHash = () =>
  window.location.hash.startsWith(HASH) ? projects.find((p) => p.slug === window.location.hash.slice(HASH.length)) ?? null : null;

export default function App() {
  const reduced = useReducedMotion();
  const [intro, setIntro] = useState(() => !fromHash());
  const [active, setActive] = useState<Project | null>(fromHash);

  useEffect(() => initSmoothScroll(!!reduced), [reduced]);
  // stacked-section overlay effect (after the intro, once layout is final)
  useEffect(() => (intro ? undefined : initLayers()), [intro]);

  // Deep link: #/work/<slug> · bisa dibagikan & tombol back menutup modal
  useEffect(() => {
    const on = () => setActive(fromHash());
    window.addEventListener("popstate", on);
    return () => window.removeEventListener("popstate", on);
  }, []);

  useEffect(() => {
    lockScroll(!!active);
    document.title = active ? `${active.title} · ${site.name}` : `${site.name} · ${focus.title} · Portfolio ${site.year}`;
  }, [active]);

  const open = useCallback((p: Project) => {
    const url = HASH + p.slug;
    if (window.location.hash.startsWith(HASH)) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
    setActive(p);
  }, []);

  const close = useCallback(() => {
    if (window.location.hash.startsWith(HASH)) {
      history.pushState(null, "", window.location.pathname + window.location.search);
    }
    setActive(null);
  }, []);

  const doneIntro = useCallback(() => setIntro(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-lime focus:px-4 focus:py-2">
        Skip to work
      </a>
      <Cursor />
      <AnimatePresence>{intro && <Intro onDone={doneIntro} />}</AnimatePresence>
      <div>
        <div aria-hidden className="flex h-8 items-center overflow-hidden bg-lime">
          <Marquee items={[`Portfolio ${site.year}`, site.fullName, focus.title]} speed={40} separator="✦" className="label" />
        </div>
        <Nav />
        <main>
          <Hero ready={!intro} />
          <About />
          <Works onOpen={open} />
          <Experience onOpen={open} />
          <Leadership />
          {focus.showCode && <Code />}
          <Services />
          <Contact />
        </main>
      </div>
      <ProjectModal project={active} onClose={close} onNavigate={open} />
    </MotionConfig>
  );
}
