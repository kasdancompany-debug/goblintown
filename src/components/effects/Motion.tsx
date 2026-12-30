"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

/** Cinematic reveal on scroll into view */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "figure";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

/**
 * Scroll-linked parallax. `speed` > 0 moves slower than the page (recedes), < 0 moves faster
 * (comes forward). Optional `scale` adds a slow push-in.
 */
export function Parallax({
  children,
  speed = 0.2,
  scale = 0,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  scale?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 50}%`, `${speed * 50}%`]);
  const s = useTransform(scrollYProgress, [0, 1], [1 + scale, 1]);
  return (
    <div ref={ref} className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden ${className}`}>
      <motion.div className="absolute inset-[-12%]" style={reduce ? undefined : { y, scale: s }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Use a section's scroll progress for bespoke choreography */
export function useSectionProgress(offset: ["start end" | "start start", "end start" | "end end"] = ["start end", "end start"]) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return { ref, progress: scrollYProgress as MotionValue<number> };
}

/** Lightweight CSS ember field (fallback & accent; WebGL does the heavy lifting in heroes) */
export function Embers({ count = 18, className = "" }: { count?: number; className?: string }) {
  const embers = Array.from({ length: count }, (_, i) => {
    // deterministic pseudo-random values, rounded so server and client markup match exactly
    const r = (n: number) => Math.round((((Math.sin(i * 9301 + n * 49297) + 1) / 2) % 1) * 1000) / 1000;
    return {
      left: `${(r(1) * 100).toFixed(1)}%`,
      "--s": `${(2 + r(2) * 3).toFixed(1)}px`,
      "--d": `${(8 + r(3) * 10).toFixed(1)}s`,
      "--delay": `${(-r(4) * 18).toFixed(1)}s`,
      "--x": `${Math.round((r(5) - 0.5) * 160)}px`,
      "--o": (0.4 + r(6) * 0.6).toFixed(2),
    } as React.CSSProperties;
  });
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {embers.map((style, i) => (
        <span key={i} className="ember" style={style} />
      ))}
    </div>
  );
}
