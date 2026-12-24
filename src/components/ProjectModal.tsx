import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { categories, projects, type Project } from "../data/projects";
import { galleryLayout, sizeOf } from "../lib/images";
import ProjectArt from "./ProjectArt";
import { ease } from "./ui";

/** Fullscreen project detail · page transition fade + slide. */
export default function ProjectModal({ project, onClose, onNavigate }: { project: Project | null; onClose: () => void; onNavigate: (p: Project) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    if (!returnFocus.current) returnFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus({ preventScroll: true });
    scrollRef.current?.scrollTo({ top: 0 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && scrollRef.current) {
        // simple focus trap
        const f = scrollRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),iframe");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  useEffect(() => {
    if (!project && returnFocus.current) {
      returnFocus.current.focus({ preventScroll: true });
      returnFocus.current = null;
    }
  }, [project]);

  const idx = project ? projects.findIndex((p) => p.slug === project.slug) : -1;
  // the cover is already shown at the top (unless a video takes its place)
  const gallery = project?.gallery?.filter((g) => project.video || g !== project.cover) ?? [];
  const next = idx >= 0 ? projects[(idx + 1) % projects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <m.div
          key="overlay"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-coal/75 p-3 sm:p-6"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <m.div
            ref={scrollRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[86vh] w-full max-w-[880px] overflow-y-auto overscroll-contain rounded-[1.75rem] bg-bone shadow-[0_40px_80px_-20px_rgba(17,17,17,0.55)]"
            initial={{ y: 40, scale: 0.94, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 24, scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            <AnimatePresence mode="wait">
              <m.article
                key={project.slug}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease }}
              >
                {/* Top bar */}
                <div className="bg-bone">
                <div className="sticky top-0 z-10 border-b border-ink/15 bg-bone">
                  <div className="flex h-14 items-center justify-between pl-5 sm:pl-8 lg:pl-10">
                    <span className="label flex items-center gap-3">
                      <span className="h-2 w-2 bg-lime ring-1 ring-ink" />
                      {categories.find((c) => c.name === project.category)?.short} / {project.type}
                    </span>
                    <button
                      ref={closeRef}
                      type="button"
                      aria-label="Close project"
                      onClick={onClose}
                      className="group mr-3 flex shrink-0 items-center gap-3 rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-chalk ring-1 ring-ink/20 transition-colors hover:bg-lime hover:text-coal"
                    >
                      <span className="hidden sm:inline">Close</span>
                      <X className="h-5 w-5 transition-transform duration-500 group-hover:rotate-90" />
                    </button>
                  </div>
                </div>

                {/* Title */}
                <header className="pad pb-8 pt-8 md:pb-10 md:pt-12">
                  <div className="eyebrow">
                    {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}{project.year ? ` · ${project.year}` : ""}{project.client ? ` · ${project.client}` : ""}
                  </div>
                  <h2 id="project-title" className="wide mt-3 text-2xl md:text-4xl">
                    {project.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/75">{project.description}</p>
                  {project.result && (
                    <p className="mt-4 max-w-xl border-l-4 border-lime pl-3 text-[15px] leading-relaxed">
                      <strong className="font-semibold">Result:</strong> {project.result}
                    </p>
                  )}
                </header>
                <dl className="grid grid-cols-2 border-y border-ink md:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
                  <Meta k="Category" v={project.category} />
                  <Meta k="Type" v={project.type} />
                  {project.role && <Meta k="Role" v={project.role} />}
                  <Meta k="Tools" v={project.tools.join(", ")} />
                </dl>

                {/* Hero visual */}
                {project.video ? null : project.cover ? (
                  <div className="border-b border-ink/15 bg-paper">
                    <img src={project.cover} {...sizeOf(project.cover)} alt={`${project.title} · ${project.type}`} className="mx-auto block w-full" decoding="async" />
                  </div>
                ) : (
                  <ProjectArt project={project} className="aspect-[16/9] w-full border-b border-ink" hoverZoom={false} eager />
                )}

                {/* Story (optional) */}
                {(project.challenge || project.process?.length) && (
                  <section className="grid border-b border-ink md:grid-cols-12">
                    {project.challenge && (
                      <div className="pad py-10 md:col-span-5 md:py-14">
                        <div className="eyebrow">(A) Challenge</div>
                        <p className={project.challenge.length > 80 ? "mt-4 text-lg font-medium leading-relaxed" : "anton mt-4 text-3xl uppercase md:text-4xl"}>{project.challenge}</p>
                      </div>
                    )}
                    {project.process?.length ? (
                      <div className="border-t border-ink pad py-10 md:col-span-7 md:border-l md:border-t-0 md:py-14">
                        <div className="eyebrow">(B) Process</div>
                        <ol className="mt-4">
                          {project.process.map((s, i) => (
                            <li key={i} className="flex gap-6 border-t border-ink py-4 text-base leading-relaxed">
                              <span className="label pt-1 text-mute">{String(i + 1).padStart(2, "0")}</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ) : null}
                  </section>
                )}

                {/* Video / gallery (optional) */}
                {(project.video || gallery.length > 0) && (
                  <section className="grid gap-px bg-line md:grid-cols-2">
                    {project.video && (
                      <div className="relative aspect-video bg-coal md:col-span-2">
                        {project.video.endsWith(".mp4") ? (
                          <video
                            src={project.video}
                            poster={project.cover}
                            controls
                            playsInline
                            preload="metadata"
                            className="absolute inset-0 h-full w-full bg-coal object-contain"
                          />
                        ) : (
                          <iframe
                            src={project.video}
                            title={`${project.title} video`}
                            className="absolute inset-0 h-full w-full"
                            allow="autoplay; fullscreen; picture-in-picture"
                            allowFullScreen
                            loading="lazy"
                          />
                        )}
                      </div>
                    )}
                    {galleryLayout(gallery).map(({ src, wide, tall }, i) => (
                      <img
                        key={src}
                        src={src}
                        alt={`${project.title} · documentation ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        {...sizeOf(src)}
                        className={`h-full w-full bg-paper ${wide ? "md:col-span-2" : ""} ${wide && tall ? "object-contain md:max-h-[80vh]" : "object-cover"}`}
                      />
                    ))}
                  </section>
                )}

                {/* Outcome / link (optional) */}
                {(project.outcome || project.link) && (
                  <section className="border-t border-ink bg-paper pad py-14 md:py-20">
                    {project.outcome && (
                      <>
                        <div className="eyebrow">(C) Outcome</div>
                        <p className={project.outcome.length > 80 ? "mt-4 max-w-2xl text-lg font-medium leading-relaxed" : "anton mt-5 max-w-5xl text-4xl uppercase md:text-6xl"}>{project.outcome}</p>
                      </>
                    )}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink bg-lime px-6 py-3 font-semibold">
                        {project.link.includes("youtube.com") ? "Watch on YouTube" : project.link.includes("behance.net") ? "View full project" : "Visit live site"} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </section>
                )}

                {/* Next project */}
                {next && (
                  <button
                    type="button"
                    onClick={() => onNavigate(next)}
                    data-cursor="NEXT"
                    className="group sticky bottom-0 z-10 block w-full overflow-hidden border-t border-ink/20 bg-night py-4 text-left text-chalk shadow-[0_-12px_30px_-12px_rgba(17,17,17,0.45)] md:py-5"
                  >
                    <span className="absolute inset-0 translate-y-full bg-lime transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
                    <div className="relative flex items-center justify-between gap-6 pad group-hover:text-coal">
                      <div>
                        <div className="label opacity-60">Next project</div>
                        <div className="wide mt-1 text-lg transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-3 md:text-xl">
                          {next.title}
                        </div>
                      </div>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime text-coal transition-transform duration-500 group-hover:-rotate-45 group-hover:bg-coal group-hover:text-lime md:h-14 md:w-14">
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    </div>
                  </button>
                )}
                </div>
              </m.article>
            </AnimatePresence>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-ink px-5 py-4 even:border-l sm:px-8 md:border-l md:first:border-l-0 lg:px-10 [&:nth-child(n+3)]:col-span-2 [&:nth-child(n+3)]:border-t md:[&:nth-child(n+3)]:col-span-1 md:[&:nth-child(n+3)]:border-t-0">
      <dt className="eyebrow">{k}</dt>
      <dd className="mt-1.5 text-sm font-semibold">{v}</dd>
    </div>
  );
}
