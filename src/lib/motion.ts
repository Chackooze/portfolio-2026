/**
 * Scroll animations without a library: one IntersectionObserver marks a block with `data-in` when it comes
 * into view, and the CSS classes rv-up, rv-pop, rv-line and rv-wipe inside it play once (src/index.css).
 * Usage: <div ref={reveal} className="rv"><p className="rv-up" style={delay(1)}>…</p></div>
 * Do not put one "rv" block inside another. Visitors who turned animations off see everything at once.
 */
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Numbers marked with data-count run up to their value: "91", "140+", "20/20". */
function countUp(el: HTMLElement) {
  const text = el.firstChild as Text | null;
  const full = text?.data ?? "";
  const end = parseInt(full, 10);
  if (!text || !end || still()) return;
  const t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, Math.max(0, (t - t0) / 1100));
    text.data = k < 1 ? full.replace(/^\d+/, String(Math.round(end * (1 - (1 - k) ** 3)))) : full;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const seen =
  typeof IntersectionObserver === "undefined"
    ? null
    : new IntersectionObserver(
        (list) => {
          for (const e of list) {
            // a block above the screen (after a jump) is shown too, so nothing is ever left hidden
            if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
            const el = e.target as HTMLElement;
            seen!.unobserve(el);
            el.dataset.in = "";
            el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );

/** Use as `ref` on the element that has the "rv" class. */
export const reveal = (el: HTMLElement | null) => {
  if (el && !("in" in el.dataset)) seen?.observe(el);
};

/** Start the nth item a little later than the one before it. */
export const delay = (n: number, step = 70) => ({ "--d": `${n * step}ms` }) as Record<string, string>;
