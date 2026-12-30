import { PageHero } from "@/components/layout/PageHero";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Reveal } from "@/components/effects/Motion";
import { SectionHeading } from "@/components/ui/Ornament";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Group Bookings — Schools, Camps & Community Groups",
  description: "Bring your school, camp, club or community group to Goblintown in Sault Ste. Marie. Teamwork, storytelling and problem-solving in an immersive fantasy kingdom.",
  path: "/groups",
});

const groupTypes = [
  ["Schools", "Storytelling, problem-solving and teamwork — a field trip they'll write about."],
  ["Day camps", "A rainy-day rescue and a summer highlight in one."],
  ["Clubs & teams", "Scouts, Guides, sports teams and youth groups."],
  ["Community & corporate", "Family days and gatherings with a sense of wonder."],
];

export default function GroupsPage() {
  return (
    <>
      <PageHero
        eyebrow="Group Bookings"
        title="Adventure Is Better Together."
        lede="Gather your fellowship. Group visits are planned for schools, camps, clubs and community organisations."
        image={media.environments.hollow}
        tint="verdant"
        short
      />
      <section className="surface-forest py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
          <ul className="grid gap-px bg-gold/15 sm:grid-cols-2 lg:grid-cols-4">
            {groupTypes.map(([t, b], i) => (
              <Reveal as="li" key={t} delay={i * 0.06} className="bg-midnight p-7">
                <p className="title text-xl text-candle">{t}</p>
                <p className="mt-3 text-parchment/70">{b}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mx-auto mt-20 max-w-3xl">
            <SectionHeading eyebrow="Group inquiry" title="Tell Us About Your Fellowship">
              Group rates, capacity and scheduling will be confirmed before opening. Register your group&rsquo;s interest today.
            </SectionHeading>
            <div className="frame surface-stone mt-10 p-7 sm:p-10">
              <InquiryForm
                kind="groups"
                label="Group booking inquiry"
                submitLabel="Send Group Inquiry"
                fields={[
                  { name: "name", label: "Organiser name", required: true, autoComplete: "name" },
                  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                  { name: "organisation", label: "Organisation", required: true, autoComplete: "organization" },
                  { name: "groupType", label: "Group type", type: "select", options: groupTypes.map(([t]) => t) },
                  { name: "groupSize", label: "Approximate group size", type: "number", required: true, min: 10, max: 300 },
                  { name: "preferredDate", label: "Preferred date", type: "date" },
                  { name: "message", label: "Anything else?", type: "textarea", hint: "Ages, accessibility needs, curriculum links, food needs…" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
