import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { education } from "../data/experience";
import { projects, type Category } from "../data/projects";
import { allTools } from "../data/tools";
import { scrollToId } from "../lib/scroll";
import { disciplines, rotatingWords, site } from "../data/site";
import { BgWords, Splatter, StarBurst, Tag } from "./Decor";
import { Eyebrow, Reveal, ease } from "./ui";

// Directions → which works category to show when clicked
const directionTarget: Record<string, Category> = {
  "Product Design (UI/UX)": "UI/UX Design",
  "Mobile & Web App Design": "UI/UX Design",
  "Figma Prototyping": "UI/UX Design",
  "Campaign & Key Visual Design": "Graphic Design",
  "Branding & Logo Design": "Graphic Design",
  "Event Branding": "BAZNAS RI",
  "Motion Graphics & Video Editing": "Video & Motion",
  "3D Product Rendering & Animation": "3D",
  "Character Design & Illustration": "Drawing & Illustration",
  "Web & App Development": "UI/UX Design",
};

const goToWorks = (c: Category) => {
  window.dispatchEvent(new CustomEvent("works:filter", { detail: c }));
  scrollToId("work");
};

function RotatingWord() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((v) => (v + 1) % rotatingWords.length), 2000);
    return () => clearInterval(id);
  }, [reduced]);
  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={rotatingWords[i]}
          className="inline-block"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.55, ease }}
        >
          {rotatingWords[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [60, -60]);
  const starR = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-20, 40]);
  const years = new Date().getFullYear() - site.since;

  return (
    <section id="about" className="relative overflow-hidden bg-bone py-20 md:py-28">
      <BgWords rows={4} />
      <div className="wrap relative">
        <Eyebrow index="01">About</Eyebrow>

        <div ref={ref} className="mt-8 grid gap-12 md:grid-cols-12 md:gap-6">
          {/* Left */}
          <div className="md:col-span-4">
            <h2 aria-label="Hello!" className="relative">
              <motion.span
                aria-hidden
                className="wide block text-[24vw] md:text-[9.5vw] xl:text-[9rem]"
                initial={reduced ? false : { opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
              >
                Hel
              </motion.span>
              <motion.span
                aria-hidden
                className="script absolute left-[34%] top-[46%] block text-[26vw] leading-none text-azure md:text-[10vw] xl:text-[9.6rem]"
                initial={reduced ? false : { opacity: 0, y: 30, rotate: -8 }}
                whileInView={{ opacity: 1, y: 0, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease, delay: 0.25 }}
              >
                lo!
              </motion.span>
            </h2>

            <Reveal className="mt-16 md:mt-20">
              <p className="text-2xl font-semibold tracking-tight md:text-[1.7rem]">
                I&apos;m {site.fullName}, product &amp; multimedia designer
              </p>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink/75">
                <p>
                  <strong className="font-semibold text-ink">Users first, then pixels.</strong> I map the user flow, design the screens in Figma and turn them
                  into a clickable prototype. Then I carry the same system into campaign visuals, motion, 3D and video, so the product and its
                  launch look like one brand.
                </p>
                <p>
                  At BAZNAS RI I ship campaign and event visuals for a national audience, from LED stage screens to social feeds, on fixed deadlines
                  with stakeholders reviewing every round. It taught me to work from a brief, take feedback fast and keep brand guidelines tight.
                </p>
              </div>
            </Reveal>

            <Reveal className="mt-10" delay={0.1}>
              <h3 className="wide text-xl tracking-[-0.02em]">Education</h3>
              <ul className="mt-4 space-y-4">
                {education.map((e) => (
                  <li key={e.school}>
                    <div className="font-semibold">{e.school}</div>
                    <div className="text-sm text-ink/65">
                      {e.program} · {e.period}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Center: photo on star burst */}
          <div className="relative flex min-h-[520px] items-end justify-center md:col-span-4 md:min-h-[640px]">
            <motion.div style={{ rotate: starR }} className="absolute left-[-5%] top-[12%] w-[110%] max-w-[560px]">
              <StarBurst className="h-auto w-full" spin={false} />
            </motion.div>
            <Splatter className="left-[-10%] top-[30%] h-72 w-72" seed={21} density={18} />
            <motion.div style={{ y: photoY }} className="relative z-10 w-[88%] max-w-[420px]">
              {site.photo && (
                <img
                  src={site.photo}
                  alt={`Portrait of ${site.fullName}`}
                  width={992}
                  height={1317}
                  loading="lazy"
                  decoding="async"
                  className="w-full [-webkit-mask-image:linear-gradient(to_bottom,#000_62%,transparent_96%)] [mask-image:linear-gradient(to_bottom,#000_62%,transparent_96%)]"
                />
              )}
            </motion.div>
            <div className="absolute bottom-[22%] right-[-4%] z-20 flex flex-col items-end gap-2">
              <Tag rotate={-5}>ideas → visuals</Tag>
              <Tag rotate={-3} color="bg-lime" className="mr-6">
                I make <RotatingWord />
              </Tag>
            </div>
          </div>

          {/* Right */}
          <div className="relative z-20 md:col-span-4 md:pl-8 lg:pl-14">
            <Reveal>
              <h3 className="wide text-2xl tracking-[-0.02em] md:text-3xl">Tools</h3>
              <ul className="mt-5 grid grid-cols-5 gap-x-3 gap-y-9">
                {allTools.map((t, i) => (
                  <motion.li
                    key={t.key}
                    title={t.name}
                    initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease, delay: i * 0.04 }}
                    whileHover={{ y: -4 }}
                    className="group relative flex aspect-square items-center justify-center"
                  >
                    <img src={t.icon} alt="" width={96} height={96} loading="lazy" className="h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(17,17,17,0.18)]" />
                    <span className="label pointer-events-none absolute -bottom-7 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-1 text-[9px] text-paper opacity-0 transition-opacity group-hover:opacity-100">
                      {t.name}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-14" delay={0.1}>
              <h3 className="wide text-2xl tracking-[-0.02em] md:text-3xl">Directions</h3>
              <ul className="mt-4">
                {disciplines.map((d) => (
                  <li key={d}>
                    <button
                      type="button"
                      onClick={() => goToWorks(directionTarget[d] ?? "Graphic Design")}
                      className="group flex w-full items-center gap-3 py-1.5 text-left text-lg text-ink/80 transition-colors hover:text-ink md:text-xl"
                      aria-label={`${d} · see related works`}
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-ink/20 transition-colors group-hover:bg-lime group-hover:ring-1 group-hover:ring-ink" />
                      <span className="transition-transform duration-500 group-hover:translate-x-1.5">{d}</span>
                      <ArrowDownRight className="h-4 w-4 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                    </button>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10 grid grid-cols-3 gap-2" delay={0.15}>
              {[
                { n: `${years}+`, l: "Years" },
                { n: "03", l: "Roles" },
                { n: String(projects.length), l: "Projects" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-sky px-3 py-3">
                  <div className="wide text-2xl tracking-[-0.03em]">{s.n}</div>
                  <div className="label mt-1 text-ink/65">{s.l}</div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
