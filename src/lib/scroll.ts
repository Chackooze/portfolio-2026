import Lenis from "lenis";

let lenis: Lenis | null = null;

export function initSmoothScroll(reduced: boolean) {
  if (reduced || lenis) return () => {};
  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  let raf = 0;
  const loop = (t: number) => {
    lenis?.raf(t);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}

/** Real position in the page. A stuck `.layer` section reports where it is stuck, so measure it unstuck. */
function pageTop(el: HTMLElement) {
  const { position, transform, top } = el.style;
  Object.assign(el.style, { position: "relative", transform: "none", top: "0px" });
  const y = el.getBoundingClientRect().top + window.scrollY;
  Object.assign(el.style, { position, transform, top });
  return y;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = id === "top" ? 0 : Math.max(0, pageTop(el) - 10);
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

export const lockScroll = (locked: boolean) => {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = locked ? "hidden" : "";
};
