import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { focus } from "../data/focus";
import { categories, projects, type Category, type Project } from "../data/projects";
import { scrollToId } from "../lib/scroll";
import { BgWords, Flower, Splatter } from "./Decor";
import Leadership from "./Leadership";
import ProjectArt from "./ProjectArt";
import { Button, Eyebrow, Reveal, ease } from "./ui";

const shortOf = (c: Category) => categories.find((x) => x.name === c)?.short ?? c;

export default function Works({ onOpen }: { onOpen: (p: Project) => void }) {
  const [filter, setFilter] = useState<Category | "All">("All");
  const reduced = useReducedMotion();
  // Directions (About) can set the filter via a window event
  useEffect(() => {
    const on = (e: Event) => setFilter((e as CustomEvent<Category>).detail);
    window.addEventListener("works:filter", on);
    return () => window.removeEventListener("works:filter", on);
  }, []);
  const list = useMemo(
    () => (filter === "All" ? focus.featured.map((s) => projects.find((p) => p.slug === s)).filter((p): p is Project => !!p) : projects.filter((p) => p.category === filter)),
    [filter],
  );

  // 2-up grid when the count would leave a lone card in a 3-up row
  const two = list.length % 3 === 1 && list.length <= 4;

  return (
    <section id="work" className="relative overflow-hidden pt-20 md:pt-28">
      <BgWords rows={5} />
      <Flower className="absolute -left-20 top-10 h-72 w-72 animate-spin-slower opacity-60" />
      <Flower className="absolute -right-24 top-[30%] h-96 w-96 animate-spin-slower opacity-40" color="rgb(var(--sky))" />

      <div className="wrap relative">
        <Eyebrow index="02">Selected works</Eyebrow>

        {/* Header: script headline + text + filter */}
        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="relative min-w-0 md:col-span-5">
            <motion.h2
              className="script text-[18vw] leading-[0.82] md:text-[6.4vw] lg:text-[6.7vw] xl:text-[min(6.7vw,7.2rem)]"
              initial={reduced ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
            >
              Seen, felt,
              <br />
              <span className="pl-[0.4em]">remembered</span>
            </motion.h2>
            <motion.span
              className="wide relative mt-5 inline-block bg-ink px-3 py-2 text-lg text-paper md:absolute md:-bottom-4 md:right-[-4%] md:mt-0 md:text-2xl"
              initial={reduced ? false : { opacity: 0, rotate: 8, scale: 0.8 }}
              whileInView={{ opacity: 1, rotate: -3, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.4 }}
            >
              selected works
            </motion.span>
          </div>

          <div className="min-w-0 md:col-span-6 md:col-start-7">
            <Reveal className="space-y-4 text-lg leading-relaxed text-ink/80 md:text-xl">
              <p>Every project here started from a real brief: a campaign, a product, a classroom, a client. I design to be noticed, but never at the cost of clarity.</p>
              <p>People should get the message in seconds and know exactly where to go next. Pick a discipline below, or open any project for the details.</p>
            </Reveal>

            <div role="group" aria-label="Filter projects by category" className="no-scrollbar -mx-5 mt-8 flex gap-1 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
              {(["All", ...categories.map((c) => c.name)] as const).map((c) => {
                const active = filter === c;
                const label = c === "All" ? "Featured" : shortOf(c);
                const count = c === "All" ? focus.featured.length : projects.filter((p) => p.category === c).length;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(c)}
                    title={c}
                    className="relative shrink-0 rounded-full px-4 py-2 text-lg text-ink/70 transition-colors hover:text-ink"
                  >
                    {active && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-lime ring-1 ring-ink" transition={{ duration: 0.45, ease }} />}
                    <span className={`relative ${active ? "text-coal" : ""}`}>
                      {label} <sup className="text-[10px]">{count}</sup>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-up showcase · middle column raised, like the reference */}
        <motion.div
          layout
          className={`mx-auto mt-16 grid gap-x-8 gap-y-16 md:mt-24 lg:gap-x-14 ${two ? "max-w-[1080px] md:grid-cols-2" : "max-w-[1280px] md:grid-cols-3"}`}
        >
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease }}
                className={two ? (i % 2 === 1 ? "md:mt-16" : "") : i % 3 === 1 ? "md:-mt-8" : "md:mt-8"}
              >
                <WorkCard project={p} index={i} big={two ? false : i % 3 === 1} onOpen={onOpen} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Leadership />
      <Spotlight onOpen={onOpen} />
      <Archive onOpen={onOpen} />
    </section>
  );
}

function WorkCard({ project: p, index, big, onOpen }: { project: Project; index: number; big: boolean; onOpen: (p: Project) => void }) {
  return (
    <button type="button" data-cursor="VIEW" onClick={() => onOpen(p)} className="group block w-full text-left" aria-label={`View project details: ${p.title}`}>
      <div className={`relative overflow-hidden rounded-2xl bg-paper shadow-[0_20px_50px_-25px_rgba(17,17,17,0.45)] ring-1 ring-ink/10 ${big ? "aspect-[4/3.3]" : "aspect-[4/3]"}`}>
        <ProjectArt project={p} className="absolute inset-0" sizes="(max-width: 767px) 92vw, 520px" />
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap gap-1.5 opacity-0 transition-all duration-500 group-hover:opacity-100 md:translate-y-2 md:group-hover:translate-y-0">
          {p.tools.map((t) => (
            <span key={t} className="label rounded-full bg-paper/95 px-2.5 py-1">
              {t}
            </span>
          ))}
        </div>
        <span className="absolute right-3 top-3 flex h-10 w-10 scale-0 items-center justify-center rounded-full bg-lime ring-1 ring-ink transition-transform duration-500 group-hover:scale-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-4 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1.5">
        <div className="text-xl font-medium tracking-tight md:text-2xl">
          {String(index + 1).padStart(2, "0")} / {p.title}
        </div>
        <div className="mt-1 text-sm text-ink/65 md:text-base">
          {p.type} · {shortOf(p.category)}
          {p.year ? ` · ${p.year}` : ""}
        </div>
      </div>
    </button>
  );
}

/* ─── "Full archive" spotlight: covers sticking out of a striped folder ─── */
function Spotlight({ onOpen }: { onOpen: (p: Project) => void }) {
  const [hot, setHot] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const folderRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // Track the folder itself (not the whole section) so the cards finish rising while the folder is on screen, on phones too
  const { scrollYProgress } = useScroll({ target: folderRef, offset: ["start end", "end 85%"] });
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => setSmall(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  const k = reduced ? 0 : small ? 0.45 : 1;
  const picks = [projects[1], projects[3], projects[7], projects[0]].filter(Boolean);
  const ys = [
    useTransform(scrollYProgress, [0, 1], [200 * k, 0]),
    useTransform(scrollYProgress, [0, 1], [260 * k, -20 * k]),
    useTransform(scrollYProgress, [0, 1], [240 * k, -10 * k]),
    useTransform(scrollYProgress, [0, 1], [300 * k, 10 * k]),
  ];
  const rots = [-9, -3, 4, 10];

  return (
    <div ref={ref} className="relative mt-28 overflow-hidden pt-10 md:mt-40">
      <div aria-hidden className="halftone absolute inset-0 text-sky opacity-70 [mask-image:linear-gradient(90deg,#000,transparent_45%,transparent_55%,#000)]" />
      <div className="wrap relative grid gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <Reveal>
            <span className="inline-block bg-sky px-3 pb-1 text-4xl font-bold tracking-tight md:text-6xl">full</span>
            <div className="mt-1 font-serif text-[21vw] uppercase leading-[0.8] tracking-[-0.04em] md:text-[11vw] xl:text-[10rem]">Archive</div>
            <div className="mt-1 text-right text-xl text-ink/70 md:pr-[12%] md:text-2xl">Every format, one folder</div>
          </Reveal>

          {/* Folder (flat blue file-folder icon) */}
          <div ref={folderRef} className="relative mt-8 h-[280px] sm:h-[420px] md:mt-10 md:h-[480px]" onPointerLeave={() => setHot(null)}>
            {/* back panel with tab */}
            <svg aria-hidden viewBox="0 0 1000 560" preserveAspectRatio="none" className="absolute inset-x-[3%] bottom-0 top-[8%] h-[92%] w-[94%]">
              <path
                d="M0 70 Q0 20 50 20 H250 Q275 20 295 34 L330 58 Q345 68 365 68 H950 Q1000 68 1000 118 V510 Q1000 560 950 560 H50 Q0 560 0 510 Z"
                fill="#12AACD"
              />
            </svg>
            {/* white sheet */}
            <div aria-hidden className="absolute inset-x-[8%] top-[24%] h-[16%] rounded-2xl bg-paper shadow-[0_2px_0_rgba(0,0,0,0.04)]" />

            {/* items */}
            <div className="absolute inset-x-[7%] bottom-[22%] top-0 flex items-end justify-center sm:bottom-[16%]">
              {picks.map((p, i) => {
                const active = hot === i;
                const dim = hot !== null && !active;
                return (
                  <motion.div key={p.slug} style={{ y: ys[i], zIndex: active ? 5 : 1 }} className="relative -mx-2 w-[29%] shrink-0 sm:-mx-4 sm:w-[27%]">
                    <motion.button
                      type="button"
                      data-cursor="VIEW"
                      aria-label={`View project details: ${p.title}`}
                      onPointerEnter={() => setHot(i)}
                      onFocus={() => setHot(i)}
                      onBlur={() => setHot(null)}
                      onClick={() => onOpen(p)}
                      animate={{
                        y: active ? -90 : 0,
                        rotate: active ? 0 : rots[i],
                        scale: active ? 1.08 : 1,
                        filter: dim ? "brightness(0.8) saturate(0.6)" : "brightness(1) saturate(1)",
                      }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className={`relative block w-full overflow-hidden rounded-xl bg-paper text-left shadow-[0_20px_40px_-15px_rgba(17,17,17,0.5)] transition-shadow ${
                        active ? "ring-4 ring-lime shadow-[0_30px_60px_-15px_rgba(17,17,17,0.6)]" : "ring-1 ring-ink/10"
                      }`}
                    >
                      <div className="relative aspect-[3/4]">
                        <ProjectArt project={p} className="absolute inset-0" sizes="(max-width: 767px) 28vw, 240px" reveal={false} hoverZoom={false} />
                      </div>
                      <AnimatePresence>
                        {active && (
                          <motion.span
                            className="absolute inset-x-2 top-2 rounded-lg bg-ink/90 px-2.5 py-1.5 text-xs font-semibold text-paper backdrop-blur"
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                          >
                            {p.title}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>

            {/* front panel */}
            <div aria-hidden className="pointer-events-none absolute inset-x-[3%] bottom-0 z-10 h-[40%] overflow-hidden rounded-[20px] sm:h-[46%] sm:rounded-[28px] bg-[#29BFE3] shadow-[0_-6px_20px_-10px_rgba(17,17,17,0.25)]">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-white/40" />
              <div className="absolute bottom-4 left-5 font-wide text-xs font-extrabold sm:bottom-6 sm:left-8 sm:text-sm uppercase tracking-[-0.01em] text-coal/80 md:text-base">
                Archive / {projects.length} files
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-col justify-end gap-8 pb-4 md:col-span-4">
          <Reveal>
            <p className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl">{projects.length} projects across {categories.length} disciplines: posters, apps, characters, 3D renders and films.</p>
            <p className="mt-6 text-lg leading-relaxed text-ink/70">Different formats, one standard: every piece has a job to do, and the design is there to get it done, not just to decorate.</p>
          </Reveal>
          <Button variant="light" onClick={() => scrollToId("archive")} icon={<ArrowUpRight className="h-5 w-5" />} className="self-start px-10 py-5 text-xl">
            See all works
          </Button>
        </div>
      </div>
    </div>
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
    <div id="archive" className="relative overflow-hidden bg-bone pb-16 pt-20 text-ink">
      <BgWords rows={2} />
      <Splatter className="-right-20 -top-20 h-80 w-80 opacity-60" seed={31} />
      <div className="wrap relative flex items-end justify-between gap-6">
        <div>
          <div className="label text-ink/65">Archive · {projects.length} projects</div>
          <h3 className="wide mt-3 text-4xl md:text-6xl">
            All <span className="script normal-case text-azure">projects</span>
          </h3>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => by(-1)} aria-label="Previous projects" className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/40 transition-colors hover:bg-lime">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => by(1)} aria-label="Next projects" className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-lime hover:text-coal">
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
        className={`no-scrollbar mt-10 grid grid-flow-col grid-rows-2 auto-cols-[70vw] gap-x-4 gap-y-8 scroll-px-5 overflow-x-auto sm:auto-cols-[40vw] md:grid-rows-3 lg:auto-cols-[23vw] px-5 sm:scroll-px-8 sm:px-8 md:gap-x-6 lg:scroll-px-12 lg:px-12 ${dragging ? "select-none" : "snap-x snap-mandatory"}`}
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
            className="group min-w-0 snap-start text-left"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_20px_50px_-25px_rgba(17,17,17,0.45)] ring-1 ring-ink/10">
              <ProjectArt project={p} className="pointer-events-none absolute inset-0" sizes="(max-width: 639px) 70vw, (max-width: 1023px) 40vw, 23vw" reveal={false} />
              <span className="label absolute left-3 top-3 rounded-full bg-paper px-2.5 py-1 text-ink">{shortOf(p.category)}</span>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <h4 className="line-clamp-2 text-lg font-medium leading-snug transition-transform duration-500 group-hover:translate-x-1.5">{p.title}</h4>
              <span className="label shrink-0 text-ink/65">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <p className="mt-0.5 text-sm text-ink/65">{p.tools.join(" · ")}</p>
          </button>
        ))}
      </div>

      <div className="wrap mt-8 flex items-center gap-4">
        <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10">
          <motion.div className="absolute inset-0 origin-left bg-ink" style={{ scaleX }} />
        </div>
        <span className="label hidden text-ink/65 sm:inline">Drag · Swipe · Scroll</span>
      </div>
    </div>
  );
}
