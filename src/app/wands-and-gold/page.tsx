import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { WandShowcase } from "@/components/wands/WandShowcase";
import { GoblinTeller } from "@/components/gold/GoblinTeller";
import { Reveal } from "@/components/effects/Motion";
import { DemoNotice, SectionHeading } from "@/components/ui/Ornament";
import { Crest } from "@/components/brand/Brand";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Wands & Goblin Gold — Your Key to Another World",
  description: "Explore Goblintown's collectible wand concepts and the Goblin Gold reward system, including the Goblin Teller Machine. Try the website riddle demo.",
  path: "/wands-and-gold",
});

const loop = [
  { t: "Choose", b: "Every adventurer receives a wand at the Goblin Gate." },
  { t: "Awaken", b: "Wands are planned to wake magical objects and begin challenges." },
  { t: "Earn", b: "Quests, discoveries and bravery earn Goblin Gold." },
  { t: "Check", b: "Visit the Goblin Teller Machine to see your fortune." },
  { t: "Return", b: "Come back to continue your legend (details to be confirmed)." },
];

export default function WandsAndGoldPage() {
  return (
    <>
      <PageHero
        eyebrow="Wands & Goblin Gold"
        title="Choose Your Wand. Discover Your Destiny."
        lede="A wand that feels like it was waiting for you, and a fortune earned through curiosity. This is the heart of how Goblintown plays."
        image={media.environments.treasury}
      />

      <section className="surface-forest py-24 sm:py-32">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
          <SectionHeading eyebrow="The gameplay loop" title="How the Magic Is Meant to Work">
            The planned interactive system, in five steps. Technical capabilities will be confirmed as they&rsquo;re built and tested.
          </SectionHeading>
          <ol className="mt-16 grid gap-px bg-gold/15 sm:grid-cols-5">
            {loop.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 0.08} className="relative bg-midnight p-6">
                <p className="display text-4xl text-gold/40">{i + 1}</p>
                <p className="title mt-3 text-xl text-candle">{s.t}</p>
                <p className="mt-2 text-[0.98rem] text-parchment/70">{s.b}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="wands" className="scroll-mt-24 bg-[radial-gradient(80%_60%_at_30%_40%,#1c382a_0%,#101a15_55%,#070a08_100%)] py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <SectionHeading eyebrow="The collection" title="Not Just a Wand. Your Key to Another World.">
            Four proposed wand concepts — each with its own wood, finish and temperament. Collectible upgrades and online purchase are planned for the future.
          </SectionHeading>
          <div className="mt-16">
            <WandShowcase />
          </div>
        </div>
      </section>

      <section id="gold" className="surface-stone scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            <SectionHeading align="left" eyebrow="Goblin Gold" title="Fortune Favours the Curious.">
              Goblin Gold is the kingdom&rsquo;s currency of good deeds. Adventurers are intended to earn it by completing quests, discovering secrets and participating in challenges — never
              by buying it.
            </SectionHeading>
            <Crest className="mx-auto h-48 w-48 opacity-90 lg:h-64 lg:w-64" />
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              ["The Goblin Teller Machine", "The GTM is an in-world magical banking kiosk where adventurers will be able to check their accumulated gold. Gribble Goldtooth insists it is operated by a highly trained goblin."],
              ["Earned in the kingdom", "Gold is planned as a reward for exploration and teamwork, so every adventurer — whatever their age — can contribute to the family fortune."],
              ["Rewards to discover", "What can gold be spent on? That secret is still locked in the Treasury. Details will be announced before opening."],
            ].map(([t, b]) => (
              <div key={t} className="border-t border-gold/30 pt-6">
                <p className="title text-xl text-candle">{t}</p>
                <p className="mt-3 text-parchment/75">{b}</p>
              </div>
            ))}
          </div>

          <div className="mt-24">
            <p className="eyebrow text-center">Try the website demonstration</p>
            <h2 className="title gold-foil mt-3 text-center text-3xl sm:text-4xl">Visit the GTM</h2>
            <DemoNotice className="mx-auto mt-6 max-w-3xl">
              The GTM below is a playful website demonstration. Demo gold has <strong>no monetary value</strong>, cannot be exchanged or redeemed, and is not connected to physical
              attraction rewards.
            </DemoNotice>
            <div className="mt-14">
              <GoblinTeller />
            </div>
          </div>
          <div className="mt-16 text-center">
            <Link href="/guild" className="btn btn-gold">
              Join the Adventurer&rsquo;s Guild Online
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
