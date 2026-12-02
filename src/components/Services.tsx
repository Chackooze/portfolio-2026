import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { tools, type Tool } from "../data/tools";
import { toolGroups } from "../data/experience";
import { BgWords, Splatter, StarBurst } from "./Decor";
import { Eyebrow, Marquee, ease } from "./ui";

const services = [
  {
    title: "Graphic Design",
    desc: "Campaign key visuals, brand identities, posters, event materials and social content that stay on-brand in every format.",
    apps: [tools.photoshop, tools.illustrator, tools.figma, tools.canva],
    rows: [
      ["Tools", "Ps · Ai · Figma · Canva"],
      ["Output", "Print & digital"],
    ],
  },
  {
    title: "UI/UX Design",
    desc: "App and web interfaces from user flow to clickable prototype — clear, consistent and ready for developers.",
    apps: [tools.figma],
    rows: [
      ["Tools", "Figma"],
      ["Output", "Wireframes · Prototypes"],
    ],
  },
  {
    title: "3D & Illustration",
    desc: "Product renders, interiors, 3D animation and original characters that make an idea feel real.",
    apps: [tools.blender, tools.clipstudio],
    rows: [
      ["Tools", "Blender · Clip Studio"],
      ["Output", "Renders · Characters"],
    ],
  },
  {
    title: "Video & Motion",
    desc: "Cinematic edits, short films and promo videos — paced for social feeds and big screens alike.",
    apps: [tools.premiere, tools.aftereffects, tools.davinci],
    rows: [
      ["Tools", "Pr · Ae · DaVinci"],
      ["Output", "Edits · Motion"],
    ],
  },
];

export default function Services() {
  const reduced = useReducedMotion();
  const all = toolGroups.flatMap((g) => g.tools);
  const [open, setOpen] = useState<number | null>(null);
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
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={s.title}
                initial={reduced ? false : { opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, ease, delay: i * 0.08 }}
                whileHover={reduced ? undefined : { y: -8 }}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`svc-${i}`}
                  data-cursor={isOpen ? "CLOSE" : "TOOLS"}
                  className="group relative flex min-h-[380px] w-full flex-col overflow-hidden rounded-[2rem] bg-sky p-6 text-left md:p-7"
                >
                  <span
                    className={`absolute inset-0 rounded-[2rem] bg-lime transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                      isOpen ? "translate-y-0" : "translate-y-full group-hover:translate-y-0"
                    }`}
                  />
                  <span className="relative flex items-center justify-between text-xl">
                    0{i + 1} /
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-ink"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </span>
                  <h3 className="relative mt-10 text-3xl font-bold tracking-tight">{s.title}</h3>
                  <p className="relative mt-3 text-lg leading-snug text-ink/75">{s.desc}</p>
                  <div className="relative mt-auto border-t border-ink pt-5">
                    {s.rows.map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-3 py-1.5">
                        <span className="text-ink/70">{k}</span>
                        <span className="text-right font-bold">{v}</span>
                      </div>
                    ))}
                    <div className="label mt-2 text-ink/50">{isOpen ? "Tap to close" : "Tap to see the apps ↑"}</div>
                  </div>

                  <AnimatePresence>{isOpen && <AppsPopup id={`svc-${i}`} apps={s.apps} reduced={!!reduced} />}</AnimatePresence>
                </button>
              </motion.li>
            );
          })}
        </ul>
        <p className="mt-6 text-ink/60">*Need one person who can move between disciplines in the same project? That&apos;s exactly where I&apos;m most useful.</p>
      </div>

      <div className="relative mt-20 rotate-1 bg-lime py-3">
        <Marquee items={all} speed={40} separator="✦" className="wide text-xl tracking-[-0.02em] md:text-2xl" />
      </div>
    </section>
  );
}

/* App icons that pop up from the bottom of a service card */
function AppsPopup({ apps, id, reduced }: { apps: Tool[]; id: string; reduced: boolean }) {
  return (
    <motion.div
      id={id}
      className="absolute inset-x-3 bottom-3 z-10 rounded-[1.5rem] bg-ink p-4 text-paper shadow-[0_20px_40px_-10px_rgba(17,17,17,0.5)]"
      initial={reduced ? { opacity: 0 } : { y: "110%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={reduced ? { opacity: 0 } : { y: "110%", opacity: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <div className="label mb-3 text-paper/60">Apps I use</div>
      <ul className="flex flex-wrap gap-2.5">
        {apps.map((a, k) => (
          <motion.li
            key={a.key}
            className="flex w-[58px] flex-col items-center gap-1.5 text-center"
            initial={reduced ? false : { y: 40, scale: 0.4, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 380, damping: 16, delay: 0.12 + k * 0.07 }}
          >
            <img src={a.icon} alt="" className="h-12 w-12 object-contain" />
            <span className="text-[10px] leading-tight text-paper/80">{a.name}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
