import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { TicketBooking } from "@/components/tickets/TicketBooking";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { DemoNotice } from "@/components/ui/Ornament";
import { media } from "@/config/media";
import { isPreOpening, site } from "@/config/site";
import { defaultLocation, formatMoney } from "@/config/locations";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: isPreOpening ? "Tickets & Admission — Coming Soon" : "Tickets & Admission",
  description: "Goblintown tickets and admission for Sault Ste. Marie. Choose a date, entry time and ticket types for your family's fantasy adventure.",
  path: "/tickets",
});

export default async function TicketsPage({ searchParams }: { searchParams: Promise<{ checkout?: string }> }) {
  const { checkout } = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Tickets & Admission"
        title={isPreOpening ? "The Gates Are Not Yet Open." : "Claim Your Place in the Kingdom."}
        lede={
          isPreOpening
            ? "Tickets aren't on sale yet. Join the Adventurer's Guild to hear first — or explore a preview of how booking will work."
            : "Choose your date and entry time, gather your party and prepare to step beneath the hill."
        }
        image={media.environments.gateway}
        short
      />

      <section className="surface-forest py-20 sm:py-28">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
          {checkout === "success" && (
            <div role="status" className="frame mb-12 p-6 text-center">
              <p className="title text-2xl text-candle">Payment received — welcome, adventurer!</p>
              <p className="mt-2 text-parchment/75">Your confirmation will arrive by email from our payment provider.</p>
            </div>
          )}
          {checkout === "cancelled" && <DemoNotice className="mb-12">Checkout was cancelled. Your card was not charged.</DemoNotice>}

          {isPreOpening && (
            <div className="frame surface-stone mb-20 grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <p className="eyebrow">Be first through the gate</p>
                <h2 className="title gold-foil mt-3 text-3xl sm:text-4xl">{site.mailingList.name}</h2>
                <p className="mt-4 text-parchment/75">{site.mailingList.pitch}</p>
              </div>
              <NewsletterForm compact source="tickets" />
            </div>
          )}

          <div className="mb-12">
            <p className="eyebrow">{isPreOpening ? "Booking preview · Demonstration mode" : "Book your visit"}</p>
            <h2 className="title gold-foil mt-3 text-3xl sm:text-5xl">{isPreOpening ? "Preview the Booking Experience" : "Book Tickets"}</h2>
          </div>
          <TicketBooking />

          <div className="mt-24 grid gap-px bg-gold/15 md:grid-cols-4">
            {defaultLocation.tickets.map((t) => (
              <div key={t.id} className="bg-midnight p-6">
                <p className="title text-lg text-parchment">{t.name}</p>
                <p className="display mt-2 text-3xl text-candle">{t.price === 0 ? "Free" : formatMoney(t.price)}</p>
                <p className="mt-2 text-[0.95rem] text-parchment/60">{t.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm italic text-parchment/50">All ticket types and prices are provisional placeholders pending confirmation.</p>
          <p className="mt-10 text-parchment/70">
            Planning for a group of 15 or more? See{" "}
            <Link href="/groups" className="link-gold">
              group bookings
            </Link>
            . Looking for a gift?{" "}
            <Link href="/gift-cards" className="link-gold">
              Gift cards
            </Link>{" "}
            are planned.
          </p>
        </div>
      </section>
    </>
  );
}
