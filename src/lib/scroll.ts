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
  window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

export const lockScroll = (locked: boolean) => {
  document.documentElement.style.overflow = locked ? "hidden" : "";
};
