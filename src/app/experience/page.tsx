import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Parallax, Reveal } from "@/components/effects/Motion";
import { Media } from "@/components/ui/MediaFigure";
import { Corners, SectionHeading } from "@/components/ui/Ornament";
import { FaqList } from "@/components/ui/Faq";
import { media } from "@/config/media";
import { gameplayFaqs } from "@/config/faqs";
import { cta } from "@/config/site";
import { defaultLocation } from "@/config/locations";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "The Experience — How the Adventure Works",
  description:
    "Discover how Goblintown works: choose your wand, explore themed environments, complete quests, meet characters and earn Goblin Gold. An interactive fantasy adventure for families in Sault Ste. Marie.",
  path: "/experience",
});

const chapters = [
  {
    k: "How to Play",
    title: "Step through. Look closer. Play.",
    body: [
      "Your adventure begins at the Goblin Gate, where every adventurer receives a wand. From there the kingdom is yours to explore — follow a quest from beginning to end, or wander and see what notices you.",
      "There are no screens to stare at and no rules to memorise. If something looks like it might do something, it probably does.",
    ],
    image: media.environments.gate,
  },
  {
    k: "Wand Interactions",
    title: "Your wand is how you speak to the kingdom.",
    body: [
      "We're designing wands as your key to the realm — a way to awaken runes, begin challenges and gather what you've earned. Point carefully. Some objects are shy.",
      "Wand technology is in development; we will only describe final capabilities once they're built and tested.",
    ],
    image: media.environments.runeChamber,
  },
  {
    k: "Quests",
    title: "Every corner hides a story.",
    body: [
      "Quests are short, character-driven stories: a goblin's lost treasure, a spellbook with a mind of its own, a bargain with a hooded merchant. Each can be enjoyed by little adventurers and grown-ups alike.",
      "Quests are designed to change and grow, so returning adventurers always find something new.",
    ],
    image: media.environments.guild,
  },
  {
    k: "Physical Exploration",
    title: "Real places. Real hands-on wonder.",
    body: [
      "Goblintown is built to be touched, explored and remembered — handcrafted environments, hidden nooks and props made by real artists. It's designed to get families moving, talking and working together.",
    ],
    image: media.environments.mines,
  },
  {
    k: "Rewards",
    title: "Fortune favours the curious.",
    body: [
      "Complete quests, discover secrets and rise to challenges to earn Goblin Gold. Check your fortune at the Goblin Teller Machine and discover the rewards awaiting you.",
    ],
    image: media.environments.treasury,
  },
];

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="The Experience"
        title="Enter as a Visitor. Leave as a Legend."
        lede="Goblintown is an immersive indoor adventure where families step into a hidden kingdom together — part story, part game, part treasure hunt, all magic."
        image={media.environments.gate}
      />

      <section className="surface-forest py-24 sm:py-32">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
          <div className="grid gap-px bg-gold/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["For", "The whole family"],
              ["Best for", "Adventurers ~4–12 (provisional)"],
              ["Visit length", defaultLocation.visitDuration.replace(" (provisional estimate)", "")],
              ["Where", "Sault Ste. Marie, Ontario"],
            ].map(([k, v]) => (
              <div key={k} className="bg-midnight p-6">
                <p className="eyebrow">{k}</p>
                <p className="title mt-2 text-xl text-parchment">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-28 grid gap-32">
            {chapters.map((c, i) => (
              <article key={c.k} className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <Reveal>
                  <div className="frame relative aspect-[4/3] overflow-hidden">
                    <Parallax speed={0.22} scale={0.1} className="absolute inset-0">
                      <Media image={c.image} className="absolute inset-0" sizes="(min-width:1024px) 50vw, 100vw" />
                    </Parallax>
                    <Corners />
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="eyebrow">
                    {String(i + 1).padStart(2, "0")} · {c.k}
                  </p>
                  <h2 className="title gold-foil mt-4 text-3xl sm:text-5xl">{c.title}</h2>
                  <div className="prose-kingdom mt-6 max-w-xl text-[1.12rem] text-parchment/80">
                    {c.body.map((b) => (
                      <p key={b}>{b}</p>
                    ))}
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-parchment py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHeading eyebrow="Questions from the road" title="Gameplay FAQ" tone="ink" />
          <div className="mt-12">
            <FaqList faqs={gameplayFaqs} tone="parchment" />
          </div>
          <div className="mt-14 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/quests" className="btn btn-ink">
              Preview the Quests
            </Link>
            <Link href={cta.primary.href} className="btn btn-gold">
              {cta.primary.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
