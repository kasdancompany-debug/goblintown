import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Crest, Wordmark } from "@/components/brand/Brand";
import { Corners, DemoNotice } from "@/components/ui/Ornament";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gift Cards — Give the Gift of Adventure",
  description: "Goblintown gift cards are planned: give a family an adventure in a hidden kingdom in Sault Ste. Marie. Join the Guild to hear when they're available.",
  path: "/gift-cards",
});

export default function GiftCardsPage() {
  return (
    <>
      <PageHero eyebrow="Gift Cards" title="Give the Gift of Adventure." lede="A key to a hidden kingdom, wrapped in gold." image={media.environments.treasury} short />
      <section className="surface-forest py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-5 lg:grid-cols-2 lg:px-10">
          <div className="mx-auto w-full max-w-md [perspective:1200px]">
            <div className="frame relative aspect-[1.6/1] rotate-[-4deg] overflow-hidden bg-[radial-gradient(120%_100%_at_20%_0%,#2b5440,#101a15_60%,#070a08)] p-6 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:rotate-0">
              <Corners />
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-start justify-between">
                  <Wordmark className="h-8 w-auto" />
                  <Crest className="h-14 w-14" />
                </div>
                <div>
                  <p className="eyebrow !text-candle">Gift of Adventure</p>
                  <p className="display gold-foil mt-1 text-3xl">A Key to the Kingdom</p>
                </div>
              </div>
            </div>
            <p className="mt-6 text-center text-sm italic text-parchment/50">Gift card design concept</p>
          </div>
          <div>
            <DemoNotice>
              <strong>Gift cards aren&rsquo;t available yet.</strong> They&rsquo;re planned for when tickets go on sale. Join the Guild and we&rsquo;ll tell you first.
            </DemoNotice>
            <div className="mt-8">
              <NewsletterForm compact source="gift-cards" />
            </div>
            <p className="mt-8 text-parchment/65">
              Planning a celebration instead?{" "}
              <Link href="/birthdays" className="link-gold">
                Explore birthday adventures
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
