import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { experiences, organisations } from "../data/experience";
import { certificates, projects, type Certificate, type Project } from "../data/projects";
import { BgWords, Scribble, Splatter, StarBurst } from "./Decor";
import ProjectArt from "./ProjectArt";
import { Eyebrow, Reveal, ease } from "./ui";

export default function Experience({ onOpen }: { onOpen: (p: Project) => void }) {
  const [active, setActive] = useState(0);
  const [cert, setCert] = useState<Certificate | null>(null);
  useEffect(() => {
    if (!cert) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setCert(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [cert]);
  const shown = Math.max(active, 0);
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0, 1]);

  return (
    <section id="experience" className="relative overflow-hidden py-20 md:py-28">
      <BgWords rows={4} />
      <div className="wrap relative">
        <Eyebrow index="03">Experience</Eyebrow>

        <div className="relative mt-8">
          <Scribble className="absolute -left-[3%] -top-[10%] h-[140%] w-[78%]" />
          <h2 className="relative" aria-label="Experience journey">
            <motion.span
              aria-hidden
              className="wide block text-[13vw] md:text-[8.4vw] xl:text-[8rem]"
              initial={reduced ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
            >
              Experience
            </motion.span>
            <motion.span
              aria-hidden
              className="script -mt-[0.35em] block pl-[30%] text-[18vw] leading-none text-skyd md:text-[9vw] xl:text-[8.6rem]"
              initial={reduced ? false : { opacity: 0, x: 40, rotate: -6 }}
              whileInView={{ opacity: 1, x: 0, rotate: -4 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease, delay: 0.2 }}
            >
              journey!
            </motion.span>
          </h2>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-12">
          {/* Counter */}
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <div className="relative inline-block">
                <StarBurst className="absolute -left-10 -top-10 h-56 w-56 opacity-90" />
                <div className="relative h-[0.86em] overflow-hidden text-[38vw] md:text-[13vw] xl:text-[12rem]" aria-hidden>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={shown}
                      className="wide block"
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.6, ease }}
                    >
                      {experiences[shown].index}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
              <div className="mt-4 text-lg font-semibold">{experiences[shown].company}</div>
              <div className="text-ink/60">
                {experiences[shown].employment} · {experiences[shown].period}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <ol ref={listRef} className="relative space-y-4 md:col-span-8">
            <span className="pointer-events-none absolute bottom-6 left-[27px] top-6 z-10 w-px bg-ink/15" aria-hidden />
            <motion.span style={{ scaleY: lineScale }} className="pointer-events-none absolute bottom-6 left-[27px] top-6 z-10 w-[2px] origin-top bg-ink" aria-hidden />
            {experiences.map((x, i) => {
              const open = active === i;
              const related = (x.related ?? []).map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as Project[];
              return (
                <li key={x.index} className={`relative overflow-hidden rounded-2xl ring-1 transition-colors duration-500 ${open ? "bg-paper ring-ink" : "bg-paper/60 ring-ink/15 hover:ring-ink/40"}`}>
                  <button
                    type="button"
                    onClick={() => setActive(open ? -1 : i)}
                    aria-expanded={open}
                    aria-controls={`exp-${i}`}
                    className="group relative flex w-full items-start gap-5 py-6 pl-5 pr-5 text-left md:pr-8"
                  >
                    <motion.span
                      aria-hidden
                      className="relative z-20 mt-2 h-4 w-4 shrink-0 rounded-full border-2 border-ink"
                      animate={{ backgroundColor: open ? "#D7F55A" : "#FFFFFF", scale: open ? 1.25 : 1 }}
                      transition={{ duration: 0.4 }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-ink/60">
                        <span>{x.period}</span>
                        <span className={`rounded-full px-2 py-0.5 ${x.employment === "Full-time" ? "bg-ink text-lime" : "bg-sky text-ink"}`}>{x.employment}</span>
                      </div>
                      <div className="mt-2 text-3xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">{x.role}</div>
                      <div className="script mt-1 text-2xl text-ink/70">{x.company}</div>
                    </div>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.4, ease }}
                      className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${open ? "bg-lime ring-1 ring-ink" : "ring-1 ring-ink/30"}`}
                    >
                      <Plus className="h-5 w-5" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`exp-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-14 pr-5 md:pr-8">
                          <p className="max-w-xl text-[15px] leading-relaxed text-ink/80">{x.summary}</p>
                          <ul className="mt-5 flex flex-wrap gap-2">
                            {x.scope.map((s, k) => (
                              <motion.li
                                key={s}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.15 + k * 0.04, duration: 0.4 }}
                                className="rounded-full bg-sky px-3 py-1.5 text-sm"
                              >
                                {s}
                              </motion.li>
                            ))}
                          </ul>
                          {x.note && <p className="mt-5 max-w-xl border-l-4 border-lime pl-4 text-sm text-ink/65">{x.note}</p>}
                          {related.length > 0 && (
                            <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
                              {related.map((p) => (
                                <button key={p.slug} type="button" data-cursor="VIEW" onClick={() => onOpen(p)} className="group text-left">
                                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                                    <ProjectArt project={p} className="absolute inset-0" reveal={false} />
                                  </div>
                                  <div className="mt-1.5 text-sm font-medium transition-transform group-hover:translate-x-1">{p.title}</div>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Organisation + certificates */}
        <div className="mt-20 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <h3 className="wide text-2xl tracking-[-0.02em]">Organisation</h3>
            <ul className="mt-5 space-y-3">
              {organisations.map((o) => (
                <li key={o.org} className="rounded-2xl bg-sky p-5">
                  <div className="text-xl font-semibold">{o.role}</div>
                  <div className="mt-1 text-ink/65">{o.org}</div>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="relative md:col-span-8">
            <div className="flex items-baseline justify-between">
              <h3 className="wide text-2xl tracking-[-0.02em]">Certificates</h3>
              <span className="label text-ink/50">{certificates.length} certificates</span>
            </div>
            <Splatter className="-right-10 -top-10 h-56 w-56" seed={41} density={14} />
            <ul className="relative mt-5 grid gap-4 sm:grid-cols-2">
              {certificates.map((c, i) => (
                <motion.li
                  key={c.slug}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-5% 0px" }}
                  transition={{ duration: 0.6, ease, delay: (i % 2) * 0.08 }}
                >
                  <button
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => setCert(c)}
                    className="group flex w-full gap-4 rounded-2xl bg-paper p-3 text-left ring-1 ring-ink/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(17,17,17,0.4)] hover:ring-ink"
                  >
                    <div className="aspect-[1.42] w-[42%] shrink-0 overflow-hidden rounded-lg bg-bone">
                      <img src={c.image} alt={`${c.title} certificate`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="min-w-0 py-1">
                      <div className="label text-ink/50">{c.date}</div>
                      <div className="mt-1.5 font-semibold leading-snug">{c.title}</div>
                      <div className="mt-1 inline-block rounded-full bg-sky px-2 py-0.5 text-xs">{c.role}</div>
                      <div className="mt-1.5 text-xs leading-snug text-ink/55">{c.issuer}</div>
                      <p className="mt-2 line-clamp-3 text-xs leading-snug text-ink/70">{c.desc}</p>
                    </div>
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {cert && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
            onClick={() => setCert(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.figure
              role="dialog"
              aria-modal="true"
              aria-label={cert.title}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[720px] overflow-hidden rounded-3xl bg-bone shadow-[0_40px_80px_-20px_rgba(17,17,17,0.6)]"
              initial={{ y: 30, scale: 0.94 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <div className="flex justify-center bg-paper p-4 md:p-6">
                <img src={cert.image} alt={`${cert.title} certificate`} className="w-full max-w-[560px] rounded-lg shadow-md" />
              </div>
              <figcaption className="flex items-start justify-between gap-4 p-5">
                <div>
                  <div className="label text-ink/50">{cert.date}</div>
                  <div className="mt-1 text-lg font-semibold">{cert.title}</div>
                  <div className="text-sm text-ink/65">
                    {cert.role} · {cert.issuer}
                  </div>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/80">{cert.desc}</p>
                </div>
                <button type="button" onClick={() => setCert(null)} className="shrink-0 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper hover:bg-lime hover:text-ink">
                  Close
                </button>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
