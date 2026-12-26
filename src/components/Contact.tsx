import { ArrowUp, ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { useState } from "react";
import { site } from "../data/site";
import { useClock } from "../lib/hooks";
import { delay, reveal } from "../lib/motion";
import { scrollToId } from "../lib/scroll";
import { Splatter } from "./Decor";
import { Button, Eyebrow, Title } from "./ui";

const handle = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useClock(site.timezone);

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
  // phones: the four profiles as names in two columns, the full addresses from md
  const row = "group flex min-h-[3rem] md:min-h-[3.5rem] items-center gap-4 border-b border-ink/25 py-2";
  const name = "w-20 shrink-0 text-sm text-ink/65 md:w-28";
  const value = "min-w-0 flex-1 text-[15px] font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-lg md:text-xl";

  return (
    <section id="contact" className="relative overflow-hidden bg-bone pt-9 md:pt-16">
      <Splatter className="-right-20 -top-10 h-96 w-96" seed={61} />
      <div className="wrap relative grid grid-cols-1 gap-5 pb-8 md:gap-8 md:pb-16 lg:grid-cols-2 lg:gap-14">
        <div>
          <Eyebrow index="06">Contact</Eyebrow>
          <Title script="collaborate">Let&apos;s</Title>
          <p className="mt-3 max-w-md text-base leading-snug md:mt-5 text-ink/80 md:text-xl">Hiring a design intern for 2027? I&apos;m free full-time from January, for 6 months or more, on-site or hybrid.</p>
          <div className="mt-4 flex flex-wrap gap-2 md:mt-6 md:gap-2.5">
            <Button href={`mailto:${site.email}?subject=${subject}`} icon={<ArrowUpRight className="h-4 w-4" />}>
              Email me about a role
            </Button>
            <Button variant="light" href={site.cvUrl} download icon={<Download className="h-4 w-4" />}>
              Download CV
            </Button>
            <Button variant="light" href={site.pdfUrl} download icon={<Download className="h-4 w-4" />}>
              Portfolio PDF
            </Button>
          </div>
        </div>

        <ul ref={reveal} className="rv grid grid-cols-2 gap-x-5 self-end border-t border-ink md:block">
          <li className={`rv-up col-span-2 ${row}`}>
            <span className={`${name} max-md:hidden`}>Email</span>
            <a href={`mailto:${site.email}`} className={`${value} hover:underline`}>
              {site.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1 ring-ink transition-colors hover:bg-lime"
              aria-label="Copy email address"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
            <span role="status" className="sr-only">
              {copied ? "Email copied" : ""}
            </span>
          </li>
          {site.socials.map((s, i) => (
            <li key={s.label} className="rv-up" style={delay(i + 1)}>
              <a href={s.href} target="_blank" rel="noreferrer" className={row}>
                <span className="flex-1 text-[15px] font-semibold md:hidden">{s.label}</span>
                <span className={`${name} max-md:hidden`}>{s.label}</span>
                <span className={`${value} max-md:hidden group-hover:underline`}>{handle(s.href)}</span>
                <ArrowUpRight className="h-4 w-4 md:mr-2.5 md:h-5 md:w-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className="relative bg-night text-chalk">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
          <span className="label">
            © {site.year} {site.fullName}
          </span>
          <span className="label text-chalk/60 max-md:hidden">
            {site.location} · {time} WIB
          </span>
          <button type="button" onClick={() => scrollToId("top")} className="group label flex items-center gap-2 rounded-full bg-lime p-3 text-coal md:px-4 md:py-2">
            <span className="max-md:sr-only">Back to top</span>
            <ArrowUp className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-1" />
          </button>
        </div>
      </footer>
    </section>
  );
}
