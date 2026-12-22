import { motion, useMotionValue, useSpring, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { useRef, type ReactNode, type PointerEvent } from "react";
import { useFinePointer } from "../lib/hooks";

export const ease = [0.22, 1, 0.36, 1] as const;

/* ─── Magnetic: element follows the cursor slightly ─── */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.3 });
  const active = fine && !reduced;
  const onMove = (e: PointerEvent) => {
    if (!active || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ x, y }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

/* ─── Button: square-edged, a fill wipes up on hover ─── */
export function Button({
  children,
  href,
  onClick,
  variant = "dark",
  icon,
  magnetic = true,
  className = "",
  ...rest
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "dark" | "light" | "lime";
  icon?: ReactNode;
  magnetic?: boolean;
  className?: string;
} & Record<string, unknown>) {
  const base = `group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-ink px-7 py-4 text-base font-semibold transition-colors duration-300 ${className}`;
  const styles = {
    dark: "bg-ink text-paper hover:text-coal",
    light: "bg-transparent text-ink hover:text-coal",
    lime: "bg-lime text-coal hover:text-paper",
  }[variant];
  const fill = variant === "lime" ? "bg-ink" : "bg-lime";
  const inner = (
    <>
      <span className={`absolute inset-0 translate-y-full rounded-full ${fill} transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0`} />
      <span className="relative">{children}</span>
      {icon && <span className="relative transition-transform duration-500 group-hover:rotate-45">{icon}</span>}
    </>
  );
  const el = href ? (
    <a href={href} onClick={onClick} className={`${base} ${styles}`} {...rest}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={`${base} ${styles}`} {...rest}>
      {inner}
    </button>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

/* ─── Reveal: fade + slide on entering the viewport ─── */
export function Reveal({ children, delay = 0, y = 32, className = "", ...rest }: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<"div">) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ─── Marquee ─── */
export function Marquee({ items, speed = 32, className = "", separator = "+++", reverse = false }: { items: string[]; speed?: number; className?: string; separator?: string; reverse?: boolean }) {
  const row = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="px-3">{separator}</span>
          <span className="pr-3">{it}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee-wrap flex overflow-hidden whitespace-nowrap ${className}`}>
      <div className="animate-marquee flex" style={{ ["--marquee-speed" as string]: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        {row()}
        {row(true)}
        {row(true)}
        {row(true)}
      </div>
    </div>
  );
}

/* ─── Small section label: (01) About ─── */
export function Eyebrow({ index, children, className = "" }: { index: string; children: ReactNode; className?: string }) {
  return (
    <div className={`label flex items-center gap-2 text-ink/65 ${className}`}>
      <span className="h-2 w-2 rounded-full bg-lime ring-1 ring-ink" />({index}) {children}
    </div>
  );
}
