import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useId, useMemo, useRef, type ReactNode } from "react";
import { ease } from "./ui";

/* Deterministic pseudo-random so decor is identical every render */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/* ─── Hand-drawn orbit scribble that draws itself on scroll ─── */
export function Scribble({ className = "", color = "#7CC3EE", width = 9, delay = 0.2 }: { className?: string; color?: string; width?: number; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <svg aria-hidden viewBox="0 0 1000 420" fill="none" className={`pointer-events-none ${className}`} preserveAspectRatio="none">
      <motion.path
        d="M140 270 C 60 190, 300 70, 620 58 C 905 46, 1000 140, 905 222 C 800 310, 420 372, 205 330 C 40 298, 70 205, 310 150 C 540 98, 870 104, 950 178"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.8, ease, delay }}
      />
    </svg>
  );
}

/* ─── Spray-paint splatter: blurred blobs + halftone + droplets ─── */
export function Splatter({ className = "", color = "#7CC3EE", seed = 3, density = 26 }: { className?: string; color?: string; seed?: number; density?: number }) {
  const drops = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: density }).map(() => ({ x: r() * 100, y: r() * 100, s: 2 + r() * 10, o: 0.35 + r() * 0.6 }));
  }, [seed, density]);
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <div className="absolute inset-[18%] rounded-full blur-2xl" style={{ background: color, opacity: 0.45 }} />
      <div className="absolute inset-[8%] rounded-full blur-3xl" style={{ background: color, opacity: 0.25 }} />
      <div className="halftone absolute inset-0" style={{ color, opacity: 0.55 }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {drops.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.s / 10} fill={color} opacity={d.o} />
        ))}
      </svg>
    </div>
  );
}

/* ─── Rough star burst (rotates slowly) ─── */
export function StarBurst({ className = "", color = "#D7F55A", points = 8, spin = true }: { className?: string; color?: string; points?: number; spin?: boolean }) {
  const id = useId().replace(/:/g, "");
  const d = useMemo(() => {
    const pts: string[] = [];
    const n = points * 2;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n - Math.PI / 2;
      const rad = i % 2 === 0 ? 100 : 38 + (i % 4 === 1 ? 6 : 0);
      pts.push(`${(110 + Math.cos(a) * rad).toFixed(1)},${(110 + Math.sin(a) * rad).toFixed(1)}`);
    }
    return `M${pts.join("L")}Z`;
  }, [points]);
  return (
    <svg aria-hidden viewBox="0 0 220 220" className={`pointer-events-none ${spin ? "animate-spin-slower" : ""} ${className}`}>
      <defs>
        <filter id={`r${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
        </filter>
      </defs>
      <path d={d} fill={color} filter={`url(#r${id})`} />
    </svg>
  );
}

/* ─── Flower doodle (outline, chalky) ─── */
export function Flower({ className = "", color = "#D7F55A" }: { className?: string; color?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={`pointer-events-none ${className}`}>
      <defs>
        <filter id={`f${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="6" />
        </filter>
      </defs>
      <g filter={`url(#f${id})`} stroke={color} strokeWidth="14" fill="none" strokeLinejoin="round">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx="100" cy="58" rx="26" ry="44" transform={`rotate(${r} 100 100)`} />
        ))}
      </g>
    </svg>
  );
}

/* ─── Giant faded "design" wordmark texture that drifts on scroll ─── */
export function BgWords({ word = "design", rows = 3, className = "" }: { word?: string; rows?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "-12%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], reduced ? ["-10%", "-10%"] : ["-14%", "-2%"]);
  return (
    <div ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="flex h-full flex-col justify-around">
        {Array.from({ length: rows }).map((_, i) => (
          <motion.div
            key={i}
            style={{ x: i % 2 ? x2 : x1 }}
            className="whitespace-nowrap text-[22vw] font-bold leading-none tracking-[-0.06em] text-ink/[0.035]"
          >
            {`${word} ${word} ${word}`}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Tilted highlight label (sticker) ─── */
export function Tag({ children, className = "", color = "bg-sky", rotate = -4 }: { children: ReactNode; className?: string; color?: string; rotate?: number }) {
  return (
    <span className={`inline-block px-3 py-1.5 text-lg font-medium md:text-2xl ${color} ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
      {children}
    </span>
  );
}

/* ─── Circular rubber stamp ─── */
export function Stamp({ text, className = "", color = "#7CC3EE", children }: { text: string; className?: string; color?: string; children?: ReactNode }) {
  const id = useId().replace(/:/g, "");
  return (
    <div aria-hidden className={`pointer-events-none relative ${className}`}>
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <defs>
          <path id={`p${id}`} d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
        </defs>
        <circle cx="60" cy="60" r="56" fill="none" stroke={color} strokeWidth="3" />
        <circle cx="60" cy="60" r="33" fill="none" stroke={color} strokeWidth="1.5" />
        <text fontFamily="JetBrains Mono, monospace" fontWeight="600" fontSize="10" fill={color}>
          <textPath href={`#p${id}`} textLength="270" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center" style={{ color }}>
        {children}
      </div>
    </div>
  );
}
