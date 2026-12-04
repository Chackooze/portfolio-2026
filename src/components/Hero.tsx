import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { disciplines, site } from "../data/site";
import { useClock, useFinePointer } from "../lib/hooks";
import { scrollToId } from "../lib/scroll";
import { BgWords, Scribble, Splatter, Stamp, StarBurst } from "./Decor";
import { Button, Marquee, ease } from "./ui";

/* Card that tilts in 3D toward the cursor */
function TiltCard({ children, className = "", rotate = 0, delay = 0, show }: { children: ReactNode; className?: string; rotate?: number; delay?: number; show: boolean }) {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const on = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine || reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  const off = () => {
    rx.set(0);
    ry.set(0);
  };
  return (
    <motion.div
      className={className}
      style={{ perspective: 900 }}
      initial={reduced ? false : { opacity: 0, y: -120, rotate: rotate - 14 }}
      animate={show ? { opacity: 1, y: 0, rotate } : undefined}
      transition={{ type: "spring", stiffness: 70, damping: 13, delay }}
    >
      <motion.div onPointerMove={on} onPointerLeave={off} style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

const Stars = () => (
  <div aria-hidden className="overflow-hidden whitespace-nowrap text-[11px] leading-none tracking-[0.5em] text-ink">
    {"★".repeat(60)}
  </div>
);

function IdCard() {
  return (
    <div className="relative rounded-2xl bg-[#FBFAF4] p-3 shadow-[0_30px_60px_-20px_rgba(17,17,17,0.35)] ring-1 ring-ink/10 sm:p-4">
      <Stars />
      <div className="flex items-center justify-between px-1 pb-2 pt-3 font-mono text-[10px] uppercase tracking-wider sm:text-[11px]">
        <span>Designer identification</span>
        <span>№ {site.year}-01</span>
      </div>
      <div className="flex gap-3 border-t border-ink/30 pt-3 sm:gap-4">
        <div aria-hidden className="hidden w-4 flex-col gap-[3px] self-end pb-2 sm:flex">
          {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2].map((h, i) => (
            <span key={i} className="block w-full bg-ink" style={{ height: h }} />
          ))}
        </div>
        <div className="relative aspect-[4/5] w-[36%] shrink-0 overflow-hidden rounded-md bg-sky">
          {site.photo && <img src={site.photo} alt={`Portrait of ${site.fullName}`} className="absolute inset-x-0 top-[6%] h-[110%] w-full object-cover object-top" />}
          <StarBurst className="absolute -left-4 -top-4 h-12 w-12" color="#7CC3EE" spin={false} />
        </div>
        <dl className="min-w-0 flex-1 space-y-2 font-mono text-[10px] sm:text-xs">
          {[
            ["Name", site.fullName],
            ["Role", site.title],
            ["Based in", site.location],
            ["Issued", String(site.year)],
          ].map(([k, v]) => (
            <div key={k} className="border-b border-dashed border-ink/30 pb-1">
              <dt className="text-[8px] uppercase tracking-wider text-ink/50 sm:text-[9px]">{k}</dt>
              <dd className="text-[11px] font-medium leading-snug sm:text-[13px]">{v}</dd>
            </div>
          ))}
          <div>
            <dt className="text-[8px] uppercase tracking-wider text-ink/50 sm:text-[9px]">Signature</dt>
            <dd className="script -mt-1 text-2xl sm:text-3xl">Revindra</dd>
          </div>
        </dl>
      </div>
      <div className="mt-2 flex justify-between px-1 pb-2 font-mono text-[9px] uppercase tracking-wider text-ink/60">
        <span>Explore ✦ Sketch ✦ Build ✦ Ship</span>
      </div>
      <Stars />
      <Stamp text="PORTFOLIO ✦ 2027 ✦ PORTFOLIO ✦ 2027 ✦ " className="absolute -right-4 top-1/3 h-24 w-24 -rotate-12 sm:h-28 sm:w-28">
        <span className="font-wide text-xs font-black">2027</span>
      </Stamp>
    </div>
  );
}

function StickerCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#FBFAF4] p-3 shadow-[0_30px_60px_-20px_rgba(17,17,17,0.35)] ring-1 ring-ink/10 sm:p-4">
      <Stars />
      <div className="relative grid grid-cols-2 gap-3 pb-4 pt-10">
        <div className="wide text-[7vw] leading-[0.85] text-skyd sm:text-[2.6rem] md:text-[2.4vw]">
          Ideas
          <br />
          into
          <br />
          visuals
        </div>
        <div className="flex flex-col items-end gap-1.5">
          {["Product Designer", "UI/UX Designer", "Graphic Designer", "Motion Designer", "Video Editor", "3D Artist", "Event Branding"].map((t, i) => (
            <span key={t} className="whitespace-nowrap bg-ink px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-paper sm:text-xs" style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }}>
              {t}
            </span>
          ))}
        </div>
        <Stamp text="SINCE 2020 ✦ JAKARTA ✦ ID ✦ " className="absolute bottom-0 left-[38%] h-20 w-20 rotate-12" color="#111111">
          <StarBurst className="h-7 w-7" color="#D7F55A" spin={false} />
        </Stamp>
      </div>
      <Stars />
    </div>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const time = useClock(site.timezone);
  const show = ready || !!reduced;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -80]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 60]);

  const fade = (d = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    animate: show ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, ease, delay: d },
  });
  const line = (d: number) => ({
    initial: reduced ? false : { y: "110%" },
    animate: show ? { y: "0%" } : undefined,
    transition: { duration: 1.1, ease, delay: d },
  });

  return (
    <section ref={ref} id="top" className="relative overflow-hidden">
      <BgWords rows={3} />
      <Splatter className="left-[-4%] top-[6%] h-72 w-72 md:h-[26rem] md:w-[26rem]" seed={7} />
      <Splatter className="bottom-[22%] right-[-6%] h-80 w-80 md:h-[30rem] md:w-[30rem]" seed={11} />

      <h1 className="sr-only">
        {site.fullName} · {site.title}. {site.headline.join(" ")}
      </h1>

      <div className="wrap relative grid items-center gap-10 pb-10 pt-8 md:min-h-[calc(100svh-6rem)] md:grid-cols-12 md:pt-4">
        {/* Cards */}
        <motion.div style={{ y: cardsY }} className="relative order-2 mx-auto w-full min-w-0 max-w-[520px] md:order-1 md:col-span-5 md:max-w-none">
          <TiltCard show={show} rotate={-3} delay={0.25} className="relative z-10 w-[92%]">
            <IdCard />
          </TiltCard>
          <TiltCard show={show} rotate={4} delay={0.45} className="relative -mt-8 ml-auto w-[78%]">
            <StickerCard />
          </TiltCard>
        </motion.div>

        {/* PORTFOLIO */}
        <motion.div style={{ y: textY }} className="relative order-1 min-w-0 md:order-2 md:col-span-7">
          <Scribble className="absolute -left-[6%] top-[4%] h-[95%] w-[112%]" delay={0.9} />
          <div aria-hidden className="wide relative text-[21vw] md:text-[11.5vw] xl:text-[10.6rem]">
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block" {...line(0.15)}>
                P<span className="text-lime [-webkit-text-stroke:2px_#111]">O</span>RT
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.04em] md:pl-[0.6em]">
              <motion.span className="block" {...line(0.25)}>
                FOLIO
              </motion.span>
            </span>
          </div>
          <motion.div {...fade(0.7)} className="relative mt-6 flex items-center gap-3 md:pl-[0.6em]">
            <span className="label inline-flex items-center gap-2 rounded-full border border-ink bg-bone px-3 py-1.5">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime ring-1 ring-ink" />
              {site.status}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom row */}
      <div className="wrap relative grid gap-8 pb-12 md:grid-cols-12 md:items-end">
        <motion.p {...fade(0.5)} className="script text-4xl leading-[1.02] md:col-span-5 md:text-5xl">
          I turn ideas into <span className="bg-lime px-1 not-italic">visual</span> experiences.
        </motion.p>
        <motion.p {...fade(0.6)} className="max-w-md text-[15px] leading-relaxed text-ink/75 md:col-span-4">
          {site.intro}
        </motion.p>
        <motion.div {...fade(0.7)} className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
          <Button onClick={() => scrollToId("work")} icon={<ArrowDownRight className="h-4 w-4" />}>
            Explore works
          </Button>
          <Button variant="light" onClick={() => scrollToId("contact")} icon={<ArrowUpRight className="h-4 w-4" />}>
            Let&apos;s talk
          </Button>
        </motion.div>
        <motion.div {...fade(0.8)} className="label flex flex-wrap gap-x-6 gap-y-1 text-ink/55 md:col-span-12">
          <span>Portfolio ©{site.year}</span>
          <span>
            {site.location} · {time} WIB
          </span>
          <span>Since {site.since}</span>
        </motion.div>
      </div>

      <div className="relative -mx-4 -rotate-1 bg-ink py-3 text-paper">
        <Marquee items={disciplines} speed={45} separator="✦" className="wide text-xl tracking-[-0.02em] md:text-2xl" />
      </div>
    </section>
  );
}
