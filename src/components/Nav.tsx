import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { focus } from "../data/focus";
import { site } from "../data/site";
import { scrollToId, lockScroll } from "../lib/scroll";
import { useTheme } from "../lib/theme";
import { StarBurst } from "./Decor";
import { ease } from "./ui";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Works" },
  { id: "experience", label: "Experience" },
  { id: "code", label: "Code" },
  { id: "services", label: "Skills" },
  { id: "contact", label: "Contact" },
].filter((l) => l.id !== "code" || focus.showCode);

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(64);
  const { theme, toggle } = useTheme();
  const themeBtn = (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
      className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-ink transition-colors hover:bg-lime hover:text-coal"
    >
      {theme === "dark" ? (
        <Sun className="h-[18px] w-[18px] transition-transform duration-500 group-hover:rotate-90" />
      ) : (
        <Moon className="h-[18px] w-[18px] transition-transform duration-500 group-hover:-rotate-[20deg]" />
      )}
    </button>
  );

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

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

  // No backdrop-blur while the menu is open: it would make this header the containing block of the fixed menu and collapse it to 0px
  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-[background,box-shadow] duration-500 ${open ? "bg-bone" : scrolled ? "bg-bone/90 shadow-[0_1px_0_rgb(var(--ink)/0.08)] backdrop-blur-md" : "bg-bone"}`}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-6" aria-label="Main">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go("top");
          }}
          className="group flex items-center gap-2.5"
        >
          <StarBurst className="h-7 w-7 transition-transform duration-700 group-hover:rotate-90" spin={false} />
          <span className="font-wide text-[12px] font-extrabold uppercase tracking-[-0.02em] sm:text-sm lg:text-base">Portfolio</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
                className="relative block overflow-hidden rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-lime lg:px-4"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <span className="label hidden items-center gap-2 whitespace-nowrap text-ink/70 xl:flex">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime ring-1 ring-ink" />
            {site.statusShort}
          </span>
          {themeBtn}
          <a
            href={site.pdfUrl}
            download
            aria-label="Download portfolio PDF"
            className="flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-semibold ring-1 ring-ink transition-colors hover:bg-lime lg:px-4"
          >
            <Download className="h-4 w-4" />
            <span className="hidden lg:inline">PDF</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              go("contact");
            }}
            className="group relative hidden items-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper lg:flex lg:px-5"
          >
            <span className="absolute inset-0 translate-y-full rounded-full bg-lime transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
            <span className="relative transition-colors group-hover:text-coal">Connect with me</span>
            <ArrowUpRight className="relative h-4 w-4 transition-all group-hover:rotate-45 group-hover:text-coal" />
          </a>
        </div>

        <div className="ml-auto mr-2 flex items-center md:hidden">{themeBtn}</div>
        <button
          type="button"
          onClick={() => {
            setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 64);
            setOpen((o) => !o);
          }}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`relative flex h-11 w-11 items-center justify-center rounded-full md:hidden ${open ? "bg-lime" : "bg-ink"}`}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className={`absolute h-[2px] w-5 transition-transform duration-300 ${open ? "rotate-45 bg-coal" : "-translate-y-[4px] bg-paper"}`} />
          <span className={`absolute h-[2px] w-5 transition-transform duration-300 ${open ? "-rotate-45 bg-coal" : "translate-y-[4px] bg-paper"}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 z-40 flex flex-col overflow-y-auto bg-bone md:hidden"
            style={{ top: menuTop }}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease }}
          >
            <ul className="px-5 pt-4">
              {links.map((l, i) => (
                <li key={l.id} className="overflow-hidden border-b border-ink/15">
                  <motion.a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(l.id);
                    }}
                    className="wide flex items-center justify-between py-4 text-[11vw]"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.12 + i * 0.05 }}
                  >
                    {l.label}
                    <span className="label font-sans tracking-[0.14em]">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <a href={site.pdfUrl} download className="mx-5 mb-5 mt-auto flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 py-4 font-semibold text-paper">
              <Download className="h-4 w-4" /> Download portfolio PDF
            </a>
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 bg-lime px-5 py-4">
              <span className="label">{site.statusShort}</span>
              <a href={`mailto:${site.email}`} className="label">
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
