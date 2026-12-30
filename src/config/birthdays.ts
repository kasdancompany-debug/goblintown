/**
 * Birthday packages — PROVISIONAL. Every figure here is a proposed offering pending confirmation.
 * The calculator, inquiry form and birthday page all read from this file.
 */
import type { Upgrade } from "./locations";

export type BirthdayPackage = {
  id: string;
  name: string;
  tagline: string;
  pricePerChild: number;
  minChildren: number;
  maxChildren: number;
  includes: string[];
  confirmed: boolean;
};

export const birthdayPackages: BirthdayPackage[] = [
  {
    id: "adventurers-celebration",
    name: "The Adventurer's Celebration",
    tagline: "A quest, a feast and a hall of your own",
    pricePerChild: 25,
    minChildren: 8,
    maxChildren: 24,
    includes: [
      "Goblintown adventure admission for every child",
      "Standard adventurer wands",
      "Pizza for the party",
      "Two pitchers of pop",
      "Designated birthday celebration space",
    ],
    confirmed: false,
  },
];

export const birthdayUpgrades: (Upgrade & { group: string })[] = [
  { id: "premium-wands", group: "Magic", name: "Premium Collectible Wands", description: "Upgrade every child to a collectible wand they keep", price: 15, per: "child" },
  { id: "exclusive-quest", group: "Magic", name: "Exclusive Birthday Quest", description: "A secret quest written just for birthday parties", price: 60, per: "order" },
  { id: "character-video", group: "Magic", name: "Personalised Character Message", description: "A video greeting for the birthday adventurer from a Goblintown character", price: 35, per: "order" },
  { id: "extra-food", group: "Feast", name: "Additional Food Platter", description: "Extra pizza or an adventurer's snack platter", price: 40, per: "order" },
  { id: "themed-cake", group: "Feast", name: "Themed Birthday Cake", description: "A Goblintown-themed celebration cake", price: 55, per: "order" },
  { id: "merch-bags", group: "Keepsakes", name: "Goblintown Treasure Bags", description: "A small bag of Goblintown keepsakes for each child", price: 10, per: "child" },
  { id: "extra-time", group: "Time", name: "Additional Celebration Time", description: "Thirty more minutes in your celebration space", price: 50, per: "order" },
];
