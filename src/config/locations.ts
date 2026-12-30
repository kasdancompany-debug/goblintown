/**
 * GOBLINTOWN — locations
 * ------------------------------------------------------------
 * Every location-specific fact (address, hours, prices, menu, booking system, contact, SEO)
 * belongs to a location. To add a future location, append a new object to `locations`.
 * Never mark a location `status: "announced"` until it is publicly confirmed.
 *
 * ALL PRICES BELOW ARE PROVISIONAL PLACEHOLDERS — see ASSUMPTIONS.md.
 */

export type TicketType = {
  id: string;
  name: string;
  description: string;
  /** CAD, before tax */
  price: number;
  minAge?: number;
  maxAge?: number;
};

export type Upgrade = {
  id: string;
  name: string;
  description: string;
  price: number;
  /** per-guest upgrades multiply by the number of paid admissions */
  per: "order" | "guest" | "child";
};

export type OpeningHours = { day: string; hours: string }[];

export type Location = {
  slug: string;
  name: string;
  city: string;
  region: string;
  regionCode: string;
  country: string;
  countryCode: string;
  status: "pre-opening" | "operating" | "announced";
  /** null until confirmed — never invent a street address */
  address: { street: string; postalCode: string } | null;
  geo: { lat: number; lng: number } | null;
  hours: OpeningHours | null;
  openingDate: string | null;
  phone: string | null;
  email: string;
  currency: "CAD" | "USD";
  /** sales tax applied to the order summary. Ontario HST = 13% */
  tax: { label: string; rate: number } | null;
  tickets: TicketType[];
  ticketUpgrades: Upgrade[];
  /** guided time slots; operating hours will drive these once confirmed */
  timeSlots: string[];
  /** visit length shown to guests (provisional) */
  visitDuration: string;
  booking: {
    provider: "demo" | "stripe" | "external";
    /** external booking URL (e.g. Roller, Bookeo, FareHarbor) when provider = external */
    externalUrl?: string | null;
  };
  seo: { title: string; description: string; keywords: string[] };
};

export const locations: Location[] = [
  {
    slug: "sault-ste-marie",
    name: "Goblintown Sault Ste. Marie",
    city: "Sault Ste. Marie",
    region: "Ontario",
    regionCode: "ON",
    country: "Canada",
    countryCode: "CA",
    status: "pre-opening",
    address: null,
    geo: null,
    hours: null,
    openingDate: null,
    phone: null,
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@goblintown.ca",
    currency: "CAD",
    tax: { label: "HST (13%)", rate: 0.13 },
    tickets: [
      { id: "adventurer", name: "Adventurer", description: "Ages 4–12 · Includes a standard adventurer's wand for the visit", price: 24, minAge: 4, maxAge: 12 },
      { id: "elder", name: "Elder Adventurer", description: "Ages 13 and up · Full quest participation", price: 19, minAge: 13 },
      { id: "companion", name: "Companion", description: "Accompanying adult · Explore alongside your adventurers", price: 9, minAge: 18 },
      { id: "sprout", name: "Little Sprout", description: "Ages 3 and under · With a paying adult", price: 0, maxAge: 3 },
    ],
    ticketUpgrades: [
      { id: "keepsake-wand", name: "Keep Your Wand", description: "Take your adventurer's wand home as a keepsake", price: 12, per: "order" },
      { id: "gold-pouch", name: "Goblin Gold Pouch", description: "A starter pouch of bonus quest gold for one adventurer", price: 6, per: "order" },
      { id: "tavern-treat", name: "Tavern Treat", description: "One donut and an enchanted elixir at Kasdan Tavern", price: 8, per: "order" },
    ],
    timeSlots: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
    visitDuration: "Approximately 60–90 minutes (provisional estimate)",
    booking: { provider: "demo", externalUrl: null },
    seo: {
      title: "Goblintown Sault Ste. Marie — Indoor Fantasy Adventure for Families",
      description:
        "Looking for things to do in Sault Ste. Marie? Goblintown is an interactive fantasy adventure for the whole family — quests, wands, characters and Goblin Gold. Coming soon to Northern Ontario.",
      keywords: [
        "things to do in Sault Ste. Marie",
        "family activities Sault Ste. Marie",
        "indoor family attractions Northern Ontario",
        "kids birthday parties Sault Ste. Marie",
        "family entertainment Sault Ste. Marie",
      ],
    },
  },
];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
export const defaultLocation = locations[0];

export const formatMoney = (amount: number, currency: Location["currency"] = "CAD") =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency, minimumFractionDigits: amount % 1 === 0 ? 0 : 2 }).format(amount);
