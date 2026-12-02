import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site, disciplines, rotatingWords } from "../data/site";
import { Chain, Sky } from "./Decor";
import { Reveal, SectionHead, SplitLines, ease } from "./ui";

function RotatingWord() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((v) => (v + 1) % rotatingWords.length), 2000);
    return () => clearInterval(id);
  }, [reduced]);
  return (
    <span className="relative inline-flex overflow-hidden border border-ink bg-lime px-3 align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={rotatingWords[i]}
          className="inline-block"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease }}
        >
          {rotatingWords[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function About() {
  const imgRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [30, -30]);
  const years = site.year - site.since;

  return (
    <section id="about">
      <SectionHead index="01" label="About me">
        {site.location}
      </SectionHead>

      <div className="grid md:grid-cols-12">
        {/* Left: statement */}
        <div className="pad py-12 md:col-span-7 md:py-20">
          <div className="eyebrow">Who I am</div>
          <h2 className="anton mt-5 text-[11vw] md:text-[5.4vw]">
            <SplitLines as="p" lines={["A designer who", "shapes ideas into"]} />
            <span className="mt-2 block">
              <RotatingWord />
            </span>
          </h2>

          <Reveal className="mt-14 grid grid-cols-3 border border-ink" delay={0.1}>
            {[
              { n: `${years}+`, l: "Years creating" },
              { n: "03", l: "Professional roles" },
              { n: String(disciplines.length).padStart(2, "0"), l: "Disciplines" },
            ].map((s, i) => (
              <div key={s.l} className={`group relative overflow-hidden p-4 md:p-6 ${i ? "border-l border-ink" : ""}`}>
                <span className="absolute inset-0 translate-y-full bg-lime transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
                <div className="anton relative text-5xl md:text-7xl">{s.n}</div>
                <div className="label relative mt-2 text-mute">{s.l}</div>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-8 flex flex-wrap gap-2" delay={0.15}>
            {["Graphic Designer", "Illustrator", "3D", "UI/UX", "Videography"].map((t) => (
              <span key={t} className="label border border-ink px-3 py-2 transition-colors hover:bg-lime">
                {t}
              </span>
            ))}
          </Reveal>
        </div>

        {/* Right: story */}
        <div className="border-t border-ink md:col-span-5 md:border-l md:border-t-0">
          <div className="pad py-12 md:py-20">
            <h3 className="anton text-2xl uppercase tracking-[0.04em]">The story since {site.since}</h3>
            <Reveal className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink/80">
              <p>
                I&apos;m {site.fullName} — a creative graphic designer with more than five years of experience developing visual
                design concepts, audio, video, and digital media.
              </p>
              <p>
                I studied Multimedia at State Vocational High School 50 Jakarta and now study Multimedia Engineering Technology at
                Politeknik Negeri Media Kreatif. Along the way I&apos;ve moved between posters, characters, apps, 3D, and film — the
                common thread is always the same: <span className="serif-i text-lg text-ink">clear stories, told visually.</span>
              </p>
            </Reveal>
          </div>

          <div ref={imgRef} className="relative aspect-[4/5] overflow-hidden border-t border-ink md:aspect-[5/4]">
            <Sky className="absolute inset-0">
              {/* giant initial + chain sit behind the cut-out portrait */}
              <span aria-hidden className="anton absolute -left-4 top-2 select-none text-[48vw] leading-none text-paper/70 md:text-[20vw]">
                {site.name[0]}
              </span>
              <div className="absolute -right-10 top-[18%] w-[85%]">
                <Chain links={8} rotate={-20} />
              </div>
              {site.photo ? (
                <motion.div style={{ y }} className="absolute inset-x-0 bottom-[-4%] top-[4%] flex justify-center">
                  <img
                    src={site.photo}
                    alt={`Portrait of ${site.fullName}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-auto max-w-none object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.25)]"
                  />
                </motion.div>
              ) : (
                <motion.div style={{ y }} className="absolute inset-0 flex items-center justify-center">
                  <span className="anton text-[42vw] leading-none md:text-[18vw]">{site.name[0]}</span>
                </motion.div>
              )}
            </Sky>
            <span className="label absolute bottom-0 left-0 border-r border-t border-ink bg-lime px-3 py-2">
              {site.fullName} · {site.title}
            </span>
          </div>
        </div>
      </div>

      {/* Disciplines */}
      <div className="border-t border-ink">
        <div className="pad flex h-10 items-center border-b border-ink">
          <span className="eyebrow">What I do</span>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {disciplines.map((d, i) => (
            <motion.li
              key={d}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group relative -mb-px -mr-px flex items-baseline gap-4 overflow-hidden border-b border-r border-ink pad py-5"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-lime transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
              <span className="label relative text-mute group-hover:text-ink">{String(i + 1).padStart(2, "0")}</span>
              <span className="anton relative text-2xl uppercase transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">{d}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
