import { ArrowUpRight } from "lucide-react";
import { certificates, education, experiences, organisations } from "../data/experience";
import { projects, type Project } from "../data/projects";
import { delay, reveal } from "../lib/motion";
import { Eyebrow, Fold, Title } from "./ui";

const projectOf = (slug: string) => projects.find((p) => p.slug === slug);

export default function Experience({ onOpen }: { onOpen: (p: Project) => void }) {
  const lists = [
    { title: "Education", rows: education.map((e) => [e.school, `${e.program} · ${e.period}`]) },
    { title: "Organisations", rows: organisations.map((o) => [o.role, o.org]) },
  ];
  return (
    <section id="experience" className="relative bg-bone py-8 md:py-16">
      <div className="wrap">
        <Eyebrow index="05">Experience</Eyebrow>
        <Title script="& education">Experience</Title>

        <div className="mt-5 grid grid-cols-1 gap-5 md:mt-8 md:gap-10 lg:grid-cols-12 lg:gap-12">
          <ol className="border-t border-ink lg:col-span-8">
            {experiences.map((x) => {
              const related = (x.related ?? []).map(projectOf).filter((p): p is Project => !!p);
              return (
                <li key={x.company} ref={reveal} className="rv border-b border-ink/25">
                  <div className="rv-up grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[150px_minmax(0,1fr)]">
                    <div className="text-sm text-ink/65 sm:pt-1">
                      {x.period}
                      <span className="mx-1.5 sm:hidden">·</span>
                      <span className="sm:block">{x.employment}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold leading-snug tracking-tight md:text-xl">
                        {x.role} <span className="font-normal text-ink/65">· {x.company}</span>
                      </h3>
                      <p className="mt-1 text-[15px] leading-snug text-ink/75 md:hidden">{x.short}</p>
                      <p className="mt-1.5 hidden text-[15px] leading-relaxed text-ink/75 md:block">{x.summary}</p>
                      {x.feedback && (
                        <figure className="mt-3 rounded-xl bg-sky px-4 py-3.5">
                          <blockquote className="text-[15px] leading-snug md:leading-relaxed">
                            <span className="md:hidden">“{x.feedback.short}”</span>
                            <span className="hidden md:inline">“{x.feedback.quote}”</span>
                          </blockquote>
                          <figcaption className="mt-2 text-sm">
                            <span className="font-semibold">{x.feedback.by}</span> <span className="text-ink/75">(translated from Indonesian)</span>
                          </figcaption>
                        </figure>
                      )}
                      {related.length > 0 && (
                        <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5">
                          {related.map((p) => (
                            <li key={p.slug}>
                              <button
                                type="button"
                                onClick={() => onOpen(p)}
                                className="inline-flex items-center gap-1 border-b border-ink/40 py-0.5 text-left text-sm font-semibold hover:border-ink"
                                aria-label={`Open project: ${p.title}`}
                              >
                                {p.title} <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div ref={reveal} className="rv grid content-start md:grid-cols-2 md:gap-8 lg:col-span-4 lg:grid-cols-1">
            {lists.map((l, i) => (
              <Fold key={l.title} title={l.title} count={l.rows.length} className="rv-up" style={delay(i, 150)}>
                <ul className="space-y-2.5 md:mt-2">
                  {l.rows.map(([a, b]) => (
                    <li key={a + b}>
                      <div className="text-[15px] font-semibold leading-snug">{a}</div>
                      <div className="text-sm text-ink/65">{b}</div>
                    </li>
                  ))}
                </ul>
              </Fold>
            ))}
          </div>
        </div>

        <Fold title="Certificates" count={certificates.length} line={false} className="max-md:border-b max-md:border-ink md:mt-8">
        {/* one swipe row on small screens, four per row from lg; every certificate is shown whole */}
        <ul ref={reveal} className="rv no-scrollbar -mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 md:mt-3 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-5 lg:gap-y-6 lg:overflow-visible lg:px-0">
          {certificates.map((c, i) => (
            <li key={c.src} className="rv-up w-[240px] shrink-0 snap-start lg:w-auto" style={{ ...delay(i % 4, 90), ["--tilt" as string]: i % 2 ? "4deg" : "-4deg" }}>
              <img
                src={c.src}
                alt={`Certificate: ${c.title}`}
                width={c.w}
                height={c.h}
                loading="lazy"
                decoding="async"
                style={c.fill ? { background: c.fill } : undefined}
                className="aspect-[696/492] h-auto w-full rounded-xl object-contain ring-1 ring-ink/15 transition-transform duration-500 ease-[cubic-bezier(.3,1.5,.5,1)] hover:-translate-y-1 hover:-rotate-2"
              />
              <div className="mt-2 text-[15px] font-semibold leading-snug">{c.title}</div>
              <div className="text-sm text-ink/65">{c.by}</div>
            </li>
          ))}
        </ul>
        </Fold>
      </div>
    </section>
  );
}
