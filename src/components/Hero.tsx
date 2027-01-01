import { ArrowDownRight, Download } from "lucide-react";
import { focus } from "../data/focus";
import { site } from "../data/site";
import { scrollToId } from "../lib/scroll";
import { Badge, BgWords, Scribble, Splatter } from "./Decor";
import { Button, Marquee } from "./ui";

/** One letter of the wordmark: lands on load, hops on hover. */
const letters = (word: string, from: number) =>
  [...word].map((c, i) => (
    <span key={i} className={`letter ${c === "O" && from === 0 ? "text-lime [-webkit-text-stroke:2px_#111]" : ""}`} style={{ ["--i" as string]: from + i }}>
      {c}
    </span>
  ));

const [before, marked, after] = focus.proof.split("*");

/** Also written into the page as plain HTML (src/prerender.tsx), so its animations never hide anything. */
export default function Hero() {
  return (
    // at least one full screen under the 4rem menu bar, so the next section never peeks in on a large monitor
    <section id="top" className="relative flex flex-col overflow-hidden bg-bone md:min-h-[calc(100svh-4rem)]">
      {/* ends behind the black band, so no letter is cut off in the open */}
      <BgWords rows={2} className="!bottom-[calc(1.2vw+1.75rem)]" />
      <Splatter className="left-[-4%] top-[6%] h-72 w-72 md:h-[26rem] md:w-[26rem]" seed={7} />
      <Splatter className="bottom-[22%] right-[-6%] h-80 w-80 md:h-[30rem] md:w-[30rem]" seed={11} />

      <h1 className="sr-only">
        {site.fullName} · {focus.title}. {focus.proof.replaceAll("*", "")}
      </h1>

      {/* Full-width PORTFOLIO wordmark */}
      <div className="wrap relative flex flex-col items-center justify-center pb-6 pt-9 md:grow md:py-[clamp(1.5rem,4.5svh,3rem)]">
        <div className="relative w-full">
          <Scribble className="absolute -left-[2%] top-[-12%] h-[124%] w-[104%]" />
          <div aria-hidden className="wide relative whitespace-nowrap text-center text-[16.2vw] leading-[0.88] md:text-[min(15.5vw,clamp(10.75rem,24svh,14.25rem))]">
            {letters("PORT", 0)}
            {letters("FOLIO", 4)}
          </div>
          <Badge text="PORTFOLIO ✦ JAKARTA ✦ 2027 ✦ " className="absolute hidden md:block right-[-3%] md:top-[max(-30%,-4.2svh)] md:h-[min(9.5vw,10rem)] md:w-[min(9.5vw,10rem)]" />
        </div>
        <span aria-hidden className="script mt-5 block whitespace-nowrap pb-[0.08em] text-[10.5vw] leading-[1] md:mt-[clamp(1.25rem,4svh,2.5rem)] md:text-[min(5.2vw,clamp(4rem,9svh,5.75rem))]">
          {site.fullName}
        </span>
        <p className="label mt-3 text-center !text-[12px] text-ink/80 md:mt-4 md:!text-lg">{focus.title}</p>
        <p className="mt-4 inline-flex md:mt-5 items-center gap-2.5 rounded-full border border-ink bg-bone px-4 py-2 text-sm font-semibold">
          <span className="h-2.5 w-2.5 animate-pulse-dot rounded-full bg-lime ring-1 ring-ink" />
          {site.status}
        </p>
      </div>

      {/* Bottom row */}
      <div className="wrap relative grid gap-4 pb-8 md:gap-6 md:pb-[clamp(1.5rem,4svh,2.5rem)] md:grid-cols-12 md:items-end">
        <p className="script text-[2rem] leading-[1.02] md:col-span-5 md:text-[2.75rem]">
          {before}
          <span className="mark whitespace-nowrap px-1 text-coal">{marked}</span>
          {after}
        </p>
        <p className="max-w-md text-[15px] leading-relaxed text-ink/75 md:col-span-4">
          <span className="md:hidden">{site.introShort}</span>
          <span className="hidden md:inline">{focus.intro}</span>
        </p>
        <div className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
          <Button onClick={() => scrollToId("work")} icon={<ArrowDownRight className="h-4 w-4" />}>
            See my work
          </Button>
          <Button variant="light" href={site.cvUrl} download icon={<Download className="h-4 w-4" />}>
            Download CV
          </Button>
        </div>
      </div>

      {/* the band is tilted: the margin leaves room for its lower corner at any width */}
      <div className="relative -mx-4 mb-[1.2vw] -rotate-1 bg-ink py-2.5 text-paper md:py-3">
        <Marquee items={focus.disciplines} speed={45} className="wide text-base tracking-[-0.02em] md:text-2xl" />
      </div>
    </section>
  );
}
