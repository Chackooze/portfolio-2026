import { motion, useReducedMotion } from "framer-motion";
import { toolGroups } from "../data/experience";
import { BgWords, Splatter, StarBurst } from "./Decor";
import { Eyebrow, Marquee, ease } from "./ui";

const services = [
  {
    title: "Graphic Design",
    desc: "Posters, brand identities, packaging, brochures and social media visuals.",
    rows: [
      ["Tools", "Ps · Ai · Id · Canva"],
      ["Output", "Print & digital"],
    ],
  },
  {
    title: "UI/UX Design",
    desc: "Mobile apps, redesigns, AR experiences and interactive learning flows.",
    rows: [
      ["Tools", "Figma"],
      ["Output", "Wireframes · Prototypes"],
    ],
  },
  {
    title: "3D & Illustration",
    desc: "Product renders, interiors, 3D animation and original characters.",
    rows: [
      ["Tools", "Blender · Clip Studio"],
      ["Output", "Renders · Characters"],
    ],
  },
  {
    title: "Video & Motion",
    desc: "Cinematic edits, short films, music video clips and promo content.",
    rows: [
      ["Tools", "Pr · Ae · DaVinci"],
      ["Output", "Edits · Motion"],
    ],
  },
];

export default function Services() {
  const reduced = useReducedMotion();
  const all = toolGroups.flatMap((g) => g.tools);
  return (
    <section id="services" className="relative overflow-hidden pt-20 md:pt-28">
      <BgWords rows={3} />
      <StarBurst className="absolute -left-24 top-10 h-80 w-80 opacity-70" color="#CFEAF9" />
      <StarBurst className="absolute -right-24 top-1/3 h-96 w-96 opacity-70" color="#CFEAF9" />
      <Splatter className="left-[8%] top-[18%] h-60 w-60" seed={51} density={16} />

      <div className="wrap relative">
        <Eyebrow index="04">Services</Eyebrow>
        <h2 className="mt-8 text-center" aria-label="Services and tools">
          <motion.span
            aria-hidden
            className="wide block text-[15vw] md:text-[9vw] xl:text-[8.6rem]"
            initial={reduced ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
          >
            Services
          </motion.span>
          <span aria-hidden className="mt-2 flex items-center justify-center gap-3 md:gap-5">
            <motion.span
              className="script inline-flex h-[0.95em] items-center rounded-[50%] bg-lime px-[0.45em] text-[14vw] leading-none ring-1 ring-ink md:text-[7vw] xl:text-[6.6rem]"
              initial={reduced ? false : { scale: 0, rotate: -30 }}
              whileInView={{ scale: 1, rotate: -6 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 140, damping: 12, delay: 0.3 }}
            >
              &amp;
            </motion.span>
            <motion.span
              className="wide text-[15vw] md:text-[9vw] xl:text-[8.6rem]"
              initial={reduced ? false : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.15 }}
            >
              tools
            </motion.span>
          </span>
        </h2>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.li
              key={s.title}
              initial={reduced ? false : { opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
              whileHover={reduced ? undefined : { y: -8 }}
              className="group relative flex min-h-[360px] flex-col overflow-hidden rounded-[2rem] bg-sky p-6 md:p-7"
            >
              <span className="absolute inset-0 translate-y-full rounded-[2rem] bg-lime transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
              <span className="relative text-xl">0{i + 1} /</span>
              <h3 className="relative mt-10 text-3xl font-bold tracking-tight">{s.title}</h3>
              <p className="relative mt-3 text-lg leading-snug text-ink/75">{s.desc}</p>
              <div className="relative mt-auto border-t border-ink pt-5">
                {s.rows.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-3 py-1.5">
                    <span className="text-ink/70">{k}</span>
                    <span className="text-right font-bold">{v}</span>
                  </div>
                ))}
              </div>
            </motion.li>
          ))}
        </ul>
        <p className="mt-6 text-ink/60">*Every brief is different — scope and format are shaped around what you need.</p>
      </div>

      <div className="relative mt-20 rotate-1 bg-lime py-3">
        <Marquee items={all} speed={40} separator="✦" className="wide text-xl tracking-[-0.02em] md:text-2xl" />
      </div>
    </section>
  );
}
