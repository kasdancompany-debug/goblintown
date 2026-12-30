/**
 * GOBLINTOWN — central site configuration
 * ------------------------------------------------------------
 * Brand, contact and OPERATING MODE live here. Change NEXT_PUBLIC_SITE_MODE (see .env.example)
 * to switch the entire website between "pre-opening" and "operating".
 */

export type SiteMode = "pre-opening" | "operating";

export const SITE_MODE: SiteMode = process.env.NEXT_PUBLIC_SITE_MODE === "operating" ? "operating" : "pre-opening";
export const isPreOpening = SITE_MODE === "pre-opening";
export const isOperating = SITE_MODE === "operating";

export const site = {
  name: "Goblintown",
  wordmark: "GOBLINTOWN",
  company: "Kasdan Co.",
  tagline: "Beyond the Ordinary. Beneath the Enchanted.",
  description:
    "Goblintown is an immersive indoor fantasy adventure for the whole family in Sault Ste. Marie, Ontario. Choose your wand, explore a hidden kingdom, complete quests and earn Goblin Gold.",
  /** ASSUMPTION: domain not yet confirmed — see ASSUMPTIONS.md */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.goblintown.ca").replace(/\/$/, ""),
  /** ASSUMPTION: placeholder inbox — confirm before launch */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@goblintown.ca",
  phone: null as string | null,
  defaultLocation: "sault-ste-marie",
  mailingList: {
    name: "The Goblintown Adventurer's Guild",
    pitch:
      "Be among the first to discover when the gates open. Receive secret announcements, exclusive previews and news from beneath the kingdom.",
  },
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    tiktok: null as string | null,
    youtube: null as string | null,
  },
  phrases: [
    "Every Adventurer Has a Story.",
    "A Hidden Kingdom Awaits.",
    "Choose Your Wand. Discover Your Destiny.",
    "Real Adventure. Real Magic.",
    "The Ordinary World Ends Here.",
    "Fortune Favours the Curious.",
    "Adventure Is Calling.",
    "Enter as a Visitor. Leave as a Legend.",
    "What Will You Discover Beneath Goblintown?",
  ],
} as const;

/** Calls to action that change automatically with the operating mode */
const modeCopy = {
  "pre-opening": {
    primary: { label: "Join the Guild", href: "/join" },
    heroPrimary: { label: "Begin Your Adventure", href: "/join" },
    finalPrimary: { label: "Join the Adventure", href: "/join" },
    tickets: { label: "Tickets (Preview)", href: "/tickets" },
    statusLine: "The gates are being prepared · Opening date to be announced",
    birthdayCta: "Register Birthday Interest",
  },
  operating: {
    primary: { label: "Buy Tickets", href: "/tickets" },
    heroPrimary: { label: "Begin Your Adventure", href: "/tickets" },
    finalPrimary: { label: "Join the Adventure", href: "/tickets" },
    tickets: { label: "Tickets", href: "/tickets" },
    statusLine: "The gates are open",
    birthdayCta: "Book a Celebration",
  },
} as const;

export const cta = modeCopy[SITE_MODE];
