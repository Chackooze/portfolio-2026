import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { focus } from "../data/focus";
import { categories, moreSlugs, projects, type Category, type Project } from "../data/projects";
import { responsive, sizeOf } from "../lib/images";
import { scrollToId } from "../lib/scroll";
import { BgWords, Flower } from "./Decor";
import Max11 from "./Max11";
import ProjectArt from "./ProjectArt";
import { Eyebrow } from "./ui";

const shortOf = (c: Category) => categories.find((x) => x.name === c)?.short ?? c;
const bySlug = (s: string) => projects.find((p) => p.slug === s)!;

type Filter = Category | "Featured" | "All";
const featured = focus.featured.map(bySlug);
/** "All": featured first, then the strongest of the rest (moreSlugs), then everything else. */
const all = [...new Set([...focus.featured, ...moreSlugs, ...projects.map((p) => p.slug)])].map(bySlug);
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
    <section id="work" className="relative overflow-hidden bg-bone pt-12 md:pt-16">
      <BgWords rows={4} />
      <Flower className="absolute -left-40 top-10 h-64 w-64 animate-spin-slower opacity-50" />

      <div className="wrap relative">
        <Eyebrow index="02">Selected works</Eyebrow>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 className="script text-[13vw] leading-[0.95] md:text-7xl lg:text-8xl">Seen, felt, remembered</h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/75">Short on time? Open the first two. Hiring for one field? Pick it here and see only that work.</p>
        </div>

        <div id="filters" role="group" aria-label="Filter projects by category" className="no-scrollbar -mx-5 mt-6 flex gap-1 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {(["Featured", "All", ...categories.map((c) => c.name)] as Filter[]).map((f) => {
            const active = filter === f;
            const label = f === "Featured" || f === "All" ? f : shortOf(f);
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                title={f}
                className={`shrink-0 rounded-full px-4 py-2 transition-colors ${active ? "bg-lime text-coal ring-1 ring-inset ring-ink" : "text-ink/70 hover:text-ink"}`}
              >
                {label} <sup className="text-[10px]">{listOf(f).length}</sup>
              </button>
            );
          })}
        </div>

        {lead.length > 0 && (
          <div className="mt-6 grid gap-x-8 gap-y-10 lg:grid-cols-2">
            {lead.map((p, i) => (
              <Spotlight key={p.slug} project={p} index={i} onOpen={onOpen} />
            ))}
          </div>
        )}

        <ul
          key={filter}
          className={`grid gap-x-4 gap-y-7 md:gap-x-6 ${lead.length ? "mt-10" : "mt-6"} ${filter === "All" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "grid-cols-2 lg:grid-cols-4"} ${filter === "Featured" ? "" : "animate-rise"}`}
        >
          {cards.map((p, i) => (
            <li key={p.slug}>
              <WorkCard project={p} index={lead.length + i} dense={filter === "All"} onOpen={onOpen} />
            </li>
          ))}
        </ul>

        {filter !== "All" && (
          <button
            type="button"
            onClick={() => {
              setFilter("All");
              scrollToId("filters", 80);
            }}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink bg-bone px-6 py-3 font-semibold transition-colors hover:bg-lime hover:text-coal"
          >
            Show all {projects.length} projects <ArrowDown className="h-4 w-4" />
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
  return (
    <button type="button" data-cursor="VIEW" onClick={() => onOpen(p)} className="group block w-full self-start text-left" aria-label={`View project details: ${p.title}, ${h.role}`}>
      <div className="grid grid-cols-3 gap-2">
        <ProjectArt project={p} className="col-span-3 aspect-[16/9] rounded-2xl ring-1 ring-ink/10" sizes="(max-width: 1023px) 92vw, 660px" />
        {h.photos.map((src) => (
          <span key={src} className="relative hidden aspect-[2/1] overflow-hidden rounded-lg ring-1 ring-ink/10 sm:block">
            <img {...responsive(src, "220px")} {...sizeOf(src)} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </span>
        ))}
      </div>
      <span className="mt-4 inline-block rounded-full bg-lime px-3 py-1 text-sm font-semibold text-coal ring-1 ring-ink">{h.role}</span>
      <span className="mt-2 flex items-start justify-between gap-4 text-xl font-bold leading-tight tracking-tight md:text-2xl">
        <span>
          {String(index + 1).padStart(2, "0")} / {p.title}
        </span>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
      </span>
      <span className="mt-1 block text-sm text-ink/65">{h.when}</span>
      <span className="mt-2 block max-w-xl text-[15px] leading-relaxed text-ink/75">{h.text}</span>
    </button>
  );
}

function WorkCard({ project: p, index, dense, onOpen }: { project: Project; index: number; dense: boolean; onOpen: (p: Project) => void }) {
  return (
    <button type="button" data-cursor="VIEW" onClick={() => onOpen(p)} className="group block w-full text-left" aria-label={`View project details: ${p.title}`}>
      <ProjectArt project={p} className="aspect-[4/3] rounded-xl ring-1 ring-ink/10" sizes={`(max-width: 1023px) 46vw, ${dense ? 260 : 330}px`} />
      <span className={`mt-2.5 block font-semibold leading-snug tracking-tight ${dense ? "text-[15px]" : "text-base md:text-lg"}`}>
        {dense ? "" : `${String(index + 1).padStart(2, "0")} / `}
        {p.title}
      </span>
      <span className="mt-0.5 block text-sm text-ink/65">
        {p.type}
        {p.year && !dense ? ` · ${p.year}` : ""}
      </span>
      {!dense && p.role && <span className="mt-1.5 hidden text-sm font-semibold sm:block">{p.role}</span>}
      {!dense && p.result && <span className="mt-0.5 hidden text-sm leading-snug text-ink/75 sm:block">{p.result}</span>}
    </button>
  );
}
