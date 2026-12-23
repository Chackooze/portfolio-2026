import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { useRef, useState } from "react";
import { focus } from "../data/focus";
import { site } from "../data/site";
import { useClock } from "../lib/hooks";
import { scrollToId } from "../lib/scroll";
import { BgWords, Splatter } from "./Decor";
import { Button, Eyebrow, Marquee, Reveal, ease } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useClock(site.timezone);
  const reduced = useReducedMotion();
  const nameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: nameRef, offset: ["start end", "end end"] });
  const nameY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["35%", "0%"]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };
  const subject = encodeURIComponent(`Internship opportunity for ${site.fullName}`);
  const handle = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <section id="contact" className="relative overflow-hidden bg-bone pt-20 md:pt-28">
      <BgWords rows={4} />
      <Splatter className="-right-20 bottom-40 h-[28rem] w-[28rem] md:h-[40rem] md:w-[40rem]" seed={61} density={40} />

      <div className="wrap relative">
        <Eyebrow index="06">Contact</Eyebrow>

        <h2 className="mt-8" aria-label="Contact and connect">
          <motion.span
            aria-hidden
            className="wide block text-[12.5vw] md:text-[9vw] xl:text-[8.6rem]"
            initial={reduced ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
          >
            Contact
          </motion.span>
          <span aria-hidden className="mt-2 flex items-center gap-3 md:gap-5">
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
              connect
            </motion.span>
          </span>
        </h2>

        <Reveal className="mt-10 max-w-2xl text-2xl leading-snug text-ink/80 md:text-3xl">
          Hiring a design intern for 2027?
          <br />
          I&apos;m free from January and happy to talk about the role.
        </Reveal>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="label inline-flex items-center gap-2 rounded-full border border-ink px-3 py-1.5">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime ring-1 ring-ink" />
            {site.status}
          </span>
        </div>

        {/* Rows */}
        <ul className="mt-14 max-w-4xl">
          <li className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-ink py-5 md:grid-cols-[220px_1fr_auto] md:py-6">
            <span className="col-span-2 text-sm uppercase tracking-wide text-ink/65 md:col-span-1 md:text-2xl md:text-ink/70">Email</span>
            <a href={`mailto:${site.email}`} className="min-w-0 text-[15px] [overflow-wrap:anywhere] min-[390px]:text-base sm:text-xl font-semibold tracking-tight hover:underline md:text-2xl lg:text-4xl">
              {site.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-ink transition-colors hover:bg-lime"
              aria-label="Copy email address"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
            <span role="status" className="sr-only">
              {copied ? "Email copied" : ""}
            </span>
          </li>
          {site.socials.map((s) => (
            <li key={s.label} className="border-b border-ink">
              <a href={s.href} target="_blank" rel="noreferrer" className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-5 md:grid-cols-[220px_1fr_auto] md:py-6">
                <span className="col-span-2 text-sm uppercase tracking-wide text-ink/65 md:col-span-1 md:text-2xl md:text-ink/70">{s.label}</span>
                <span className="min-w-0 text-[15px] [overflow-wrap:anywhere] min-[390px]:text-base sm:text-xl font-semibold tracking-tight underline decoration-1 underline-offset-[6px] transition-transform duration-500 group-hover:translate-x-2 group-hover:decoration-lime group-hover:decoration-4 md:text-2xl lg:text-4xl">
                  {handle(s.href)}
                </span>
                <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button variant="dark" href={`mailto:${site.email}?subject=${subject}`} icon={<ArrowUpRight className="h-4 w-4" />}>
            Email me about a role
          </Button>
          {site.cvUrl && (
            <Button variant="light" href={site.cvUrl} download icon={<Download className="h-4 w-4" />}>
              Download CV
            </Button>
          )}
          <Button variant="light" href={site.pdfUrl} download icon={<Download className="h-4 w-4" />}>
            Portfolio PDF
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative mt-24 md:mt-32">
        <div className="-rotate-1 bg-lime py-3">
          <Marquee
            items={[site.fullName, focus.title, `Portfolio ${site.year}`]}
            speed={30}
            separator="✦"
            className="wide text-xl tracking-[-0.02em] md:text-3xl"
          />
        </div>
        <div className="bg-night text-chalk">
          <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6">
            <span className="label">
              © {site.year} {site.fullName}
            </span>
            <span className="label text-chalk/60">
              {site.location} · {time} WIB
            </span>
            <button type="button" onClick={() => scrollToId("top")} className="group label flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-ink">
              Back to top
              <ArrowUp className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-1" />
            </button>
          </div>
          <div ref={nameRef} className="select-none overflow-hidden" aria-hidden>
            <motion.div style={{ y: nameY }} className="wide pb-10 pt-2 text-center text-[8.4vw] leading-[0.9] text-chalk md:pb-16">
              <span className="block">Fabian Ahmad</span>
              <span className="block">
                Revindra<span className="text-lime">.</span>
              </span>
            </motion.div>
          </div>
        </div>
      </footer>
    </section>
  );
}
