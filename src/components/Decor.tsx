import { motion, useReducedMotion, type MotionValue } from "framer-motion";
import { useId } from "react";

/* ─── Sky with drifting clouds ─── */
const clouds = [
  { top: "8%", w: 380, h: 120, d: 70, delay: -10 },
  { top: "30%", w: 520, h: 150, d: 95, delay: -60 },
  { top: "58%", w: 300, h: 100, d: 60, delay: -35 },
  { top: "72%", w: 640, h: 180, d: 110, delay: -80 },
  { top: "16%", w: 260, h: 90, d: 80, delay: -5 },
];

export function Sky({ className = "", children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div className={`sky-bg ${/\b(absolute|fixed|sticky)\b/.test(className) ? "" : "relative "}overflow-hidden ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {clouds.map((c, i) => (
          <span
            key={i}
            className="cloud"
            style={{ top: c.top, left: 0, width: c.w, height: c.h, ["--d" as string]: `${c.d}s`, animationDelay: `${c.delay}s` }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}

/* ─── Chrome chain — SVG links with metallic gradient ─── */
export function Chain({
  links = 8,
  className = "",
  rotate = -38,
  y,
  swing = true,
}: {
  links?: number;
  className?: string;
  rotate?: number;
  y?: MotionValue<number>;
  swing?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const step = 46;
  const w = links * step + 40;
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none ${className}`}
      style={{ y, rotate, transformOrigin: "100% 50%" }}
      animate={swing && !reduced ? { rotate: [rotate, rotate + 4, rotate] } : undefined}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox={`0 0 ${w} 80`} width={w} height={80} className="h-auto w-full drop-shadow-[0_10px_14px_rgba(0,0,0,0.18)]">
        <defs>
          <linearGradient id={`m${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4f6f7" />
            <stop offset="0.35" stopColor="#9aa1a6" />
            <stop offset="0.55" stopColor="#e9eef0" />
            <stop offset="0.8" stopColor="#6d7378" />
            <stop offset="1" stopColor="#c9cfd2" />
          </linearGradient>
          <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7d8489" />
            <stop offset="0.5" stopColor="#f1f4f5" />
            <stop offset="1" stopColor="#80878c" />
          </linearGradient>
        </defs>
        {Array.from({ length: links }).map((_, i) => {
          const x = 20 + i * step;
          return i % 2 === 0 ? (
            <rect key={i} x={x} y={18} width={64} height={44} rx={22} fill="none" stroke={`url(#m${id})`} strokeWidth={10} />
          ) : (
            <rect key={i} x={x + 2} y={34} width={60} height={12} rx={6} fill={`url(#s${id})`} stroke="#5c6267" strokeWidth={1} />
          );
        })}
      </svg>
    </motion.div>
  );
}

/* ─── Rotating circular badge ─── */
export function Badge({ text, className = "", onClick, label }: { text: string; className?: string; onClick?: () => void; label: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <button type="button" onClick={onClick} aria-label={label} className={`group ${/\babsolute\b/.test(className) ? "" : "relative "}${className}`}>
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
        <defs>
          <path id={`c${id}`} d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" />
        </defs>
        <circle cx="60" cy="60" r="59" fill="#D7F55A" stroke="#111" strokeWidth="1.2" />
        <text fontFamily="Inter Tight, sans-serif" fontWeight="600" fontSize="9" fill="#111">
          <textPath href={`#c${id}`} textLength="280" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:scale-110">
        ↓
      </span>
    </button>
  );
}
