import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "../data/projects";
import { ease } from "./ui";

/**
 * Project thumbnail. Uses `cover` if present; otherwise renders a
 * placeholder composition from `art`. Revealed with a clip-path
 * animation on scroll (Image Reveal).
 */
export default function ProjectArt({
  project,
  className = "",
  reveal = true,
  hoverZoom = true,
  eager = false,
}: {
  project: Project;
  className?: string;
  reveal?: boolean;
  hoverZoom?: boolean;
  eager?: boolean;
}) {
  const reduced = useReducedMotion();
  const { art } = project;

  return (
    <motion.div
      className={`${className.includes("absolute") ? "" : "relative "}overflow-hidden ${className}`}
      style={{ backgroundColor: art.bg }}
      initial={reveal && !reduced ? { clipPath: "inset(100% 0% 0% 0%)" } : false}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.2, ease }}
    >
      <div
        className={`absolute inset-0 ${
          hoverZoom ? "transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]" : ""
        }`}
      >
        {project.cover ? (
          <img
            src={project.cover}
            alt={`${project.title} · ${project.type}`}
            loading={eager ? "eager" : "lazy"}
            onLoad={(e) => {
              // YouTube serves a 120x90 grey placeholder when maxres is missing
              const el = e.currentTarget;
              if (el.src.includes("maxresdefault") && el.naturalWidth <= 120) ytFallback(el);
            }}
            onError={(e) => {
              if (e.currentTarget.src.includes("maxresdefault")) ytFallback(e.currentTarget);
            }}
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <Placeholder project={project} />
        )}
      </div>
    </motion.div>
  );
}

function Placeholder({ project }: { project: Project }) {
  const { bg, fg, shape, glyph } = project.art;
  const label = glyph ?? project.title.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={`${project.title} placeholder`}>
      <rect width="400" height="300" fill={bg} />
      {shape === "circle" && (
        <>
          <circle cx="250" cy="150" r="96" fill={fg} />
          <circle cx="250" cy="150" r="40" fill={bg} />
          <rect x="40" y="40" width="14" height="14" fill={fg} />
        </>
      )}
      {shape === "grid" && (
        <g>
          {Array.from({ length: 6 }).map((_, c) =>
            Array.from({ length: 4 }).map((_, r) => (
              <rect key={`${c}-${r}`} x={70 + c * 46} y={60 + r * 46} width="36" height="36" fill={fg} opacity={(c + r) % 3 === 0 ? 1 : 0.14} />
            )),
          )}
        </g>
      )}
      {shape === "stripes" && (
        <g>
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x="0" y={i * 34} width={140 + ((i * 53) % 260)} height="12" fill={fg} opacity={i === 4 ? 1 : 0.85} />
          ))}
        </g>
      )}
      {shape === "blob" && (
        <path d="M210 60c60-10 120 30 120 90s-50 100-110 100-140-30-130-90 60-90 120-100z" fill={fg} />
      )}
      {shape === "arch" && (
        <g>
          <path d="M140 270V150a60 60 0 0 1 120 0v120z" fill={fg} />
          <circle cx="300" cy="80" r="22" fill="none" stroke={fg} strokeWidth="3" />
          <rect x="60" y="250" width="280" height="2" fill={fg} />
        </g>
      )}
      {shape === "cube" && (
        <g stroke={fg} strokeWidth="2.5" fill="none">
          <path d="M200 60l90 50v100l-90 50-90-50V110z" />
          <path d="M110 110l90 50 90-50M200 160v100" />
        </g>
      )}
      {(shape === "type" || shape === "circle" || shape === "stripes") && (
        <text
          x={shape === "type" ? 200 : 360}
          y={shape === "type" ? 190 : 270}
          textAnchor={shape === "type" ? "middle" : "end"}
          fontFamily="Anton, Impact, sans-serif"
          fontWeight={400}
          fontSize={shape === "type" ? 140 : 44}
          fill={fg}
          
        >
          {label}
        </text>
      )}
    </svg>
  );
}

/* sddefault is 4:3 with black bars around 16:9 video: zoom in to crop them */
function ytFallback(el: HTMLImageElement) {
  el.src = el.src.replace("maxresdefault", "sddefault");
  el.style.transform = "scale(1.34)";
}
