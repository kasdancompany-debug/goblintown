import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { CharacterShowcase } from "@/components/home/CharacterShowcase";
import { FinalCall } from "@/components/home/FinalCall";
import { RealmMap } from "@/components/realm/RealmMap";
import { WandShowcase } from "@/components/wands/WandShowcase";
import { GoblinTeller } from "@/components/gold/GoblinTeller";
import { Parallax, Reveal, Embers } from "@/components/effects/Motion";
import { Media } from "@/components/ui/MediaFigure";
import { Corners, Divider, ProvisionalSeal, SectionHeading } from "@/components/ui/Ornament";
import { PhraseBand } from "@/components/ui/PhraseBand";
import { Testimonials } from "@/components/ui/Testimonials";
import { media } from "@/config/media";
import { tavern } from "@/config/tavern";
import { birthdayPackages } from "@/config/birthdays";
import { chronicles } from "@/config/chronicles";
import { formatMoney } from "@/config/locations";
import { cta } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Goblintown — An Immersive Fantasy Adventure in Sault Ste. Marie",
  description:
    "A hidden kingdom awaits. Goblintown is an interactive indoor fantasy adventure for the whole family in Sault Ste. Marie, Ontario — wands, quests, characters and Goblin Gold.",
  path: "/",
});

export default function HomePage() {
  const pkg = birthdayPackages[0];
  return (
    <>
      <Hero />

      {/* ============ II. WELCOME TO THE KINGDOM ============ */}
      <section id="kingdom" className="surface-forest relative overflow-hidden py-28 sm:py-40" aria-labelledby="kingdom-title">
        <Embers count={14} />
        <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-5 lg:grid-cols-[1.25fr_1fr] lg:gap-24 lg:px-10">
          <div className="relative">
            <Reveal>
              <div className="frame relative aspect-[4/3] overflow-hidden lg:-ml-24">
                <Parallax speed={0.25} scale={0.12} className="absolute inset-0">
                  <Media image={media.environments.village} className="absolute inset-0" sizes="(min-width:1024px) 60vw, 100vw" />
                </Parallax>
                <Corners />
              </div>
            </Reveal>
            <Reveal delay={0.25} className="absolute -bottom-16 right-0 hidden w-[42%] md:block lg:-right-10">
              <div className="frame aspect-[4/5] overflow-hidden shadow-2xl">
                <Parallax speed={-0.2} className="absolute inset-0">
                  <Media image={media.environments.hollow} className="absolute inset-0" sizes="25vw" />
                </Parallax>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="eyebrow">Section II · Welcome to the Kingdom</p>
            <h2 id="kingdom-title" className="title gold-foil mt-5 text-4xl sm:text-6xl">
              The Ordinary World Ends Here.
            </h2>
            <div className="prose-kingdom mt-8 max-w-xl text-[1.18rem] text-parchment/85">
              <p className="dropcap">For centuries, the goblins have guarded a world hidden beneath our own. Now, for the first time, the gates have opened.</p>
              <p>
                Armed with an enchanted wand and your own curiosity, you must uncover secrets, solve ancient riddles, encounter extraordinary characters and earn your fortune in
                Goblin Gold.
              </p>
              <p className="font-[family-name:var(--font-serif)] text-2xl italic text-candle">Every choice matters. Every corner hides a discovery. Every adventurer has a story.</p>
            </div>
            <Link href="/experience" className="btn btn-ghost mt-10">
              Explore the Experience <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ III. YOUR ADVENTURE BEGINS ============ */}
      <Journey />

      {/* ============ IV. EXPLORE THE REALM ============ */}
      <section className="surface-stone relative py-28 sm:py-36" aria-labelledby="realm-title">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <SectionHeading eyebrow="Section IV · Explore the Realm" title={<span id="realm-title">A Kingdom Beneath the Hill</span>}>
            Seven landmarks, countless secrets. Wander the old map and see what stirs.
          </SectionHeading>
          <div className="mt-16">
            <RealmMap />
          </div>
          <div className="mt-12 text-center">
            <Link href="/realm" className="link-gold font-[family-name:var(--font-title)] text-sm tracking-[0.2em] uppercase">
              Enter the full realm →
            </Link>
          </div>
        </div>
      </section>

      <PhraseBand />

      {/* ============ V. MEET THE INHABITANTS ============ */}
      <CharacterShowcase />

      {/* ============ VI. MAGIC IS IN YOUR HANDS ============ */}
      <section className="relative overflow-hidden bg-[radial-gradient(80%_60%_at_30%_40%,#1c382a_0%,#101a15_55%,#070a08_100%)] py-28 sm:py-36" aria-labelledby="wands-title">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="eyebrow">Section VI · Magic Is in Your Hands</p>
              <h2 id="wands-title" className="title gold-foil mt-5 text-4xl sm:text-6xl">
                Not Just a Wand. Your Key to Another World.
              </h2>
            </div>
            <div className="text-[1.12rem] text-parchment/80 lg:pt-10">
              <p>
                Every adventurer enters Goblintown with a wand in hand. Our intention is for wands to become your way of speaking to the kingdom — awakening magical objects, beginning
                challenges, calling on characters and collecting the rewards you earn.
              </p>
              <p className="mt-4 text-[0.98rem] italic text-parchment/55">Wand interactions are in development. Final capabilities will be confirmed before opening.</p>
            </div>
          </div>
          <div className="mt-16">
            <WandShowcase />
          </div>
        </div>
      </section>

      {/* ============ VII. GOBLIN GOLD ============ */}
      <section className="surface-forest relative overflow-hidden py-28 sm:py-36" aria-labelledby="gold-title">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
          <SectionHeading eyebrow="Section VII · Goblin Gold" title={<span id="gold-title">Fortune Favours the Curious.</span>}>
            Complete quests, discover secrets and rise to challenges to earn Goblin Gold — then check your fortune at the Goblin Teller Machine.
          </SectionHeading>
          <ul className="mx-auto mt-12 grid max-w-4xl gap-px bg-gold/15 sm:grid-cols-3">
            {[
              ["Earned, never bought", "Gold is planned as a reward for quests, discoveries and bravery."],
              ["The GTM", "An in-world magical banking kiosk, operated (allegedly) by goblins."],
              ["Rewards await", "Gold will unlock rewards — details to be announced closer to opening."],
            ].map(([t, b]) => (
              <li key={t} className="bg-midnight p-6 text-center">
                <p className="title text-lg text-candle">{t}</p>
                <p className="mt-2 text-[0.98rem] text-parchment/70">{b}</p>
              </li>
            ))}
          </ul>
          <div className="mt-20">
            <GoblinTeller />
          </div>
          <div className="mt-12 text-center">
            <Link href="/wands-and-gold#gold" className="btn btn-ghost">
              Learn about Goblin Gold
            </Link>
          </div>
        </div>
      </section>

      {/* ============ VIII. KASDAN TAVERN ============ */}
      <section className="relative overflow-hidden" aria-labelledby="tavern-title">
        <Parallax speed={0.3} scale={0.1} className="absolute inset-0">
          <Media image={media.food.hearth} className="absolute inset-0" sizes="100vw" />
        </Parallax>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/10" />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-28 sm:py-40 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <p className="eyebrow !text-candle">Section VIII · Kasdan Tavern</p>
            <h2 id="tavern-title" className="title gold-foil mt-5 text-4xl sm:text-6xl">
              Even Legends Need a Feast.
            </h2>
            <p className="lede mt-6 max-w-lg text-parchment/90">{tavern.intro}</p>
            <Link href="/tavern" className="btn btn-gold mt-10">
              Visit the Tavern
            </Link>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="surface-parchment frame relative mx-auto max-w-md -rotate-1 p-8 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] sm:p-10">
              <Corners className="text-bronze/60" />
              <p className="eyebrow text-center">The Bill of Fare</p>
              <p className="display mt-2 text-center text-3xl text-ink">Kasdan Tavern</p>
              <Divider tone="ink" className="my-5" />
              <ul className="grid gap-4">
                {tavern.categories.map((c) => (
                  <li key={c.id}>
                    <p className="title text-[1.02rem] text-ink">{c.name}</p>
                    <p className="text-[0.95rem] italic leading-snug text-ink/65">{c.epithet}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-center">
                <ProvisionalSeal label="Proposed menu · subject to change" className="text-bronze" />
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ IX. BIRTHDAY ADVENTURES ============ */}
      <section className="surface-parchment relative overflow-hidden py-28 sm:py-36" aria-labelledby="birthday-title">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 lg:grid-cols-[1.15fr_1fr] lg:px-10">
          <Reveal>
            <div className="frame relative aspect-[16/11] overflow-hidden">
              <Parallax speed={0.2} scale={0.08} className="absolute inset-0">
                <Media image={media.birthdays.hall} className="absolute inset-0" sizes="(min-width:1024px) 55vw, 100vw" />
              </Parallax>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow">Section IX · Birthday Adventures</p>
            <h2 id="birthday-title" className="title mt-5 text-4xl text-ink sm:text-6xl">
              A Birthday Worthy of a Legend.
            </h2>
            <p className="mt-6 text-[1.15rem] text-ink/80">
              Not a room rental — a quest. The birthday adventurer and their companions receive wands, venture into the kingdom together, then return to a hall of their own for a
              well-earned feast.
            </p>
            <div className="frame-ink frame mt-8 bg-[#f3e8cf]/70 p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="title text-2xl text-ink">{pkg.name}</p>
                <p className="text-ink">
                  <span className="display text-3xl text-[#7d2f22]">{formatMoney(pkg.pricePerChild)}</span> <span className="text-sm">CAD per child</span>
                </p>
              </div>
              <p className="mt-1 text-sm italic text-ink/60">Minimum {pkg.minChildren} children · Proposed package pending confirmation</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {pkg.includes.map((inc) => (
                  <li key={inc} className="flex gap-2 text-[1rem] text-ink/85">
                    <Check className="mt-1 h-4 w-4 flex-none text-[#7d2f22]" aria-hidden="true" />
                    {inc}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/birthdays#calculator" className="btn btn-ink">
                Estimate Your Celebration
              </Link>
              <Link href="/birthdays#inquiry" className="btn btn-gold">
                {cta.birthdayCta}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ X. THE MAKING OF GOBLINTOWN ============ */}
      <section className="surface-stone relative py-28 sm:py-36" aria-labelledby="making-title">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow">Section X · The Making of Goblintown</p>
              <h2 id="making-title" className="title gold-foil mt-5 text-4xl sm:text-6xl">
                Built by Dreamers. Made for Adventurers.
              </h2>
            </div>
            <p className="text-[1.12rem] text-parchment/80">
              Goblintown is being created by a family-owned Canadian entertainment and hospitality business — artists, filmmakers, storytellers, entrepreneurs and parents who believe
              extraordinary experiences should be within reach of ordinary families. Every sketch, prop and riddle is a labour of love.
            </p>
          </div>

          <div className="mt-16 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { img: media.conceptArt.gate, label: "Concept Art", cls: "lg:col-span-2 lg:row-span-2" },
              { img: media.behindTheScenes.workshop, label: "Prop Fabrication", cls: "lg:col-span-2" },
              { img: media.conceptArt.gribble, label: "Character Development", cls: "lg:row-span-2" },
              { img: media.conceptArt.wand, label: "Technology Development", cls: "" },
              { img: media.conceptArt.tavern, label: "Set Design", cls: "sm:col-span-2 lg:col-span-1" },
              { img: media.conceptArt.runeChamber, label: "Lighting & Effects", cls: "sm:col-span-2 lg:col-span-2" },
              { img: media.conceptArt.village, label: "Evolution of the Attraction", cls: "sm:col-span-2 lg:col-span-2" },
            ].map((t, i) => (
              <Reveal key={t.label} delay={i * 0.06} className={`group relative overflow-hidden ${t.cls}`}>
                <div className="image-sheen frame absolute inset-0">
                  <Media image={t.img} className="absolute inset-0 transition-transform duration-[1600ms] ease-out group-hover:scale-105" sizes="(min-width:1024px) 40vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <p className="absolute bottom-4 left-5 font-[family-name:var(--font-title)] text-[0.7rem] tracking-[0.24em] text-parchment uppercase">{t.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-[0.75rem] tracking-[0.2em] text-parchment/40 uppercase">Illustrative placeholders · Behind-the-scenes photography and video coming to the journal</p>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {chronicles.slice(0, 3).map((c) => (
              <Link key={c.slug} href={`/chronicles/${c.slug}`} className="group block border-t border-gold/25 pt-6">
                <p className="eyebrow">{c.category}</p>
                <p className="title mt-3 text-2xl text-parchment transition-colors group-hover:text-candle">{c.title}</p>
                <p className="mt-2 text-parchment/65">{c.excerpt}</p>
              </Link>
            ))}
          </div>
          <div className="mt-12">
            <Link href="/chronicles" className="btn btn-ghost">
              Read the Goblintown Chronicles
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* ============ XI. FINAL CALL ============ */}
      <FinalCall />
    </>
  );
}
