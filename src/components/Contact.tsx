import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { useRef, useState } from "react";
import { site } from "../data/site";
import { useClock } from "../lib/hooks";
import { scrollToId } from "../lib/scroll";
import { Chain, Sky } from "./Decor";
import { Button, Marquee, Reveal, SectionHead, SplitLines } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useClock(site.timezone);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const chainY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [120, -120]);
  const nameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: fp } = useScroll({ target: nameRef, offset: ["start end", "end end"] });
  const nameY = useTransform(fp, [0, 1], reduced ? ["0%", "0%"] : ["60%", "8%"]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };
  const subject = encodeURIComponent("Internship / Project Inquiry");

  return (
    <section id="contact">
      <SectionHead index="05" label="Contact">
        {site.statusShort}
      </SectionHead>

      <div ref={ref}>
        <Sky className="min-h-[70vh] border-b border-ink pad py-16 md:py-24">
          <div className="absolute -right-16 top-10 w-[70vw] max-w-[760px]">
            <Chain links={12} rotate={-28} y={chainY} />
          </div>
          <div className="relative z-10">
            <div className="label inline-flex items-center gap-2 border border-ink bg-paper px-3 py-2">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime ring-1 ring-ink" />
              {site.status}
            </div>
            <SplitLines
              as="h2"
              lines={["Let's create", "something", "meaningful."]}
              className="anton mt-8 text-[17vw] uppercase md:text-[10vw]"
            />
          </div>
        </Sky>
      </div>

      <div className="grid md:grid-cols-12">
        <Reveal className="pad py-12 md:col-span-6 md:py-16">
          <p className="max-w-md text-[15px] leading-relaxed text-ink/80">
            I&apos;m looking for an <strong className="font-semibold text-ink">internship starting January 2027</strong> with a studio,
            agency, or in-house creative team — and I&apos;m always open to freelance projects.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Button variant="lime" href={`mailto:${site.email}?subject=${subject}`} icon={<ArrowUpRight className="h-4 w-4" />}>
              Start a project
            </Button>
            {site.cvUrl && (
              <Button variant="light" href={site.cvUrl} download icon={<Download className="h-4 w-4" />}>
                Download CV
              </Button>
            )}
          </div>
        </Reveal>

        <div className="border-t border-ink md:col-span-6 md:border-l md:border-t-0">
          <div className="flex items-center justify-between gap-3 border-b border-ink pad py-6">
            <div className="min-w-0">
              <div className="eyebrow">Email</div>
              <a href={`mailto:${site.email}`} className="anton mt-1 block truncate text-2xl uppercase hover:underline md:text-4xl">
                {site.email}
              </a>
            </div>
            <button
              type="button"
              onClick={copy}
              className="flex h-12 w-12 shrink-0 items-center justify-center border border-ink transition-colors hover:bg-lime"
              aria-label="Copy email address"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
            <span role="status" className="sr-only">
              {copied ? "Email copied" : ""}
            </span>
          </div>
          <ul className="grid grid-cols-2">
            {site.socials.map((s, i) => (
              <li key={s.label} className={`-mb-px border-b border-ink ${i % 2 ? "border-l" : ""} ${i === site.socials.length - 1 && i % 2 === 0 ? "col-span-2" : ""}`}>
                <a href={s.href} target="_blank" rel="noreferrer" className="group relative flex items-center justify-between overflow-hidden pad py-5">
                  <span className="absolute inset-0 translate-y-full bg-lime transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
                  <span className="anton relative text-xl uppercase transition-transform duration-500 group-hover:translate-x-1 md:text-2xl">{s.label}</span>
                  <ArrowUpRight className="relative h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-ink">
        <div className="strip h-auto py-3">
          <Marquee
            items={["Multidisciplinary designer", "Open for internship — Jan 2027", `Portfolio ${site.year}`]}
            speed={30}
            separator="·"
            className="anton text-xl uppercase md:text-3xl"
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4">
          {[
            `© ${site.year} ${site.fullName}`,
            site.title,
            `${site.location} · ${time} WIB`,
          ].map((t, i) => (
            <div key={t} className={`label flex h-11 items-center border-b border-ink pad ${i % 2 ? "border-l" : ""} ${i === 2 ? "md:border-l" : ""}`}>
              {t}
            </div>
          ))}
          <button type="button" onClick={() => scrollToId("top")} className="group label flex h-11 items-center justify-between border-b border-l border-ink bg-ink pad text-paper hover:bg-lime hover:text-ink">
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-1" />
          </button>
        </div>
        <Sky className="select-none">
          <div ref={nameRef} className="relative overflow-hidden pt-10" aria-hidden>
            <motion.div style={{ y: nameY }} className="anton text-center text-[25vw] uppercase leading-[0.8]">
              {site.name}
            </motion.div>
          </div>
        </Sky>
      </footer>
    </section>
  );
}
