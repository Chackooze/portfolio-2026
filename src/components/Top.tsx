import type { ReactNode } from "react";
import Hero from "./Hero";
import Nav from "./Nav";

/**
 * Everything up to the hero. scripts/prerender.mjs also writes this into the page as plain HTML, and the
 * app then takes over that same HTML, so both must start out identical: no window or browser checks while rendering.
 */
export default function Top({ children }: { children?: ReactNode }) {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-lime focus:px-4 focus:py-2">
        Skip to work
      </a>
      <div>
        <Nav />
        <main>
          <Hero />
          {children}
        </main>
      </div>
    </>
  );
}
