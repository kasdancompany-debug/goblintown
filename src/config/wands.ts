/**
 * Wand concepts — PROPOSED PRODUCT CONCEPTS. Do not describe technical capabilities that are not
 * implemented at the physical attraction. Prices stay null until confirmed.
 */
import { media, type MediaImage } from "./media";

export type Wand = {
  id: string;
  name: string;
  tier: "Standard" | "Collector" | "Rare" | "Legendary";
  tagline: string;
  description: string;
  wood: string;
  finish: string;
  affinity: string;
  accent: string;
  image: MediaImage;
  price: number | null;
  /** set true when online merchandise sales are enabled */
  purchasable: boolean;
};

export const wands: Wand[] = [
  {
    id: "adventurers-wand",
    name: "The Adventurer's Wand",
    tier: "Standard",
    tagline: "Where every legend begins",
    description:
      "Warm, honest and ready for anything. The Adventurer's Wand is carried by every new arrival beneath the hill — simple bronze bands, a hand-shaped grip and a spark of curiosity at its tip.",
    wood: "Northern oak (concept)",
    finish: "Bronze bands, amber pommel",
    affinity: "Courage & curiosity",
    accent: "#F3BD72",
    image: media.wands.adventurer,
    price: null,
    purchasable: false,
  },
  {
    id: "forest-guardian-wand",
    name: "The Forest Guardian Wand",
    tier: "Collector",
    tagline: "Grown, not carved",
    description:
      "Twisted like a living branch and wrapped in carved leaves, this wand belongs to those who notice small things — the hidden path, the quiet creature, the riddle in the roots.",
    wood: "Vine-twisted birch (concept)",
    finish: "Leaf carvings, verdant gem",
    affinity: "Patience & wonder",
    accent: "#D4E6A0",
    image: media.wands.forest,
    price: null,
    purchasable: false,
  },
  {
    id: "shadow-wand",
    name: "The Shadow Wand",
    tier: "Rare",
    tagline: "For those who read the small print",
    description:
      "Blackened wood, three silver bands and a cool, pale glow. The Shadow Wand favours clever adventurers who enjoy a mystery and never accept a bargain without reading it twice.",
    wood: "Ebonised ash (concept)",
    finish: "Silver bands, pale moonstone",
    affinity: "Cunning & daring",
    accent: "#9FD8C8",
    image: media.wands.shadow,
    price: null,
    purchasable: false,
  },
  {
    id: "ancient-wizard-wand",
    name: "The Ancient Wizard Wand",
    tier: "Legendary",
    tagline: "Older than the kingdom itself",
    description:
      "Pale as old ivory, traced with gold filigree and engraved with runes that seem to shift when no one is looking. A collector's piece for adventurers who have earned their place in the legends.",
    wood: "Pale heartwood (concept)",
    finish: "Gold filigree, crystal pommel, engraved runes",
    affinity: "Wisdom & legacy",
    accent: "#FFE7B8",
    image: media.wands.ancient,
    price: null,
    purchasable: false,
  },
];
