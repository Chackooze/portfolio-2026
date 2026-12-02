import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { categories, projects, type Category, type Project } from "../data/projects";
import ProjectArt from "./ProjectArt";
import { Marquee, SectionHead, SplitLines, ease } from "./ui";

// Asymmetric span pattern on the 4-column grid — repeats every 7 items
const pattern = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-2 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
];

// Few items (filtered view): use simpler spans so the grid has no holes
function spanFor(i: number, n: number) {
  if (n === 1) return "md:col-span-4 md:row-span-2";
  if (n === 2) return "md:col-span-2 md:row-span-2";
  if (n === 3) return i === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-2 md:row-span-1";
  return pattern[i % pattern.length];
}

export default function Works({ onOpen }: { onOpen: (p: Project) => void }) {
  const [filter, setFilter] = useState<Category | "All">("All");
  const list = useMemo(
    () => (filter === "All" ? projects.filter((p) => p.featured) : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="work" className="border-t border-ink">
      <SectionHead index="02" label="Selected work">
        {projects.length} projects
      </SectionHead>

      <div className="grid gap-6 pad py-12 md:grid-cols-12 md:items-end md:py-16">
        <SplitLines lines={["Selected works,", "2020 — 2026."]} className="anton text-[13vw] md:col-span-8 md:text-[7vw]" />
        <p className="max-w-xs text-sm leading-relaxed text-ink/75 md:col-span-4 md:justify-self-end">
          A selection of work across branding, digital, motion, games, and 3D. Click any project to see the process and the final
          result.
        </p>
      </div>

      {/* Filter as bordered cells */}
      <div role="tablist" aria-label="Project categories" className="no-scrollbar flex overflow-x-auto border-y border-ink">
        {(["All", ...categories.map((c) => c.name)] as const).map((c, i) => {
          const active = filter === c;
          const label = c === "All" ? "Featured" : categories.find((x) => x.name === c)!.short;
          const count = c === "All" ? projects.filter((p) => p.featured).length : projects.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(c)}
              title={c}
              className={`label relative flex h-12 shrink-0 items-center gap-2 px-6 md:flex-1 md:justify-center ${i ? "border-l border-ink" : ""} ${
                active ? "text-paper" : "hover:bg-lime"
              }`}
            >
              {active && <motion.span layoutId="filter-cell" className="absolute inset-0 bg-ink" transition={{ duration: 0.45, ease }} />}
              <span className="relative">{label}</span>
              <span className={`relative ${active ? "text-lime" : "text-mute"}`}>({count})</span>
            </button>
          );
        })}
      </div>

      {/* Product-grid style project wall */}
      <motion.div
        layout
        className="grid auto-rows-[320px] grid-cols-1 sm:grid-cols-2 sm:auto-rows-[360px] md:grid-flow-row-dense md:grid-cols-4 md:auto-rows-[300px] xl:auto-rows-[340px]"
      >
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className={`-mb-px -mr-px border-b border-r border-ink ${spanFor(i, list.length)}`}
            >
              <WorkCell project={p} index={i} big={i % pattern.length === 0 || list.length <= 2} onOpen={onOpen} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Archive onOpen={onOpen} />
    </section>
  );
}

function WorkCell({ project: p, index, big, onOpen }: { project: Project; index: number; big: boolean; onOpen: (p: Project) => void }) {
  return (
    <button
      type="button"
      data-cursor="VIEW"
      onClick={() => onOpen(p)}
      className="group flex h-full w-full flex-col text-left"
      aria-label={`View project details: ${p.title}`}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <ProjectArt project={p} className="absolute inset-0" />
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5 opacity-0 transition-all duration-500 group-hover:opacity-100 md:-translate-y-2 md:group-hover:translate-y-0">
          {p.tools.map((t) => (
            <span key={t} className="label border border-ink bg-paper px-2 py-1">
              {t}
            </span>
          ))}
        </div>
        <span className="label absolute right-3 top-3 border border-ink bg-paper px-2 py-1">{String(index + 1).padStart(2, "0")}</span>
      </div>
      {big && (
        <div className="border-t border-ink bg-lime py-1">
          <Marquee items={["Featured project", p.type]} speed={18} className="label" />
        </div>
      )}
      <div className="relative overflow-hidden border-t border-ink px-4 py-4 md:px-5">
        <span className="absolute inset-0 translate-y-full bg-lime transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className={`anton truncate uppercase transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1.5 ${big ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"}`}>
              {p.title}
            </h3>
            <div className="mt-1.5 text-[13px] text-ink/60">
              {p.type}
              {p.year ? ` · ${p.year}` : ""}
            </div>
          </div>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
        </div>
      </div>
    </button>
  );
}

/* ─── Horizontal slider: all projects, swipe / drag / scroll ─── */
function Archive({ onOpen }: { onOpen: (p: Project) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const progress = useMotionValue(0);
  const scaleX = useSpring(progress, { stiffness: 200, damping: 30 });
  const drag = useRef({ down: false, startX: 0, left: 0, moved: false });
  const [dragging, setDragging] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const visible = el.clientWidth / el.scrollWidth;
    progress.set(max > 0 ? visible + (1 - visible) * (el.scrollLeft / max) : 1);
  }, [progress]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const onDown = (e: RPointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { down: true, startX: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onMove = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d.down || !track.current) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      setDragging(true);
    }
    if (d.moved) track.current.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    drag.current.down = false;
    setTimeout(() => setDragging(false), 0);
  };
  const by = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className="border-t border-ink">
      <div className="flex items-stretch justify-between border-b border-ink">
        <div className="pad py-8">
          <div className="eyebrow">Archive · {projects.length} projects</div>
          <h3 className="anton mt-2 text-4xl uppercase sm:text-5xl md:text-6xl">All projects</h3>
        </div>
        <div className="flex">
          <button type="button" onClick={() => by(-1)} aria-label="Previous projects" className="flex w-16 items-center justify-center border-l border-ink transition-colors hover:bg-lime md:w-24">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => by(1)} aria-label="Next projects" className="flex w-16 items-center justify-center border-l border-ink bg-ink text-paper transition-colors hover:bg-lime hover:text-ink md:w-24">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={track}
        onScroll={update}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        data-cursor="DRAG"
        className={`no-scrollbar flex overflow-x-auto ${dragging ? "select-none" : "snap-x snap-mandatory"}`}
        tabIndex={0}
        aria-label="All projects, scroll horizontally"
      >
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            data-cursor="VIEW"
            onClick={(e) => {
              if (drag.current.moved) {
                e.preventDefault();
                return;
              }
              onOpen(p);
            }}
            className="group w-[78vw] shrink-0 snap-start border-r border-ink text-left sm:w-[44vw] lg:w-[25vw]"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <ProjectArt project={p} className="pointer-events-none absolute inset-0" reveal={false} />
              <span className="label absolute left-3 top-3 border border-ink bg-paper px-2 py-1">
                {categories.find((c) => c.name === p.category)?.short}
              </span>
            </div>
            <div className="relative overflow-hidden border-t border-ink px-4 py-4">
              <span className="absolute inset-0 translate-y-full bg-lime transition-transform duration-500 group-hover:translate-y-0" />
              <div className="relative flex items-baseline justify-between gap-3">
                <h4 className="anton truncate text-xl uppercase">{p.title}</h4>
                <span className="label shrink-0 text-mute">
                  {String(i + 1).padStart(2, "0")}
                  {p.year ? `/${p.year}` : ""}
                </span>
              </div>
              <p className="relative mt-1 text-[13px] text-ink/60">{p.tools.join(" · ")}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Progress indicator */}
      <div className="flex h-9 items-center gap-4 border-t border-ink pad">
        <div className="relative h-[3px] flex-1 overflow-hidden bg-line">
          <motion.div className="absolute inset-0 origin-left bg-ink" style={{ scaleX }} />
        </div>
        <span className="label hidden text-mute sm:inline">Drag · Swipe · Scroll</span>
      </div>
    </div>
  );
}
