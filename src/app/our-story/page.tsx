import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Parallax, Reveal } from "@/components/effects/Motion";
import { Figure, Media } from "@/components/ui/MediaFigure";
import { Divider, SectionHeading } from "@/components/ui/Ornament";
import { Crest } from "@/components/brand/Brand";
import { media } from "@/config/media";
import { team } from "@/config/visit";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Story — Built by Dreamers, Made for Adventurers",
  description: "Goblintown is created by Kasdan Co., a family-owned Canadian entertainment and hospitality business of artists, filmmakers, storytellers and parents in Sault Ste. Marie.",
  path: "/our-story",
});

const beliefs = [
  ["Extraordinary should be accessible", "Wonder shouldn't require a plane ticket. It should be down the road, on a rainy Saturday."],
  ["Made by hand", "Real artists, real props, real sets. Built with care you can feel."],
  ["Play together", "The best moments happen when families solve something side by side."],
  ["Always another secret", "A world designed to reward curiosity — and to welcome you back."],
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Built by Dreamers. Made for Adventurers."
        lede={`Goblintown is a creation of ${site.company} — a family-owned Canadian entertainment and hospitality business.`}
        image={media.behindTheScenes.workshop}
      />

      <section className="surface-parchment py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1200px] gap-16 px-5 lg:grid-cols-[1fr_1.2fr] lg:px-10">
          <Reveal>
            <Crest mono className="h-40 w-40 text-bronze" />
            <p className="eyebrow mt-10">The family behind the gate</p>
            <h2 className="title mt-4 text-4xl text-ink sm:text-5xl">A labour of love, made by real people.</h2>
          </Reveal>
          <Reveal delay={0.1} className="prose-kingdom text-[1.18rem] text-ink/85">
            <p className="dropcap">
              We are artists, filmmakers, storytellers, entrepreneurs and parents. For years we have made films, built worlds and told stories — and watched our own children light up
              when the ordinary world gave way to something magical.
            </p>
            <p>
              Goblintown began with a simple question: why should extraordinary experiences be reserved for faraway theme parks? Sault Ste. Marie deserves a kingdom of its own — somewhere
              families can step through a door together and come out with a story.
            </p>
            <p>
              Every sketch, prop, riddle and character is being designed and created by hand. We&rsquo;re starting intimately and carefully, with the ambition to build something worthy of
              the families who visit — and to grow it, one secret at a time.
            </p>
            <p className="font-[family-name:var(--font-serif)] text-2xl italic text-[#7d2f22]">Enter as a visitor. Leave as a legend.</p>
          </Reveal>
        </div>
      </section>

      <section className="relative h-[70svh] overflow-hidden">
        <Parallax speed={0.35} scale={0.15} className="absolute inset-0">
          <Media image={media.conceptArt.village} className="absolute inset-0" sizes="100vw" />
        </Parallax>
        <div className="absolute inset-0 flex items-center justify-center bg-black/45 p-6">
          <p className="display max-w-4xl text-center text-4xl text-parchment [text-shadow:0_4px_30px_#000] sm:text-6xl">&ldquo;Fortune favours the curious.&rdquo;</p>
        </div>
      </section>

      <section className="surface-forest py-24 sm:py-32">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
          <SectionHeading eyebrow="What we believe" title="The Goblintown Creed" />
          <ul className="mt-14 grid gap-px bg-gold/15 sm:grid-cols-2 lg:grid-cols-4">
            {beliefs.map(([t, b]) => (
              <li key={t} className="bg-midnight p-7">
                <p className="title text-xl text-candle">{t}</p>
                <p className="mt-3 text-parchment/70">{b}</p>
              </li>
            ))}
          </ul>

          <div className="mt-24 grid items-center gap-12 lg:grid-cols-2">
            <Figure image={media.conceptArt.gribble} aspect="aspect-[4/5]" sizes="(min-width:1024px) 45vw, 100vw" />
            <div>
              <p className="eyebrow">Kasdan Co. & Goblintown</p>
              <h2 className="title gold-foil mt-4 text-4xl">A kingdom with its own name on the door.</h2>
              <p className="mt-6 text-[1.12rem] text-parchment/80">
                {site.company} brings the craft and hospitality; Goblintown is the world. It has its own identity, its own mythology and its own characters — built to grow into stories,
                merchandise, films and future adventures beyond Sault Ste. Marie.
              </p>
              <Divider className="my-10 justify-start [&>span:first-child]:hidden" />
              <div className="flex flex-wrap gap-4">
                <Link href="/chronicles" className="btn btn-gold">
                  Read the Development Journal
                </Link>
                <Link href="/careers" className="btn btn-ghost">
                  Join the Crew
                </Link>
              </div>
            </div>
          </div>

          {team.length > 0 && (
            <div className="mt-24">
              <SectionHeading eyebrow="The crew" title="Meet the Makers" />
              <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {team.map((m) => (
                  <li key={m.name} className="frame p-6">
                    <p className="title text-xl">{m.name}</p>
                    <p className="eyebrow mt-1">{m.role}</p>
                    <p className="mt-3 text-parchment/70">{m.bio}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
