import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProvisionalSeal } from "@/components/ui/Ornament";
import { getLocation, locations, formatMoney } from "@/config/locations";
import { media } from "@/config/media";
import { cta } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

/** Location pages — one per entry in src/config/locations.ts (localised SEO, prices, hours). */
export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLocation(slug);
  if (!l) return {};
  return { ...pageMetadata({ title: l.seo.title, description: l.seo.description, path: `/locations/${l.slug}` }), keywords: l.seo.keywords };
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLocation(slug);
  if (!l) notFound();
  return (
    <>
      <PageHero
        eyebrow={`${l.city}, ${l.region}`}
        title={l.name}
        lede={`An immersive fantasy adventure for families in ${l.city}. ${l.status === "pre-opening" ? "Coming soon." : ""}`}
        image={media.environments.village}
        short
      />
      <section className="surface-forest py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 lg:grid-cols-3 lg:px-10">
          <div className="frame surface-stone p-7">
            <p className="eyebrow">Status</p>
            <p className="title mt-2 text-2xl capitalize">{l.status.replace("-", " ")}</p>
            <p className="mt-4 text-parchment/70">{l.address ? `${l.address.street}, ${l.city}` : "Address to be announced"}</p>
            <p className="mt-2 text-parchment/70">Opening: {l.openingDate ?? "to be announced"}</p>
            <Link href={cta.primary.href} className="btn btn-gold mt-6 w-full">
              {cta.primary.label}
            </Link>
          </div>
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <h2 className="title gold-foil text-3xl">Local admission</h2>
              <ProvisionalSeal className="text-parchment/50" />
            </div>
            <ul className="mt-6 grid gap-px bg-gold/15 sm:grid-cols-2">
              {l.tickets.map((t) => (
                <li key={t.id} className="bg-midnight p-5">
                  <p className="title text-lg">
                    {t.name} <span className="text-candle">{t.price === 0 ? "Free" : formatMoney(t.price, l.currency)}</span>
                  </p>
                  <p className="text-[0.95rem] text-parchment/60">{t.description}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-parchment/75">
              Things to do in {l.city}: Goblintown brings an interactive fantasy kingdom to {l.region} — quests, characters, wands, Kasdan Tavern and{" "}
              <Link className="link-gold" href="/birthdays">
                birthday adventures
              </Link>
              .
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/visit" className="btn btn-ghost">
                Plan Your Visit
              </Link>
              <Link href="/experience" className="btn btn-ghost">
                The Experience
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
