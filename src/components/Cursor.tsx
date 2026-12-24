import { useEffect, useRef } from "react";
import { useFinePointer } from "../lib/hooks";

/**
 * Custom cursor: a small dot that follows the mouse 1:1. Links and
 * data-cursor elements turn it into a semi-transparent lime circle.
 * Written straight to the DOM so it never waits for React. Off on touch screens.
 */
export default function Cursor() {
  const fine = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fine) return;
    const el = ref.current!;
    const root = document.documentElement;
    const move = (e: PointerEvent) => {
      el.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
      if (el.dataset.on !== "1") {
        el.dataset.on = "1";
        root.classList.add("has-cursor"); // hide the system cursor only once ours is visible
      }
    };
    const over = (e: Event) => {
      const t = e.target as HTMLElement;
      el.dataset.mode = t.closest("[data-cursor]") ? "label" : t.closest("a,button,[role=button],input,textarea,label") ? "link" : "";
    };
    const leave = () => (el.dataset.on = "0");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      root.removeEventListener("pointerleave", leave);
    };
  }, [fine]);

  return fine ? (
    <div ref={ref} aria-hidden className="cursor">
      <span />
    </div>
  ) : null;
}
