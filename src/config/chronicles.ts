/**
 * The Goblintown Chronicles — development journal.
 * Entries flagged `sample: true` are placeholder editorial written to demonstrate the format.
 * Replace them with real construction updates, concept art and behind-the-scenes stories.
 */
import { media, type MediaImage } from "./media";

export type ChronicleBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "image"; image: MediaImage };

export type Chronicle = {
  slug: string;
  title: string;
  /** ISO date */
  date: string;
  category: "Founders" | "Concept Art" | "Characters" | "Design" | "Construction" | "Technology";
  excerpt: string;
  cover: MediaImage;
  sample: boolean;
  body: ChronicleBlock[];
};

export const chronicles: Chronicle[] = [
  {
    slug: "a-letter-from-beneath-the-hill",
    title: "A Letter from Beneath the Hill",
    date: "2026-12-01",
    category: "Founders",
    excerpt: "Why a family of storytellers decided Sault Ste. Marie deserved its own hidden kingdom.",
    cover: media.environments.village,
    sample: true,
    body: [
      { type: "p", text: "Every family has a story they tell over and over. Ours has always been the same one: what if there were a door, somewhere close to home, that opened onto somewhere else entirely?" },
      { type: "p", text: "Goblintown is our attempt to build that door. We are artists, filmmakers and parents, and we believe extraordinary experiences shouldn't require a plane ticket. They should be down the road, open on a rainy Saturday, and good enough that you want to come back next weekend." },
      { type: "quote", text: "Enter as a visitor. Leave as a legend.", cite: "The Goblintown promise" },
      { type: "p", text: "This journal is where we will share the journey honestly — the sketches, the experiments and the days when the goblins refuse to cooperate. Thank you for coming along." },
    ],
  },
  {
    slug: "designing-the-goblin-gate",
    title: "Designing the Goblin Gate",
    date: "2026-12-10",
    category: "Concept Art",
    excerpt: "Early studies for the first thing every adventurer will see: an arch that should feel older than the world.",
    cover: media.conceptArt.gate,
    sample: true,
    body: [
      { type: "p", text: "The Gate has one job: to tell you, instantly and without words, that the ordinary world ends here. Our early studies explore weathered stone, rune-carved keystones and a doorway that seems lit from somewhere impossibly far away." },
      { type: "image", image: media.conceptArt.gate },
      { type: "h", text: "Old, but not frightening" },
      { type: "p", text: "We want the Gate to feel ancient and mysterious, but welcoming to a four-year-old. Warm light matters more than shadows. Moss and vines soften the edges. The runes glow gold, never red." },
    ],
  },
  {
    slug: "meeting-gribble-goldtooth",
    title: "Meeting Gribble Goldtooth",
    date: "2026-12-18",
    category: "Characters",
    excerpt: "How a goblin banker with a monocle and a single gold tooth became the kingdom's most lovable miser.",
    cover: media.conceptArt.gribble,
    sample: true,
    body: [
      { type: "p", text: "Gribble began as a single sketch in the margin of a notebook: enormous ears, a hat two sizes too small and an expression of profound suspicion. Everything else grew from that look." },
      { type: "image", image: media.conceptArt.gribble },
      { type: "p", text: "Our rule for every Goblintown character is that they must be funny to children and quietly funnier to adults. Gribble is greedy, yes — but he is also the character most delighted when a young adventurer outsmarts him." },
    ],
  },
  {
    slug: "why-wands",
    title: "Why Wands? Notes on Play Design",
    date: "2026-12-27",
    category: "Design",
    excerpt: "The thinking behind giving every adventurer something to hold, point and believe in.",
    cover: media.conceptArt.wand,
    sample: true,
    body: [
      { type: "p", text: "When you hand a child a wand, something changes in how they walk into a room. They look around. They test things. They expect the world to respond. That expectation is the entire design brief." },
      { type: "p", text: "We are exploring how wands might interact with objects throughout the kingdom. As the design matures we'll share what works, what doesn't and what turned out to be far more fun than expected." },
      { type: "quote", text: "Not just a wand. Your key to another world." },
    ],
  },
];

export const getChronicle = (slug: string) => chronicles.find((c) => c.slug === slug);
