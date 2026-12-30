import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/effects/Motion";
import { Media } from "@/components/ui/MediaFigure";
import { Divider, SectionHeading } from "@/components/ui/Ornament";
import { Rune } from "@/components/brand/Brand";
import { characters } from "@/config/characters";
import { goblinSociety, legendaryAdventurers, loreEras, loreTraditions } from "@/config/lore";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Characters & Lore — The Mythology of Goblintown",
  description: "Meet Donobaris, Gribble Goldtooth, Bramblewick, Captain Ironroot and the Shadow Merchant, and discover the history, traditions and legends of the kingdom beneath Goblintown.",
  path: "/lore",
});

export default function LorePage() {
  return (
    <>
      <PageHero
        eyebrow="Characters & Lore"
        title="What Will You Discover Beneath Goblintown?"
        lede="A kingdom with a long memory, a short temper about its gold, and a very large number of hats."
        image={media.environments.runeChamber}
        tint="cool"
      />

      {/* characters gallery — staggered film-poster grid */}
      <section className="bg-[#070a08] py-24 sm:py-32" aria-labelledby="inhabitants">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <SectionHeading eyebrow="The Inhabitants" title={<span id="inhabitants">Those Who Dwell Beneath</span>} />
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {characters.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 0.08} className={i % 2 ? "lg:mt-16" : ""}>
                <Link href={`/lore/${c.slug}`} className="group block">
                  <div className="frame image-sheen relative aspect-[4/5] overflow-hidden">
                    <Media image={c.portrait} className="absolute inset-0 transition-transform duration-[1500ms] group-hover:scale-105" sizes="(min-width:1024px) 20vw, 50vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="eyebrow !text-[0.6rem]" style={{ color: c.accent }}>
                        {c.title}
                      </p>
                      <p className="title mt-2 text-2xl text-parchment">{c.name}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[0.98rem] italic text-parchment/60">&ldquo;{c.quote}&rdquo;</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* history — illuminated timeline on parchment */}
      <section className="surface-parchment py-24 sm:py-32" aria-labelledby="history">
        <div className="mx-auto max-w-5xl px-5">
          <SectionHeading eyebrow="A history of the kingdom" title={<span id="history">The Chronicle of Ages</span>} tone="ink" />
          <ol className="relative mt-16 border-l border-ink/25 pl-8 sm:pl-12">
            {loreEras.map((e, i) => (
              <Reveal as="li" key={e.era} className="relative pb-14 last:pb-0">
                <span className="absolute -left-[calc(2rem+9px)] top-1 flex h-[18px] w-[18px] items-center justify-center bg-[#e9d9b6] text-bronze sm:-left-[calc(3rem+9px)]">
                  <Rune i={i} size={18} />
                </span>
                <p className="eyebrow">{e.era}</p>
                <h3 className="title mt-2 text-3xl text-ink">{e.title}</h3>
                <p className={`mt-4 max-w-3xl text-[1.12rem] text-ink/80 ${i === 0 ? "dropcap" : ""}`}>{e.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* traditions & society — two-column codex */}
      <section className="surface-stone py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1300px] gap-16 px-5 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="eyebrow">Magical traditions</p>
            <h2 className="title gold-foil mt-4 text-4xl">The Old Ways</h2>
            <dl className="mt-10 grid gap-8">
              {loreTraditions.map((t) => (
                <div key={t.title}>
                  <dt className="title text-xl text-candle">{t.title}</dt>
                  <dd className="mt-2 text-parchment/75">{t.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="eyebrow">Goblin society</p>
            <h2 className="title gold-foil mt-4 text-4xl">Life Beneath the Hill</h2>
            <dl className="mt-10 grid gap-8">
              {goblinSociety.map((t) => (
                <div key={t.title}>
                  <dt className="title text-xl text-candle">{t.title}</dt>
                  <dd className="mt-2 text-parchment/75">{t.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* legendary adventurers */}
      <section className="surface-forest py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <SectionHeading eyebrow="The Roll of Legends" title="Legendary Adventurers" />
          <ul className="mt-14 grid gap-px bg-gold/15 text-left sm:grid-cols-2">
            {legendaryAdventurers.map((a, i) => (
              <li key={a.name} className={`bg-midnight p-8 ${i === legendaryAdventurers.length - 1 ? "sm:col-span-2 text-center" : ""}`}>
                <p className={`display text-2xl ${a.name === "You" ? "gold-foil text-4xl" : "text-parchment"}`}>{a.name}</p>
                <p className="mt-3 italic text-parchment/70">{a.deed}</p>
              </li>
            ))}
          </ul>
          <Divider className="mt-16" />
          <Link href="/guild" className="btn btn-gold mt-10">
            Begin Your Legend Online
          </Link>
        </div>
      </section>
    </>
  );
}
