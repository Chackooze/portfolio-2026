import { ChevronDown } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { delay, reveal } from "../lib/motion";

/* ─── Button: a fill wipes up on hover ─── */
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
  variant?: "dark" | "light";
  icon?: ReactNode;
  className?: string;
} & Record<string, unknown>) {
  const base = `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-ink px-5 py-3 text-[15px] font-semibold transition-colors sm:px-6 sm:text-base duration-300 ${className}`;
  const styles = { dark: "bg-ink text-paper hover:text-coal", light: "bg-transparent text-ink hover:text-coal" }[variant];
  const inner = (
    <>
      <span className="absolute inset-0 origin-bottom scale-y-0 bg-lime transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" />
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

/* ─── Marquee ─── */
export function Marquee({ items, speed = 32, className = "", separator = "✦" }: { items: string[]; speed?: number; className?: string; separator?: string }) {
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
      <div className="animate-marquee flex" style={{ ["--marquee-speed" as string]: `${speed}s` }}>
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

/* ─── Section title on one line: WIDE & script, each part rises into place ─── */
export function Title({ children, script, className = "" }: { children: ReactNode; script: string; className?: string }) {
  return (
    <h2 ref={reveal} className={`rv wide mt-3 text-[8.4vw] !leading-[0.95] md:mt-4 md:text-6xl lg:text-7xl ${className}`}>
      <span className="rv-line inline-block">{children}</span>{" "}
      <span className="script rv-line inline-block normal-case text-azure" style={delay(1, 140)}>
        {script}
      </span>
    </h2>
  );
}

/* ─── A list with a heading: tap to open on phones, always open from md ─── */
export function Fold({ title, count, line = true, className = "", style, children }: { title: string; count: number; line?: boolean; className?: string; style?: CSSProperties; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border-t border-ink ${line ? "" : "md:border-0"} ${className}`} style={style}>
      <h3 className="text-lg font-bold">
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2 py-3 text-left md:hidden">
          {title} <span className="text-sm font-medium text-ink/65">{count}</span>
          <ChevronDown className={`ml-auto h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
        <span className={`hidden md:block ${line ? "md:pt-3" : ""}`}>{title}</span>
      </h3>
      <div className={open ? "animate-fade pb-5 md:pb-0" : "max-md:hidden"}>{children}</div>
    </div>
  );
}
