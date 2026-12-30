import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { chronicles, getChronicle } from "@/config/chronicles";
import { Figure, Media } from "@/components/ui/MediaFigure";
import { DemoNotice, Divider } from "@/components/ui/Ornament";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export function generateStaticParams() {
  return chronicles.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getChronicle(slug);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: c.excerpt, path: `/chronicles/${c.slug}`, image: c.cover.src });
}

export default async function ChroniclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getChronicle(slug);
  if (!c) notFound();
  const others = chronicles.filter((x) => x.slug !== c.slug).slice(0, 2);
  const date = new Date(`${c.date}T12:00:00`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });
  return (
    <article>
      <header className="relative flex min-h-[70svh] items-end overflow-hidden bg-black">
        <Media image={c.cover} priority className="absolute inset-0 opacity-70" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#e9d9b6] via-black/30 to-black/60" />
        <div className="relative mx-auto w-full max-w-3xl px-5 pb-14 pt-40">
          <p className="eyebrow !text-[#7d2f22]">
            {c.category} · {date}
          </p>
          <h1 className="display mt-4 text-4xl text-ink sm:text-6xl">{c.title}</h1>
        </div>
      </header>
      <div className="surface-parchment pb-24">
        <div className="mx-auto max-w-3xl px-5">
          <p className="lede text-ink/75">{c.excerpt}</p>
          <Divider tone="ink" className="my-10" />
          {c.sample && <DemoNotice className="mb-10 !text-ink">Sample entry demonstrating the journal format.</DemoNotice>}
          <div className="prose-kingdom text-[1.18rem] text-ink/85">
            {c.body.map((b, i) => {
              if (b.type === "p") return <p key={i} className={i === 0 ? "dropcap" : ""}>{b.text}</p>;
              if (b.type === "h") return <h2 key={i} className="title !mt-12 text-3xl text-ink">{b.text}</h2>;
              if (b.type === "quote")
                return (
                  <blockquote key={i} className="!my-10 border-l-2 border-[#7d2f22] pl-6 font-[family-name:var(--font-serif)] text-3xl italic text-ink">
                    &ldquo;{b.text}&rdquo;{b.cite && <footer className="mt-2 text-base not-italic text-ink/60">— {b.cite}</footer>}
                  </blockquote>
                );
              return <Figure key={i} image={b.image} className="!my-12" aspect={b.image.height > b.image.width ? "aspect-[4/5]" : "aspect-[16/9]"} sizes="768px" />;
            })}
          </div>
          <Divider tone="ink" className="my-16" />
          <p className="eyebrow">Further reading</p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/chronicles/${o.slug}`} className="title text-xl text-[#7d2f22] hover:underline">
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/chronicles" className="btn btn-ink mt-12">
            All Chronicles
          </Link>
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: c.title,
          datePublished: c.date,
          description: c.excerpt,
          image: `${site.url}${c.cover.src}`,
          publisher: { "@type": "Organization", name: site.company },
          mainEntityOfPage: `${site.url}/chronicles/${c.slug}`,
        }}
      />
    </article>
  );
}
