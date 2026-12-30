import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/effects/Motion";
import { Corners, DemoNotice, Divider } from "@/components/ui/Ornament";
import { Rune } from "@/components/brand/Brand";
import { quests, difficultyLabels } from "@/config/quests";
import { getCharacter } from "@/config/characters";
import { landmarks } from "@/config/realm";
import { media } from "@/config/media";
import { cta } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Quests — Preview the Stories of Goblintown",
  description: "Preview original Goblintown quest concepts: The Lost Goblin Treasure, The Mystery of the Forgotten Rune, The Wizard's Missing Spellbook and more. Family-friendly adventures in Sault Ste. Marie.",
  path: "/quests",
});

function Difficulty({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-3" aria-label={`Difficulty ${level} of 5: ${difficultyLabels[level]}`}>
      <span className="flex gap-1" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <svg key={n} width="12" height="12" viewBox="0 0 10 10">
            <path d="M5 0L10 5L5 10L0 5Z" fill={n <= level ? "#7d2f22" : "none"} stroke="#7d2f22" strokeWidth="1" />
          </svg>
        ))}
      </span>
      <span className="font-[family-name:var(--font-title)] text-[0.66rem] tracking-[0.2em] text-ink/70 uppercase">{difficultyLabels[level]}</span>
    </div>
  );
}

export default function QuestsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Quest Board"
        title="Every Adventurer Has a Story."
        lede="Pin a notice, gather your companions and set out. These sample quests are a glimpse of the tales being written beneath the hill."
        image={media.environments.guild}
        short
      />
      <section className="surface-forest py-20 sm:py-28">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
          <DemoNotice className="mx-auto max-w-3xl">
            <strong>Preview concepts.</strong> These quests illustrate the kinds of stories we&rsquo;re developing. Final quests, difficulty and age guidance will be confirmed before opening
            — and we&rsquo;ll never publish the solutions.
          </DemoNotice>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {quests.map((q, i) => {
              const giver = getCharacter(q.giver);
              const place = landmarks.find((l) => l.id === q.landmark);
              return (
                <Reveal key={q.slug} delay={(i % 2) * 0.1} as="article" className={i === 0 ? "md:col-span-2" : ""}>
                  <div
                    id={q.slug}
                    className={`surface-parchment frame relative h-full scroll-mt-28 p-8 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.9)] sm:p-10 ${i % 2 ? "md:rotate-[0.6deg]" : "md:-rotate-[0.5deg]"}`}
                  >
                    <Corners className="text-bronze/50" />
                    <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-[#7d2f22] shadow-[0_2px_6px_rgba(0,0,0,0.5)]" />
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <p className="eyebrow">Quest {String(i + 1).padStart(2, "0")} · Preview concept</p>
                      <Difficulty level={q.difficulty} />
                    </div>
                    <h2 className="display mt-5 text-3xl text-ink sm:text-4xl">{q.title}</h2>
                    <p className="mt-4 font-[family-name:var(--font-serif)] text-xl italic text-[#7d2f22]">{q.hook}</p>
                    <Divider tone="ink" className="my-6 justify-start [&>span:first-child]:hidden" />
                    <div className={`prose-kingdom text-ink/80 ${i === 0 ? "md:columns-2 md:gap-12" : ""}`}>
                      {q.narrative.map((n) => (
                        <p key={n}>{n}</p>
                      ))}
                    </div>
                    <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/15 pt-6 text-[0.98rem] sm:grid-cols-4">
                      <div>
                        <dt className="field-label">Family suitability</dt>
                        <dd className="text-ink/85">{q.ages}</dd>
                      </div>
                      <div>
                        <dt className="field-label">Party</dt>
                        <dd className="text-ink/85">{q.party}</dd>
                      </div>
                      <div>
                        <dt className="field-label">Quest giver</dt>
                        <dd>
                          {giver && (
                            <Link href={`/lore/${giver.slug}`} className="text-[#7d2f22] underline decoration-[#7d2f22]/30 underline-offset-4">
                              {giver.name}
                            </Link>
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt className="field-label">Begins at</dt>
                        <dd className="text-ink/85">{place?.name}</dd>
                      </div>
                    </dl>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {q.skills.map((s) => (
                        <span key={s} className="border border-ink/25 px-2.5 py-1 font-[family-name:var(--font-title)] text-[0.62rem] tracking-[0.18em] text-ink/70 uppercase">
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="mt-6 flex items-center gap-3 italic text-ink/60">
                      <Rune i={i} size={18} className="text-bronze" /> A whisper: &ldquo;{q.whisper}&rdquo;
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-20 text-center">
            <p className="lede text-parchment/80">The quest board is filling up. Be first to know when the gates open.</p>
            <Link href={cta.primary.href} className="btn btn-gold mt-8">
              {cta.primary.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
