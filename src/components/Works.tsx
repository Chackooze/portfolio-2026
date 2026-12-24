import { m, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { focus } from "../data/focus";
import { responsive, sizeOf } from "../lib/images";
import { categories, moreSlugs, projects, type Category, type Project } from "../data/projects";
import { BgWords, Flower, Splatter } from "./Decor";
import Leadership from "./Leadership";
import ProjectArt from "./ProjectArt";
import { Eyebrow, Reveal, ease } from "./ui";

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

  const lead = filter === "All" ? list.slice(0, focus.spotlight) : [];
  const cards = list.slice(lead.length);

  // 2-up grid when the count would leave a lone card in a 3-up row
  const two = cards.length % 3 === 1 && cards.length <= 4;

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
            <m.h2
              className="script text-[18vw] leading-[0.82] md:text-[6.4vw] lg:text-[6.7vw] xl:text-[min(6.7vw,7.2rem)]"
              initial={reduced ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
            >
              Seen, felt,
              <br />
              <span className="pl-[0.4em]">remembered</span>
            </m.h2>
            <m.span
              className="wide relative mt-5 inline-block bg-ink px-3 py-2 text-lg text-paper md:absolute md:-bottom-4 md:right-[-4%] md:mt-0 md:text-2xl"
              initial={reduced ? false : { opacity: 0, rotate: 8, scale: 0.8 }}
              whileInView={{ opacity: 1, rotate: -3, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.4 }}
            >
              selected works
            </m.span>
          </div>

          <div className="min-w-0 md:col-span-6 md:col-start-7">
            <Reveal className="space-y-4 text-lg leading-relaxed text-ink/80 md:text-xl">
              <p>Short on time? Open the first two. Hiring for one field? Pick it below and see only that work.</p>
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
                    {active && <span className="absolute inset-0 rounded-full bg-lime ring-1 ring-ink" />}
                    <span className={`relative ${active ? "text-coal" : ""}`}>
                      {label} <sup className="text-[10px]">{count}</sup>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {lead.length > 0 && (
          <div className="mx-auto mt-16 max-w-[1280px] space-y-16 md:mt-24 md:space-y-28">
            {lead.map((p, i) => (
              <Spotlight key={p.slug} project={p} index={i} onOpen={onOpen} />
            ))}
          </div>
        )}

        {/* 3-up showcase · middle column raised, like the reference */}
        <div
          key={filter}
          className={`mx-auto mt-16 grid gap-x-8 gap-y-16 md:mt-24 lg:gap-x-14 ${two ? "max-w-[1080px] md:grid-cols-2" : "max-w-[1280px] md:grid-cols-3"}`}
        >
          {cards.map((p, i) => (
            <div key={p.slug} className={two ? (i % 2 === 1 ? "md:mt-16" : "") : i % 3 === 1 ? "md:-mt-8" : "md:mt-8"}>
              <div className={filter === "All" ? undefined : "animate-rise"} style={{ animationDelay: `${Math.min(i, 5) * 50}ms` }}>
                <WorkCard project={p} index={lead.length + i} big={two ? false : i % 3 === 1} onOpen={onOpen} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Leadership />
      <Archive onOpen={onOpen} />
    </section>
  );
}

/* ─── Large panel for the lead projects: cover, three photos, my role ─── */
function Spotlight({ project: p, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const h = p.highlight;
  if (!h) return null;
  const flip = index % 2 === 1;
  return (
    <button
      type="button"
      data-cursor="VIEW"
      onClick={() => onOpen(p)}
      className="group grid w-full gap-6 text-left md:grid-cols-12 md:items-center md:gap-10"
      aria-label={`View project details: ${p.title}, ${h.role}`}
    >
      <div className={`grid grid-cols-3 gap-2 md:col-span-8 md:gap-3 ${flip ? "md:order-2" : ""}`}>
        <div className="relative col-span-3 aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_20px_50px_-25px_rgba(17,17,17,0.45)] ring-1 ring-ink/10 md:aspect-[16/9]">
          <ProjectArt project={p} className="absolute inset-0" sizes="(max-width: 767px) 92vw, 850px" />
        </div>
        {h.photos.map((src) => (
          <div key={src} className="relative aspect-[3/2] overflow-hidden rounded-lg ring-1 ring-ink/10 md:rounded-xl">
            <img {...responsive(src, "(max-width: 767px) 30vw, 280px")} {...sizeOf(src)} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        ))}
      </div>
      <div className="md:col-span-4">
        <span className="inline-block rounded-full bg-lime px-3 py-1.5 text-sm font-semibold text-coal ring-1 ring-ink">{h.role}</span>
        <div className="mt-4 text-2xl font-bold leading-tight tracking-tight md:text-3xl">
          {String(index + 1).padStart(2, "0")} / {p.title}
        </div>
        <div className="mt-2 text-sm text-ink/65 md:text-base">{h.when}</div>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{h.text}</p>
        <span className="mt-5 inline-flex items-center gap-2 border-b border-ink pb-0.5 text-base font-semibold">
          View project
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
        </span>
      </div>
    </button>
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
        {p.role && <div className="mt-2 text-sm font-semibold">{p.role}</div>}
        {p.result && <div className="mt-0.5 text-sm leading-snug text-ink/75">{p.result}</div>}
      </div>
    </button>
  );
}

/* ─── All projects: the first eight, then the full list on request ─── */
const FIRST = 8;
const archive = [
  ...moreSlugs.filter((s) => !focus.featured.includes(s)),
  ...projects.map((p) => p.slug).filter((s) => !moreSlugs.includes(s) && !focus.featured.includes(s)),
  ...focus.featured,
].map((s) => projects.find((p) => p.slug === s)!);

function Archive({ onOpen }: { onOpen: (p: Project) => void }) {
  const [all, setAll] = useState(false);
  return (
    <div id="archive" className="relative overflow-hidden bg-bone pb-16 pt-24 text-ink md:pt-32">
      <BgWords rows={2} />
      <Splatter className="-right-20 -top-20 h-80 w-80 opacity-60" seed={31} />
      <div className="wrap relative">
        <div className="label text-ink/65">Archive · {projects.length} projects</div>
        <h3 className="wide mt-3 text-4xl md:text-6xl">
          All <span className="script normal-case text-azure">projects</span>
        </h3>

        <ul id="archive-list" className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {(all ? archive : archive.slice(0, FIRST)).map((p, i) => (
            <li key={p.slug} className={i >= FIRST ? "animate-rise" : undefined}>
              <button type="button" data-cursor="VIEW" onClick={() => onOpen(p)} className="group block w-full text-left">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-ink/10">
                  <ProjectArt project={p} className="absolute inset-0" sizes="(max-width: 767px) 46vw, (max-width: 1023px) 31vw, 320px" reveal={false} />
                </div>
                <h4 className="mt-3 text-base font-medium leading-snug md:text-lg">{p.title}</h4>
                <p className="mt-0.5 text-sm text-ink/65">
                  {shortOf(p.category)} · {p.type}
                </p>
              </button>
            </li>
          ))}
        </ul>

        {!all && (
          <button
            type="button"
            aria-controls="archive-list"
            onClick={() => setAll(true)}
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 font-semibold transition-colors hover:bg-lime hover:text-coal"
          >
            Show all {projects.length} projects <ArrowDown className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
