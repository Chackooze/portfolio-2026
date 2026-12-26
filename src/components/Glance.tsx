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
  // the last two are also under Experience, so phones skip them
  const facts = [
    ["Looking for", fit.looking],
    ["Available", site.availableFrom],
    ["Work style", site.workStyle],
    ["Based in", site.location],
    ["Latest role", site.latestRole],
    ["Studying", site.studying],
  ];
  return (
    <section id="glance" className="relative overflow-hidden bg-bone pt-4 md:pt-16">
      <div className="wrap">
        <Eyebrow index="02">At a glance</Eyebrow>
        <Title script="I offer">Here&apos;s what</Title>

        <div className="mt-4 grid grid-cols-1 gap-5 md:mt-6 md:gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex min-w-0 flex-col lg:col-span-8">
            <h3 className="hidden border-t border-ink pt-3 text-lg font-semibold md:block">What design teams ask for, and where I have done it</h3>
            <ul ref={reveal} className="rv grid flex-1 grid-cols-1 border-t border-ink md:mt-4 md:grid-cols-2 md:gap-3 md:border-0">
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
                      className="group flex h-full w-full border-b border-ink/20 py-2.5 text-left transition duration-300 md:gap-4 md:rounded-2xl md:border-0 md:bg-paper md:p-3 md:ring-1 md:ring-ink/10 md:hover:-translate-y-1 md:hover:shadow-[0_6px_0_0_#D7F55A] md:hover:ring-ink"
                    >
                      <span className="hidden shrink-0 overflow-hidden rounded-xl md:block md:h-24 md:w-24">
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
                      <span className="flex min-w-0 flex-1 items-center justify-between md:flex-col md:items-stretch md:justify-start">
                        <span className="text-base font-bold leading-tight tracking-tight md:text-[17px]">{x.asks}</span>
                        <span className="mt-1 hidden text-sm leading-snug text-ink/75 md:block">{x.proof}</span>
                        <span className="flex items-center gap-1.5 text-xs font-semibold md:mt-auto md:pt-2 text-ink/65 group-hover:text-ink">
                          <span className="sr-only truncate md:not-sr-only">{name}</span>
                          <Icon className={`h-4 w-4 shrink-0 md:h-3.5 md:w-3.5 transition-transform duration-300 ${p ? "group-hover:rotate-45" : "group-hover:translate-y-0.5"}`} />
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div ref={reveal} className="rv lg:col-span-4">
            <ul className="hidden grid-cols-3 gap-2 md:grid" aria-label="In numbers">
              {fit.numbers.map((x, i) => (
                <li key={x.l} className="rv-pop rounded-xl bg-sky px-3 py-3" style={delay(i, 110)}>
                  <div data-count className="wide text-2xl tabular-nums tracking-[-0.03em] md:text-3xl">
                    {x.n}
                  </div>
                  <div className="mt-1.5 text-xs leading-snug text-ink/75">{x.l}</div>
                </li>
              ))}
            </ul>
            <dl className="grid grid-cols-2 gap-x-5 border-t border-ink md:mt-4 md:block">
              {facts.map(([k, v], i) => (
                <div key={k} className={`rv-up border-b border-ink/20 py-2.5 md:grid md:grid-cols-[104px_minmax(0,1fr)] md:gap-3 ${i > 3 ? "max-md:hidden" : ""}`} style={delay(i + 2)}>
                  <dt className="label text-ink/65 md:pt-1">{k}</dt>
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
