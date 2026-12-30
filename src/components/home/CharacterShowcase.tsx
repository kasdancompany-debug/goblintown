"use client";

/**
 * Meet the Inhabitants — a cinematic, film-poster style showcase. Portraits drift with the pointer
 * (3D tilt), each character relights the stage in their own colour, and a filmstrip selects.
 */
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { characters } from "@/config/characters";
import { Media } from "@/components/ui/MediaFigure";

export function CharacterShowcase() {
  const [i, setI] = useState(0);
  const c = characters[i];
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 80, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 80, damping: 15 });

  return (
    <section className="relative overflow-hidden bg-[#070a08] py-28 sm:py-36" aria-labelledby="inhabitants-title">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        animate={{ background: `radial-gradient(60% 55% at 30% 45%, ${c.accent}26, transparent 70%)` }}
        transition={{ duration: 1.2 }}
      />
      <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Section V · The Inhabitants</p>
            <h2 id="inhabitants-title" className="title gold-foil mt-4 text-4xl sm:text-6xl">
              Meet the Inhabitants
            </h2>
          </div>
          <p className="max-w-md text-parchment/70">
            Original characters you may one day meet through performers, screens, animatronics and film — each with a secret or two.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div
            className="relative mx-auto w-full max-w-[520px] [perspective:1400px]"
            onPointerMove={(e) => {
              if (reduce) return;
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onPointerLeave={() => {
              mx.set(0);
              my.set(0);
            }}
          >
            <motion.div style={reduce ? undefined : { rotateX: rx, rotateY: ry }} className="relative aspect-[4/5] [transform-style:preserve-3d]">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={c.slug}
                  initial={{ opacity: 0, scale: 1.08, filter: "blur(10px) brightness(2)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" }}
                  exit={{ opacity: 0, scale: 0.97, filter: "blur(6px) brightness(0.4)" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="frame absolute inset-0 overflow-hidden"
                >
                  <Media image={c.portrait} className="absolute inset-0" sizes="(min-width:1024px) 520px, 90vw" />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute -bottom-6 -right-4 [transform:translateZ(60px)] sm:-right-10">
                <p className="display text-7xl text-parchment/[0.07] sm:text-9xl">{String(i + 1).padStart(2, "0")}</p>
              </div>
            </motion.div>
          </div>

          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div key={c.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.6 }} aria-live="polite">
                <p className="eyebrow" style={{ color: c.accent }}>
                  {c.title}
                </p>
                <h3 className="display mt-4 text-4xl text-parchment sm:text-7xl">{c.name}</h3>
                <blockquote className="mt-8 border-l-2 pl-6 font-[family-name:var(--font-serif)] text-2xl italic leading-snug text-parchment/90 sm:text-3xl" style={{ borderColor: c.accent }}>
                  &ldquo;{c.quote}&rdquo;
                </blockquote>
                <p className="mt-6 max-w-xl text-parchment/75">{c.short}</p>
                <p className="mt-3 max-w-xl text-[0.98rem] italic text-parchment/55">{c.silhouette}</p>
                <Link href={`/lore/${c.slug}`} className="btn btn-ghost mt-8">
                  Read {c.name.replace(/^The /, "the ")}&rsquo;s story <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </AnimatePresence>

            <div role="tablist" aria-label="Choose a character" className="no-scrollbar mt-12 flex gap-3 overflow-x-auto pb-2">
              {characters.map((ch, idx) => (
                <button
                  key={ch.slug}
                  role="tab"
                  aria-selected={idx === i}
                  aria-label={ch.name}
                  onClick={() => setI(idx)}
                  className={`group relative h-28 w-24 flex-none overflow-hidden border transition-all duration-500 ${
                    idx === i ? "border-candle opacity-100" : "border-gold/20 opacity-50 hover:opacity-90"
                  }`}
                >
                  <Media image={ch.portrait} className="absolute inset-0" sizes="96px" imgClassName="object-cover object-top" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-1 pb-1.5 pt-6 text-center font-[family-name:var(--font-title)] text-[0.55rem] leading-tight tracking-[0.1em] text-parchment uppercase">
                    {ch.name.replace(/^The /, "")}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-4 text-[0.75rem] tracking-[0.2em] text-parchment/40 uppercase">Provisional characters · Portraits are illustrative placeholders</p>
          </div>
        </div>
      </div>
    </section>
  );
}
