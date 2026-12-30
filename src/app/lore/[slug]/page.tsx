import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { characters, getCharacter } from "@/config/characters";
import { landmarks } from "@/config/realm";
import { quests } from "@/config/quests";
import { Media } from "@/components/ui/MediaFigure";
import { Corners, Divider } from "@/components/ui/Ornament";
import { Reveal } from "@/components/effects/Motion";
import { CharacterStage } from "@/components/lore/CharacterStage";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return characters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCharacter(slug);
  if (!c) return {};
  return pageMetadata({ title: `${c.name}, ${c.title}`, description: `${c.short} Meet ${c.name}, an original character of Goblintown.`, path: `/lore/${c.slug}`, image: c.portrait.src });
}

export default async function CharacterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCharacter(slug);
  if (!c) notFound();
  const idx = characters.findIndex((x) => x.slug === c.slug);
  const prev = characters[(idx - 1 + characters.length) % characters.length];
  const next = characters[(idx + 1) % characters.length];
  const haunts = landmarks.filter((l) => l.character === c.slug);
  const theirQuests = quests.filter((q) => q.giver === c.slug);

  return (
    <article>
      <CharacterStage character={c} />

      <section className="surface-parchment py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1200px] gap-16 px-5 lg:grid-cols-[1.4fr_1fr] lg:px-10">
          <div>
            <p className="eyebrow">Biography</p>
            <h2 className="title mt-3 text-4xl text-ink">The Tale of {c.name}</h2>
            <Divider tone="ink" className="my-6 justify-start [&>span:first-child]:hidden" />
            <div className="prose-kingdom text-[1.15rem] text-ink/85">
              {c.biography.map((b, i) => (
                <p key={b} className={i === 0 ? "dropcap" : ""}>
                  {b}
                </p>
              ))}
            </div>
            <div className="mt-12 grid gap-6">
              {c.quotes.slice(1).map((q) => (
                <blockquote key={q} className="border-l-2 border-[#7d2f22] pl-6 font-[family-name:var(--font-serif)] text-2xl italic text-ink/85">
                  &ldquo;{q}&rdquo;
                </blockquote>
              ))}
            </div>
          </div>
          <aside className="grid content-start gap-8">
            <div className="frame frame-ink relative bg-[#f3e8cf]/70 p-7">
              <Corners className="text-bronze/50" />
              <p className="eyebrow">Ledger of facts</p>
              <dl className="mt-5 grid gap-4">
                {c.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="field-label">{f.label}</dt>
                    <dd className="text-ink/85">{f.value}</dd>
                  </div>
                ))}
                <div>
                  <dt className="field-label">Temperament</dt>
                  <dd className="text-ink/85">{c.personality.join(" · ")}</dd>
                </div>
              </dl>
            </div>
            {haunts.map((h) => (
              <Link key={h.id} href={`/realm#${h.id}`} className="group block">
                <div className="frame relative aspect-[16/10] overflow-hidden">
                  <Media image={h.image} className="absolute inset-0 transition-transform duration-1000 group-hover:scale-105" sizes="400px" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <p className="absolute bottom-3 left-4 font-[family-name:var(--font-title)] text-xs tracking-[0.2em] text-parchment uppercase">Found in · {h.name}</p>
                </div>
              </Link>
            ))}
            {theirQuests.length > 0 && (
              <div>
                <p className="eyebrow">Quests offered (preview)</p>
                <ul className="mt-3 grid gap-2">
                  {theirQuests.map((q) => (
                    <li key={q.slug}>
                      <Link href={`/quests#${q.slug}`} className="title text-lg text-[#7d2f22] hover:underline">
                        {q.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <nav aria-label="More characters" className="surface-stone">
        <div className="mx-auto grid max-w-[1400px] sm:grid-cols-2">
          {[
            [prev, "Previous", ArrowLeft],
            [next, "Next", ArrowRight],
          ].map(([ch, label, Icon]) => {
            const character = ch as typeof c;
            const I = Icon as typeof ArrowLeft;
            return (
              <Reveal key={label as string}>
                <Link href={`/lore/${character.slug}`} className="group flex items-center gap-6 border-gold/15 p-8 transition-colors hover:bg-gold/5 sm:border-r sm:p-12">
                  <I className="h-5 w-5 flex-none text-gold" aria-hidden="true" />
                  <div>
                    <p className="eyebrow">{label as string} inhabitant</p>
                    <p className="title mt-2 text-2xl text-parchment group-hover:text-candle">{character.name}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </nav>
    </article>
  );
}
