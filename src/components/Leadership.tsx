import { max11, type PhotoSize } from "../data/max11";
import { BgWords, Splatter } from "./Decor";
import { Eyebrow, Reveal } from "./ui";

// phone: 2 columns · desktop: 12 columns
const span: Record<PhotoSize, string> = {
  lead: "col-span-2 aspect-[3/2] md:col-span-6 md:aspect-auto",
  tall: "aspect-[3/4] md:col-span-3",
  third: "aspect-[3/2] md:col-span-4",
  "third-wide": "col-span-2 aspect-[3/2] md:col-span-4",
  big: "col-span-2 aspect-[3/2] md:col-span-6 md:row-span-2 md:aspect-auto",
  small: "aspect-[3/2] md:col-span-3",
};

export default function Leadership() {
  return (
    <section id="max11" className="relative overflow-hidden bg-bone pb-4 pt-24 md:pt-36">
      <BgWords rows={3} />
      <Splatter className="right-[-6%] top-[8%] h-72 w-72 md:h-96 md:w-96" seed={44} />
      <div className="wrap relative">
        <Eyebrow index="03">Leadership</Eyebrow>

        <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-6">
            <h2>
              <span className="wide block text-[21vw] leading-[0.86] md:text-[11vw] xl:text-[10rem]">{max11.title}</span>
              <span className="script mt-2 inline-block -rotate-2 bg-lime px-3 pb-1 text-4xl leading-tight text-coal ring-1 ring-ink md:text-5xl">{max11.theme}</span>
            </h2>
          </Reveal>
          <Reveal className="md:col-span-6 lg:col-span-5 lg:col-start-8" delay={0.1}>
            <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{max11.role}</h3>
            <p className="mt-1 text-ink/75">
              {max11.org} · {max11.date}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{max11.intro}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{max11.work}</p>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-y border-ink py-6">
          <dl className="flex gap-10 md:gap-14">
            {max11.facts.map((f) => (
              <div key={f.l} className="flex flex-col-reverse">
                <dt className="label mt-1 text-ink/65">{f.l}</dt>
                <dd className="wide text-4xl md:text-5xl">{f.n}</dd>
              </div>
            ))}
          </dl>
          <ul className="flex flex-wrap gap-2" aria-label="Programme">
            {max11.programme.map((p) => (
              <li key={p} className="rounded-full bg-sky px-3 py-1.5 text-sm">
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
          {max11.photos.map((p) => (
            <div key={p.src} className={`relative overflow-hidden rounded-2xl ring-1 ring-ink/10 ${span[p.size]}`}>
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink/65">{max11.credit}</p>
      </div>
    </section>
  );
}
