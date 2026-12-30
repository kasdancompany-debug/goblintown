/**
 * Landmarks of the realm map — PROVISIONAL creative concepts, not a floor plan.
 * x / y are percentages on the illustrated map (0–100).
 */
import { media, type MediaImage } from "./media";

export type Landmark = {
  id: string;
  name: string;
  x: number;
  y: number;
  epithet: string;
  description: string;
  image: MediaImage;
  character?: string;
  icon: "gate" | "tree" | "rune" | "coin" | "tankard" | "shield" | "pick";
};

export const landmarks: Landmark[] = [
  {
    id: "goblin-gate",
    name: "The Goblin Gate",
    x: 18,
    y: 72,
    epithet: "Where the ordinary world ends",
    description:
      "An ancient arch of rune-carved stone, hidden in plain sight for centuries. Every adventure begins here, where each adventurer chooses their wand and steps beneath the hill.",
    image: media.environments.gate,
    character: "captain-ironroot",
    icon: "gate",
  },
  {
    id: "enchanted-hollow",
    name: "The Enchanted Hollow",
    x: 33,
    y: 34,
    epithet: "The forest that listens",
    description:
      "A glade beneath a colossal tree, where luminous mushrooms glow and the roots remember everything. Bramblewick keeps its riddles here.",
    image: media.environments.hollow,
    character: "bramblewick",
    icon: "tree",
  },
  {
    id: "rune-chamber",
    name: "The Rune Chamber",
    x: 55,
    y: 22,
    epithet: "Old magic, carefully kept",
    description:
      "A circular chamber of carved stone where forgotten runes wait to be awakened by a wand and a little patience. Donobaris studies here — loudly.",
    image: media.environments.runeChamber,
    character: "donobaris",
    icon: "rune",
  },
  {
    id: "goblin-treasury",
    name: "The Goblin Treasury",
    x: 76,
    y: 40,
    epithet: "Counted, recounted, and counted again",
    description:
      "The vaulted heart of the goblin economy, home to mountains of gold, a very serious set of scales and the Goblin Teller Machine.",
    image: media.environments.treasury,
    character: "gribble-goldtooth",
    icon: "coin",
  },
  {
    id: "kasdan-tavern",
    name: "Kasdan Tavern",
    x: 47,
    y: 63,
    epithet: "Where legends refuel",
    description:
      "A warm, timber-beamed gathering place by the great hearth, where adventurers and their families eat, rest and trade stories.",
    image: media.food.hearth,
    icon: "tankard",
  },
  {
    id: "adventurers-guild",
    name: "The Adventurer's Guild",
    x: 30,
    y: 56,
    epithet: "Every legend signs in here",
    description:
      "A bannered hall where quest notices crowd the board, where Captain Ironroot keeps the rolls and where birthday adventurers are celebrated.",
    image: media.environments.guild,
    character: "captain-ironroot",
    icon: "shield",
  },
  {
    id: "forgotten-mines",
    name: "The Forgotten Mines",
    x: 80,
    y: 74,
    epithet: "Deeper than anyone remembers",
    description:
      "Timber-braced tunnels glittering with crystals, where old mine carts wait and the Shadow Merchant sets up shop when brave adventurers come near.",
    image: media.environments.mines,
    character: "shadow-merchant",
    icon: "pick",
  },
];
