import { useId } from "react";

/** Original rune glyphs used throughout the identity (hand-drawn, not from any real alphabet). */
export const RUNES = [
  "M0,-10V10M0,-4L6,-10M0,2L-6,-4",
  "M0,-10V10M-6,-10L0,-4L6,-10",
  "M0,-10V10M0,-10L6,-4L0,2",
  "M-6,-10L6,10M6,-10L-6,10M-6,0H6",
  "M0,-10V10M-5,-2L5,4",
  "M-5,-10V10M5,-10V10M-5,-3L5,3",
  "M0,-10V10M0,0L6,6M0,0L-6,6",
  "M-6,10L0,-10L6,10M-3,2H3",
];

export function Rune({ i = 0, size = 20, className = "" }: { i?: number; size?: number; className?: string }) {
  return (
    <svg viewBox="-12 -12 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path d={RUNES[i % RUNES.length]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * GOBLINTOWN wordmark — engraved metallic lettering with rune flourishes.
 * Built as live SVG so it stays crisp from favicon-adjacent sizes to billboards.
 */
export function Wordmark({ className = "", tagline = false }: { className?: string; tagline?: boolean }) {
  const id = useId().replace(/:/g, "");
  const h = tagline ? 190 : 150;
  return (
    <svg viewBox={`0 0 1000 ${h}`} className={className} role="img" aria-label="Goblintown">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff0c9" />
          <stop offset="0.28" stopColor="#e6c98e" />
          <stop offset="0.5" stopColor="#c5a46d" />
          <stop offset="0.64" stopColor="#80613b" />
          <stop offset="0.82" stopColor="#d9bb84" />
          <stop offset="1" stopColor="#f6e2b3" />
        </linearGradient>
        <filter id={`${id}e`} x="-5%" y="-20%" width="110%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="0" floodColor="#000" floodOpacity="0.75" />
          <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#f3bd72" floodOpacity="0.22" />
        </filter>
      </defs>
      <g fill="none" stroke={`url(#${id}g)`} strokeWidth="1.5" strokeLinecap="round">
        {/* top rule with central diamond */}
        <path d="M120,18H455M545,18H880" />
        <path d="M500,6L512,18L500,30L488,18Z" fill={`url(#${id}g)`} />
        <path d="M465,18h10M525,18h10" />
        {/* bottom rule */}
        <path d="M60,128H430M570,128H940" />
        <path d="M430,128q35,-14 70,0q35,14 70,0" />
      </g>
      <g fill={`url(#${id}g)`} opacity="0.9">
        {[150, 850].map((x, i) => (
          <g key={x} transform={`translate(${x},18) scale(0.9)`}>
            <path d={RUNES[i + 2]} fill="none" stroke={`url(#${id}g)`} strokeWidth="2" />
          </g>
        ))}
      </g>
      <text
        x="500"
        y="106"
        textAnchor="middle"
        fill={`url(#${id}g)`}
        filter={`url(#${id}e)`}
        style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 92, letterSpacing: "0.04em" }}
      >
        GOBLINTOWN
      </text>
      <text
        x="500"
        y="106"
        textAnchor="middle"
        fill="none"
        stroke="#2a2116"
        strokeOpacity="0.35"
        strokeWidth="1"
        style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 92, letterSpacing: "0.04em" }}
      >
        GOBLINTOWN
      </text>
      {tagline && (
        <text
          x="500"
          y="172"
          textAnchor="middle"
          fill="#e9d9b6"
          style={{ fontFamily: "var(--font-title)", fontSize: 20, letterSpacing: "0.42em" }}
        >
          BEYOND THE ORDINARY · BENEATH THE ENCHANTED
        </text>
      )}
    </svg>
  );
}

/**
 * The Goblintown crest — a rune ring around a gate arch, crossed wand and Goblin Gold coin.
 * Designed to reproduce as a single-colour emboss on wands, coins, signage and membership cards.
 */
export function Crest({ className = "", mono = false }: { className?: string; mono?: boolean }) {
  const id = useId().replace(/:/g, "");
  const paint = mono ? "currentColor" : `url(#${id}c)`;
  const ringRunes = Array.from({ length: 16 }, (_, i) => i);
  return (
    <svg viewBox="-110 -110 220 220" className={className} role="img" aria-label="Goblintown crest">
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="-1" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#fff0c9" />
          <stop offset="0.45" stopColor="#c5a46d" />
          <stop offset="0.7" stopColor="#80613b" />
          <stop offset="1" stopColor="#e6c98e" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={paint} strokeLinecap="round" strokeLinejoin="round">
        <circle r="104" strokeWidth="2" />
        <circle r="96" strokeWidth="1" />
        <circle r="74" strokeWidth="2" />
        {ringRunes.map((i) => {
          const a = (i / ringRunes.length) * Math.PI * 2;
          return (
            <g key={i} transform={`translate(${Math.sin(a) * 85},${-Math.cos(a) * 85}) rotate(${(a * 180) / Math.PI}) scale(0.42)`}>
              <path d={RUNES[i % RUNES.length]} strokeWidth="3.2" />
            </g>
          );
        })}
        {/* gate arch */}
        <path d="M-38,46V-6A38,38 0 0 1 38,-6V46" strokeWidth="5" />
        <path d="M-26,46V-4A26,26 0 0 1 26,-4V46" strokeWidth="1.5" />
        <path d="M-52,46H52" strokeWidth="3" />
        {/* keystone */}
        <path d="M-7,-50L7,-50L5,-38L-5,-38Z" fill={paint} strokeWidth="1" />
        {/* wand crossing the gate */}
        <path d="M-50,40L46,-48" strokeWidth="4.5" />
        <circle cx="49" cy="-51" r="4" fill={paint} stroke="none" />
        <path d="M-44,34l6,6M-38,28l6,6" strokeWidth="2" />
        {/* Goblin Gold coin */}
        <circle cy="18" r="15" strokeWidth="3" fill={mono ? "none" : "rgba(16,26,21,0.85)"} />
        <path d="M0,8V28M0,12L5,8M0,18L-5,14" strokeWidth="2.2" />
      </g>
    </svg>
  );
}
