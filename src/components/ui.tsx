import { m, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

/* ─── Button: square-edged, a fill wipes up on hover ─── */
export function Button({
  children,
  href,
  onClick,
  variant = "dark",
  icon,
  className = "",
  ...rest
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "dark" | "light" | "lime";
  icon?: ReactNode;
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
  return href ? (
    <a href={href} onClick={onClick} className={`${base} ${styles}`} {...rest}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={`${base} ${styles}`} {...rest}>
      {inner}
    </button>
  );
}

/* ─── Reveal: fade + slide on entering the viewport ─── */
export function Reveal({ children, delay = 0, y = 32, className = "", ...rest }: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<"div">) {
  const reduced = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </m.div>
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
