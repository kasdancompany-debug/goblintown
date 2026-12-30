"use client";

/**
 * Character detail stage: portrait in a lit 3D frame with pointer tilt + a WebGL atmosphere
 * tinted to the character. Plays an introduction video when one is configured.
 */
import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Play } from "lucide-react";
import type { Character } from "@/config/characters";
import { Media } from "@/components/ui/MediaFigure";
import { Atmosphere } from "@/components/effects/Atmosphere";
import { VideoModal } from "@/components/media/VideoModal";

const tintFor = (accent: string) => (accent === "#9FD8C8" ? "cool" : accent === "#D4E6A0" ? "verdant" : "warm");

export function CharacterStage({ character: c }: { character: Character }) {
  const reduce = useReducedMotion();
  const [video, setVideo] = useState(false);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 70, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 70, damping: 14 });
  return (
    <section
      className="relative overflow-hidden bg-[#060807] pt-32"
      onPointerMove={(e) => {
        if (reduce) return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div aria-hidden="true" className="absolute inset-0" style={{ background: `radial-gradient(50% 60% at 35% 50%, ${c.accent}30, transparent 70%)` }} />
      <Atmosphere light={[0.3, 0.35]} tint={tintFor(c.accent)} intensity={0.8} rays={0.7} />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 pb-24 lg:grid-cols-[1fr_1.1fr] lg:px-10">
        <div className="mx-auto w-full max-w-[520px] [perspective:1400px]">
          <motion.div
            initial={{ opacity: 0, scale: 1.05, filter: "brightness(2) blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "brightness(1) blur(0px)" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={reduce ? undefined : { rotateX: rx, rotateY: ry }}
            className="frame relative aspect-[4/5] overflow-hidden"
          >
            <Media image={c.portrait} priority className="absolute inset-0" sizes="(min-width:1024px) 520px, 90vw" />
          </motion.div>
        </div>
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="eyebrow" style={{ color: c.accent }}>
            {c.title}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1 }} className="display gold-foil mt-4 text-5xl sm:text-7xl">
            {c.name}
          </motion.h1>
          <motion.blockquote
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="mt-8 border-l-2 pl-6 font-[family-name:var(--font-serif)] text-2xl italic leading-snug text-parchment/90 sm:text-3xl"
            style={{ borderColor: c.accent }}
          >
            &ldquo;{c.quote}&rdquo;
          </motion.blockquote>
          <p className="mt-6 max-w-xl text-parchment/75">{c.short}</p>
          <p className="mt-3 max-w-xl italic text-parchment/55">{c.silhouette}</p>
          <button type="button" onClick={() => setVideo(true)} className="btn btn-ghost mt-10">
            <Play className="h-4 w-4" aria-hidden="true" /> {c.video ? "Watch introduction" : "Introduction video (coming soon)"}
          </button>
          <p className="mt-6 font-[family-name:var(--font-title)] text-[0.62rem] tracking-[0.24em] text-parchment/40 uppercase">Provisional character · Illustrative portrait</p>
        </div>
      </div>
      <VideoModal
        open={video}
        onClose={() => setVideo(false)}
        video={{ src: c.video, poster: c.portrait.src, title: `${c.name} — character introduction` }}
      />
    </section>
  );
}
