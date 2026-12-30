import { Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Corners } from "@/components/ui/Ornament";
import { media } from "@/config/media";
import { site } from "@/config/site";
import { defaultLocation } from "@/config/locations";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact — Send Word to the Kingdom",
  description: "Contact the Goblintown team in Sault Ste. Marie about visits, birthdays, groups, media, partnerships, careers and accessibility.",
  path: "/contact",
});

const contactCategories = ["General question", "Birthday parties", "Group bookings", "Media & press", "Partnerships & sponsorship", "Careers", "Accessibility", "Website feedback"];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Send Word to the Kingdom." lede="Raven, letter or carrier goblin — this form is the fastest." image={media.environments.guild} short atmosphere={false} />
      <section className="surface-forest py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 lg:grid-cols-[1fr_2fr] lg:px-10">
          <aside className="grid content-start gap-6">
            <div className="frame surface-stone relative p-7">
              <Corners />
              <Mail className="h-6 w-6 text-candle" aria-hidden="true" />
              <p className="title mt-3 text-xl">Email</p>
              <a className="link-gold mt-1 inline-block" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
            <div className="frame surface-stone relative p-7">
              <Corners />
              <MapPin className="h-6 w-6 text-candle" aria-hidden="true" />
              <p className="title mt-3 text-xl">Location</p>
              <p className="mt-1 text-parchment/75">
                {defaultLocation.city}, {defaultLocation.region}
                <br />
                <span className="italic">Exact address to be announced</span>
              </p>
            </div>
          </aside>
          <div className="frame surface-stone p-7 sm:p-10">
            <h2 className="title gold-foil text-3xl">How can we help?</h2>
            <div className="mt-8">
              <InquiryForm
                kind="contact"
                label="Contact form"
                submitLabel="Send Message"
                fields={[
                  { name: "name", label: "Your name", required: true, autoComplete: "name" },
                  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                  { name: "category", label: "Inquiry type", type: "select", required: true, options: contactCategories, full: true },
                  { name: "message", label: "Message", type: "textarea", required: true },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
