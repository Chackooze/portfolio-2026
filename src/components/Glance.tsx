import { ArrowDown, ArrowUpRight } from "lucide-react";
import { fit } from "../data/fit";
import { max11 } from "../data/max11";
import { projects, type Project } from "../data/projects";
import { site } from "../data/site";
import { responsive } from "../lib/images";
import { delay, reveal } from "../lib/motion";
import { scrollToId } from "../lib/scroll";
import { Eyebrow, Title } from "./ui";

/** Recruiter summary: what I can do, with proof per skill, then when, where and what I am looking for. */
export default function Glance({ onOpen }: { onOpen: (p: Project) => void }) {
  const facts = [
    ["Looking for", fit.looking],
    ["Available", site.availableFrom],
    ["Work style", site.workStyle],
    ["Based in", site.location],
    ["Latest role", site.latestRole],
    ["Studying", site.studying],
  ];
  return (
    <section id="glance" className="relative overflow-hidden bg-bone pt-12 md:pt-16">
      <div className="wrap">
        <Eyebrow index="02">At a glance</Eyebrow>
        <Title script="I offer">Here&apos;s what</Title>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex min-w-0 flex-col lg:col-span-8">
            <h3 className="border-t border-ink pt-3 text-lg font-semibold">What design teams ask for, and where I have done it</h3>
            <ul ref={reveal} className="rv mt-4 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
              {fit.proofs.map((x, i) => {
                const p = projects.find((q) => q.slug === x.to);
                const name = p?.title ?? max11.title;
                const src = p?.cover ?? max11.photos[0].src;
                const Icon = p ? ArrowUpRight : ArrowDown;
                return (
                  <li key={x.asks} className="rv-up" style={{ ...delay(i, 80), ["--tilt" as string]: i % 2 ? "3deg" : "-3deg" }}>
                    <button
                      type="button"
                      onClick={() => (p ? onOpen(p) : scrollToId(x.to))}
                      className="group flex h-full w-full gap-3 rounded-2xl bg-paper p-3 text-left ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-[0_6px_0_0_#D7F55A] hover:ring-ink md:gap-4"
                    >
                      <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-xl md:h-24 md:w-24">
                        <img
                          {...responsive(src, "96px")}
                          alt=""
                          width={96}
                          height={96}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:rotate-3 group-hover:scale-125"
                        />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="text-[17px] font-bold leading-tight tracking-tight">{x.asks}</span>
                        <span className="mt-1 text-sm leading-snug text-ink/75">{x.proof}</span>
                        <span className="mt-auto flex items-center gap-1.5 pt-2 text-xs font-semibold text-ink/65 group-hover:text-ink">
                          <span className="truncate">{name}</span>
                          <Icon className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${p ? "group-hover:rotate-45" : "group-hover:translate-y-0.5"}`} />
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div ref={reveal} className="rv lg:col-span-4">
            <ul className="grid grid-cols-3 gap-2" aria-label="In numbers">
              {fit.numbers.map((x, i) => (
                <li key={x.l} className="rv-pop rounded-xl bg-sky px-3 py-3" style={delay(i, 110)}>
                  <div data-count className="wide text-2xl tabular-nums tracking-[-0.03em] md:text-3xl">
                    {x.n}
                  </div>
                  <div className="mt-1.5 text-xs leading-snug text-ink/75">{x.l}</div>
                </li>
              ))}
            </ul>
            <dl className="mt-4 border-t border-ink">
              {facts.map(([k, v], i) => (
                <div key={k} className="rv-up grid grid-cols-[104px_minmax(0,1fr)] gap-3 border-b border-ink/20 py-2.5" style={delay(i + 2)}>
                  <dt className="label pt-1 text-ink/65">{k}</dt>
                  <dd className="text-[15px] font-semibold leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
