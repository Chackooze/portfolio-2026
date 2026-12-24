import { ArrowDown, ArrowUpRight } from "lucide-react";
import { fit } from "../data/fit";
import { max11 } from "../data/max11";
import { projects, type Project } from "../data/projects";
import { site } from "../data/site";
import { responsive } from "../lib/images";
import { scrollToId } from "../lib/scroll";
import { Eyebrow } from "./ui";

/** Recruiter summary: who, when and where, then proof per skill. No entrance animation: it must be readable at once. */
export default function Glance({ onOpen }: { onOpen: (p: Project) => void }) {
  const facts = [
    ["Looking for", fit.looking],
    ["Available", site.availableFrom],
    ["Work style", site.workStyle],
    ["Based in", site.location],
    ["Now", site.now],
    ["Studying", site.studying],
  ];
  return (
    <section id="glance" className="relative bg-bone pb-8 pt-16 md:pt-24">
      <div className="wrap">
        <Eyebrow index="01">At a glance</Eyebrow>
        <h2 className="wide mt-6 text-[11vw] md:text-6xl lg:text-7xl">
          Am I <span className="script normal-case text-azure">a fit?</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-10 md:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <dl className="border-t border-ink">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[104px_minmax(0,1fr)] gap-3 border-b border-ink/20 py-3">
                  <dt className="label pt-1 text-ink/65">{k}</dt>
                  <dd className="text-[15px] font-semibold leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 grid grid-cols-3 gap-2" aria-label="In numbers">
              {fit.numbers.map((x) => (
                <li key={x.l} className="rounded-xl bg-sky px-3 py-3">
                  <div className="wide text-2xl tracking-[-0.03em] md:text-3xl">{x.n}</div>
                  <div className="mt-1.5 text-xs leading-snug text-ink/75">{x.l}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <h3 className="border-t border-ink pt-3 text-lg font-semibold">What design teams ask for, and where I have done it</h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {fit.proofs.map((x) => {
                const p = projects.find((q) => q.slug === x.to);
                const name = p?.title ?? max11.title;
                const src = p?.cover ?? max11.photos[0].src;
                const Icon = p ? ArrowUpRight : ArrowDown;
                return (
                  <li key={x.asks}>
                    <button
                      type="button"
                      onClick={() => (p ? onOpen(p) : scrollToId(x.to))}
                      className="group flex h-full w-full gap-4 rounded-2xl bg-paper p-3 text-left ring-1 ring-ink/10 transition-shadow hover:ring-ink"
                    >
                      <img {...responsive(src, "112px")} alt="" width={112} height={112} loading="lazy" decoding="async" className="h-24 w-24 shrink-0 rounded-xl object-cover md:h-28 md:w-28" />
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="text-[17px] font-bold leading-tight tracking-tight">{x.asks}</span>
                        <span className="mt-1.5 text-sm leading-snug text-ink/75">{x.proof}</span>
                        <span className="mt-auto flex items-center gap-1.5 pt-2 text-xs font-semibold text-ink/65 group-hover:text-ink">
                          <span className="truncate">{name}</span> <Icon className="h-3.5 w-3.5 shrink-0" />
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
