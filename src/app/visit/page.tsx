import Link from "next/link";
import { MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/effects/Motion";
import { ProvisionalSeal, SectionHeading } from "@/components/ui/Ornament";
import { FaqList } from "@/components/ui/Faq";
import { visitInfo } from "@/config/visit";
import { visitFaqs } from "@/config/faqs";
import { defaultLocation } from "@/config/locations";
import { cta, site } from "@/config/site";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Plan Your Visit — Family Activities in Sault Ste. Marie",
  description: "Plan your visit to Goblintown in Sault Ste. Marie, Ontario: location, hours, ages, visit length, accessibility, food, what to wear and frequently asked questions.",
  path: "/visit",
});

export default function VisitPage() {
  const loc = defaultLocation;
  return (
    <>
      <PageHero
        eyebrow="Plan Your Visit"
        title="Adventure Is Calling."
        lede="Everything you need to know before stepping beneath the hill. Some details are still being finalised — we'll update this page as the gates draw nearer."
        image={media.environments.village}
        short
      />
      <section className="surface-forest py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1300px] gap-12 px-5 lg:grid-cols-[1fr_2fr] lg:px-10">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="frame surface-stone p-7">
              <MapPin className="h-6 w-6 text-candle" aria-hidden="true" />
              <p className="title mt-4 text-2xl">{loc.name}</p>
              <address className="mt-3 not-italic text-parchment/75">
                {loc.address ? (
                  <>
                    {loc.address.street}
                    <br />
                  </>
                ) : (
                  <span className="italic">Address to be announced</span>
                )}
                <br />
                {loc.city}, {loc.region}
                <br />
                {loc.country}
              </address>
              <dl className="mt-6 grid gap-3 border-t border-gold/20 pt-5 text-[0.98rem]">
                <div>
                  <dt className="field-label">Opening</dt>
                  <dd>{loc.openingDate ?? "To be announced"}</dd>
                </div>
                <div>
                  <dt className="field-label">Hours</dt>
                  <dd>
                    {loc.hours ? (
                      <ul>
                        {loc.hours.map((h) => (
                          <li key={h.day}>
                            {h.day}: {h.hours}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      "To be announced"
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="field-label">Contact</dt>
                  <dd>
                    <a className="link-gold" href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
              <Link href={cta.primary.href} className="btn btn-gold mt-7 w-full">
                {cta.primary.label}
              </Link>
            </div>
          </aside>
          <div className="grid gap-px bg-gold/15 sm:grid-cols-2">
            {visitInfo.map((v, i) => (
              <Reveal key={v.id} delay={(i % 2) * 0.06} className="bg-midnight p-7">
                <div className="flex items-start justify-between gap-3">
                  <h2 id={v.id} className="title text-xl text-candle">
                    {v.title}
                  </h2>
                  {!v.confirmed && <ProvisionalSeal className="flex-none text-parchment/45" />}
                </div>
                <p className="mt-3 text-parchment/75">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="surface-parchment py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHeading eyebrow="Before you journey" title="Visitor FAQ" tone="ink" />
          <div className="mt-12">
            <FaqList faqs={visitFaqs} tone="parchment" />
          </div>
          <p className="mt-10 text-center text-ink/70">
            Still curious?{" "}
            <Link href="/contact" className="text-[#7d2f22] underline underline-offset-4">
              Send word to the kingdom
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
