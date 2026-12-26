import { useEffect, useState } from "react";
import { focus } from "../data/focus";
import { type Category } from "../data/projects";
import { site } from "../data/site";
import { allTools } from "../data/tools";
import { useMediaQuery } from "../lib/hooks";
import { delay, reveal } from "../lib/motion";
import { scrollToId } from "../lib/scroll";
import { BgWords, StarBurst, Tag } from "./Decor";
import { Eyebrow } from "./ui";

// Skill → which works category to show when clicked
const skillTarget: Record<string, Category> = {
  "Product Design (UI/UX)": "UI/UX Design",
  "Mobile & Web App Design": "UI/UX Design",
  "Figma Prototyping": "UI/UX Design",
  "Campaign & Key Visual Design": "Graphic Design",
  "Branding & Logo Design": "Graphic Design",
  "Event Branding": "BAZNAS RI",
  "Motion Graphics & Video Editing": "Video & Motion",
  "3D Product Rendering & Animation": "3D",
  "Character Design & Illustration": "Drawing & Illustration",
  "Web & App Development": "UI/UX Design",
};

const goToWorks = (c: Category) => {
  window.dispatchEvent(new CustomEvent("works:filter", { detail: c }));
  scrollToId("filters", 80);
};

function RotatingWord() {
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [i, setI] = useState(0);
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setI((v) => (v + 1) % focus.rotatingWords.length), 2000);
    return () => clearInterval(id);
  }, [still]);
  return (
    <span className="inline-flex overflow-hidden align-bottom">
      <span key={focus.rotatingWords[i]} className="animate-word inline-block">
        {focus.rotatingWords[i]}
      </span>
    </span>
  );
}

/** Who I am, tools and skills in one section. */
export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-bone py-12 md:py-16">
      <BgWords rows={2} />
      <div className="wrap relative">
        <Eyebrow index="01">About &amp; skills</Eyebrow>

        <div className="mt-4 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center lg:gap-10">
          <div ref={reveal} className="rv md:col-span-7 lg:col-span-4">
            <h2 aria-label="Hello!" className="wide text-[17vw] !leading-[0.9] md:text-7xl lg:text-8xl">
              <span aria-hidden>
                <span className="rv-line inline-block">Hel</span>
                <span className="script rv-line inline-block normal-case text-azure" style={delay(1, 140)}>
                  lo!
                </span>
              </span>
            </h2>
            <p className="rv-up mt-4 text-xl font-semibold tracking-tight" style={delay(2)}>
              I&apos;m {site.fullName}, {focus.aboutRole}
            </p>
            <div className="rv-up mt-3 space-y-3 text-[15px] leading-relaxed text-ink/75" style={delay(3)}>
              <p>
                <strong className="font-semibold text-ink">{focus.aboutLead}</strong> {focus.aboutText}
              </p>
              <p>At BAZNAS RI I created campaign and event visuals for a national audience, from LED stage screens to social feeds, on fixed deadlines with stakeholders reviewing every round.</p>
            </div>
          </div>

          {/* Photo on star burst */}
          <div ref={reveal} className="rv relative mx-auto flex w-full max-w-[340px] items-end justify-center md:col-span-5 lg:col-span-4">
            <div className="rv-pop absolute left-[-8%] top-[4%] w-[116%]">
              <StarBurst className="turn h-auto w-full" />
            </div>
            <img
              {...{ src: site.photo, srcSet: `${site.photoSmall} 640w, ${site.photo} 992w`, sizes: "300px" }}
              alt={`Portrait of ${site.fullName}`}
              width={992}
              height={1317}
              loading="lazy"
              decoding="async"
              style={delay(2)}
              className="rv-up relative z-10 w-[86%] [-webkit-mask-image:linear-gradient(to_bottom,#000_70%,transparent_98%)] [mask-image:linear-gradient(to_bottom,#000_70%,transparent_98%)]"
            />
            <div className="rv-pop absolute bottom-[12%] right-0 z-20" style={delay(8)}>
              <Tag rotate={-4} color="bg-lime" className="text-coal">
                I make <RotatingWord />
              </Tag>
            </div>
          </div>

          <div ref={reveal} className="rv md:col-span-12 lg:col-span-4">
            <h3 className="text-lg font-bold">Tools</h3>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {allTools.map((t, i) => (
                <li key={t.key} title={t.name} className="rv-pop" style={delay(i, 40)}>
                  <img src={t.icon} alt={t.name} width={96} height={96} loading="lazy" className="h-11 w-11 object-contain transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-6" />
                </li>
              ))}
            </ul>
            <h3 className="mt-6 text-lg font-bold">Skills</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {focus.disciplines.map((d, i) => (
                <li key={d} className="rv-up" style={delay(5 + i, 50)}>
                  <button
                    type="button"
                    onClick={() => goToWorks(skillTarget[d] ?? "Graphic Design")}
                    className="rounded-full bg-sky px-3.5 py-2 text-left text-sm font-medium transition-colors hover:bg-lime hover:text-coal"
                    aria-label={`${d} · see related works`}
                  >
                    {d}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
