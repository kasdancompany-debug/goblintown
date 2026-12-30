import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/effects/Motion";
import { Media } from "@/components/ui/MediaFigure";
import { Corners, DemoNotice, Divider } from "@/components/ui/Ornament";
import { tavern } from "@/config/tavern";
import { formatMoney } from "@/config/locations";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kasdan Tavern — Fantasy Food & Drink in Sault Ste. Marie",
  description: "Kasdan Tavern is Goblintown's fantasy-themed gathering place: Dragon's Breath refreshments, enchanted elixirs, goblin-approved pizza, fresh donuts and coffee for grown-ups.",
  path: "/tavern",
});

export default function TavernPage() {
  return (
    <>
      <PageHero eyebrow="Kasdan Tavern" title="Even Legends Need a Feast." lede={tavern.intro} image={media.food.hearth} light={[0.5, 0.62]} />

      <section className="surface-forest py-24 sm:py-32">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
          {!tavern.confirmed && (
            <DemoNotice className="mx-auto max-w-3xl">
              <strong>Proposed menu.</strong> These dishes and categories are concepts in development, not guaranteed offerings. Prices will be published with the confirmed menu.
            </DemoNotice>
          )}

          {/* the bill of fare — a long parchment scroll */}
          <div className="surface-parchment frame relative mx-auto mt-16 max-w-4xl p-8 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] sm:p-16">
            <Corners className="text-bronze/50" />
            <p className="eyebrow text-center">The Bill of Fare</p>
            <h2 className="display mt-3 text-center text-4xl text-ink sm:text-5xl">Kasdan Tavern</h2>
            <p className="mt-3 text-center font-[family-name:var(--font-serif)] text-xl italic text-ink/70">Est. beneath the hill · Hearth always lit</p>
            <Divider tone="ink" className="my-10" />
            <div className="grid gap-14">
              {tavern.categories.map((cat, i) => (
                <Reveal key={cat.id} as="section" className={`grid items-start gap-8 md:grid-cols-[200px_1fr] ${i % 2 ? "md:grid-cols-[1fr_200px]" : ""}`}>
                  <div className={`frame frame-ink relative aspect-square overflow-hidden ${i % 2 ? "md:order-2" : ""}`}>
                    <Media image={cat.image} className="absolute inset-0" sizes="200px" />
                  </div>
                  <div>
                    <h3 className="title text-2xl text-ink">{cat.name}</h3>
                    <p className="italic text-ink/60">{cat.epithet}</p>
                    <ul className="mt-5 grid gap-4">
                      {cat.items.map((item) => (
                        <li key={item.name}>
                          <div className="flex items-baseline gap-3">
                            <span className="title text-[1.05rem] text-ink">{item.name}</span>
                            <span aria-hidden="true" className="flex-1 border-b border-dotted border-ink/30" />
                            <span className="text-[0.95rem] text-ink/70">{item.price === null ? <span className="italic">Price TBA</span> : formatMoney(item.price)}</span>
                          </div>
                          <p className="text-[0.98rem] text-ink/70">{item.description}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
            <Divider tone="ink" className="my-10" />
            <p className="text-center text-[0.95rem] italic text-ink/65">{tavern.dietaryNote}</p>
          </div>

          <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
            <div className="frame relative aspect-[4/3] overflow-hidden">
              <Media image={media.food.dragonsBreath} className="absolute inset-0" sizes="(min-width:1024px) 50vw, 100vw" />
            </div>
            <div>
              <p className="eyebrow">A gathering place</p>
              <h2 className="title gold-foil mt-4 text-4xl">Rest, refuel, retell.</h2>
              <p className="mt-6 text-[1.12rem] text-parchment/80">
                The tavern is where quests are planned, victories are celebrated and parents finally get a hot coffee. It&rsquo;s also home to birthday feasts in the Adventurer&rsquo;s
                Guild.
              </p>
              <Link href="/birthdays" className="btn btn-ghost mt-8">
                Birthday Feasts
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
