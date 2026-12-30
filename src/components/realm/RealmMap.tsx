"use client";

/**
 * Interactive antique map of the realm. The cartography is generated deterministically as SVG
 * (mountains, forests, river, paths, cartouche, compass rose). Landmarks are real <button>s
 * layered over the illustration, so the map works with keyboard, screen readers and touch.
 * NOTE: an illustrated story map — not an architectural floor plan.
 */
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { landmarks, type Landmark } from "@/config/realm";
import { getCharacter } from "@/config/characters";
import { Media } from "@/components/ui/MediaFigure";

const INK = "#4a3a22";
const W = 1000, H = 700;

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a * 16807) % 2147483647;
    return (a - 1) / 2147483646;
  };
}

function useCartography() {
  return useMemo(() => {
    const r = seeded(42);
    // mountain range across the north-east
    const mountains: string[] = [];
    for (let i = 0; i < 16; i++) {
      const x = 560 + i * 26 + r() * 10, y = 120 + Math.sin(i * 0.7) * 22 + r() * 16, h = 34 + r() * 30, w = 22 + r() * 12;
      mountains.push(`M${x - w},${y}L${x},${y - h}L${x + w},${y}`);
      mountains.push(`M${x},${y - h}L${x + 4},${y - h * 0.4}M${x + 6},${y - h * 0.65}L${x + 12},${y - h * 0.25}`);
    }
    for (let i = 0; i < 6; i++) {
      const x = 80 + i * 30 + r() * 10, y = 170 + r() * 10, h = 24 + r() * 18;
      mountains.push(`M${x - 18},${y}L${x},${y - h}L${x + 18},${y}`);
    }
    // forests
    const trees: string[] = [];
    const forest = (cx: number, cy: number, n: number, spread: number) => {
      for (let i = 0; i < n; i++) {
        const x = cx + (r() - 0.5) * spread * 2, y = cy + (r() - 0.5) * spread;
        const s = 7 + r() * 5;
        trees.push(`M${x},${y - s * 1.6}L${x + s * 0.7},${y}L${x - s * 0.7},${y}ZM${x},${y}v4`);
      }
    };
    forest(300, 250, 46, 120);
    forest(140, 440, 22, 60);
    forest(640, 520, 18, 60);
    forest(930, 390, 14, 40);
    forest(170, 600, 14, 60);
    // hatching for the sea in the south-west corner
    const waves: string[] = [];
    for (let i = 0; i < 18; i++) {
      const x = 40 + r() * 200, y = 300 + r() * 120;
      waves.push(`M${x},${y}q6,-5 12,0t12,0`);
    }
    return { mountains: mountains.join(""), trees: trees.join(""), waves: waves.join("") };
  }, []);
}

/** dotted paths between landmarks (in map units) */
const routes: [string, string][] = [
  ["goblin-gate", "adventurers-guild"],
  ["adventurers-guild", "enchanted-hollow"],
  ["adventurers-guild", "kasdan-tavern"],
  ["enchanted-hollow", "rune-chamber"],
  ["rune-chamber", "goblin-treasury"],
  ["kasdan-tavern", "goblin-treasury"],
  ["goblin-treasury", "forgotten-mines"],
  ["kasdan-tavern", "forgotten-mines"],
];

function LandmarkIcon({ icon }: { icon: Landmark["icon"] }) {
  const p: Record<Landmark["icon"], string> = {
    gate: "M-9,8V-1A9,9 0 0 1 9,-1V8M-5,8V0A5,5 0 0 1 5,0V8",
    tree: "M0,-10C-8,-8 -10,0 -4,2C-8,6 -2,9 0,6C2,9 8,6 4,2C10,0 8,-8 0,-10ZM0,4V10",
    rune: "M0,-9V9M0,-3L6,-9M0,3L-6,-3",
    coin: "M0,-8A8,8 0 1 1 0,8A8,8 0 1 1 0,-8M0,-4V4",
    tankard: "M-6,-6H5V8H-6ZM5,-2H8V4H5M-6,-6Q0,-10 5,-6",
    shield: "M0,-9L8,-6V1C8,6 0,9 0,9C0,9 -8,6 -8,1V-6Z",
    pick: "M-8,-6Q0,-11 8,-6M0,-8.5L-2,9",
  };
  return <path d={p[icon]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />;
}

export function RealmMap({ compact = false }: { compact?: boolean }) {
  const [activeId, setActiveId] = useState(landmarks[0].id);
  const carto = useCartography();
  const active = landmarks.find((l) => l.id === activeId)!;
  const character = active.character ? getCharacter(active.character) : undefined;
  const pos = (id: string) => {
    const l = landmarks.find((x) => x.id === id)!;
    return [(l.x / 100) * W, (l.y / 100) * H] as const;
  };

  return (
    <div className={`grid gap-8 ${compact ? "" : "lg:grid-cols-[1.55fr_1fr]"} lg:items-start`}>
      <div className="relative">
        <div className="frame frame-ink relative overflow-hidden bg-[#e6d3a8] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]">
          <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Illustrated map of the realm beneath Goblintown">
            <defs>
              <radialGradient id="mapBurn" cx="50%" cy="50%" r="70%">
                <stop offset="0.55" stopColor="#000" stopOpacity="0" />
                <stop offset="1" stopColor="#5a3d18" stopOpacity="0.5" />
              </radialGradient>
              <filter id="mapRough">
                <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" />
                <feDisplacementMap in="SourceGraphic" scale="3" />
              </filter>
              <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                <path d="M0,0V6" stroke={INK} strokeWidth="0.6" opacity="0.35" />
              </pattern>
            </defs>
            <rect width={W} height={H} fill="#e9d9b6" />
            {/* sea */}
            <path d="M0,260Q120,250 200,300Q260,340 230,420Q190,470 90,460Q30,455 0,480Z" fill="url(#hatch)" />
            <path d="M0,260Q120,250 200,300Q260,340 230,420Q190,470 90,460Q30,455 0,480" fill="none" stroke={INK} strokeWidth="1.4" filter="url(#mapRough)" />
            <g fill="none" stroke={INK} strokeWidth="1" opacity="0.6">
              <path d={carto.waves} />
            </g>
            <text x="92" y="380" fill={INK} opacity="0.7" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 15 }}>
              The Murmuring Mere
            </text>
            {/* river */}
            <path d="M720,40C700,120 640,170 600,230S520,330 560,400S700,470 660,560S560,650 600,700" fill="none" stroke={INK} strokeWidth="2.4" opacity="0.6" filter="url(#mapRough)" />
            <path d="M716,40C696,120 636,170 596,230S516,330 556,400S696,470 656,560S556,650 596,700" fill="none" stroke="#7d9a8e" strokeWidth="5" opacity="0.25" />
            {/* mountains & forests */}
            <g fill="none" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" filter="url(#mapRough)">
              <path d={carto.mountains} />
            </g>
            <g fill="#4a3a22" fillOpacity="0.18" stroke={INK} strokeWidth="0.9">
              <path d={carto.trees} />
            </g>
            <text x="640" y="70" fill={INK} opacity="0.75" style={{ fontFamily: "var(--font-title)", fontSize: 13, letterSpacing: "0.4em" }}>
              THE GRUMBLING PEAKS
            </text>
            <text x="230" y="330" fill={INK} opacity="0.75" style={{ fontFamily: "var(--font-title)", fontSize: 12, letterSpacing: "0.35em" }}>
              THE WHISPERWOOD
            </text>
            {/* routes */}
            <g fill="none" stroke="#7d2f22" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.75">
              {routes.map(([a, b]) => {
                const [x1, y1] = pos(a), [x2, y2] = pos(b);
                const mx = (x1 + x2) / 2 + (y2 - y1) * 0.18, my = (y1 + y2) / 2 - (x2 - x1) * 0.12;
                return <path key={a + b} d={`M${x1},${y1}Q${mx},${my} ${x2},${y2}`} />;
              })}
            </g>
            {/* compass rose */}
            <g transform="translate(905,615)" stroke={INK} fill="none" strokeWidth="1.2">
              <circle r="44" />
              <circle r="38" strokeDasharray="2 4" />
              <path d="M0,-58L8,0L0,58L-8,0Z" fill="#4a3a22" fillOpacity="0.35" />
              <path d="M-58,0L0,-8L58,0L0,8Z" fill="#4a3a22" fillOpacity="0.15" />
              <text y="-64" textAnchor="middle" fill={INK} stroke="none" style={{ fontFamily: "var(--font-title)", fontSize: 13 }}>
                N
              </text>
            </g>
            {/* cartouche */}
            <g transform="translate(500,655)">
              <path d="M-200,-26H200Q214,-26 214,-12V12Q214,26 200,26H-200Q-214,26 -214,12V-12Q-214,-26 -200,-26Z" fill="#efe2c3" stroke={INK} strokeWidth="1.4" />
              <path d="M-230,0H-214M214,0H230M-236,-8L-230,0L-236,8M236,-8L230,0L236,8" fill="none" stroke={INK} strokeWidth="1.2" />
              <text textAnchor="middle" y="7" fill={INK} style={{ fontFamily: "var(--font-display)", fontSize: 20, letterSpacing: "0.08em", fontWeight: 700 }}>
                The Realm Beneath Goblintown
              </text>
            </g>
            <text x="30" y="40" fill={INK} opacity="0.6" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 14 }}>
              Here be goblins
            </text>
            {/* frame */}
            <rect x="12" y="12" width={W - 24} height={H - 24} fill="none" stroke={INK} strokeWidth="2" />
            <rect x="20" y="20" width={W - 40} height={H - 40} fill="none" stroke={INK} strokeWidth="0.8" />
            <rect width={W} height={H} fill="url(#mapBurn)" />
          </svg>

          {landmarks.map((l, i) => {
            const isActive = l.id === activeId;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setActiveId(l.id)}
                onMouseEnter={() => setActiveId(l.id)}
                onFocus={() => setActiveId(l.id)}
                aria-pressed={isActive}
                aria-controls="landmark-detail"
                className="group absolute -translate-x-1/2 -translate-y-1/2 p-2"
                style={{ left: `${l.x}%`, top: `${l.y}%` }}
              >
                <span
                  className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 sm:h-11 sm:w-11 ${
                    isActive ? "marker-pulse scale-110 border-[#7d2f22] bg-[#7d2f22] text-parchment shadow-[0_0_24px_rgba(125,47,34,0.6)]" : "border-[#4a3a22] bg-[#efe2c3] text-[#4a3a22] group-hover:scale-110"
                  }`}
                >
                  <svg viewBox="-12 -12 24 24" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true">
                    <LandmarkIcon icon={l.icon} />
                  </svg>
                </span>
                <span
                  className={`pointer-events-none absolute left-1/2 top-full hidden -translate-x-1/2 whitespace-nowrap font-[family-name:var(--font-title)] text-[0.62rem] font-semibold tracking-[0.14em] text-[#3a2c18] uppercase sm:block ${
                    isActive ? "opacity-100" : "opacity-70"
                  }`}
                >
                  {l.name.replace(/^The /, "")}
                </span>
                <span className="sr-only">
                  Landmark {i + 1} of {landmarks.length}: {l.name}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-center text-sm italic text-parchment/60">Select a landmark to reveal its secrets. An illustrated story map — not a floor plan.</p>
      </div>

      <div id="landmark-detail" aria-live="polite" className="relative min-h-[520px]">
        <AnimatePresence mode="wait">
          <motion.article
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="frame surface-stone overflow-hidden"
          >
            <Media image={active.image} className="aspect-[16/10]" sizes="(min-width:1024px) 35vw, 100vw" />
            <div className="p-6 sm:p-8">
              <p className="eyebrow">{active.epithet}</p>
              <h3 className="title gold-foil mt-3 text-3xl">{active.name}</h3>
              <p className="mt-4 text-parchment/85">{active.description}</p>
              {character && (
                <p className="mt-5 text-[0.98rem] italic text-parchment/70">
                  Often frequented by{" "}
                  <Link href={`/lore/${character.slug}`} className="link-gold not-italic">
                    {character.name}
                  </Link>
                </p>
              )}
              <p className="mt-6 font-[family-name:var(--font-title)] text-[0.6rem] tracking-[0.25em] text-parchment/45 uppercase">Provisional creative concept</p>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
