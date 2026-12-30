/**
 * Sample quests — PREVIEW CONCEPTS ONLY. These are not confirmed attractions.
 * Never publish real puzzle solutions here.
 */
export type Quest = {
  slug: string;
  title: string;
  hook: string;
  narrative: string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  ages: string;
  party: string;
  skills: string[];
  giver: string;
  landmark: string;
  /** a hint of what's ahead — never a solution */
  whisper: string;
};

export const difficultyLabels = ["", "Apprentice", "Journeyman", "Adept", "Master", "Legend"] as const;

export const quests: Quest[] = [
  {
    slug: "lost-goblin-treasure",
    title: "The Lost Goblin Treasure",
    hook: "Gribble Goldtooth has misplaced a chest. He insists it was stolen. It was not stolen.",
    narrative: [
      "Somewhere in the kingdom sits a chest of the finest Goblin Gold, and the Treasury's most meticulous banker cannot find it. Gribble has drawn up a contract offering a generous finder's fee — written in very, very small print.",
      "Follow a trail of misplaced coins, decode Gribble's own filing system and discover where the treasure really went.",
    ],
    difficulty: 1,
    ages: "Great for ages 4+",
    party: "Solo or family",
    skills: ["Exploration", "Observation", "Counting"],
    giver: "gribble-goldtooth",
    landmark: "goblin-treasury",
    whisper: "Goblins never lose anything. They simply put it somewhere very safe… and forget.",
  },
  {
    slug: "mystery-of-the-forgotten-rune",
    title: "The Mystery of the Forgotten Rune",
    hook: "One rune in the Rune Chamber has gone dark, and nobody remembers what it said.",
    narrative: [
      "The runes of the old kingdom are a language of light. When one fades, a small piece of magic fades with it. Donobaris has a theory, three half-theories and a cup of cold tea.",
      "Awaken the surrounding runes with your wand, piece together the old alphabet and help rediscover the word the kingdom forgot.",
    ],
    difficulty: 3,
    ages: "Best for ages 7+",
    party: "Pairs or teams",
    skills: ["Pattern-finding", "Wand work", "Teamwork"],
    giver: "donobaris",
    landmark: "rune-chamber",
    whisper: "A rune is never alone. Look at its neighbours.",
  },
  {
    slug: "wizards-missing-spellbook",
    title: "The Wizard's Missing Spellbook",
    hook: "Donobaris has lost his spellbook. Again. Its pages have scattered across the realm.",
    narrative: [
      "Each page of the spellbook has wandered off to the place it likes best — and pages, it turns out, have strong opinions. Some are hiding. Some are showing off. One is asleep.",
      "Visit every corner of the kingdom, recover the pages and reassemble the spell before it reassembles itself into something unexpected.",
    ],
    difficulty: 2,
    ages: "Great for ages 5+",
    party: "Family",
    skills: ["Exploration", "Reading", "Memory"],
    giver: "donobaris",
    landmark: "rune-chamber",
    whisper: "Pages are drawn to the things they describe.",
  },
  {
    slug: "curse-of-the-golden-mushroom",
    title: "The Curse of the Golden Mushroom",
    hook: "A mushroom in the Enchanted Hollow has turned to gold — and the change is spreading.",
    narrative: [
      "Gribble is delighted. Bramblewick is not. A single golden mushroom has appeared in the hollow, and each night another one turns. If it continues, the forest will be very valuable and very, very quiet.",
      "Answer Bramblewick's riddles, uncover the cause of the curse and decide whether the treasure is worth the cost.",
    ],
    difficulty: 3,
    ages: "Best for ages 6+",
    party: "Family or teams",
    skills: ["Riddles", "Choices", "Nature lore"],
    giver: "bramblewick",
    landmark: "enchanted-hollow",
    whisper: "Not everything that shines wants to be gold.",
  },
  {
    slug: "shadow-merchants-bargain",
    title: "The Shadow Merchant's Bargain",
    hook: "The Shadow Merchant is offering a key that opens 'something wonderful'. The price is a secret.",
    narrative: [
      "Deep in the Forgotten Mines, the Merchant's cart has appeared again. On the counter lies a silver key, and a card that reads: 'For the brave, a bargain.'",
      "Complete the Merchant's daring (and entirely family-friendly) challenges, keep your wits about you, and discover what the key unlocks — and what you're willing to trade for it.",
    ],
    difficulty: 4,
    ages: "Best for ages 8+",
    party: "Teams",
    skills: ["Courage", "Logic", "Bartering"],
    giver: "shadow-merchant",
    landmark: "forgotten-mines",
    whisper: "Read every bargain twice. The Merchant always does.",
  },
];
