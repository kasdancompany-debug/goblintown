import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/effects/Motion";
import { Media } from "@/components/ui/MediaFigure";
import { Corners, DemoNotice } from "@/components/ui/Ornament";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { chronicles } from "@/config/chronicles";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "The Goblintown Chronicles — Development Journal",
  description: "Behind-the-scenes stories, concept art, character development and construction updates from the making of Goblintown in Sault Ste. Marie.",
  path: "/chronicles",
});

const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });

export default function ChroniclesPage() {
  const sorted = [...chronicles].sort((a, b) => b.date.localeCompare(a.date));
  const [lead, ...rest] = sorted;
  return (
    <>
      <PageHero
        eyebrow="The Goblintown Chronicles"
        title="An Adventurer's Journal"
        lede="Field notes from the making of a kingdom: sketches, experiments, characters and the occasional goblin-related setback."
        image={media.behindTheScenes.workshop}
        short
      />
      <section className="surface-parchment py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
          {sorted.some((c) => c.sample) && (
            <DemoNotice className="mb-12 !text-ink [&_svg]:!text-[#7d2f22]">Early entries marked &ldquo;sample&rdquo; demonstrate the journal format and will be replaced with real development updates.</DemoNotice>
          )}
          <Reveal>
            <Link href={`/chronicles/${lead.slug}`} className="group grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div className="frame frame-ink relative aspect-[16/10] overflow-hidden">
                <Media image={lead.cover} className="absolute inset-0 transition-transform duration-[1500ms] group-hover:scale-105" sizes="(min-width:1024px) 60vw, 100vw" />
              </div>
              <div>
                <p className="eyebrow">
                  Latest entry · {lead.category} {lead.sample && "· Sample"}
                </p>
                <h2 className="display mt-4 text-4xl text-ink group-hover:text-[#7d2f22] sm:text-5xl">{lead.title}</h2>
                <p className="mt-3 italic text-ink/60">{fmt(lead.date)}</p>
                <p className="mt-5 text-[1.15rem] text-ink/80">{lead.excerpt}</p>
                <p className="mt-6 font-[family-name:var(--font-title)] text-sm tracking-[0.2em] text-[#7d2f22] uppercase">Read the entry →</p>
              </div>
            </Link>
          </Reveal>
          <div className="mt-20 grid gap-10 md:grid-cols-3">
            {rest.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.08} as="article">
                <Link href={`/chronicles/${c.slug}`} className="group block">
                  <div className="frame frame-ink relative aspect-[4/3] overflow-hidden">
                    <Media image={c.cover} className="absolute inset-0 transition-transform duration-[1500ms] group-hover:scale-105" sizes="(min-width:768px) 33vw, 100vw" />
                  </div>
                  <p className="eyebrow mt-5">
                    {c.category} {c.sample && "· Sample"}
                  </p>
                  <h3 className="title mt-2 text-2xl text-ink group-hover:text-[#7d2f22]">{c.title}</h3>
                  <p className="mt-1 text-sm italic text-ink/55">{fmt(c.date)}</p>
                  <p className="mt-3 text-ink/75">{c.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="surface-stone py-20">
        <div className="frame relative mx-auto grid max-w-5xl gap-10 p-8 sm:p-12 lg:grid-cols-2">
          <Corners />
          <div>
            <p className="eyebrow">Never miss an entry</p>
            <h2 className="title gold-foil mt-3 text-3xl">News from beneath the kingdom</h2>
          </div>
          <NewsletterForm compact source="chronicles" />
        </div>
      </section>
    </>
  );
}
