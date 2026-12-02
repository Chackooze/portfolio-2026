import { motion, useScroll, useTransform, useReducedMotion, useMotionValue, useSpring, type MotionValue } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { site } from "../data/site";
import { scrollToId } from "../lib/scroll";
import { useClock, useFinePointer } from "../lib/hooks";
import { Badge, Chain, Sky } from "./Decor";
import { Button, SplitLines, Strip, ease } from "./ui";

const stickers = [
  { t: "Graphic Design", s: "Poster · Brand", x: "8%", y: "16%", r: -8, depth: 1.2, bg: "bg-paper" },
  { t: "Videography", s: "Film · Edit", x: "68%", y: "10%", r: 6, depth: 0.8, bg: "bg-lime" },
  { t: "3D", s: "Blender · Render", x: "76%", y: "52%", r: -4, depth: 1.5, bg: "bg-paper" },
  { t: "UI/UX", s: "App · AR · Web", x: "14%", y: "56%", r: 5, depth: 1, bg: "bg-ink text-paper" },
];

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const time = useClock(site.timezone);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const nameY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 160]);
  const chainY2 = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90]);

  const mx = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  useEffect(() => {
    if (!fine || reduced) return;
    const on = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 30);
      my.set((e.clientY / window.innerHeight - 0.5) * 30);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [fine, reduced, mx, my]);

  const show = ready || !!reduced;
  const fade = (d = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 14 },
    animate: show ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, ease, delay: d },
  });

  return (
    <section ref={ref} id="top" className="relative">
      {/* Headline row */}
      <div className="relative grid gap-8 overflow-hidden pad pb-10 pt-10 md:grid-cols-12 md:pb-14 md:pt-14">
        <div className="relative z-10 md:col-span-8">
          <h1 className="sr-only">
            {site.name} — {site.title}. {site.headline.join(" ")}
          </h1>
          <div aria-hidden>
            <SplitLines
              as="p"
              play={show}
              delay={0.1}
              lines={["I turn ideas into", "visual experiences."]}
              className="anton text-[12.5vw] md:text-[7.2vw]"
            />
          </div>
        </div>
        <div className="relative z-10 flex flex-col justify-between gap-6 md:col-span-4 md:pt-3">
          <motion.p {...fade(0.4)} className="max-w-sm text-sm leading-relaxed text-ink/80">
            {site.intro}
          </motion.p>
          <motion.div {...fade(0.5)} className="flex flex-wrap gap-2">
            <Button onClick={() => scrollToId("work")} icon={<ArrowDownRight className="h-4 w-4" />}>
              Explore my works
            </Button>
            <Button variant="light" onClick={() => scrollToId("contact")} icon={<ArrowUpRight className="h-4 w-4" />}>
              Let&apos;s talk
            </Button>
          </motion.div>
        </div>

      </div>

      {/* Meta row */}
      <motion.div {...fade(0.6)} className="grid grid-cols-2 border-t border-ink md:grid-cols-4">
        {[
          `Portfolio ©${site.year}`,
          site.title,
          `${site.location} · ${time} WIB`,
          `Since ${site.since} — ${site.year - site.since}+ yrs`,
        ].map((t, i) => (
          <div key={t} className={`label flex h-9 items-center pad ${i > 0 ? "md:border-l" : ""} ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} border-ink`}>
            {t}
          </div>
        ))}
      </motion.div>

      {/* Sky panel */}
      <Sky className="h-[540px] border-t border-ink sm:h-[78svh] sm:min-h-[560px] md:h-[82vh]">
        {/* floating stickers */}
        {stickers.map((s, i) => (
          <Sticker key={s.t} s={s} i={i} mx={mx} my={my} show={show} />
        ))}

        <div className="absolute bottom-[18%] left-[-6%] w-[70vw] max-w-[900px] md:bottom-[28%]">
          <Chain links={12} rotate={14} y={chainY2} />
        </div>

        <Badge
          text="OPEN FOR INTERNSHIP ✦ JANUARY 2027 ✦ "
          label={site.status}
          onClick={() => scrollToId("contact")}
          className="absolute right-5 top-[42%] z-20 h-24 w-24 md:right-10 md:top-auto md:bottom-[34%] md:h-32 md:w-32"
        />

        {/* Giant name */}
        <motion.div style={{ y: nameY }} className="absolute inset-x-0 bottom-0 select-none overflow-hidden" aria-hidden>
          <motion.div
            initial={reduced ? false : { y: "100%" }}
            animate={show ? { y: "0%" } : undefined}
            transition={{ duration: 1.3, ease, delay: 0.15 }}
            className="anton translate-y-[6%] text-center text-[25vw] uppercase leading-[0.8] text-ink md:text-[23vw]"
          >
            {site.name}
          </motion.div>
        </motion.div>
      </Sky>

      <button type="button" onClick={() => scrollToId("about")} className="block w-full">
        <Strip
          left="Scroll down"
          right={
            <span className="flex items-center gap-2">
              <span className="hidden sm:inline">{site.status}</span>
              <ArrowDown className="h-3 w-3 animate-nudge" />
            </span>
          }
        />
      </button>
    </section>
  );
}

function Sticker({ s, i, mx, my, show }: { s: (typeof stickers)[number]; i: number; mx: MotionValue<number>; my: MotionValue<number>; show: boolean }) {
  const reduced = useReducedMotion();
  const x = useTransform(mx, (v) => v * s.depth);
  const y = useTransform(my, (v) => v * s.depth);
  return (
    <motion.div className={`absolute z-10 ${i > 1 ? "hidden sm:block" : ""}`} style={{ left: s.x, top: s.y, x, y }}>
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.6, rotate: s.r * 3 }}
        animate={show ? { opacity: 1, scale: 1, rotate: s.r } : undefined}
        transition={{ duration: 1, ease, delay: 0.6 + i * 0.1 }}
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
          className={`border border-ink px-4 py-3 shadow-[6px_6px_0_#111] ${s.bg}`}
        >
          <div className="anton text-2xl uppercase md:text-3xl">{s.t}</div>
          <div className="label mt-1 opacity-70">{s.s}</div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
