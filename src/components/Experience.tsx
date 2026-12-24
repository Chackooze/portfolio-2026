import { ArrowUpRight } from "lucide-react";
import { education, experiences, organisations } from "../data/experience";
import { projects, type Project } from "../data/projects";
import { Eyebrow, Title } from "./ui";

const projectOf = (slug: string) => projects.find((p) => p.slug === slug);

export default function Experience({ onOpen }: { onOpen: (p: Project) => void }) {
  const lists = [
    { title: "Education", rows: education.map((e) => [e.school, `${e.program} · ${e.period}`]) },
    { title: "Organisations", rows: organisations.map((o) => [o.role, o.org]) },
  ];
  return (
    <section id="experience" className="relative bg-bone py-12 md:py-16">
      <div className="wrap">
        <Eyebrow index="05">Experience</Eyebrow>
        <Title script="& education">Experience</Title>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <ol className="border-t border-ink lg:col-span-8">
            {experiences.map((x) => {
              const related = (x.related ?? []).map(projectOf).filter((p): p is Project => !!p);
              return (
                <li key={x.company} className="grid gap-x-6 gap-y-1.5 border-b border-ink/25 py-5 sm:grid-cols-[150px_minmax(0,1fr)]">
                  <div className="text-sm text-ink/65 sm:pt-1">
                    {x.period}
                    <span className="mx-1.5 sm:hidden">·</span>
                    <span className="sm:block">{x.employment}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">
                      {x.role} <span className="font-normal text-ink/65">· {x.company}</span>
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{x.summary}</p>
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
                </li>
              );
            })}
          </ol>

          <div className="grid content-start gap-8 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {lists.map((l) => (
              <div key={l.title}>
                <h3 className="border-t border-ink pt-3 text-lg font-bold">{l.title}</h3>
                <ul className="mt-2 space-y-2.5">
                  {l.rows.map(([a, b]) => (
                    <li key={a}>
                      <div className="text-[15px] font-semibold leading-snug">{a}</div>
                      <div className="text-sm text-ink/65">{b}</div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
