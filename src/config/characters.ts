/**
 * Inhabitants of Goblintown — PROVISIONAL creative concepts.
 * Characters may eventually appear through screens, animatronics, live performers, film and
 * interactive dialogue. Add an introduction video by setting `video` to an MP4 path.
 */
import { media, type MediaImage } from "./media";

export type Character = {
  slug: string;
  name: string;
  title: string;
  short: string;
  quote: string;
  quotes: string[];
  accent: string;
  portrait: MediaImage;
  video: string | null;
  silhouette: string;
  personality: string[];
  biography: string[];
  facts: { label: string; value: string }[];
};

export const characters: Character[] = [
  {
    slug: "donobaris",
    name: "Donobaris",
    title: "The Keeper of Ancient Magic",
    short: "An eccentric wizard who guides adventurers through the mysteries of the kingdom.",
    quote: "Magic is mostly paying attention. The rest is a very good hat.",
    quotes: [
      "Magic is mostly paying attention. The rest is a very good hat.",
      "Ah — you've found the door. Most people walk straight past it. Most people are in a hurry.",
      "Never trust a riddle that rhymes too easily.",
    ],
    accent: "#F3D9A0",
    portrait: media.characters.donobaris,
    video: null,
    silhouette: "Impossibly tall, crowned by a hat that bends as if it has opinions. A staff tipped with a captured star.",
    personality: ["Absent-minded genius", "Warm, theatrical, kind", "Collects questions, not answers"],
    biography: [
      "No one remembers Donobaris arriving in Goblintown — which he insists is because he was there first. He keeps the old magic: the runes in the stones, the songs in the roots, the rules nobody wrote down. He has a habit of finishing sentences that you haven't started yet.",
      "Donobaris believes every visitor carries a spark of magic that the ordinary world has taught them to ignore. His great project is waking it up again. He does this through riddles, small mysteries and, occasionally, by setting his own sleeve on fire to make a point.",
      "He is the first voice many adventurers hear beneath the hill, and the one most likely to slip them a clue when they're stuck — though always in the form of another question.",
    ],
    facts: [
      { label: "Role", value: "Guide & keeper of the old runes" },
      { label: "Often found", value: "The Rune Chamber" },
      { label: "Weakness", value: "Shiny pebbles; long stories" },
    ],
  },
  {
    slug: "gribble-goldtooth",
    name: "Gribble Goldtooth",
    title: "Banker of the Goblin Treasury",
    short: "A mischievous goblin banker obsessed with treasure, contracts and Goblin Gold.",
    quote: "Every coin has a story. Mine all end with 'and then Gribble kept it.'",
    quotes: [
      "Every coin has a story. Mine all end with 'and then Gribble kept it.'",
      "Read the small print. No — the smaller print. There, beneath the tiny goblin.",
      "Interest? Oh, I'm very interested.",
    ],
    accent: "#C5A46D",
    portrait: media.characters.gribble,
    video: null,
    silhouette: "Hunched, enormous-eared, top hat askew; one gleaming monocle and a single golden tooth that catches the light.",
    personality: ["Greedy but fair (technically)", "Loves a loophole", "Secretly soft-hearted"],
    biography: [
      "Gribble Goldtooth runs the Goblin Treasury, the most important — and, he will tell you, most beautifully organised — building in the kingdom. He has counted every coin in Goblintown at least four times and named several of them.",
      "Gribble invented the Goblin Teller Machine so adventurers could check their gold without interrupting his counting. He maintains that it is entirely trustworthy, and that the small rattling sound inside is 'definitely not a goblin'.",
      "Under the bluster is a goblin who genuinely admires a clever adventurer. Solve a puzzle he thinks is unsolvable, and you might just earn a rare nod of respect — and an extra coin.",
    ],
    facts: [
      { label: "Role", value: "Keeper of Goblin Gold" },
      { label: "Often found", value: "The Goblin Treasury" },
      { label: "Prized possession", value: "His gold tooth (it's real; he checks daily)" },
    ],
  },
  {
    slug: "bramblewick",
    name: "Bramblewick",
    title: "Guardian of the Enchanted Hollow",
    short: "A peculiar forest guardian who communicates through riddles.",
    quote: "I have roots but never walk; a crown but never rule. Listen — the forest is answering you.",
    quotes: [
      "I have roots but never walk; a crown but never rule. Listen — the forest is answering you.",
      "Slow is not the same as lost.",
      "Ask a tree the time and it will tell you: 'Now. Always now.'",
    ],
    accent: "#D4E6A0",
    portrait: media.characters.bramblewick,
    video: null,
    silhouette: "Tall and willow-thin, antlers of living branch, a cloak of leaves and a lantern that glows the colour of spring.",
    personality: ["Patient, curious, gentle", "Speaks only in riddles", "Fiercely protective of small things"],
    biography: [
      "Bramblewick grew — rather than was born — in the Enchanted Hollow, where the great tree keeps its oldest secrets. It does not speak plainly, because, as far as Bramblewick is concerned, plain speech is how forests get chopped down.",
      "Every riddle Bramblewick offers is a kindness in disguise: a way of slowing visitors down long enough to notice what they would otherwise trample past. Answer one, and the hollow brightens a little.",
      "The guardian is particularly fond of the youngest adventurers, who tend to answer its riddles faster than their parents.",
    ],
    facts: [
      { label: "Role", value: "Forest guardian & riddle-keeper" },
      { label: "Often found", value: "The Enchanted Hollow" },
      { label: "Favourite thing", value: "The sound of someone thinking" },
    ],
  },
  {
    slug: "captain-ironroot",
    name: "Captain Ironroot",
    title: "Protector of the Kingdom",
    short: "The gruff but honourable protector of the kingdom.",
    quote: "Courage isn't being unafraid. It's being afraid and holding the door for someone anyway.",
    quotes: [
      "Courage isn't being unafraid. It's being afraid and holding the door for someone anyway.",
      "Stand up straight, adventurer. The kingdom is watching. So am I.",
      "I don't do speeches. That was not a speech.",
    ],
    accent: "#F3BD72",
    portrait: media.characters.ironroot,
    video: null,
    silhouette: "Broad as a doorway, armoured shoulders, a braided beard and a dented round shield that has seen things.",
    personality: ["Gruff, loyal, honourable", "Terrible at hiding that he cares", "Takes snacks very seriously"],
    biography: [
      "Captain Ironroot has guarded the Goblin Gate for longer than he will admit, and he takes every new adventurer personally. His shield carries a dent from every legend he's ever had to rescue — he has names for all of them.",
      "He runs the Adventurer's Guild with a firm hand and a soft spot for anyone who tries their best. Under that iron helm is the most reliable heart in the kingdom.",
      "Rumour has it he and the Shadow Merchant were once friends. Ask him about it and he will suddenly remember something urgent elsewhere.",
    ],
    facts: [
      { label: "Role", value: "Captain of the Gate & master of the Guild" },
      { label: "Often found", value: "The Adventurer's Guild" },
      { label: "Never without", value: "His shield, Old Dependable" },
    ],
  },
  {
    slug: "shadow-merchant",
    name: "The Shadow Merchant",
    title: "Dealer in Unusual Bargains",
    short: "A mysterious figure offering unusual bargains and dangerous-looking — but family-friendly — challenges.",
    quote: "Everything has a price, little adventurer. Today, mine is… a song. Badly sung, ideally.",
    quotes: [
      "Everything has a price, little adventurer. Today, mine is… a song. Badly sung, ideally.",
      "Shadows are only light that's shy.",
      "A bargain is a riddle with better manners.",
    ],
    accent: "#9FD8C8",
    portrait: media.characters.shadowMerchant,
    video: null,
    silhouette: "A deep hood that hides everything but two pale lights, a cloak hung with trinkets, and a lantern of cold green fire.",
    personality: ["Mysterious, theatrical, playful", "Deals in dares, not danger", "Keeps every promise — exactly"],
    biography: [
      "No one knows where the Shadow Merchant comes from, only that their cart appears in the Forgotten Mines whenever an adventurer is feeling brave. They trade in curiosities: a whispered secret, a bent key, a map with one corner missing.",
      "The Merchant's bargains look dangerous and feel thrilling, but they are always fair — the price is usually a challenge, a riddle or a ridiculous dance. Gribble Goldtooth considers them his greatest business rival.",
      "Those who accept a bargain tend to come back with a better story than the one they arrived with. That, the Merchant says, is the real currency.",
    ],
    facts: [
      { label: "Role", value: "Trader of curiosities & dares" },
      { label: "Often found", value: "The Forgotten Mines" },
      { label: "Accepts", value: "Riddles, songs and the occasional sock" },
    ],
  },
];

export const getCharacter = (slug: string) => characters.find((c) => c.slug === slug);
