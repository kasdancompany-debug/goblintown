import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { BirthdayPlanner } from "@/components/birthday/BirthdayPlanner";
import { Reveal } from "@/components/effects/Motion";
import { Media } from "@/components/ui/MediaFigure";
import { ProvisionalSeal, SectionHeading } from "@/components/ui/Ornament";
import { FaqList } from "@/components/ui/Faq";
import { Testimonials } from "@/components/ui/Testimonials";
import { birthdayFaqs } from "@/config/faqs";
import { birthdayPackages } from "@/config/birthdays";
import { formatMoney } from "@/config/locations";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kids Birthday Parties in Sault Ste. Marie — Birthday Adventures",
  description:
    "A birthday worthy of a legend. Goblintown birthday adventures in Sault Ste. Marie include a quest, wands, pizza and a celebration space. Estimate your party and register interest.",
  path: "/birthdays",
});

const reasons = [
  ["An adventure, not a room", "Every child becomes an adventurer with a wand and a quest to share."],
  ["The birthday legend", "The guest of honour gets the spotlight — the kingdom celebrates them."],
  ["Stress-free for parents", "Food, space and the magic taken care of. You just enjoy it."],
  ["Memories that last", "Kids leave with stories (and possibly a wand) they'll talk about for years."],
];

export default function BirthdaysPage() {
  const pkg = birthdayPackages[0];
  return (
    <>
      <PageHero
        eyebrow="Birthdays & Celebrations"
        title="A Birthday Worthy of a Legend."
        lede="Gather the companions. Choose the wands. Embark on a quest — then feast in a hall fit for the guest of honour."
        image={media.birthdays.hall}
        light={[0.5, 0.6]}
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <a href="#calculator" className="btn btn-gold">
            Estimate Your Party
          </a>
          <a href="#inquiry" className="btn btn-ghost">
            Register Interest
          </a>
        </div>
      </PageHero>

      <section className="surface-forest py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1300px] gap-16 px-5 lg:grid-cols-[1fr_1.1fr] lg:px-10">
          <Reveal>
            <SectionHeading align="left" eyebrow="Why a Goblintown birthday" title="They Won't Just Attend. They'll Adventure." />
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {reasons.map(([t, b]) => (
                <li key={t} className="border-t border-gold/25 pt-5">
                  <p className="title text-lg text-candle">{t}</p>
                  <p className="mt-2 text-parchment/70">{b}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="frame surface-stone relative overflow-hidden">
              <Media image={media.environments.guild} className="aspect-[16/9]" sizes="(min-width:1024px) 50vw, 100vw" />
              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="title text-3xl text-parchment">{pkg.name}</h2>
                  <ProvisionalSeal label="Proposed package" className="text-candle/80" />
                </div>
                <p className="mt-1 italic text-parchment/60">{pkg.tagline}</p>
                <p className="mt-5">
                  <span className="display gold-foil text-5xl">{formatMoney(pkg.pricePerChild)}</span>
                  <span className="ml-2 text-parchment/70">CAD per child · minimum {pkg.minChildren}</span>
                </p>
                <ul className="mt-6 grid gap-2.5">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex gap-3 text-parchment/85">
                      <Check className="mt-1 h-4 w-4 flex-none text-candle" aria-hidden="true" />
                      {inc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <BirthdayPlanner />
      <Testimonials title="Tales from Birthday Legends" />

      <section className="surface-parchment py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHeading eyebrow="Before you celebrate" title="Birthday FAQ" tone="ink" />
          <div className="mt-12">
            <FaqList faqs={birthdayFaqs} tone="parchment" />
          </div>
        </div>
      </section>
    </>
  );
}
