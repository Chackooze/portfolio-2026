import { motion, useMotionValue, useSpring, useReducedMotion, useInView, type HTMLMotionProps } from "framer-motion";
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
    dark: "bg-ink text-paper hover:text-ink",
    light: "bg-transparent text-ink",
    lime: "bg-lime text-ink hover:text-paper",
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

/* ─── SplitLines: each line rises from behind a mask ─── */
export function SplitLines({ lines, className = "", delay = 0, as: Tag = "h2", play }: { lines: ReactNode[]; className?: string; delay?: number; as?: "h1" | "h2" | "h3" | "p"; play?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const go = play ?? inView;
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.05em]">
          <motion.span
            className="block"
            initial={reduced ? false : { y: "110%", rotate: 3 }}
            animate={go ? { y: "0%", rotate: 0 } : undefined}
            transition={{ duration: 1, ease, delay: delay + i * 0.09 }}
            style={{ transformOrigin: "0% 100%" }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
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

/* ─── Lime strip label, like "SCROLL DOWN ↓" ─── */
export function Strip({ left, right, className = "" }: { left: ReactNode; right?: ReactNode; className?: string }) {
  return (
    <div className={`strip pad h-8 justify-between ${className}`}>
      <span className="label">{left}</span>
      {right && <span className="label">{right}</span>}
    </div>
  );
}

/* ─── Section header row: index + title, bordered ─── */
export function SectionHead({ index, label, children }: { index: string; label: string; children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-ink pad h-10">
      <span className="label flex items-center gap-3">
        <span className="h-2 w-2 bg-lime ring-1 ring-ink" />
        ({index}) {label}
      </span>
      {children && <span className="label text-mute">{children}</span>}
    </div>
  );
}

/* ─── Small section label: (01) About ─── */
export function Eyebrow({ index, children, className = "" }: { index: string; children: ReactNode; className?: string }) {
  return (
    <div className={`label flex items-center gap-2 text-ink/60 ${className}`}>
      <span className="h-2 w-2 rounded-full bg-lime ring-1 ring-ink" />({index}) {children}
    </div>
  );
}
