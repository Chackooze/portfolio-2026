import { delay, reveal } from "../lib/motion";
import { githubUrl, repos } from "../data/repos";

export default function Code() {
  return (
    <section id="code" className="relative bg-night py-12 text-chalk md:py-16">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <h2 ref={reveal} className="rv wide text-[11vw] !leading-[0.95] md:text-6xl">
            <span className="rv-line inline-block">
              I also <span className="script normal-case text-lime">build</span> it.
            </span>
          </h2>
          <a href={githubUrl} target="_blank" rel="noreferrer" className="rounded-full border border-chalk/40 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-lime hover:text-coal">
            github.com/Chackooze ↗
          </a>
        </div>
        <ul ref={reveal} className="rv mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r, i) => (
            <li key={r.name} style={delay(i)} className="rv-up flex flex-col rounded-2xl border border-chalk/15 bg-chalk/[0.04] p-4 transition-colors hover:border-lime">
              <h3 className="text-lg font-bold tracking-tight">{r.title}</h3>
              <p className="mt-1 text-sm leading-snug text-chalk/70">{r.desc}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-3 text-sm">
                <span className="text-chalk/70">{r.stack.join(" · ")}</span>
                <span className="flex gap-4 font-semibold">
                  {r.live && (
                    <a href={r.live} target="_blank" rel="noreferrer" className="hover:underline" aria-label={`${r.title}: live site`}>
                      Live ↗
                    </a>
                  )}
                  <a href={`${githubUrl}/${r.name}`} target="_blank" rel="noreferrer" className="text-lime hover:underline" aria-label={`${r.title}: view code`}>
                    Code ↗
                  </a>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
