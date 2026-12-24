import { useCallback, useEffect, useLayoutEffect, useState } from "react";

export type Theme = "light" | "dark";

const KEY = "theme";
const current = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");

function apply(t: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", t === "dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? "#0D0D0C" : "#F4F5F1");
}

/** Light/dark theme, remembered per browser; defaults to the OS setting. */
export function useTheme() {
  // the ready-made HTML has the light-mode button; the real theme is read as soon as the app takes over
  const [theme, setTheme] = useState<Theme>("light");
  useLayoutEffect(() => setTheme(current()), []);

  // follow the OS until the visitor picks a theme themselves
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(KEY);
      } catch {
        /* storage blocked */
      }
      if (!saved) {
        const t: Theme = mq.matches ? "dark" : "light";
        apply(t);
        setTheme(t);
      }
    };
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const toggle = useCallback((origin?: { x: number; y: number }) => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    const run = () => {
      apply(next);
      setTheme(next);
    };
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage blocked */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || reduce) return run();

    // circular reveal from the toggle button
    const x = origin?.x ?? window.innerWidth - 60;
    const y = origin?.y ?? 40;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    doc.startViewTransition(run).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }, []);

  return { theme, toggle };
}
