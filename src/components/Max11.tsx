import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { max11 } from "../data/max11";
import { responsive } from "../lib/images";
import { delay, reveal } from "../lib/motion";
import { Splatter } from "./Decor";
import { Eyebrow } from "./ui";

/** Photos shown before "Show all": the first one large, then a 2x2 block. */
const FIRST = 5;

export default function Max11() {
  const [all, setAll] = useState(false);
  return (
    <section id="max11" className="relative overflow-hidden pb-8 pt-12 md:pb-16 md:pt-20">
      <Splatter className="right-[-4%] top-0 h-72 w-72" seed={44} density={18} />
      <div className="wrap relative">
        <Eyebrow index="04">Leadership</Eyebrow>
        <div className="mt-3 grid grid-cols-1 gap-4 md:mt-4 md:gap-8 lg:grid-cols-12 lg:gap-10">
          <div ref={reveal} className="rv lg:col-span-4">
            <h2 className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 md:block">
              <span className="wide rv-line block text-5xl !leading-[0.9] md:text-7xl lg:text-8xl">{max11.title}</span>
              <span className="rv-pop inline-block md:mt-2" style={delay(3)}>
                <span className="script inline-block -rotate-2 bg-lime px-2 pb-0.5 text-[19px] leading-tight md:px-2.5 md:pb-1 md:text-3xl text-coal ring-1 ring-ink">{max11.theme}</span>
              </span>
            </h2>
            <h3 className="mt-3 text-lg font-bold md:mt-5 md:text-xl tracking-tight">{max11.role}</h3>
            <p className="mt-0.5 text-sm text-ink/65">
              {max11.org} · {max11.date}
            </p>
            <p className="mt-3 hidden text-[15px] leading-relaxed text-ink/75 md:block">{max11.work}</p>
            <dl className="mt-3 flex gap-8 md:mt-5 md:border-t md:border-ink md:pt-4">
              {max11.facts.map((f) => (
                <div key={f.l} className="flex flex-col-reverse">
                  <dt className="label mt-1 text-ink/65">{f.l}</dt>
                  <dd data-count className="wide text-2xl tabular-nums md:text-4xl">
                    {f.n}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-8">
            {/* phones: one row to swipe with every photo; from md: a grid with the first five */}
            <div ref={reveal} className="rv no-scrollbar -mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-4 md:gap-3 md:overflow-visible md:px-0">
              {max11.photos.map((p, i) => (
                <div
                  key={p.src}
                  style={delay(i % FIRST, 100)}
                  className={`group relative aspect-[3/2] w-[74%] shrink-0 snap-start overflow-hidden rounded-xl ring-1 ring-ink/10 md:w-auto ${i === 0 ? "rv-wipe md:col-span-2 md:row-span-2" : "rv-pop"} ${i >= FIRST && !all ? "md:hidden" : ""}`}
                >
                  <img
                    {...responsive(p.src, i === 0 ? "(max-width: 767px) 70vw, 440px" : "(max-width: 767px) 70vw, 220px")}
                    alt={p.alt}
                    width={p.w}
                    height={p.h}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[13px] text-ink/65 md:text-sm">
              <span>{max11.credit}</span>
              {!all && (
                <button
                  type="button"
                  onClick={() => setAll(true)}
                  className="hidden items-center gap-1.5 rounded-full border border-ink px-4 py-2 md:inline-flex font-semibold text-ink transition-colors hover:bg-lime hover:text-coal"
                >
                  Show all {max11.photos.length} photos <ArrowDown className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
