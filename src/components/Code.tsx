import { motion, useReducedMotion } from "framer-motion";
import { githubUrl, repos } from "../data/repos";
import { ease } from "./ui";

export default function Code() {
  const reduced = useReducedMotion();
  return (
    <section id="code" className="layer relative bg-night py-20 text-chalk md:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="label text-chalk/50">Code / GitHub</div>
            <h2 className="wide mt-4 text-[12vw] leading-[0.9] md:text-[6.5vw] xl:text-[6rem]">
              I also <span className="script text-lime">build</span> it.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-chalk/70">
              Designs that ship as working code: web apps, payment flows, automations and mobile apps.
            </p>
          </div>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-chalk/40 px-6 py-3 font-semibold transition-colors hover:bg-lime hover:text-coal"
          >
            <GitHubIcon /> github.com/Chackooze ↗
          </a>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r, i) => (
            <motion.li
              key={r.name}
              initial={reduced ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, ease, delay: (i % 3) * 0.08 }}
            >
              <div className="group flex h-full flex-col rounded-[1.75rem] border border-chalk/15 bg-chalk/[0.04] p-6 transition-colors hover:border-lime">
                <div className="label flex items-center gap-2 text-chalk/50">
                  <GitHubIcon size={14} /> Chackooze/{r.name}
                </div>
                <h3 className="mt-5 text-2xl font-bold tracking-tight">{r.title}</h3>
                <p className="mt-2 leading-snug text-chalk/70">{r.desc}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {r.stack.map((s) => (
                    <li key={s} className="rounded-full bg-chalk/10 px-3 py-1 text-sm">{s}</li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-5 pt-6 font-semibold">
                  <a href={`${githubUrl}/${r.name}`} target="_blank" rel="noreferrer" className="text-lime hover:underline">
                    View code ↗
                  </a>
                  {r.live && (
                    <a href={r.live} target="_blank" rel="noreferrer" className="hover:underline">
                      Live site ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
