import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { useRef } from "react";
import { focus } from "../data/focus";
import { site } from "../data/site";
import { useClock } from "../lib/hooks";
import { scrollToId } from "../lib/scroll";
import { BgWords, Scribble, Splatter } from "./Decor";
import { Button, Marquee, ease } from "./ui";

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const time = useClock(site.timezone);
  const show = ready || !!reduced;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -80]);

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
    <section ref={ref} id="top" className="layer relative overflow-hidden bg-bone">
      <BgWords rows={3} />
      <Splatter className="left-[-4%] top-[6%] h-72 w-72 md:h-[26rem] md:w-[26rem]" seed={7} />
      <Splatter className="bottom-[22%] right-[-6%] h-80 w-80 md:h-[30rem] md:w-[30rem]" seed={11} />

      <h1 className="sr-only">
        {site.fullName} · {focus.title}. {site.headline.join(" ")}
      </h1>

      {/* Full-width PORTFOLIO wordmark */}
      <motion.div style={{ y: textY }} className="wrap relative flex min-h-[60svh] flex-col items-center justify-center py-12 md:min-h-[calc(100svh-6rem)]">
        <div className="relative w-full">
          <Scribble className="absolute -left-[2%] top-[-12%] h-[124%] w-[104%]" delay={0.9} />
          <div aria-hidden className="wide relative whitespace-nowrap text-center text-[26vw] leading-[0.88] md:text-[min(15.5vw,14rem)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" {...line(0.15)}>
                P<span className="text-lime [-webkit-text-stroke:2px_#111]">O</span>RT
                <br className="md:hidden" />
                FOLIO
              </motion.span>
            </span>
          </div>
        </div>
        <span aria-hidden className="mt-6 block overflow-hidden px-[0.1em] md:mt-10">
          <motion.span
            className="script block whitespace-nowrap pb-[0.08em] text-[9vw] leading-[1] md:text-[min(5.2vw,4.75rem)]"
            {...line(0.35)}
          >
            {site.fullName}
          </motion.span>
        </span>
        {focus.path && (
          <motion.p {...fade(0.5)} className="label mt-3 text-center !text-[13px] text-ink/80 md:mt-5 md:!text-lg">
            {focus.title}
          </motion.p>
        )}
        <motion.a
          href={site.pdfUrl}
          download
          className="label mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-paper transition-colors hover:bg-lime hover:text-coal md:mt-8"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.6 }}
        >
          <Download className="h-4 w-4" /> Download portfolio PDF
        </motion.a>
      </motion.div>

      {/* Bottom row */}
      <div className="wrap relative grid gap-8 pb-12 md:grid-cols-12 md:items-end">
        <motion.p {...fade(0.5)} className="script text-4xl leading-[1.02] md:col-span-5 md:text-5xl">
          I turn ideas into <span className="bg-lime px-1 not-italic">visual</span> experiences.
        </motion.p>
        <motion.p {...fade(0.6)} className="max-w-md text-[15px] leading-relaxed text-ink/75 md:col-span-4">
          {focus.intro}
        </motion.p>
        <motion.div {...fade(0.7)} className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
          <Button onClick={() => scrollToId("work")} icon={<ArrowDownRight className="h-4 w-4" />}>
            Explore works
          </Button>
          {site.cvUrl ? (
            <Button variant="light" href={site.cvUrl} download icon={<Download className="h-4 w-4" />}>
              Download CV
            </Button>
          ) : (
            <Button variant="light" onClick={() => scrollToId("contact")} icon={<ArrowUpRight className="h-4 w-4" />}>
              Contact me
            </Button>
          )}
        </motion.div>
        <motion.div {...fade(0.8)} className="label flex flex-wrap gap-x-6 gap-y-1 text-ink/65 md:col-span-12">
          <span>Portfolio ©{site.year}</span>
          <span>
            {site.location} · {time} WIB
          </span>
          <span>Since {site.since}</span>
        </motion.div>
      </div>

      <div className="relative -mx-4 -rotate-1 bg-ink py-3 text-paper">
        <Marquee items={focus.disciplines} speed={45} separator="✦" className="wide text-xl tracking-[-0.02em] md:text-2xl" />
      </div>
    </section>
  );
}
