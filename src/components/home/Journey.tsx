"use client";

/**
 * "Your Adventure Begins" — an illustrated journey. A winding ink path draws itself as you scroll,
 * linking four illuminated stages with hand-drawn emblems.
 */
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Divider } from "@/components/ui/Ornament";

const stages = [
  { n: "I", title: "Choose Your Wand", body: "Receive your magical wand and prepare to enter the kingdom.", icon: "wand" },
  { n: "II", title: "Discover the Realm", body: "Explore enchanted environments, mysterious creatures and hidden secrets.", icon: "eye" },
  { n: "III", title: "Complete Your Quests", body: "Solve riddles, interact with characters and unlock magical challenges.", icon: "scroll" },
  { n: "IV", title: "Claim Your Treasure", body: "Collect Goblin Gold and discover the rewards awaiting you.", icon: "chest" },
] as const;

function Emblem({ icon }: { icon: (typeof stages)[number]["icon"] }) {
  const paths: Record<string, React.ReactNode> = {
    wand: (
      <>
        <path d="M18,62L58,22" strokeWidth="5" />
        <path d="M16,64l8,-2l-6,-6z" />
        <path d="M24,52l6,6M30,46l6,6" strokeWidth="2" />
        <circle cx="60" cy="20" r="4" fill="currentColor" />
        <path d="M60,6v6M60,28v6M46,20h6M68,20h6M50,10l4,4M66,26l4,4M70,10l-4,4M54,26l-4,4" strokeWidth="1.6" />
      </>
    ),
    eye: (
      <>
        <path d="M8,40Q40,10 72,40Q40,70 8,40Z" strokeWidth="3" />
        <circle cx="40" cy="40" r="12" strokeWidth="3" />
        <circle cx="40" cy="40" r="4" fill="currentColor" />
        <path d="M40,6v8M40,66v8M14,14l5,5M66,14l-5,5" strokeWidth="1.6" />
      </>
    ),
    scroll: (
      <>
        <path d="M20,16H56Q64,16 64,24V60Q64,68 56,68H24" strokeWidth="3" />
        <path d="M20,16Q12,16 12,24Q12,32 20,32H28V24Q28,16 20,16" strokeWidth="3" />
        <path d="M34,32H54M34,42H54M34,52H48" strokeWidth="2" />
        <path d="M24,68Q16,68 16,60Q16,54 24,54" strokeWidth="3" />
      </>
    ),
    chest: (
      <>
        <path d="M12,36H68V66H12Z" strokeWidth="3" />
        <path d="M12,36Q12,16 40,16Q68,16 68,36" strokeWidth="3" />
        <path d="M12,44H68" strokeWidth="2" />
        <rect x="34" y="40" width="12" height="14" strokeWidth="2.5" />
        <path d="M24,12l2,-6M40,10V2M56,12l-2,-6" strokeWidth="1.6" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      {paths[icon]}
    </svg>
  );
}

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const glowY = useTransform(draw, [0, 1], ["0%", "100%"]);

  return (
    <section className="surface-parchment relative overflow-hidden py-28 sm:py-36" aria-labelledby="journey-title">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">How the adventure unfolds</p>
          <h2 id="journey-title" className="title mt-5 text-4xl text-ink sm:text-6xl">
            Your Adventure Begins
          </h2>
          <Divider tone="ink" className="mt-6" />
        </div>

        <div ref={ref} className="relative mt-20">
          {/* the winding path */}
          <svg className="absolute left-1/2 top-0 hidden h-full w-[340px] -translate-x-1/2 md:block" viewBox="0 0 340 1000" preserveAspectRatio="none" aria-hidden="true">
            <path d="M170,0C40,120 300,250 170,370S40,620 170,740S300,900 170,1000" fill="none" stroke="#2a2116" strokeOpacity="0.15" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
            <motion.path
              d="M170,0C40,120 300,250 170,370S40,620 170,740S300,900 170,1000"
              fill="none"
              stroke="#7d2f22"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ pathLength: reduce ? 1 : draw }}
            />
          </svg>
          <motion.span aria-hidden="true" className="absolute left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-[#7d2f22] shadow-[0_0_20px_6px_rgba(243,189,114,0.6)] md:block" style={{ top: glowY }} />

          <ol className="relative grid gap-16 md:gap-8">
            {stages.map((s, i) => {
              const right = i % 2 === 1;
              return (
                <motion.li
                  key={s.n}
                  initial={reduce ? false : { opacity: 0, x: right ? 60 : -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`grid items-center gap-6 md:grid-cols-2 md:gap-28 ${right ? "md:[&>*:first-child]:col-start-2" : ""}`}
                >
                  <div className={`relative flex gap-6 ${right ? "md:flex-row" : "md:flex-row-reverse md:text-right"}`}>
                    <div className="relative flex h-28 w-28 flex-none items-center justify-center text-bronze">
                      <svg viewBox="0 0 120 120" className="absolute inset-0" aria-hidden="true">
                        <circle cx="60" cy="60" r="56" fill="none" stroke="#2a2116" strokeOpacity="0.4" strokeWidth="1.2" />
                        <circle cx="60" cy="60" r="49" fill="#efe2c3" stroke="#80613b" strokeWidth="2" />
                        <circle cx="60" cy="60" r="44" fill="none" stroke="#80613b" strokeWidth="0.8" strokeDasharray="2 4" />
                      </svg>
                      <span className="relative">
                        <Emblem icon={s.icon} />
                      </span>
                    </div>
                    <div className="max-w-sm">
                      <p className="display text-5xl text-[#7d2f22]/80">{s.n}</p>
                      <h3 className="title mt-2 text-2xl text-ink sm:text-3xl">{s.title}</h3>
                      <p className="mt-3 text-[1.1rem] text-ink/80">{s.body}</p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
