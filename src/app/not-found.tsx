import Link from "next/link";
import { Embers } from "@/components/effects/Motion";
import { Rune } from "@/components/brand/Brand";

/** A lost goblin, a lantern and a way home. */
function LostGoblin() {
  return (
    <svg viewBox="0 0 320 300" className="h-auto w-64 sm:w-80" role="img" aria-label="A small lost goblin holding a lantern and an upside-down map">
      <defs>
        <radialGradient id="lantern404">
          <stop offset="0" stopColor="#fff2cf" />
          <stop offset="0.4" stopColor="#f3bd72" stopOpacity="0.6" />
          <stop offset="1" stopColor="#f3bd72" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="232" cy="170" r="110" fill="url(#lantern404)" className="rune-glow" />
      <ellipse cx="160" cy="282" rx="110" ry="12" fill="#000" opacity="0.5" />
      {/* body */}
      <path d="M118,280C112,230 120,190 160,186C200,190 208,230 202,280Z" fill="#2b3a2a" stroke="#0d130c" strokeWidth="3" />
      {/* ears */}
      <path d="M120,120C90,104 52,92 26,94C54,112 86,132 118,144Z" fill="#4b6b47" stroke="#1d2b1b" strokeWidth="3" />
      <path d="M200,120C230,104 268,92 294,94C266,112 234,132 202,144Z" fill="#4b6b47" stroke="#1d2b1b" strokeWidth="3" />
      {/* head */}
      <ellipse cx="160" cy="138" rx="50" ry="52" fill="#4b6b47" stroke="#1d2b1b" strokeWidth="3" />
      <ellipse cx="142" cy="132" rx="9" ry="11" fill="#f3e6b0" />
      <ellipse cx="178" cy="132" rx="9" ry="11" fill="#f3e6b0" />
      <circle cx="144" cy="135" r="4.5" fill="#1a1208" />
      <circle cx="176" cy="135" r="4.5" fill="#1a1208" />
      <path d="M130,114L150,120M190,114L170,120" stroke="#1d2b1b" strokeWidth="3" strokeLinecap="round" />
      <path d="M158,140Q166,160 174,152" fill="none" stroke="#1d2b1b" strokeWidth="3" />
      <path d="M146,170Q160,162 174,170" fill="none" stroke="#1d2b1b" strokeWidth="3" />
      {/* upside-down map */}
      <g transform="rotate(178 120 228)">
        <rect x="80" y="206" width="80" height="50" fill="#e9d9b6" stroke="#80613b" strokeWidth="2" />
        <path d="M90,220q10,-6 20,0t20,0M92,238l14,6l10,-10l20,8" fill="none" stroke="#7d2f22" strokeWidth="2" strokeDasharray="3 3" />
        <path d="M146,214l4,8l-8,0z" fill="#7d2f22" />
      </g>
      {/* lantern */}
      <path d="M204,206Q222,180 232,160" fill="none" stroke="#0d130c" strokeWidth="5" strokeLinecap="round" />
      <path d="M232,150V160" stroke="#0d130c" strokeWidth="3" />
      <path d="M220,160H244L248,196H216Z" fill="#f3dcaa" stroke="#0d130c" strokeWidth="3" />
      <path d="M232,160V196M216,178H248" stroke="#0d130c" strokeWidth="2" />
      <text x="70" y="70" fill="#c5a46d" style={{ fontFamily: "var(--font-display)", fontSize: 34 }}>
        ?
      </text>
      <text x="250" y="60" fill="#c5a46d" opacity="0.6" style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>
        ?
      </text>
    </svg>
  );
}

export default function NotFound() {
  return (
    <section className="surface-forest relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-20 pt-36 text-center">
      <Embers count={16} />
      <div className="fog-layer" aria-hidden="true" />
      <div className="relative max-w-2xl">
        <div className="flex justify-center">
          <LostGoblin />
        </div>
        <p className="eyebrow mt-8 flex items-center justify-center gap-3">
          <Rune i={1} size={16} /> Error 404 · Uncharted territory <Rune i={4} size={16} />
        </p>
        <h1 className="display gold-foil mt-5 text-4xl sm:text-6xl">You appear to have wandered beyond the known realm.</h1>
        <p className="lede mt-6 text-parchment/80">Even the goblins aren&rsquo;t sure how you got here. Their map is upside down, but ours isn&rsquo;t.</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/" className="btn btn-gold">
            Return to the Gate
          </Link>
          <Link href="/realm" className="btn btn-ghost">
            Consult the Map
          </Link>
        </div>
      </div>
    </section>
  );
}
