import { motion, useReducedMotion } from "framer-motion";
import { toolGroups } from "../data/experience";
import { Marquee, SectionHead, SplitLines } from "./ui";

/** Tools shown as a bordered spec grid — no percentage bars. */
export default function Skills() {
  const reduced = useReducedMotion();
  const all = toolGroups.flatMap((g) => g.tools);
  return (
    <section id="skills" className="border-t border-ink">
      <SectionHead index="04" label="Skills & tools">
        {all.length} tools
      </SectionHead>

      <div className="grid gap-6 pad py-12 md:grid-cols-12 md:items-end md:py-16">
        <SplitLines lines={["The toolkit."]} className="anton text-[15vw] md:col-span-8 md:text-[7vw]" />
        <p className="max-w-xs text-sm leading-relaxed text-ink/75 md:col-span-4 md:justify-self-end">
          The tools I use day to day, grouped by the kind of work they support.
        </p>
      </div>

      <ul className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-5">
        {toolGroups.map((g, i) => (
          <motion.li
            key={g.group}
            initial={reduced ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            tabIndex={0}
            className="group relative -mb-px -mr-px flex min-h-[340px] flex-col overflow-hidden border-b border-r border-ink outline-none"
          >
            <span className="absolute inset-0 translate-y-full bg-lime transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0 group-focus:translate-y-0" />
            <div className="relative flex h-10 items-center justify-between border-b border-ink px-5">
              <span className="label">0{i + 1}</span>
              <span className="label text-mute group-hover:text-ink">{g.tools.length} tools</span>
            </div>
            <div className="relative flex flex-1 flex-col p-5">
              <h3 className="anton text-4xl uppercase transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1">{g.group}</h3>
              <p className="mt-2 text-[13px] text-ink/60">{g.use}</p>
              <ul className="mt-auto pt-8">
                {g.tools.map((t, k) => (
                  <li
                    key={t}
                    className="flex items-center justify-between border-t border-ink/20 py-2 text-[15px] font-semibold transition-transform duration-500 group-hover:translate-x-1"
                    style={{ transitionDelay: `${k * 40}ms` }}
                  >
                    {t}
                    <span className="h-1.5 w-1.5 bg-ink opacity-0 transition-opacity group-hover:opacity-100" />
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ul>

      <div className="border-b border-ink bg-ink py-3 text-paper">
        <Marquee items={all} speed={40} separator="✦" className="anton text-2xl uppercase md:text-3xl" />
      </div>
    </section>
  );
}
