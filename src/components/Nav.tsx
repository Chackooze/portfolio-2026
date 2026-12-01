import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { scrollToId, lockScroll } from "../lib/scroll";
import { ease } from "./ui";

const links = [
  { id: "work", label: "Selected Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Toolkit" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    lockScroll(open);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const go = (id: string) => {
    const wasOpen = open;
    setOpen(false);
    setTimeout(() => scrollToId(id), wasOpen ? 350 : 0);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink bg-paper">
        <nav className="flex h-14 items-stretch" aria-label="Main">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              go("top");
            }}
            className="group flex items-center gap-3 border-r border-ink px-5 sm:px-8 lg:px-10"
          >
            <span className="relative h-5 w-5">
              <span className="absolute inset-0 rotate-45 bg-lime ring-1 ring-ink transition-transform duration-700 group-hover:rotate-[225deg]" />
            </span>
            <span className="font-display text-lg uppercase tracking-[0.08em]">{site.name}</span>
          </a>

          <ul className="ml-auto hidden items-center gap-7 px-8 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.id);
                  }}
                  className="group relative label"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-ink transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 border-l border-ink px-6 label lg:flex">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime ring-1 ring-ink" />
            {site.statusShort}
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              go("contact");
            }}
            className="group relative hidden items-center gap-2 overflow-hidden bg-ink px-7 font-display text-sm uppercase tracking-[0.08em] text-paper md:flex"
          >
            <span className="absolute inset-0 translate-y-full bg-lime transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
            <span className="relative transition-colors group-hover:text-ink">Hire me</span>
            <ArrowUpRight className="relative h-4 w-4 transition-all group-hover:rotate-45 group-hover:text-ink" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`relative ml-auto flex w-14 items-center justify-center border-l border-ink md:hidden ${open ? "bg-lime" : "bg-ink"}`}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className={`absolute h-[2px] w-5 transition-transform duration-300 ${open ? "rotate-45 bg-ink" : "-translate-y-[4px] bg-paper"}`} />
            <span className={`absolute h-[2px] w-5 transition-transform duration-300 ${open ? "-rotate-45 bg-ink" : "translate-y-[4px] bg-paper"}`} />
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              className="fixed inset-x-0 bottom-0 top-14 z-40 flex flex-col border-t border-ink bg-paper md:hidden"
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              exit={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.55, ease }}
            >
              <ul>
                {links.map((l, i) => (
                  <li key={l.id} className="overflow-hidden border-b border-ink">
                    <motion.a
                      href={`#${l.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(l.id);
                      }}
                      className="flex items-center justify-between px-5 py-4 font-display text-5xl uppercase active:bg-lime"
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.6, ease, delay: 0.12 + i * 0.05 }}
                    >
                      {l.label}
                      <span className="label">0{i + 1}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto strip h-12 justify-between px-5">
                <span className="label">{site.statusShort}</span>
                <a href={`mailto:${site.email}`} className="label">
                  {site.email}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
