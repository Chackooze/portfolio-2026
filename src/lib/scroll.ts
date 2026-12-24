/** `offset` leaves room for the sticky header when the target has no top padding of its own. */
export function scrollToId(id: string, offset = 10) {
  // next frame: the target may still be moving because of the state change that asked for this
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = id === "top" ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
}

export const lockScroll = (locked: boolean) => {
  document.documentElement.style.overflow = locked ? "hidden" : "";
};
