import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { cta, isPreOpening, site } from "@/config/site";
import { defaultLocation } from "@/config/locations";
import { Crest, Wordmark } from "@/components/brand/Brand";
import { Divider } from "@/components/ui/Ornament";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export function Footer() {
  const socials = Object.entries(site.social).filter(([, v]) => v);
  return (
    <footer className="surface-stone relative overflow-hidden border-t border-gold/20">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">{site.mailingList.name}</p>
            <h2 className="title gold-foil mt-4 text-3xl sm:text-4xl">Receive word from beneath the kingdom</h2>
            <p className="mt-4 max-w-xl text-parchment/75">{site.mailingList.pitch}</p>
          </div>
          <NewsletterForm compact source="footer" />
        </div>

        <Divider className="my-16" />

        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <div className="flex items-center gap-4">
              <Crest className="h-16 w-16" />
              <Wordmark className="h-10 w-auto" />
            </div>
            <p className="mt-6 font-[family-name:var(--font-serif)] text-xl italic text-parchment/80">{site.tagline}</p>
            <address className="mt-6 not-italic text-parchment/65">
              {defaultLocation.city}, {defaultLocation.region}, {defaultLocation.country}
              <br />
              {defaultLocation.address ? `${defaultLocation.address.street}, ${defaultLocation.address.postalCode}` : "Exact location to be announced"}
              <br />
              <a href={`mailto:${site.email}`} className="link-gold">
                {site.email}
              </a>
            </address>
            {isPreOpening && <p className="mt-4 text-sm italic text-candle/80">{cta.statusLine}</p>}
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="eyebrow mb-5">{col.title}</p>
              <ul className="grid gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-parchment/75 transition-colors hover:text-candle">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="hairline mt-16" />
        <div className="mt-6 flex flex-col gap-3 text-sm text-parchment/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.company} Goblintown™ and all characters are original creations of {site.company}.
          </p>
          {socials.length > 0 && (
            <ul className="flex gap-4">
              {socials.map(([k, v]) => (
                <li key={k}>
                  <a href={v!} className="capitalize hover:text-candle" rel="noopener" target="_blank">
                    {k}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="italic">Fortune favours the curious.</p>
        </div>
      </div>
    </footer>
  );
}
