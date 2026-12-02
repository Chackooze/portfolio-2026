import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useRef, useState } from "react";
import { education, experiences, organisations } from "../data/experience";
import { certificates, projects, type Project } from "../data/projects";
import { Chain, Sky } from "./Decor";
import ProjectArt from "./ProjectArt";
import { Reveal, SectionHead, SplitLines, ease } from "./ui";

export default function Experience({ onOpen }: { onOpen: (p: Project) => void }) {
  const [active, setActive] = useState(0);
  const shown = Math.max(active, 0);
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0, 1]);

  return (
    <section id="experience" className="border-t border-ink">
      <SectionHead index="03" label="Experience">
        2020 — Present
      </SectionHead>

      <div className="grid md:grid-cols-12">
        {/* Sticky sky panel */}
        <div className="border-b border-ink md:col-span-5 md:border-b-0 md:border-r">
          <Sky className="flex h-full min-h-[440px] flex-col justify-between gap-16 p-5 sm:p-8 lg:p-10">
            <SplitLines lines={["Career", "journey."]} className="anton relative z-10 text-[17vw] md:text-[7vw]" />
            <div className="absolute -left-10 top-[46%] w-[90%]">
              <Chain links={9} rotate={-12} />
            </div>
            <div className="relative z-10 flex items-end justify-between gap-4">
              <div className="relative h-[0.82em] overflow-hidden text-[30vw] md:text-[11vw]" aria-hidden>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={shown}
                    className="anton block leading-[0.82]"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.6, ease }}
                  >
                    {experiences[shown].index}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="border border-ink bg-paper px-3 py-2 text-right">
                <div className="label">{experiences[shown].employment}</div>
                <div className="label text-mute">{experiences[shown].period}</div>
              </div>
            </div>
          </Sky>
        </div>

        <ol ref={listRef} className="relative md:col-span-7">
          <span className="pointer-events-none absolute bottom-0 left-[27px] top-0 z-10 w-px bg-line sm:left-[39px] lg:left-[47px]" aria-hidden />
          <motion.span style={{ scaleY: lineScale }} className="pointer-events-none absolute bottom-0 left-[27px] top-0 z-10 w-[2px] origin-top bg-ink sm:left-[39px] lg:left-[47px]" aria-hidden />

          {experiences.map((x, i) => {
            const open = active === i;
            const related = (x.related ?? []).map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as Project[];
            return (
              <li key={x.index} className="relative border-b border-ink">
                <button
                  type="button"
                  onClick={() => setActive(open ? -1 : i)}
                  aria-expanded={open}
                  aria-controls={`exp-${i}`}
                  className="group relative flex w-full items-start gap-5 overflow-hidden py-7 pl-5 pr-5 text-left sm:pl-8 sm:pr-8 lg:pl-10 lg:pr-10"
                >
                  <span className={`absolute inset-0 bg-lime transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "translate-x-0" : "-translate-x-full group-hover:translate-x-0"}`} />
                  <motion.span
                    aria-hidden
                    className="relative z-20 mt-2 h-4 w-4 shrink-0 border-2 border-ink"
                    animate={{ backgroundColor: open ? "#111111" : "#FFFFFF", rotate: open ? 45 : 0 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className="relative min-w-0 flex-1">
                    <div className="label flex flex-wrap gap-x-3 gap-y-1">
                      <span>{x.index}</span>
                      <span>{x.period}</span>
                      <span className={`border border-ink px-1.5 ${x.employment === "Full-time" ? "bg-ink text-paper" : "bg-paper"}`}>{x.employment}</span>
                    </div>
                    <div className="anton mt-3 text-4xl uppercase md:text-5xl">{x.role}</div>
                    <div className="mt-1 text-sm font-medium text-ink/70">{x.company}</div>
                  </div>
                  <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
                    transition={{ duration: 0.4, ease }}
                    className={`relative mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-ink ${open ? "bg-ink text-lime" : "bg-paper"}`}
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
                      className="overflow-hidden border-t border-ink"
                    >
                      <div className="py-8 pl-14 pr-5 sm:pl-[4.5rem] sm:pr-8 lg:pl-20 lg:pr-10">
                        <p className="max-w-xl text-[15px] leading-relaxed text-ink/80">{x.summary}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {x.scope.map((s, k) => (
                            <motion.li
                              key={s}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.15 + k * 0.04, duration: 0.4 }}
                              className="label border border-ink px-3 py-2"
                            >
                              {s}
                            </motion.li>
                          ))}
                        </ul>
                        {x.note && <p className="mt-5 max-w-xl border-l-4 border-lime pl-4 text-sm text-ink/65">{x.note}</p>}

                        {related.length > 0 && (
                          <div className="mt-7">
                            <div className="eyebrow">Selected work</div>
                            <div className="mt-3 grid max-w-md grid-cols-2 border border-ink">
                              {related.map((p, k) => (
                                <button key={p.slug} type="button" data-cursor="VIEW" onClick={() => onOpen(p)} className={`group text-left ${k ? "border-l border-ink" : ""}`}>
                                  <div className="relative aspect-[4/3] overflow-hidden">
                                    <ProjectArt project={p} className="absolute inset-0" reveal={false} />
                                  </div>
                                  <div className="anton border-t border-ink px-3 py-2 text-sm uppercase transition-colors group-hover:bg-lime">{p.title}</div>
                                </button>
                              ))}
                            </div>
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

      {/* Education · Organisation · Certificates */}
      <div className="grid border-t border-ink md:grid-cols-12">
        <div className="md:col-span-5 md:border-r md:border-ink">
          <div className="pad flex h-10 items-center border-b border-ink">
            <span className="eyebrow">Education</span>
          </div>
          {education.map((e) => (
            <Reveal key={e.school} className="border-b border-ink pad py-6" y={16}>
              <div className="label text-mute">{e.period}</div>
              <div className="anton mt-2 text-2xl uppercase md:text-3xl">{e.school}</div>
              <div className="mt-1 text-sm text-ink/70">{e.program}</div>
            </Reveal>
          ))}
          <div className="pad flex h-10 items-center border-b border-ink">
            <span className="eyebrow">Organisation</span>
          </div>
          {organisations.map((o, i) => (
            <Reveal key={o.org} className={`pad py-5 ${i < organisations.length - 1 ? "border-b border-ink" : "border-b border-ink md:border-b-0"}`} y={16}>
              <div className="anton text-xl uppercase md:text-2xl">{o.role}</div>
              <div className="mt-1 text-sm text-ink/70">{o.org}</div>
            </Reveal>
          ))}
        </div>
        <div className="flex flex-col md:col-span-7">
          <div className="pad flex h-10 items-center justify-between border-b border-ink">
            <span className="eyebrow">Certificates</span>
            <span className="label text-mute">{certificates.count} certificates</span>
          </div>
          <Reveal className="group relative flex-1 overflow-hidden bg-[#EDEBE6]" y={24}>
            <img
              src={certificates.image}
              alt="Certificates received by Fabian Ahmad Revindra"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
