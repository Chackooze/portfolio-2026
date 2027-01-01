import { ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { focus } from "../data/focus";
import { categories, moreSlugs, projects, type Project } from "../data/projects";
import { galleryLayout, sizeOf } from "../lib/images";
import { Folder } from "./Decor";
import ProjectArt from "./ProjectArt";

/** "Next project" goes from the strongest project to the rest. */
const order = [...new Set([...focus.featured, ...moreSlugs, ...projects.map((p) => p.slug)])].map((s) => projects.find((p) => p.slug === s)!);

/** Project page in a dialog. The entrance animations are CSS. */
export default function ProjectModal({ project, onClose, onNavigate }: { project: Project | null; onClose: () => void; onNavigate: (p: Project) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!project) return;
    if (!returnFocus.current) returnFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus({ preventScroll: true });
    scrollRef.current?.scrollTo({ top: 0 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && scrollRef.current) {
        // simple focus trap
        const f = scrollRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),iframe,video[controls]");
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

  useLayoutEffect(() => {
    if (!project && returnFocus.current) {
      returnFocus.current.focus({ preventScroll: true });
      returnFocus.current = null;
    }
  }, [project]);

  const idx = project ? order.findIndex((p) => p.slug === project.slug) : -1;
  // the cover is already shown at the top (unless a video takes its place)
  const shown = project?.decisions?.map((d) => d.image) ?? [];
  const gallery = project?.gallery?.filter((g) => !shown.includes(g) && (project.video || project.clips || g !== project.cover)) ?? [];
  const pairs = project?.category !== "UI/UX Design";
  const next = idx >= 0 ? order[(idx + 1) % order.length] : null;

  if (!project) return null;
  return (
        <div
          className="animate-fade fixed inset-0 z-[70] flex items-center justify-center bg-coal/75 p-3 sm:p-6"
          onClick={onClose}
        >
          <div
            ref={scrollRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            onClick={(e) => e.stopPropagation()}
            className="animate-rise relative max-h-[86vh] w-full max-w-[880px] max-md:max-h-[92svh] overflow-y-auto overscroll-contain rounded-[1.75rem] bg-bone shadow-[0_40px_80px_-20px_rgba(17,17,17,0.55)]"
          >
              <Uploader key={`up-${project.slug}`} title={project.title} />
              <article key={project.slug} className="animate-fade">
                {/* Phones: the picture comes first, then the text (see the order classes) */}
                <div className="flex flex-col bg-bone">
                {/* Top bar */}
                <div className="sticky top-0 z-10 -order-2 border-b border-ink/15 bg-bone">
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
                <header className="pad pb-5 pt-5 md:pb-10 md:pt-12">
                  <div className="eyebrow">
                    {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}{project.year ? ` · ${project.year}` : ""}{project.client ? ` · ${project.client}` : ""}
                  </div>
                  <h2 id="project-title" className="wide mt-2 text-[1.4rem] md:mt-3 md:text-4xl">
                    {project.title}
                  </h2>
                  {project.headline && <p className="mt-2 max-w-2xl text-lg font-semibold leading-snug md:mt-3 md:text-2xl">{project.headline}</p>}
                  <Description text={project.description} />
                  {project.result && (
                    <p className="mt-3 max-w-xl border-l-4 md:mt-4 border-lime pl-3 text-[15px] leading-snug md:leading-relaxed">
                      <strong className="font-semibold">Result:</strong> {project.result}
                    </p>
                  )}
                </header>
                {/* category and type are already in the top bar on phones */}
                <dl className="grid grid-cols-[repeat(auto-fit,minmax(0,1fr))] border-y border-ink md:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
                  <Meta k="Category" v={project.category} className="max-md:hidden" />
                  <Meta k="Type" v={project.type} className="max-md:hidden md:border-l" />
                  {project.role && <Meta k="Role" v={project.role} className="md:border-l" />}
                  <Meta k="Tools" v={project.tools.join(", ")} className={project.role ? "border-l" : "md:border-l"} />
                </dl>

                {/* Hero visual */}
                {project.video || project.clips ? null : project.cover ? (
                  <div className="border-b border-ink/15 bg-paper max-md:-order-1">
                    <img src={project.cover} {...sizeOf(project.cover)} alt={`${project.title} · ${project.type}`} className="mx-auto block w-full" />
                  </div>
                ) : (
                  <ProjectArt project={project} className="aspect-[16/9] w-full border-b border-ink max-md:-order-1" hoverZoom={false} eager />
                )}

                {/* Key decisions: what I chose, why, and the screen that proves it */}
                {project.decisions && (
                  <section className="pad border-b border-ink py-6 md:py-12">
                    <h3 className="text-xl font-bold tracking-tight md:text-2xl">{project.decisions.length} key decisions</h3>
                    <ol className="mt-4 space-y-7 md:mt-6 md:space-y-8">
                      {project.decisions.map((d, i) => (
                        <li key={d.title} className="grid gap-3 md:grid-cols-2 md:items-center md:gap-8">
                          <img src={d.image} {...sizeOf(d.image)} alt={`${project.title} · ${d.title}`} loading="lazy" decoding="async" className="w-full rounded-xl ring-1 ring-ink/10" />
                          <div>
                            <h4 className="text-lg font-bold leading-tight">
                              <span className="mr-2 rounded-full bg-lime px-2 py-0.5 text-sm text-coal">{i + 1}</span>
                              {d.title}
                            </h4>
                            {d.text && <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{d.text}</p>}
                            {d.steps && (
                              <dl className="mt-2 space-y-1.5 text-[15px] leading-snug">
                                {([["We tried", d.steps.tried], ["It failed because", d.steps.failed], ["So I", d.steps.so], ["The result:", d.steps.result]] as const).map(([k, v]) => (
                                  <div key={k}>
                                    <dt className="inline font-semibold">{k}</dt> <dd className="inline text-ink/75">{v}</dd>
                                  </div>
                                ))}
                              </dl>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {/* Story (optional) */}
                {(project.challenge || project.process?.length) && (
                  <Story folded={!!project.decisions}>
                    {project.challenge && (
                      <div className="pad pb-5 md:col-span-5 md:py-14">
                        <div className="eyebrow">(A) Challenge</div>
                        <p className={project.challenge.length > 80 ? "mt-2 text-[15px] leading-relaxed md:mt-4 md:text-lg md:font-medium" : "anton mt-4 text-2xl uppercase md:text-4xl"}>{project.challenge}</p>
                      </div>
                    )}
                    {project.process?.length ? (
                      // without a challenge next to it, the steps fill the whole width side by side
                      <div className={project.challenge ? "pad pb-5 md:col-span-7 md:border-l md:border-ink md:py-14" : "pad pb-5 md:col-span-12 md:py-10"}>
                        <div className="eyebrow">
                          ({project.challenge ? "B" : "A"}) {project.processLabel ?? "Process"}
                        </div>
                        <ol className={project.challenge ? "mt-2 md:mt-4" : "mt-2 md:mt-4 md:grid md:grid-cols-3 md:gap-x-8"}>
                          {project.process.map((s, i) => (
                            <li key={i} className="flex gap-4 border-t border-ink/25 py-2.5 text-[15px] leading-snug md:gap-6 md:border-ink md:py-4 md:text-base md:leading-relaxed">
                              <span className="label pt-1 text-mute">{String(i + 1).padStart(2, "0")}</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ) : null}
                    {project.outcome && (
                      <div className="pad pb-6 md:hidden">
                        <div className="eyebrow">Outcome</div>
                        <p className="mt-2 text-[15px] leading-relaxed">{project.outcome}</p>
                      </div>
                    )}
                  </Story>
                )}

                {/* Several short videos, each in its own shape: tall ones side by side, wide ones across */}
                {project.clips && (
                  <section className="pad grid grid-cols-2 gap-x-3 gap-y-6 py-6 md:gap-x-5 md:gap-y-8 md:py-14">
                    {project.clips.map((c) => {
                      const size = sizeOf(c.poster);
                      const tall = (size.height ?? 0) > (size.width ?? 1);
                      return (
                        <figure key={c.src} className={tall ? "" : "col-span-2"}>
                          <video
                            src={c.src}
                            poster={c.poster}
                            aria-label={c.title}
                            controls
                            playsInline
                            preload="none"
                            style={{ aspectRatio: `${size.width} / ${size.height}` }}
                            className={`mx-auto block rounded-2xl bg-coal ${tall ? "max-h-[76vh] max-w-full" : "w-full"}`}
                          />
                          <figcaption className={`mt-2 text-sm md:mt-3 font-semibold ${tall ? "text-center" : ""}`}>{c.title}</figcaption>
                        </figure>
                      );
                    })}
                  </section>
                )}

                {/* Video / gallery (optional). Phones: photos pair up like on a desktop; app and web screens stay full width, so they can be read */}
                {(project.video || gallery.length > 0) && (
                  <section className={`grid gap-px bg-line md:grid-cols-2 ${pairs ? "grid-cols-2" : ""}`}>
                    {project.video && (
                      <div className="relative col-span-full aspect-video bg-coal">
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
                    {galleryLayout(gallery, project.wide).map(({ src, wide, tall }, i) => (
                      <img
                        key={src}
                        src={src}
                        alt={`${project.title} · documentation ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        {...sizeOf(src)}
                        className={`h-full w-full bg-paper ${wide ? "col-span-full" : ""} ${wide && tall ? "object-contain max-md:max-h-[70vh] md:max-h-[80vh]" : "object-cover"}`}
                      />
                    ))}
                  </section>
                )}

                {/* Outcome / link (optional) */}
                {(project.outcome || project.link) && (
                  <section className={`border-t border-ink bg-paper pad py-6 md:py-20 ${project.link ? "" : "max-md:hidden"}`}>
                    {project.outcome && (
                      <div className="mb-8 max-md:hidden">
                        <div className="eyebrow">({project.challenge ? "C" : project.process ? "B" : "A"}) Outcome</div>
                        <p className={project.outcome.length > 80 ? "mt-4 max-w-2xl text-lg font-medium leading-relaxed" : "anton mt-5 max-w-5xl text-4xl uppercase md:text-6xl"}>{project.outcome}</p>
                      </div>
                    )}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink bg-lime px-6 py-3 font-semibold">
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
                    className="group sticky bottom-0 z-10 block w-full overflow-hidden border-t border-ink/20 bg-night py-2.5 text-left text-chalk shadow-[0_-12px_30px_-12px_rgba(17,17,17,0.45)] md:py-5"
                  >
                    <span className="absolute inset-0 translate-y-full bg-lime transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
                    <div className="relative flex items-center justify-between gap-6 pad group-hover:text-coal">
                      <div className="min-w-0">
                        <div className="label text-[10px] opacity-60 md:text-[11px]">Next project</div>
                        <div className="wide mt-1 truncate py-0.5 text-[15px] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-3 md:text-xl">
                          {next.title}
                        </div>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-coal transition-transform duration-500 group-hover:-rotate-45 group-hover:bg-coal group-hover:text-lime md:h-14 md:w-14">
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    </div>
                  </button>
                )}
                </div>
              </article>
          </div>
        </div>
  );
}

/** Three lines on phones, with the rest one tap away. */
function Description({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const long = text.length > 150;
  return (
    <>
      <p className={`mt-2.5 max-w-xl text-[15px] leading-relaxed text-ink/75 md:mt-4 ${long && !open ? "max-md:line-clamp-3" : ""}`}>{text}</p>
      {long && !open && (
        <button type="button" onClick={() => setOpen(true)} className="mt-1 py-1 text-sm font-semibold underline underline-offset-4 md:hidden">
          Read more
        </button>
      )}
    </>
  );
}

/** Challenge, process and outcome: closed on phones until tapped. On desktops too when the key decisions already tell the story (`folded`). */
function Story({ folded, children }: { folded: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="border-b border-ink">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`pad flex w-full items-center justify-between py-3.5 text-left font-bold ${folded ? "" : "md:hidden"}`}>
        How I made it
        <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`md:grid md:grid-cols-12 ${open ? "animate-fade pt-1" : folded ? "!hidden" : "max-md:hidden"}`}>{children}</div>
    </section>
  );
}

function Meta({ k, v, className = "" }: { k: string; v: string; className?: string }) {
  return (
    <div className={`border-ink px-5 py-3 sm:px-8 md:py-4 lg:px-10 ${className}`}>
      <dt className="eyebrow">{k}</dt>
      <dd className="mt-1 text-sm md:mt-1.5 font-semibold">{v}</dd>
    </div>
  );
}

/** The window that opened every chapter of the 2025 portfolio. Decoration: the project under it is ready at once. */
function Uploader({ title }: { title: string }) {
  return (
    <div aria-hidden className="pointer-events-none sticky top-[44vh] z-20 flex h-0 justify-center px-5">
      <div className="uploader h-max w-full max-w-[340px] rounded-3xl bg-night p-4 text-chalk shadow-[0_24px_50px_-12px_rgba(17,17,17,0.6)] ring-1 ring-chalk/20">
        <div className="flex items-center gap-4">
          <Folder active className="w-16 shrink-0" />
          <span className="text-[17px] font-semibold leading-tight">{title}</span>
        </div>
        <div className="mt-4 rounded-xl bg-chalk/10 p-3">
          <div className="flex items-center justify-between text-sm">
            <span>Uploading …</span>
            <span className="uploader-pct text-lg font-bold tabular-nums" />
          </div>
          <div className="uploader-bar mt-2 h-1.5 rounded-full bg-lime" />
        </div>
      </div>
    </div>
  );
}
