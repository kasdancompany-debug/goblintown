"use client";

/**
 * The Adventurer's Guild — lightweight online prototype.
 * - Progress lives ONLY in this browser (localStorage). No email, photos or personal data.
 * - Kids are encouraged to choose an invented adventurer name, never their real full name.
 * Future accounts should be parent-managed and designed for Canadian privacy law (PIPEDA).
 */
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Dices, Printer, RotateCcw } from "lucide-react";
import { adventurerClasses, nameParts } from "@/config/guild";
import { wands } from "@/config/wands";
import { riddles, checkRiddle } from "@/config/riddles";
import { useDemoProgress } from "@/lib/demoGold";
import { Crest, Rune, Wordmark } from "@/components/brand/Brand";
import { Media } from "@/components/ui/MediaFigure";
import { Corners, DemoNotice } from "@/components/ui/Ornament";

const STEPS = ["Name", "Class", "Wand", "Riddle", "Certificate"];
const CLEAN = /^[\p{L}\s'’-]{2,32}$/u;

export function GuildPrototype() {
  const { state, update, award, reset } = useDemoProgress();
  const derived = state.certificate ? 4 : state.solved.length ? 4 : state.wandId ? 3 : state.classId ? 2 : state.name ? 1 : 0;
  const [step, setStep] = useState<number | null>(null);
  const current = step ?? derived;
  const [nameDraft, setNameDraft] = useState("");
  const [nameErr, setNameErr] = useState<string | null>(null);
  const [guess, setGuess] = useState("");
  const [riddleMsg, setRiddleMsg] = useState<string | null>(null);
  const riddle = riddles.find((r) => !state.solved.includes(r.id)) ?? riddles[0];
  const cls = adventurerClasses.find((c) => c.id === state.classId);
  const wand = wands.find((w) => w.id === state.wandId);

  const roll = () => setNameDraft(`${nameParts.first[Math.floor(Math.random() * nameParts.first.length)]} ${nameParts.last[Math.floor(Math.random() * nameParts.last.length)]}`);

  function saveName(e: React.FormEvent) {
    e.preventDefault();
    const n = nameDraft.trim();
    if (!CLEAN.test(n)) return setNameErr("Use 2–32 letters. Invented names are best!");
    update({ name: n, startedAt: state.startedAt ?? new Date().toISOString() });
    setNameErr(null);
    setStep(1);
  }

  function solve(e: React.FormEvent) {
    e.preventDefault();
    if (checkRiddle(riddle, guess)) {
      award(riddle.id, riddle.reward);
      setRiddleMsg(`Splendid! +${riddle.reward} demonstration gold.`);
      setGuess("");
    } else setRiddleMsg("Not quite. Think like a goblin…");
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <ol className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Guild progress">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                disabled={i > derived}
                onClick={() => setStep(i)}
                aria-current={i === current ? "step" : undefined}
                className={`flex items-center gap-2 font-[family-name:var(--font-title)] text-[0.7rem] tracking-[0.2em] uppercase ${i === current ? "text-candle" : i <= derived ? "text-parchment/75 hover:text-candle" : "text-parchment/25"}`}
              >
                <Rune i={i} size={16} /> {s}
              </button>
            </li>
          ))}
        </ol>

        <div className="frame surface-stone relative mt-8 min-h-[460px] p-6 sm:p-10">
          <Corners />
          <AnimatePresence mode="wait">
            <motion.div key={current} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
              {current === 0 && (
                <form onSubmit={saveName}>
                  <h2 className="title text-3xl">What shall the Guild call you?</h2>
                  <p className="mt-2 text-parchment/65">Choose an invented adventurer name — please don&rsquo;t use your real full name.</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="adv-name" className="sr-only">
                      Adventurer name
                    </label>
                    <input id="adv-name" className="input" value={nameDraft} onChange={(e) => setNameDraft(e.target.value)} placeholder="e.g. Pip Lanternfoot" maxLength={32} aria-invalid={nameErr ? true : undefined} aria-describedby={nameErr ? "name-err" : undefined} />
                    <button type="button" className="btn btn-ghost" onClick={roll}>
                      <Dices className="h-4 w-4" aria-hidden="true" /> Roll a name
                    </button>
                  </div>
                  {nameErr && (
                    <p id="name-err" className="field-error mt-2" role="alert">
                      {nameErr}
                    </p>
                  )}
                  <button type="submit" className="btn btn-gold mt-8">
                    Sign the Guild Roll
                  </button>
                </form>
              )}
              {current === 1 && (
                <div>
                  <h2 className="title text-3xl">Choose your calling, {state.name.split(" ")[0]}</h2>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Adventurer class">
                    {adventurerClasses.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        role="radio"
                        aria-checked={state.classId === c.id}
                        onClick={() => {
                          update({ classId: c.id });
                          setStep(2);
                        }}
                        className={`group border p-5 text-left transition-colors ${state.classId === c.id ? "border-candle bg-candle/10" : "border-gold/20 hover:border-candle"}`}
                      >
                        <span className="flex items-center gap-3" style={{ color: c.accent }}>
                          <Rune i={c.rune} size={22} />
                          <span className="title text-xl text-parchment">{c.name}</span>
                        </span>
                        <span className="mt-2 block font-[family-name:var(--font-serif)] italic" style={{ color: c.accent }}>
                          &ldquo;{c.motto}&rdquo;
                        </span>
                        <span className="mt-1 block text-[0.95rem] text-parchment/65">{c.body}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {current === 2 && (
                <div>
                  <h2 className="title text-3xl">A wand is choosing you…</h2>
                  <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4" role="radiogroup" aria-label="Wand">
                    {wands.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        role="radio"
                        aria-checked={state.wandId === w.id}
                        onClick={() => {
                          update({ wandId: w.id });
                          setStep(3);
                        }}
                        className={`group border text-left transition-colors ${state.wandId === w.id ? "border-candle" : "border-gold/20 hover:border-candle"}`}
                      >
                        <Media image={w.image} className="aspect-[4/5]" sizes="200px" />
                        <span className="block p-3 font-[family-name:var(--font-title)] text-[0.7rem] leading-snug tracking-[0.12em] text-parchment uppercase">{w.name.replace(/^The /, "")}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {current === 3 && (
                <form onSubmit={solve}>
                  <p className="eyebrow">A riddle from {riddle.from}</p>
                  <p className="mt-4 font-[family-name:var(--font-serif)] text-2xl italic leading-snug">&ldquo;{riddle.prompt}&rdquo;</p>
                  <label htmlFor="guild-guess" className="field-label mt-8 block">
                    Your answer
                  </label>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <input id="guild-guess" className="input" value={guess} onChange={(e) => setGuess(e.target.value)} autoComplete="off" />
                    <button type="submit" className="btn btn-gold">
                      Answer
                    </button>
                  </div>
                  <p aria-live="polite" className="mt-4 min-h-[1.5em] text-candle">
                    {riddleMsg}
                  </p>
                  <p className="text-sm italic text-parchment/50">Hint: {riddle.hint}</p>
                  {state.solved.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-ghost mt-8"
                      onClick={() => {
                        update({ certificate: true });
                        setStep(4);
                      }}
                    >
                      Claim your certificate
                    </button>
                  )}
                </form>
              )}
              {current === 4 && (
                <div>
                  <div id="certificate" className="surface-parchment frame relative p-8 text-center sm:p-12">
                    <Corners className="text-bronze/60" />
                    <Wordmark className="mx-auto h-10 w-auto" />
                    <p className="eyebrow mt-6">Certificate of the Adventurer&rsquo;s Guild</p>
                    <p className="mt-6 font-[family-name:var(--font-serif)] italic text-ink/70">Let it be known throughout the kingdom that</p>
                    <p className="display mt-3 text-4xl text-ink sm:text-5xl">{state.name}</p>
                    <p className="mt-4 text-ink/80">
                      has been welcomed as a <strong>{cls?.name ?? "Adventurer"}</strong>, bearer of <strong>{wand?.name ?? "a wand"}</strong>, and has earned{" "}
                      <strong>{state.gold} demonstration gold</strong>.
                    </p>
                    <Crest className="mx-auto mt-8 h-24 w-24" />
                    <p className="mt-4 text-[0.7rem] tracking-[0.2em] text-ink/50 uppercase">Online prototype · Demonstration only · No real-world value</p>
                  </div>
                  <div className="no-print mt-6 flex flex-wrap gap-4">
                    <button type="button" className="btn btn-gold" onClick={() => window.print()}>
                      <Printer className="h-4 w-4" aria-hidden="true" /> Print certificate
                    </button>
                    <button type="button" className="btn btn-ghost" onClick={() => setStep(3)}>
                      Solve more riddles
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="frame surface-stone relative p-7" aria-live="polite">
          <Corners />
          <p className="eyebrow">Your local progress</p>
          <dl className="mt-5 grid gap-4">
            <div>
              <dt className="field-label">Adventurer</dt>
              <dd className="title text-xl">{state.name || "—"}</dd>
            </div>
            <div>
              <dt className="field-label">Class</dt>
              <dd>{cls?.name ?? "—"}</dd>
            </div>
            <div>
              <dt className="field-label">Wand</dt>
              <dd>{wand?.name ?? "—"}</dd>
            </div>
            <div>
              <dt className="field-label">Demo gold</dt>
              <dd className="display gold-foil text-4xl">{state.gold}</dd>
            </div>
            <div>
              <dt className="field-label">Riddles solved</dt>
              <dd>
                {state.solved.length} of {riddles.length}
              </dd>
            </div>
          </dl>
          <button
            type="button"
            className="link-gold mt-6 inline-flex items-center gap-2 text-sm"
            onClick={() => {
              if (window.confirm("Erase your demonstration progress from this browser?")) {
                reset();
                setStep(0);
                setNameDraft("");
              }
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Start over
          </button>
        </div>
        <DemoNotice className="mt-6">
          Progress is saved only in this browser. We don&rsquo;t collect names, emails or photos here, and demo gold isn&rsquo;t connected to the physical attraction.
        </DemoNotice>
      </aside>
    </div>
  );
}
