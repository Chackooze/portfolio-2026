import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { max11 } from "../data/max11";
import { responsive } from "../lib/images";
import { Splatter } from "./Decor";
import { Eyebrow } from "./ui";

/** Photos shown before "Show all": the first one large, then a 2x2 block. */
const FIRST = 5;

export default function Max11() {
  const [all, setAll] = useState(false);
  return (
    <section id="max11" className="relative overflow-hidden pb-12 pt-14 md:pb-16 md:pt-20">
      <Splatter className="right-[-4%] top-0 h-72 w-72" seed={44} density={18} />
      <div className="wrap relative">
        <Eyebrow index="03">Leadership</Eyebrow>
        <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2>
              <span className="wide block text-[17vw] !leading-[0.9] md:text-7xl lg:text-8xl">{max11.title}</span>
              <span className="script mt-2 inline-block -rotate-2 bg-lime px-2.5 pb-1 text-3xl leading-tight text-coal ring-1 ring-ink">{max11.theme}</span>
            </h2>
            <h3 className="mt-5 text-xl font-bold tracking-tight">{max11.role}</h3>
            <p className="mt-0.5 text-sm text-ink/65">
              {max11.org} · {max11.date}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{max11.work}</p>
            <dl className="mt-5 flex gap-8 border-t border-ink pt-4">
              {max11.facts.map((f) => (
                <div key={f.l} className="flex flex-col-reverse">
                  <dt className="label mt-1 text-ink/65">{f.l}</dt>
                  <dd className="wide text-3xl md:text-4xl">{f.n}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
              {max11.photos.slice(0, all ? undefined : FIRST).map((p, i) => (
                <div key={p.src} className={`relative aspect-[3/2] overflow-hidden rounded-xl ring-1 ring-ink/10 ${i === 0 ? "col-span-2 row-span-2" : ""} ${i >= FIRST ? "animate-rise" : ""}`}>
                  <img
                    {...responsive(p.src, i === 0 ? "(max-width: 767px) 92vw, 440px" : "(max-width: 767px) 46vw, 220px")}
                    alt={p.alt}
                    width={p.w}
                    height={p.h}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-ink/65">
              <span>{max11.credit}</span>
              {!all && (
                <button type="button" onClick={() => setAll(true)} className="inline-flex items-center gap-1.5 rounded-full border border-ink px-4 py-2 font-semibold text-ink transition-colors hover:bg-lime hover:text-coal">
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
