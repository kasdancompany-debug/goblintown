import { PageHero } from "@/components/layout/PageHero";
import { GuildPrototype } from "@/components/guild/GuildPrototype";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "The Adventurer's Guild — Begin Your Legend Online",
  description: "Choose an adventurer name, a class and a wand, solve a riddle, earn demonstration Goblin Gold and unlock your Adventurer's Guild certificate. No personal information required.",
  path: "/guild",
});

export default function GuildPage() {
  return (
    <>
      <PageHero
        eyebrow="The Adventurer's Guild · Online prototype"
        title="Every Legend Signs In Here."
        lede="Begin your legend before you ever pass through the gate. Choose a name, a calling and a wand — then prove your wits to Captain Ironroot's Guild."
        image={media.environments.guild}
        short
      />
      <section className="surface-forest py-20 sm:py-28">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
          <GuildPrototype />
        </div>
      </section>
    </>
  );
}
