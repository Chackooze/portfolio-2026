import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { education, experiences, organisations } from "../data/experience";
import { projects, type Project } from "../data/projects";
import { BgWords, Splatter, StarBurst } from "./Decor";
import { Eyebrow, Reveal, ease } from "./ui";

const projectOf = (slug: string) => projects.find((p) => p.slug === slug);

export default function Experience({ onOpen }: { onOpen: (p: Project) => void }) {
  const reduced = useReducedMotion();

  return (
    <section id="experience" className="relative overflow-hidden bg-bone pt-20 md:pt-28">
      <BgWords rows={3} />
      <StarBurst className="absolute -right-28 top-16 h-80 w-80 opacity-60" color="rgb(var(--sky))" spin={false} />
      <Splatter className="left-[-6%] top-[40%] h-72 w-72" seed={33} density={18} />

      <div className="wrap relative">
        <Eyebrow index="03">Experience</Eyebrow>

        <h2 className="mt-8" aria-label="Experience and education">
          <motion.span
            aria-hidden
            className="wide block text-[12.5vw] md:text-[9vw] xl:text-[8.6rem]"
            initial={reduced ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
          >
            Experience
          </motion.span>
          <span aria-hidden className="mt-2 flex items-center gap-3 md:gap-5">
            <motion.span
              className="script inline-flex h-[0.95em] items-center rounded-[50%] bg-lime px-[0.45em] text-[10vw] leading-none ring-1 ring-ink md:text-[7vw] xl:text-[6.6rem]"
              initial={reduced ? false : { scale: 0, rotate: -30 }}
              whileInView={{ scale: 1, rotate: -6 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 140, damping: 12, delay: 0.3 }}
            >
              &amp;
            </motion.span>
            <motion.span
              className="wide text-[11vw] md:text-[9vw] xl:text-[8.6rem]"
              initial={reduced ? false : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.15 }}
            >
              education
            </motion.span>
          </span>
        </h2>

        {/* Roles */}
        <ol className="mt-14 border-t border-ink">
          {experiences.map((x, i) => {
            const related = (x.related ?? []).map(projectOf).filter((p): p is Project => !!p);
            return (
              <motion.li
                key={x.company + x.role}
                className="grid gap-x-8 gap-y-4 border-b border-ink py-8 md:grid-cols-12 md:py-10"
                initial={reduced ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, ease, delay: i * 0.06 }}
              >
                <div className="md:col-span-3">
                  <div className="label text-ink/65">{x.period}</div>
                  <span className="label mt-3 inline-flex items-center gap-2 rounded-full border border-ink px-3 py-1">
                    <span className={`h-2 w-2 rounded-full ring-1 ring-ink ${x.employment === "Full-time" ? "bg-lime" : "bg-sky"}`} />
                    {x.employment}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{x.role}</h3>
                  <div className="mt-1 text-lg text-ink/75">{x.company}</div>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{x.summary}</p>
                  {x.note && <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{x.note}</p>}
                </div>

                <div className="md:col-span-4">
                  <ul className="flex flex-wrap gap-2">
                    {x.scope.map((s) => (
                      <li key={s} className="rounded-full bg-sky px-3 py-1.5 text-sm">
                        {s}
                      </li>
                    ))}
                  </ul>
                  {related.length > 0 && (
                    <div className="mt-5">
                      <div className="label text-ink/65">Work from this role</div>
                      <ul className="mt-2">
                        {related.map((p) => (
                          <li key={p.slug}>
                            <button
                              type="button"
                              onClick={() => onOpen(p)}
                              className="group flex w-full items-center justify-between gap-3 border-b border-ink/20 py-2 text-left font-semibold transition-colors hover:border-ink"
                              aria-label={`Open project: ${p.title}`}
                            >
                              <span className="transition-transform duration-500 group-hover:translate-x-1.5">{p.title}</span>
                              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* Education + organisations */}
        <div className="mt-14 grid gap-12 md:grid-cols-2">
          <Reveal>
            <h3 className="wide text-2xl tracking-[-0.02em] md:text-3xl">Education</h3>
            <ul className="mt-5 space-y-5">
              {education.map((e) => (
                <li key={e.school} className="border-b border-ink/20 pb-4">
                  <div className="text-lg font-semibold">{e.school}</div>
                  <div className="text-sm text-ink/65">
                    {e.program} · {e.period}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="wide text-2xl tracking-[-0.02em] md:text-3xl">Organisations</h3>
            <ul className="mt-5 space-y-5">
              {organisations.map((o) => (
                <li key={o.role + o.org} className="border-b border-ink/20 pb-4">
                  <div className="text-lg font-semibold">{o.role}</div>
                  <div className="text-sm text-ink/65">{o.org}</div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
