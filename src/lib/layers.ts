/**
 * Layered sections: a `.layer` section sticks once its bottom reaches the
 * bottom of the screen; the section after it slides over it while the layer
 * shrinks a little, rounds its corners and darkens under a veil.
 */
export function initLayers(): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const layers = [...document.querySelectorAll<HTMLElement>(".layer")];
  const pairs = layers
    .map((l) => ({ l, next: l.nextElementSibling as HTMLElement | null }))
    .filter((x): x is { l: HTMLElement; next: HTMLElement } => !!x.next);

  pairs.forEach(({ l, next }) => {
    if (!l.querySelector(":scope > .veil")) {
      const v = document.createElement("div");
      v.className = "veil";
      l.appendChild(v);
    }
    next.classList.add("layer-over");
  });

  let stick: number[] = [];
  const layout = () => {
    const vh = window.innerHeight;
    stick = pairs.map(({ l }) => {
      const t = Math.min(0, vh - l.offsetHeight);
      l.style.top = `${t}px`;
      return t;
    });
    update();
  };

  const update = () => {
    const vh = window.innerHeight;
    pairs.forEach(({ l, next }, i) => {
      const span = Math.min(l.offsetHeight, vh);
      const nt = next.getBoundingClientRect().top;
      const p = Math.min(Math.max(1 - nt / span, 0), 1);
      l.style.setProperty("--p", p.toFixed(4));
      l.style.transformOrigin = `50% ${Math.round(-stick[i] + span / 2)}px`;
      l.classList.toggle("lifted", p > 0.001);
      l.classList.toggle("covered", nt <= 0);
    });
  };

  let raf = 0;
  const onScroll = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(update);
  };
  const ro = new ResizeObserver(layout);
  pairs.forEach(({ l }) => ro.observe(l));
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", layout);
  layout();

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", layout);
  };
}
