import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { tools, type Tool } from "../data/tools";
import { toolGroups } from "../data/experience";
import { BgWords, Splatter, StarBurst } from "./Decor";
import { Eyebrow, Marquee, ease } from "./ui";

const services = [
  {
    title: "Campaign & Brand Design",
    desc: "Key visuals, ad and social variants, event materials and brand identities, built to guidelines and adapted to every format and channel.",
    apps: [tools.photoshop, tools.illustrator, tools.figma, tools.canva],
    rows: [
      ["Tools", "Ps · Ai · Figma · Canva"],
      ["Output", "Print & digital"],
    ],
  },
  {
    title: "Product Design (UI/UX)",
    desc: "Mobile and web apps from user flow and wireframe to high-fidelity Figma prototype, with consistent components and screens developers can build from.",
    apps: [tools.figma, tools.vscode],
    rows: [
      ["Tools", "Figma · VS Code"],
      ["Output", "Wireframes · Prototypes"],
    ],
  },
  {
    title: "3D & Illustration",
    desc: "Product renders and 3D animation for launches and ads, plus interiors and original characters that make an idea feel real.",
    apps: [tools.blender, tools.unity, tools.clipstudio],
    rows: [
      ["Tools", "Blender · Unity · Clip Studio"],
      ["Output", "Renders · Characters"],
    ],
  },
  {
    title: "Video & Motion",
    desc: "Motion graphics, promo and social videos and short films, paced for feeds, apps and big screens alike.",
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
    <section id="services" className="layer relative overflow-hidden bg-bone pt-20 md:pt-28">
      <BgWords rows={3} />
      <StarBurst className="absolute -left-24 top-10 h-80 w-80 opacity-70" color="rgb(var(--sky))" />
      <StarBurst className="absolute -right-24 top-1/3 h-96 w-96 opacity-70" color="rgb(var(--sky))" />
      <Splatter className="left-[8%] top-[18%] h-60 w-60" seed={51} density={16} />

      <div className="wrap relative">
        <Eyebrow index="03">Services</Eyebrow>
        <h2 className="mt-8 text-center" aria-label="Services and tools">
          <motion.span
            aria-hidden
            className="wide block text-[12.5vw] md:text-[9vw] xl:text-[8.6rem]"
            initial={reduced ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
          >
            Services
          </motion.span>
          <span aria-hidden className="mt-2 flex items-center justify-center gap-3 md:gap-5">
            <motion.span
              className="script inline-flex h-[0.95em] items-center rounded-[50%] bg-lime px-[0.45em] text-[10vw] leading-none ring-1 ring-ink md:text-[7vw] xl:text-[6.6rem]"
              initial={reduced ? false : { scale: 0, rotate: -30 }}
              whileInView={{ scale: 1, rotate: -6 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 140, damping: 12, delay: 0.3 }}
            >
              &amp;
            </motion.span>
            <motion.span
              className="wide text-[11vw] md:text-[9vw] xl:text-[8.6rem]"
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
                className="relative h-full"
              >
                <div
                  role="group"
                  aria-label={`${s.title}: apps I use`}
                  tabIndex={0}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
                  onClick={() => setOpen(isOpen ? null : i)}
                  onFocus={() => setOpen(i)}
                  onBlur={() => setOpen(null)}
                  className="group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-[2rem] bg-sky p-6 text-left outline-none md:p-7"
                >
                  <span
                    className={`absolute inset-0 rounded-[2rem] bg-lime transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                      isOpen ? "translate-y-0" : "translate-y-full group-hover:translate-y-0"
                    }`}
                  />
                  <div className={`relative flex flex-1 flex-col ${isOpen ? "on-lime" : ""}`}>
                  <span className="relative text-xl">0{i + 1} /</span>
                  <h3 className="relative mt-10 text-3xl font-bold tracking-tight">{s.title}</h3>
                  <p className="relative mt-3 text-lg leading-snug text-ink/75">{s.desc}</p>
                  <div className="min-h-6 flex-1" />
                  <div className="relative border-t border-current pt-5">
                    {s.rows.map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-3 py-1.5">
                        <span className="text-ink/70">{k}</span>
                        <span className="text-right font-bold">{v}</span>
                      </div>
                    ))}
                    <div className="label mt-2 text-ink/65 [@media(hover:hover)]:hidden">{isOpen ? "Tap to close" : "Tap to see the apps ↑"}</div>
                  </div>
                  </div>

                  <AnimatePresence>{isOpen && <AppsPopup id={`svc-${i}`} apps={s.apps} reduced={!!reduced} />}</AnimatePresence>
                </div>
              </motion.li>
            );
          })}
        </ul>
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
      className="absolute inset-x-3 bottom-3 z-10 rounded-[1.5rem] bg-coal p-4 text-chalk shadow-[0_20px_40px_-10px_rgba(17,17,17,0.5)]"
      initial={reduced ? { opacity: 0 } : { y: "110%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={reduced ? { opacity: 0 } : { y: "110%", opacity: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <div className="label mb-3 text-chalk/70">Apps I use</div>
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
            <span className="text-[10px] leading-tight text-chalk/80">{a.name}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
