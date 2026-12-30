import type { Metadata } from "next";
import { site } from "@/config/site";
import { defaultLocation } from "@/config/locations";

/** Consistent per-page metadata: unique title, description, canonical URL and social cards. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  noindex,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} · Goblintown`,
      description,
      url,
      siteName: "Goblintown",
      locale: "en_CA",
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} · Goblintown`, description },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/** schema.org structured data for the attraction. Only confirmed facts are emitted. */
export function attractionJsonLd() {
  const loc = defaultLocation;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}#org`,
        name: site.company,
        url: site.url,
        email: site.email,
        brand: { "@type": "Brand", name: "Goblintown", slogan: site.tagline },
      },
      {
        "@type": ["TouristAttraction", "EntertainmentBusiness"],
        "@id": `${site.url}#attraction`,
        name: "Goblintown",
        description: site.description,
        url: site.url,
        slogan: site.tagline,
        parentOrganization: { "@id": `${site.url}#org` },
        touristType: ["Families", "Children"],
        isAccessibleForFree: false,
        address: {
          "@type": "PostalAddress",
          addressLocality: loc.city,
          addressRegion: loc.regionCode,
          addressCountry: loc.countryCode,
          ...(loc.address ? { streetAddress: loc.address.street, postalCode: loc.address.postalCode } : {}),
        },
        ...(loc.geo ? { geo: { "@type": "GeoCoordinates", latitude: loc.geo.lat, longitude: loc.geo.lng } } : {}),
      },
    ],
  };
}

