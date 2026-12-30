import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { RealmMap } from "@/components/realm/RealmMap";
import { Parallax, Reveal } from "@/components/effects/Motion";
import { Media } from "@/components/ui/MediaFigure";
import { SectionHeading } from "@/components/ui/Ornament";
import { landmarks } from "@/config/realm";
import { getCharacter } from "@/config/characters";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Explore the Realm — Map of the Hidden Kingdom",
  description: "Explore the illustrated map of Goblintown: the Goblin Gate, the Enchanted Hollow, the Rune Chamber, the Goblin Treasury, Kasdan Tavern and more.",
  path: "/realm",
});

export default function RealmPage() {
  return (
    <>
      <PageHero
        eyebrow="Explore the Realm"
        title="A Hidden Kingdom Awaits."
        lede="Beneath the hill lies a kingdom of crooked towers, glowing hollows and very well-guarded gold. Consult the old map — and mind the goblins."
        image={media.environments.village}
        light={[0.68, 0.55]}
      />
      <section className="surface-stone py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <RealmMap />
        </div>
      </section>

      <section className="surface-forest py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <SectionHeading eyebrow="The Environments" title="Places of Legend">
            Provisional creative concepts for the kingdom&rsquo;s environments. The final attraction may differ.
          </SectionHeading>
          <div className="mt-20 grid gap-24">
            {landmarks.map((l, i) => {
              const ch = l.character ? getCharacter(l.character) : null;
              return (
                <article key={l.id} id={l.id} className="relative grid scroll-mt-28 items-end gap-8 lg:grid-cols-12">
                  <Reveal className={`lg:col-span-8 ${i % 2 ? "lg:col-start-5" : ""}`}>
                    <div className="frame relative aspect-[16/9] overflow-hidden">
                      <Parallax speed={0.25} scale={0.12} className="absolute inset-0">
                        <Media image={l.image} className="absolute inset-0" sizes="(min-width:1024px) 66vw, 100vw" />
                      </Parallax>
                    </div>
                  </Reveal>
                  <Reveal
                    delay={0.15}
                    className={`surface-stone frame relative z-10 p-7 sm:p-9 lg:row-start-1 lg:col-span-5 lg:-mb-12 ${i % 2 ? "lg:col-start-1" : "lg:col-start-8"}`}
                  >
                    <p className="eyebrow">{l.epithet}</p>
                    <h2 className="title gold-foil mt-3 text-3xl sm:text-4xl">{l.name}</h2>
                    <p className="mt-4 text-parchment/80">{l.description}</p>
                    {ch && (
                      <p className="mt-4 italic text-parchment/60">
                        Keeper:{" "}
                        <Link className="link-gold not-italic" href={`/lore/${ch.slug}`}>
                          {ch.name}
                        </Link>
                      </p>
                    )}
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
