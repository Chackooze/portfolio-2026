import { LazyMotion, MotionConfig } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import About from "./components/About";
import Banner from "./components/Banner";
import Code from "./components/Code";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Experience from "./components/Experience";
import Glance from "./components/Glance";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import ProjectModal from "./components/ProjectModal";
import Services from "./components/Services";
import Works from "./components/Works";
import { projects, type Project } from "./data/projects";
import { focus } from "./data/focus";
import { site } from "./data/site";
import { lockScroll, scrollToId } from "./lib/scroll";
import { initLayers } from "./lib/layers";

// animation code arrives after the first screen
const motionFeatures = () => import("./lib/motion").then((r) => r.default);

const HASH = "#/work/";
const fromHash = () =>
  window.location.hash.startsWith(HASH) ? projects.find((p) => p.slug === window.location.hash.slice(HASH.length)) ?? null : null;

export default function App() {
  const [active, setActive] = useState<Project | null>(fromHash);

  // stacked-section overlay effect, and links to a section such as /#work
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (/^[a-z0-9]+$/.test(id)) scrollToId(id);
    return initLayers();
  }, []);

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

  return (
    <LazyMotion features={motionFeatures} strict>
    <MotionConfig reducedMotion="user">
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-lime focus:px-4 focus:py-2">
        Skip to work
      </a>
      <Cursor />
      <div>
        <Banner />
        <Nav />
        <main>
          <Hero />
          {/* one block: the hero stays stuck behind its next sibling, which must be taller than the screen */}
          <div className="relative bg-bone">
            <Glance onOpen={open} />
            <Works onOpen={open} />
          </div>
          <About />
          <Experience onOpen={open} />
          {focus.showCode && <Code />}
          <Services />
          <Contact />
        </main>
      </div>
      <ProjectModal project={active} onClose={close} onNavigate={open} />
    </MotionConfig>
    </LazyMotion>
  );
}
