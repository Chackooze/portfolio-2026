import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { focus } from "../data/focus";
import { categories, moreSlugs, projects, type Category, type Project } from "../data/projects";
import { responsive, sizeOf } from "../lib/images";
import { delay, reveal } from "../lib/motion";
import { scrollToId } from "../lib/scroll";
import { BgWords, Flower, Folder } from "./Decor";
import Max11 from "./Max11";
import ProjectArt from "./ProjectArt";
import { Eyebrow } from "./ui";

const shortOf = (c: Category) => categories.find((x) => x.name === c)?.short ?? c;
const bySlug = (s: string) => projects.find((p) => p.slug === s)!;

type Filter = Category | "Featured" | "All";
const featured = focus.featured.map(bySlug);
/** "All": featured first, then the strongest of the rest (moreSlugs), then everything else. */
const all = [...new Set([...focus.featured, ...moreSlugs, ...projects.map((p) => p.slug)])].map(bySlug);
/** The picture that sticks out of each folder. */
const folderCover = (f: Filter) => (f === "Featured" ? featured[0] : f === "All" ? bySlug("poster-series") : all.find((p) => p.category === f && p.slug !== featured[0].slug))?.cover;
const listOf = (f: Filter) => (f === "Featured" ? featured : f === "All" ? all : projects.filter((p) => p.category === f));

export default function Works({ onOpen }: { onOpen: (p: Project) => void }) {
  const [filter, setFilter] = useState<Filter>("Featured");
  // Skills (About) can set the filter via a window event
  useEffect(() => {
    const on = (e: Event) => setFilter((e as CustomEvent<Category>).detail);
    window.addEventListener("works:filter", on);
    return () => window.removeEventListener("works:filter", on);
  }, []);

  const list = listOf(filter);
  const lead = filter === "Featured" ? list.slice(0, focus.spotlight) : [];
  const cards = list.slice(lead.length);

  return (
    <section id="work" className="relative overflow-hidden bg-bone pt-10 md:pt-16">
      <BgWords rows={4} className="max-md:hidden" />
      <Flower className="absolute -left-40 top-10 h-64 w-64 animate-spin-slower opacity-50" />

      <div className="wrap relative">
        <Eyebrow index="03">Projects</Eyebrow>
        <h2 ref={reveal} className="rv script mt-3 text-5xl md:mt-4 leading-[0.95] md:text-7xl lg:text-8xl">
          <span className="rv-line inline-block">Selected</span>{" "}
          <span className="rv-line inline-block" style={delay(1, 140)}>
            works
          </span>
        </h2>

        {/* Folders per field, like the desktop in the 2025 portfolio */}
        <div
          id="filters"
          ref={reveal}
          role="group"
          aria-label="Filter projects by category"
          className="rv no-scrollbar -mx-5 mt-2 flex gap-3 overflow-x-auto px-5 pb-1 pt-4 md:mt-5 md:gap-4 md:pt-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:justify-between lg:gap-5 lg:overflow-visible lg:px-0"
        >
          {(["Featured", "All", ...categories.map((c) => c.name)] as Filter[]).map((f, i) => {
            const active = filter === f;
            const label = f === "Featured" || f === "All" ? f : shortOf(f);
            const cover = folderCover(f);
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                title={f}
                style={delay(i, 55)}
                className="rv-pop group w-[70px] shrink-0 md:w-[84px] text-center lg:w-auto lg:max-w-[128px] lg:flex-1"
              >
                <Folder active={active} cover={cover && <img {...responsive(cover, "128px")} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />} />
                <span
                  className={`mt-1.5 inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[13px] md:mt-2 md:px-2.5 md:text-[15px] font-semibold transition-colors ${active ? "bg-lime text-coal ring-1 ring-inset ring-ink" : "text-ink/75 group-hover:text-ink"}`}
                >
                  {label} <sup className="text-[10px]">{listOf(f).length}</sup>
                </span>
              </button>
            );
          })}
        </div>

        {lead.length > 0 && (
          <div className="mt-5 grid gap-x-8 gap-y-8 md:mt-6 md:gap-y-12 lg:grid-cols-2">
            {lead.map((p, i) => (
              <Spotlight key={p.slug} project={p} index={i} onOpen={onOpen} />
            ))}
          </div>
        )}

        {cards.length > 0 && <ul
          key={filter}
          className={`grid gap-x-3 gap-y-5 md:gap-x-6 md:gap-y-7 ${lead.length ? "mt-7 md:mt-10" : "mt-5 md:mt-6"} ${filter === "All" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "grid-cols-2 lg:grid-cols-4"}`}
        >
          {cards.map((p, i) => (
            <li key={p.slug} ref={reveal} className="rv" style={delay(i % (filter === "All" ? 5 : 4), 90)}>
              <WorkCard project={p} index={lead.length + i} dense={filter === "All"} onOpen={onOpen} />
            </li>
          ))}
        </ul>}

        {filter !== "All" && (
          <button
            type="button"
            onClick={() => {
              setFilter("All");
              scrollToId("filters", 80);
            }}
            className="mt-6 inline-flex md:mt-8 items-center gap-2 rounded-full border border-ink bg-bone px-6 py-3 font-semibold transition-colors hover:bg-lime hover:text-coal"
          >
            {filter === "Featured" ? `More work: ${projects.length - lead.length} projects` : `Show all ${projects.length} projects`} <ArrowDown className="h-4 w-4" />
          </button>
        )}
      </div>

      <Max11 />
    </section>
  );
}

/* ─── Large panel for the lead projects: cover, three photos, my role ─── */
function Spotlight({ project: p, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const h = p.highlight;
  if (!h) return null;
  // the strongest project gets the full width
  const big = index === 0;
  return (
    <button
      ref={reveal}
      type="button"
      data-cursor="VIEW"
      onClick={() => onOpen(p)}
      style={delay(index, 120)}
      className={`rv group block w-full self-start text-left ${big ? "lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8" : ""}`}
      aria-label={`View project details: ${p.headline ?? p.title}, ${p.title}, ${h.role}`}
    >
      <div className={`grid grid-cols-3 gap-2 ${big ? "lg:col-span-8" : ""}`}>
        <ProjectArt project={p} className="rv-wipe col-span-3 aspect-[16/9] rounded-2xl ring-1 ring-ink/10" sizes={big ? "(max-width: 1023px) 92vw, 890px" : "(max-width: 1023px) 92vw, 660px"} />
        {h.photos.map((src, i) => (
          <span key={src} style={delay(3 + index + i, 80)} className="rv-pop relative hidden aspect-[2/1] overflow-hidden rounded-lg ring-1 ring-ink/10 sm:block">
            <img
              {...responsive(src, "220px")}
              {...sizeOf(src)}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </span>
        ))}
      </div>
      <span className={`block ${big ? "lg:col-span-4" : ""}`}>
      <span className="rv-pop mt-3 inline-block rounded-full bg-lime px-2.5 py-0.5 text-[13px] md:mt-4 md:px-3 md:py-1 md:text-sm font-semibold text-coal ring-1 ring-ink">{h.role}</span>
      <span className="rv-up block" style={delay(3 + index, 80)}>
        <span className={`mt-2 flex items-start justify-between gap-4 text-xl font-bold leading-tight tracking-tight ${big ? "md:text-4xl" : "md:text-3xl"}`}>
          <span>{p.headline ?? p.title}</span>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
        </span>
        <span className="mt-1.5 block text-[15px] font-semibold">{p.title}</span>
        <span className="mt-0.5 block text-sm text-ink/65">{h.when}</span>
        <span className="mt-2 hidden max-w-xl text-[15px] md:block leading-relaxed text-ink/75">{h.text}</span>
      </span>
      </span>
    </button>
  );
}

function WorkCard({ project: p, index, dense, onOpen }: { project: Project; index: number; dense: boolean; onOpen: (p: Project) => void }) {
  return (
    <button type="button" data-cursor="VIEW" onClick={() => onOpen(p)} className="group block w-full text-left" aria-label={`View project details: ${p.title}`}>
      <ProjectArt project={p} className="rv-wipe aspect-[4/3] rounded-xl ring-1 ring-ink/10" sizes={`(max-width: 1023px) 46vw, ${dense ? 260 : 330}px`} />
      <span className="rv-up mt-2.5 block">
        <span className={`block font-semibold leading-snug tracking-tight ${dense ? "text-sm md:text-[15px]" : "text-[15px] md:text-lg"}`}>
          {dense ? "" : `${String(index + 1).padStart(2, "0")} / `}
          {p.title}
        </span>
        <span className="mt-0.5 block text-[13px] text-ink/65 md:text-sm">
          {p.type}
          {p.year && !dense ? ` · ${p.year}` : ""}
        </span>
        {!dense && p.role && <span className="mt-1.5 hidden text-sm font-semibold sm:block">{p.role}</span>}
        {!dense && p.result && <span className="mt-0.5 hidden text-sm leading-snug text-ink/75 sm:block">{p.result}</span>}
      </span>
    </button>
  );
}
