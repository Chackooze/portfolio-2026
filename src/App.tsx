import { useCallback, useEffect, useState } from "react";
import About from "./components/About";
import Code from "./components/Code";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Experience from "./components/Experience";
import Glance from "./components/Glance";
import ProjectModal from "./components/ProjectModal";
import Top from "./components/Top";
import Works from "./components/Works";
import { focus } from "./data/focus";
import { projects, type Project } from "./data/projects";
import { site } from "./data/site";
import { lockScroll, scrollToId } from "./lib/scroll";

const HASH = "#/work/";
const fromHash = () => (window.location.hash.startsWith(HASH) ? (projects.find((p) => p.slug === window.location.hash.slice(HASH.length)) ?? null) : null);

export default function App() {
  const [active, setActive] = useState<Project | null>(fromHash);

  // links to a section, such as /#work
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (/^[a-z0-9]+$/.test(id)) scrollToId(id);
  }, []);

  // deep link #/work/<slug>: can be shared, and the back button closes the project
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
    if (window.location.hash.startsWith(HASH)) history.pushState(null, "", window.location.pathname + window.location.search);
    setActive(null);
  }, []);

  return (
    <>
      <Top>
        <About />
        <Glance onOpen={open} />
        <Works onOpen={open} />
        <Experience onOpen={open} />
        {focus.showCode && <Code />}
        <Contact />
      </Top>
      <Cursor />
      <ProjectModal project={active} onClose={close} onNavigate={open} />
    </>
  );
}
