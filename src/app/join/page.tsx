import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Atmosphere } from "@/components/effects/Atmosphere";
import { Media } from "@/components/ui/MediaFigure";
import { Corners, Divider } from "@/components/ui/Ornament";
import { Crest } from "@/components/brand/Brand";
import { media } from "@/config/media";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Join the Goblintown Adventurer's Guild",
  description: "Be first to know when Goblintown opens in Sault Ste. Marie. Join the Adventurer's Guild for secret announcements, previews and news from beneath the kingdom.",
  path: "/join",
});

export default function JoinPage() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black py-32">
      <Media image={media.environments.gateway} priority className="absolute inset-0 opacity-60" sizes="100vw" />
      <Atmosphere light={[0.5, 0.45]} intensity={0.9} />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.2),rgba(0,0,0,0.85)_80%)]" />
      <div className="surface-stone frame relative z-10 mx-auto w-[min(100%-2.5rem,760px)] p-8 sm:p-14">
        <Corners />
        <Crest className="mx-auto h-24 w-24" />
        <p className="eyebrow mt-6 text-center">The gates are opening</p>
        <h1 className="display gold-foil mt-4 text-center text-4xl sm:text-5xl">{site.mailingList.name}</h1>
        <p className="lede mx-auto mt-5 max-w-xl text-center text-parchment/85">{site.mailingList.pitch}</p>
        <Divider className="my-10" />
        <NewsletterForm source="join" />
      </div>
    </section>
  );
}
