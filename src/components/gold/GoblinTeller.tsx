"use client";

/**
 * The Goblin Teller Machine (GTM) — website demonstration.
 * An animated goblin-operated banking kiosk. Answer a riddle to receive DEMO gold.
 */
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { riddles, checkRiddle } from "@/config/riddles";
import { useDemoProgress } from "@/lib/demoGold";

function Machine({ balance, mood }: { balance: number; mood: "idle" | "happy" | "puzzled" }) {
  return (
    <svg viewBox="0 0 400 560" className="h-auto w-full max-w-[380px]" role="img" aria-label={`Illustration of the Goblin Teller Machine showing a demonstration balance of ${balance} gold`}>
      <defs>
        <linearGradient id="gtmBrass" x1="0" x2="1">
          <stop offset="0" stopColor="#5a4426" />
          <stop offset="0.3" stopColor="#c5a46d" />
          <stop offset="0.55" stopColor="#f3dcaa" />
          <stop offset="0.8" stopColor="#9c7c4b" />
          <stop offset="1" stopColor="#4a361c" />
        </linearGradient>
        <linearGradient id="gtmWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2614" />
          <stop offset="1" stopColor="#1a0f07" />
        </linearGradient>
        <radialGradient id="gtmScreen" cx="50%" cy="45%" r="65%">
          <stop offset="0" stopColor="#fff2cf" />
          <stop offset="0.7" stopColor="#e9d0a0" />
          <stop offset="1" stopColor="#b8935a" />
        </radialGradient>
      </defs>
      {/* goblin operator peeking over the top */}
      <motion.g animate={{ y: mood === "happy" ? -14 : mood === "puzzled" ? 4 : [0, -4, 0] }} transition={mood === "idle" ? { repeat: Infinity, duration: 3.6 } : { type: "spring", stiffness: 200 }}>
        <path d="M140,96C110,80 60,62 30,58C62,82 98,104 140,118Z" fill="#3d5a3a" stroke="#1d2b1b" strokeWidth="3" />
        <path d="M260,96C290,80 340,62 370,58C338,82 302,104 260,118Z" fill="#3d5a3a" stroke="#1d2b1b" strokeWidth="3" />
        <ellipse cx="200" cy="104" rx="72" ry="60" fill="#4b6b47" stroke="#1d2b1b" strokeWidth="3" />
        <motion.g animate={{ scaleY: [1, 1, 0.1, 1] }} transition={{ repeat: Infinity, duration: 4, times: [0, 0.9, 0.95, 1] }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <ellipse cx="174" cy="96" rx="10" ry={mood === "puzzled" ? 6 : 11} fill="#f3e6b0" />
          <ellipse cx="226" cy="96" rx="10" ry="11" fill="#f3e6b0" />
          <circle cx="176" cy="98" r="5" fill="#1a1208" />
          <circle cx="228" cy="98" r="5" fill="#1a1208" />
        </motion.g>
        <circle cx="226" cy="96" r="17" fill="none" stroke="#c5a46d" strokeWidth="3" />
        <path d="M196,104Q204,126 214,118" fill="none" stroke="#1d2b1b" strokeWidth="3" />
        {mood === "happy" && <path d="M178,132Q200,148 222,132" fill="none" stroke="#1d2b1b" strokeWidth="3" />}
        {/* little hands gripping the cabinet */}
        <ellipse cx="128" cy="150" rx="16" ry="10" fill="#4b6b47" stroke="#1d2b1b" strokeWidth="3" />
        <ellipse cx="272" cy="150" rx="16" ry="10" fill="#4b6b47" stroke="#1d2b1b" strokeWidth="3" />
      </motion.g>
      {/* cabinet */}
      <path d="M70,560V230Q70,150 200,150Q330,150 330,230V560Z" fill="url(#gtmWood)" stroke="#120a04" strokeWidth="4" />
      <path d="M82,560V234Q82,164 200,164Q318,164 318,234V560" fill="none" stroke="url(#gtmBrass)" strokeWidth="5" />
      <text x="200" y="208" textAnchor="middle" fill="#e6c98e" style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, letterSpacing: "0.1em" }}>
        G·T·M
      </text>
      <text x="200" y="228" textAnchor="middle" fill="#c5a46d" opacity="0.8" style={{ fontFamily: "var(--font-title)", fontSize: 9, letterSpacing: "0.3em" }}>
        GOBLIN TELLER MACHINE
      </text>
      {/* screen */}
      <rect x="110" y="246" width="180" height="120" rx="6" fill="#120a04" stroke="url(#gtmBrass)" strokeWidth="6" />
      <rect x="120" y="256" width="160" height="100" rx="3" fill="url(#gtmScreen)" />
      <text x="200" y="284" textAnchor="middle" fill="#5a4426" style={{ fontFamily: "var(--font-title)", fontSize: 10, letterSpacing: "0.25em" }}>
        DEMO BALANCE
      </text>
      <text x="200" y="330" textAnchor="middle" fill="#3b2614" style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 700 }}>
        {balance}
      </text>
      <text x="200" y="348" textAnchor="middle" fill="#5a4426" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 12 }}>
        goblin gold (no real value)
      </text>
      {/* gears */}
      {[
        [118, 420, 26, 1],
        [160, 444, 18, -1],
        [282, 420, 26, -1],
      ].map(([x, y, r, dir], i) => (
        <motion.g key={i} style={{ transformBox: "fill-box", transformOrigin: "center" }} animate={{ rotate: 360 * dir }} transition={{ repeat: Infinity, duration: 9 + i * 3, ease: "linear" }}>
          <circle cx={x} cy={y} r={r} fill="none" stroke="url(#gtmBrass)" strokeWidth="6" strokeDasharray="6 5" />
          <circle cx={x} cy={y} r={r * 0.45} fill="#80613b" />
        </motion.g>
      ))}
      {/* coin slot and tray */}
      <rect x="180" y="400" width="40" height="8" rx="4" fill="#050302" stroke="#c5a46d" strokeWidth="2" />
      <path d="M130,492H270V522Q200,540 130,522Z" fill="#120a04" stroke="url(#gtmBrass)" strokeWidth="4" />
      <AnimatePresence>
        {mood === "happy" &&
          [0, 1, 2, 3, 4].map((i) => (
            <motion.ellipse
              key={i}
              cx={170 + i * 15}
              rx="12"
              ry="5"
              fill="#f3dcaa"
              stroke="#80613b"
              strokeWidth="2"
              initial={{ cy: 410, opacity: 0 }}
              animate={{ cy: 508 - (i % 2) * 4, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: i * 0.12, type: "spring", stiffness: 120, damping: 10 }}
            />
          ))}
      </AnimatePresence>
      {/* rivets */}
      {[100, 300].map((x) => [260, 330, 470].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill="#c5a46d" />))}
    </svg>
  );
}

export function GoblinTeller() {
  const { state, award } = useDemoProgress();
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [mood, setMood] = useState<"idle" | "happy" | "puzzled">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const id = useId();
  const riddle = riddles[index % riddles.length];
  const solved = state.solved.includes(riddle.id);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!guess.trim()) return;
    if (checkRiddle(riddle, guess)) {
      const fresh = award(riddle.id, riddle.reward);
      setMood("happy");
      setMessage(fresh ? `Correct! The GTM dispenses ${riddle.reward} demonstration gold.` : "Correct again — but the GTM only pays once per riddle. Gribble insists.");
    } else {
      setMood("puzzled");
      setMessage("The machine rattles doubtfully. Try again, or ask for a hint.");
    }
  }

  function next() {
    setIndex((i) => i + 1);
    setGuess("");
    setMood("idle");
    setMessage(null);
    setShowHint(false);
  }

  return (
    <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
      <div className="flex justify-center">
        <Machine balance={state.gold} mood={mood} />
      </div>
      <div className="frame surface-stone p-6 sm:p-8">
        <p className="eyebrow">Riddle from {riddle.from}</p>
        <p className="mt-4 font-[family-name:var(--font-serif)] text-2xl italic leading-snug text-parchment">&ldquo;{riddle.prompt}&rdquo;</p>
        <form onSubmit={submit} className="mt-6 grid gap-3">
          <label htmlFor={id} className="field-label">
            Your answer
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input id={id} className="input" value={guess} onChange={(e) => setGuess(e.target.value)} autoComplete="off" placeholder="Speak, adventurer…" />
            <button type="submit" className="btn btn-gold">
              Insert Answer
            </button>
          </div>
        </form>
        <div aria-live="polite" className="mt-4 min-h-[1.6em] text-[1.02rem] text-candle">
          {message}
        </div>
        <div className="mt-4 flex flex-wrap gap-5 text-sm">
          <button type="button" className="link-gold" onClick={() => setShowHint(true)} disabled={showHint}>
            {showHint ? `Hint: ${riddle.hint}` : "Request a hint"}
          </button>
          <button type="button" className="link-gold" onClick={next}>
            {solved ? "Next riddle →" : "Try a different riddle"}
          </button>
        </div>
        <p className="mt-8 border-t border-gold/15 pt-4 text-[0.82rem] leading-relaxed text-parchment/55">
          <strong className="text-parchment/75">Website demonstration only.</strong> Demo gold is stored in your browser, has no monetary value, cannot be redeemed and is not connected to
          rewards at the physical attraction.
        </p>
      </div>
    </div>
  );
}
