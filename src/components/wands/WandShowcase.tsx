"use client";

/**
 * Premium product-style wand showcase. Prepared for future online sales: when a wand has
 * `purchasable: true` and a price, the CTA becomes "Add to satchel" (cart integration point).
 */
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { wands } from "@/config/wands";
import { formatMoney } from "@/config/locations";
import { Media } from "@/components/ui/MediaFigure";
import { Corners, ProvisionalSeal } from "@/components/ui/Ornament";

export function WandShowcase() {
  const [i, setI] = useState(0);
  const w = wands[i];
  const reduce = useReducedMotion();
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
      <div className="relative mx-auto w-full max-w-[560px]">
        <motion.div aria-hidden="true" className="absolute inset-[8%] rounded-full blur-3xl" animate={{ backgroundColor: `${w.accent}30` }} transition={{ duration: 1 }} />
        <div className="relative aspect-[4/5]">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={w.id}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -6, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, rotate: 0, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 5, scale: 1.04, y: -20 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="frame relative h-full overflow-hidden">
                <Media image={w.image} className="absolute inset-0" sizes="(min-width:1024px) 560px, 90vw" />
                <Corners />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="min-w-0">
        <div role="tablist" aria-label="Wand concepts" className="flex flex-wrap gap-2">
          {wands.map((wand, idx) => (
            <button
              key={wand.id}
              role="tab"
              aria-selected={idx === i}
              onClick={() => setI(idx)}
              className={`border px-4 py-2 font-[family-name:var(--font-title)] text-[0.68rem] tracking-[0.18em] uppercase transition-colors ${
                idx === i ? "border-candle bg-candle/10 text-candle" : "border-gold/25 text-parchment/60 hover:text-parchment"
              }`}
            >
              {wand.name.replace(/^The /, "")}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={w.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.5 }} className="mt-10" aria-live="polite">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow" style={{ color: w.accent }}>
                {w.tier} edition
              </span>
              <ProvisionalSeal label="Product concept" className="text-parchment/50" />
            </div>
            <h3 className="display mt-4 text-4xl text-parchment sm:text-5xl">{w.name}</h3>
            <p className="mt-2 font-[family-name:var(--font-serif)] text-2xl italic text-gold">{w.tagline}</p>
            <p className="mt-6 max-w-xl text-parchment/80">{w.description}</p>
            <dl className="mt-8 grid max-w-xl grid-cols-1 gap-px bg-gold/15 sm:grid-cols-3">
              {[
                ["Wood", w.wood],
                ["Finish", w.finish],
                ["Affinity", w.affinity],
              ].map(([k, v]) => (
                <div key={k} className="bg-midnight p-4">
                  <dt className="field-label">{k}</dt>
                  <dd className="mt-1 text-[0.98rem] text-parchment/85">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              {w.purchasable && w.price !== null ? (
                <button type="button" className="btn btn-gold">
                  Add to satchel · {formatMoney(w.price)}
                </button>
              ) : (
                <p className="text-[0.95rem] italic text-parchment/60">Online wand collection coming later · Pricing to be announced</p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
