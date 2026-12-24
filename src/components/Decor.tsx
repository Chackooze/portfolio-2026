import { m, useReducedMotion } from "framer-motion";
import { useMemo, type ReactNode } from "react";
import { ease } from "./ui";

/*
 * Decoration must stay cheap: no CSS/SVG filters (blur, turbulence), no scroll listeners.
 * Soft edges are gradients and rough edges are part of the shape, so the browser paints them once.
 */

/* Deterministic pseudo-random so decor is identical every render */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/* ─── Hand-drawn orbit scribble that draws itself ─── */
export function Scribble({ className = "", color = "#7CC3EE", width = 9, delay = 0.2 }: { className?: string; color?: string; width?: number; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <svg aria-hidden viewBox="0 0 1000 420" fill="none" className={`pointer-events-none ${className}`} preserveAspectRatio="none">
      <m.path
        d="M140 270 C 60 190, 300 70, 620 58 C 905 46, 1000 140, 905 222 C 800 310, 420 372, 205 330 C 40 298, 70 205, 310 150 C 540 98, 870 104, 950 178"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.4, ease, delay }}
      />
    </svg>
  );
}

/* ─── Spray-paint splatter: soft blobs + halftone + droplets ─── */
export function Splatter({ className = "", color = "#7CC3EE", seed = 3, density = 26 }: { className?: string; color?: string; seed?: number; density?: number }) {
  const drops = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: density }).map(() => ({ x: r() * 100, y: r() * 100, s: 2 + r() * 10, o: 0.35 + r() * 0.6 }));
  }, [seed, density]);
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <div
        className="absolute inset-[-12%]"
        style={{ background: `radial-gradient(closest-side, ${color} 0%, ${color}b3 34%, ${color}59 60%, ${color}1a 82%, ${color}00 100%)`, opacity: 0.55 }}
      />
      <div className="halftone absolute inset-0" style={{ color, opacity: 0.55 }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {drops.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.s / 10} fill={color} opacity={d.o} />
        ))}
      </svg>
    </div>
  );
}

/* ─── Rough star burst ─── */
const star = (points: number) => {
  const r = rng(points * 17);
  const corner = Array.from({ length: points * 2 }, (_, i) => {
    const a = (Math.PI * i) / points - Math.PI / 2;
    const rad = i % 2 === 0 ? 100 : 38 + (i % 4 === 1 ? 6 : 0);
    return [110 + Math.cos(a) * rad, 110 + Math.sin(a) * rad];
  });
  const steps = 14;
  const pts = corner.flatMap(([x, y], i) => {
    const [nx, ny] = corner[(i + 1) % corner.length];
    return Array.from({ length: steps }, (_, k) => `${(x + ((nx - x) * k) / steps + (r() - 0.5) * 2.4).toFixed(1)},${(y + ((ny - y) * k) / steps + (r() - 0.5) * 2.4).toFixed(1)}`);
  });
  return `M${pts.join("L")}Z`;
};
const STAR = star(8);

export function StarBurst({ className = "", color = "#D7F55A" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 220 220" className={`pointer-events-none ${className}`}>
      <path d={STAR} fill={color} />
    </svg>
  );
}

/* ─── Flower doodle (outline, chalky) ─── */
const FLOWER = (() => {
  const r = rng(29);
  const ring = (rx: number, ry: number) =>
    `M${Array.from({ length: 72 }, (_, k) => {
      const a = (Math.PI * k) / 36;
      const j = (r() - 0.5) * 2.6;
      return `${(100 + Math.cos(a) * (rx + j)).toFixed(1)},${(58 + Math.sin(a) * (ry + j)).toFixed(1)}`;
    }).join("L")}Z`;
  return ring(33, 51) + ring(19, 37);
})();

export function Flower({ className = "", color = "#D7F55A" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={`pointer-events-none ${className}`}>
      <g fill={color} fillRule="evenodd">
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d={FLOWER} transform={`rotate(${a} 100 100)`} />
        ))}
      </g>
    </svg>
  );
}

/* ─── Giant faded "design" wordmark texture ─── */
export function BgWords({ word = "design", rows = 3, className = "" }: { word?: string; rows?: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="flex h-full flex-col justify-around">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className={`whitespace-nowrap text-[22vw] font-bold leading-none tracking-[-0.06em] text-ink/[0.035] ${i % 2 ? "-ml-[24vw]" : "-ml-[6vw]"}`}>
            {`${word} ${word} ${word}`}
          </div>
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
