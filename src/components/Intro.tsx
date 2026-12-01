import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { ease } from "./ui";

/** Short entrance (~1.4s): year counter 2020 → 2026, then the curtain lifts. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const [yr, setYr] = useState(site.since);

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }
    let y = site.since;
    const id = setInterval(() => {
      y += 1;
      setYr(y);
      if (y >= site.year) clearInterval(id);
    }, 130);
    const t = setTimeout(onDone, 1350);
    return () => {
      clearInterval(id);
      clearTimeout(t);
    };
  }, [onDone, reduced]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-end justify-between border-b border-ink bg-lime p-5 text-ink sm:p-8 lg:p-12"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease }}
      aria-hidden
    >
      <div className="label">
        {site.name} — {site.title}
      </div>
      <div className="flex items-start gap-3">
        <span className="anton text-[30vw] leading-[0.8] tabular-nums md:text-[18vw]">{yr}</span>
      </div>
    </motion.div>
  );
}
