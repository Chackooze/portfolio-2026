import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useFinePointer } from "../lib/hooks";

type Mode = "default" | "link" | "label";

/**
 * Custom cursor · a small dot that follows the mouse with a spring.
 * Elements with data-cursor="VIEW" (or any label) turn it into a
 * semi-transparent lime circle (no text). Disabled on touch screens.
 */
export default function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [mode, setMode] = useState<Mode>("default");
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!fine) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
    };
    const over = (e: Event) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setMode("label");
        return;
      }
      if (t.closest("a,button,[role=button],input,textarea,label")) setMode("link");
      else setMode("default");
    };
    const leave = () => setHidden(true);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  const size = mode === "label" ? 48 : mode === "link" ? 36 : 12;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x: reduced ? x : sx, y: reduced ? y : sy }}
    >
      <motion.div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${
          mode === "default" ? "bg-ink" : "bg-lime ring-1 ring-ink/40"
        }`}
        animate={{ width: size, height: size, opacity: hidden ? 0 : mode === "default" ? 1 : 0.5 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
      </motion.div>
    </motion.div>
  );
}
