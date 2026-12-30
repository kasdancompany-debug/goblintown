"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { MediaImage } from "@/config/media";
import { Media } from "@/components/ui/MediaFigure";
import { Atmosphere } from "@/components/effects/Atmosphere";
import { Divider } from "@/components/ui/Ornament";

/** Cinematic banner for secondary pages: deep parallax image, optional WebGL atmosphere. */
export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  atmosphere = true,
  tint = "warm",
  light = [0.5, 0.4],
  children,
  short = false,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  image: MediaImage;
  atmosphere?: boolean;
  tint?: "warm" | "cool" | "verdant";
  light?: [number, number];
  children?: React.ReactNode;
  short?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.25]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  return (
    <section ref={ref} className={`relative flex items-end overflow-hidden bg-black ${short ? "min-h-[62svh]" : "min-h-[82svh]"}`}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y, scale }}>
        <Media image={image} priority className="absolute inset-0" sizes="100vw" />
      </motion.div>
      {atmosphere && <Atmosphere light={light} tint={tint} intensity={0.85} />}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,9,7,0.82)_0%,rgba(5,9,7,0.5)_45%,rgba(5,9,7,0.1)_80%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,7,0.6)_0%,rgba(5,9,7,0.15)_35%,rgba(16,26,21,0.92)_88%,#101a15_100%)]" />
      <motion.div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-20 pt-40 lg:px-10" style={reduce ? undefined : { opacity: fade, y: textY }}>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="eyebrow !text-candle">
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.3, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="display gold-foil mt-5 max-w-5xl text-[2.6rem] leading-[1.05] sm:text-7xl"
        >
          {title}
        </motion.h1>
        <Divider className="mt-8 justify-start [&>span:first-child]:hidden" />
        {lede && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.4 }} className="lede mt-6 max-w-2xl text-parchment/90">
            {lede}
          </motion.p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </motion.div>
    </section>
  );
}
