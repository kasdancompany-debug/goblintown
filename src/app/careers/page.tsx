import { PageHero } from "@/components/layout/PageHero";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { SectionHeading } from "@/components/ui/Ornament";
import { careers } from "@/config/visit";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers — Join the Goblintown Crew",
  description: "Help build a fantasy kingdom in Sault Ste. Marie. Register your interest in future Goblintown roles: performers, hosts, tavern team, technicians and makers.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="The Kingdom Needs Its Crew." lede={careers.intro} image={media.behindTheScenes.workshop} short atmosphere={false} />
      <section className="surface-forest py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5">
          {careers.open && careers.roles.length > 0 ? (
            <ul className="grid gap-6">
              {careers.roles.map((r) => (
                <li key={r.title} className="frame p-6">
                  <p className="title text-2xl">{r.title}</p>
                  <p className="eyebrow mt-1">{r.type}</p>
                  <p className="mt-3 text-parchment/75">{r.summary}</p>
                </li>
              ))}
            </ul>
          ) : (
            <SectionHeading eyebrow="No open roles yet" title="Register Your Interest">
              When hiring begins, we&rsquo;ll reach out to people who have registered. Areas we expect to need:
            </SectionHeading>
          )}
          <ul className="mt-10 flex flex-wrap justify-center gap-2">
            {careers.interests.map((i) => (
              <li key={i} className="border border-gold/30 px-3 py-1.5 font-[family-name:var(--font-title)] text-[0.68rem] tracking-[0.16em] text-parchment/75 uppercase">
                {i}
              </li>
            ))}
          </ul>
          <div className="frame surface-stone mt-14 p-7 sm:p-10">
            <InquiryForm
              kind="careers"
              label="Careers interest form"
              submitLabel="Register Interest"
              allowMarketing={false}
              fields={[
                { name: "name", label: "Full name", required: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "interest", label: "Area of interest", type: "select", required: true, options: careers.interests, full: true },
                { name: "portfolio", label: "Portfolio or LinkedIn (optional)", full: true },
                { name: "message", label: "Tell us about yourself", type: "textarea", hint: "Please don't attach a résumé yet — a few lines is perfect." },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
