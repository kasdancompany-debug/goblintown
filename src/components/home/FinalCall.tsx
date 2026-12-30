"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { media } from "@/config/media";
import { cta } from "@/config/site";
import { Media } from "@/components/ui/MediaFigure";
import { Atmosphere } from "@/components/effects/Atmosphere";

/** Final call to adventure: the illuminated gateway swells toward you as you arrive. */
export function FinalCall() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "0%"]);
  const text = useTransform(scrollYProgress, [0.45, 0.9], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.45, 0.9], [40, 0]);
  return (
    <section ref={ref} className="relative flex min-h-[110svh] items-center justify-center overflow-hidden bg-black" aria-labelledby="final-title">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { scale, y }}>
        <Media image={media.environments.gateway} className="absolute inset-0" sizes="100vw" />
      </motion.div>
      <Atmosphere light={[0.5, 0.5]} intensity={0.9} fog={0.8} rays={1.3} />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.15),rgba(0,0,0,0.75)_75%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_38%_at_50%_50%,rgba(14,9,4,0.72),transparent_100%)] sm:bg-[radial-gradient(ellipse_42%_36%_at_50%_50%,rgba(14,9,4,0.6),transparent_100%)]" />
      <motion.div className="relative z-10 max-w-3xl px-5 text-center" style={reduce ? undefined : { opacity: text, y: textY }}>
        <p className="eyebrow !text-candle">Enter as a visitor. Leave as a legend.</p>
        <h2 id="final-title" className="display gold-foil mt-6 text-4xl [filter:drop-shadow(0_4px_24px_rgba(0,0,0,0.95))] sm:text-7xl">
          Your Story Is About to Begin.
        </h2>
        <p className="lede mt-6 text-parchment/90 [text-shadow:0_2px_20px_#000]">The gates are opening. The kingdom is waiting. Will you answer the call?</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href={cta.finalPrimary.href} className="btn btn-gold">
            {cta.finalPrimary.label}
          </Link>
          <Link href="/birthdays" className="btn btn-ghost">
            Plan Your Celebration
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
