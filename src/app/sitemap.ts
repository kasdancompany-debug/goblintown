import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { characters } from "@/config/characters";
import { chronicles } from "@/config/chronicles";
import { locations } from "@/config/locations";

const staticRoutes = [
  "", "/experience", "/realm", "/quests", "/lore", "/wands-and-gold", "/tavern", "/birthdays", "/tickets", "/visit",
  "/our-story", "/chronicles", "/contact", "/join", "/guild", "/groups", "/gift-cards", "/careers", "/accessibility", "/privacy", "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...staticRoutes.map((r) => ({ url: `${site.url}${r}`, lastModified: now, changeFrequency: "weekly" as const, priority: r === "" ? 1 : r === "/birthdays" || r === "/tickets" ? 0.9 : 0.7 })),
    ...characters.map((c) => ({ url: `${site.url}/lore/${c.slug}`, lastModified: now, priority: 0.6 })),
    ...chronicles.map((c) => ({ url: `${site.url}/chronicles/${c.slug}`, lastModified: new Date(c.date), priority: 0.5 })),
    ...locations.map((l) => ({ url: `${site.url}/locations/${l.slug}`, lastModified: now, priority: 0.8 })),
  ];
}
