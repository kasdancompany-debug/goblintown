/**
 * GOBLINTOWN — central media registry
 * ------------------------------------------------------------
 * Every image and video on the site is referenced by key from here. To replace a placeholder:
 *   1. Add the production file to /public/media/<category>/ (see MEDIA_PRODUCTION_GUIDE.md)
 *   2. Update `src` (and `width`/`height` if the aspect ratio changed)
 *   3. Set `placeholder: false`
 * Videos with `src: null` gracefully fall back to their poster image.
 */

export type MediaImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  placeholder: boolean;
  caption?: string;
};

export type MediaVideo = {
  /** MP4 (H.264) source. null = not yet produced; the poster is shown instead. */
  src: string | null;
  /** optional WebM source for better compression */
  webm?: string | null;
  poster: string;
  title: string;
  /** WebVTT captions — required for accessibility once a trailer with dialogue exists */
  captions?: string | null;
};

const W169 = { width: 1920, height: 1080 };
const P45 = { width: 1600, height: 2000 };
const L43 = { width: 1600, height: 1200 };

const img = (src: string, alt: string, size = W169, caption?: string): MediaImage => ({
  src,
  alt,
  ...size,
  placeholder: true,
  caption,
});

export const media = {
  hero: {
    poster: img("/media/hero/hero-poster-forest-gate.webp", "An ancient stone gateway glowing with golden light deep within a misty midnight forest"),
    layers: {
      sky: "/media/hero/layers/hero-layer-sky.webp",
      mid: "/media/hero/layers/hero-layer-mid.webp",
      near: "/media/hero/layers/hero-layer-near.webp",
      fore: "/media/hero/layers/hero-layer-fore.webp",
    },
  },
  video: {
    heroLoop: {
      src: process.env.NEXT_PUBLIC_HERO_VIDEO_URL ?? null,
      poster: "/media/hero/hero-poster-forest-gate.webp",
      title: "Goblintown atmospheric hero loop",
    } satisfies MediaVideo,
    trailer: {
      src: process.env.NEXT_PUBLIC_TRAILER_VIDEO_URL ?? null,
      poster: "/media/environments/ancient-gateway-illuminated.webp",
      title: "Goblintown — Official Teaser Trailer",
      captions: null,
    } satisfies MediaVideo,
  },
  environments: {
    gate: img("/media/environments/goblin-gate.webp", "A towering rune-carved stone arch flanked by standing stones, its doorway blazing with warm light"),
    village: img("/media/environments/kingdom-village-dusk.webp", "A crooked medieval village of candlelit cottages and a lone tower beneath a hill at dusk"),
    hollow: img("/media/environments/enchanted-hollow.webp", "A colossal ancient tree with a glowing hollow at its base, surrounded by luminous mushrooms"),
    runeChamber: img("/media/environments/rune-chamber.webp", "A stone chamber lit by a glowing ring of runes on the floor and a floating crystal"),
    treasury: img("/media/environments/goblin-treasury.webp", "Vaulted goblin treasury piled with mounds of gold coins, a brass scale and an iron-bound chest"),
    mines: img("/media/environments/forgotten-mines.webp", "Timber-braced mine tunnel with rails vanishing into darkness, lanterns and glowing crystals"),
    guild: img("/media/environments/adventurers-guild-hall.webp", "A guild hall with a notice board covered in quest papers, banners and a candle chandelier"),
    gateway: img("/media/environments/ancient-gateway-illuminated.webp", "An immense illuminated gateway at the top of worn stone steps, light pouring through"),
  },
  characters: {
    donobaris: img("/media/characters/donobaris-portrait.webp", "Silhouette of Donobaris, a tall wizard in a crooked hat with a glowing crystal staff", P45),
    gribble: img("/media/characters/gribble-goldtooth-portrait.webp", "Silhouette of Gribble Goldtooth, a long-eared goblin banker in a top hat holding a gold coin", P45),
    bramblewick: img("/media/characters/bramblewick-portrait.webp", "Silhouette of Bramblewick, a slender forest guardian with branching antlers and a lantern", P45),
    ironroot: img("/media/characters/captain-ironroot-portrait.webp", "Silhouette of Captain Ironroot, a broad armoured protector with a round shield", P45),
    shadowMerchant: img("/media/characters/shadow-merchant-portrait.webp", "Silhouette of the hooded Shadow Merchant with glowing eyes and a pale lantern", P45),
  },
  wands: {
    adventurer: img("/media/wands/adventurers-wand.webp", "The Adventurer's Wand: warm oak with bronze bands, displayed on a velvet cushion", P45),
    forest: img("/media/wands/forest-guardian-wand.webp", "The Forest Guardian Wand: twisted vine-wrapped wood with carved leaves and a green gem", P45),
    shadow: img("/media/wands/shadow-wand.webp", "The Shadow Wand: blackened wood with silver bands and a pale glowing tip", P45),
    ancient: img("/media/wands/ancient-wizard-wand.webp", "The Ancient Wizard Wand: pale ivory-toned wood with gold filigree and glowing runes", P45),
  },
  food: {
    hearth: img("/media/food/kasdan-tavern-hearth.webp", "The great hearth of Kasdan Tavern, with lanterns, barrels and tankards on a long table"),
    elixirs: img("/media/food/elixirs-enchanted-glow.webp", "Three glass bottles of softly glowing enchanted elixirs on a dark wooden table", L43),
    pizza: img("/media/food/goblin-approved-pizza.webp", "A rustic pizza on a wooden board by candlelight", L43),
    donuts: img("/media/food/fresh-donuts.webp", "A stack of freshly prepared glazed donuts on a plate", L43),
    dragonsBreath: img("/media/food/dragons-breath-refreshment.webp", "A bronze goblet with warm vapour rising from it", L43),
    coffee: img("/media/food/tavern-coffee.webp", "A steaming mug of coffee on a tavern table", L43),
    sweets: img("/media/food/sweet-treasures.webp", "A treasure tray of colourful sweets", L43),
  },
  birthdays: {
    hall: img("/media/birthdays/birthday-great-hall.webp", "Young adventurers raising glowing wands around a candlelit birthday feast in a bannered great hall"),
  },
  behindTheScenes: {
    workshop: img("/media/behind-the-scenes/workshop-bench.webp", "A prop workshop with pinned concept sketches, a goblin mask bust and wand prototypes under a lamp"),
  },
  conceptArt: {
    gate: img("/media/concept-art/concept-goblin-gate.webp", "Sepia concept study of the Goblin Gate", W169, "Concept study — The Goblin Gate"),
    village: img("/media/concept-art/concept-kingdom-village.webp", "Sepia concept study of the village beneath the hill", W169, "Concept study — Village beneath the hill"),
    gribble: img("/media/concept-art/concept-gribble-goldtooth.webp", "Sepia character study of Gribble Goldtooth", P45, "Character study — Gribble Goldtooth"),
    tavern: img("/media/concept-art/concept-kasdan-tavern.webp", "Sepia concept study of the Kasdan Tavern hearth", W169, "Concept study — Kasdan Tavern"),
    wand: img("/media/concept-art/concept-wand-prototype.webp", "Sepia study of an early wand prototype", P45, "Prop study — Wand prototype"),
    runeChamber: img("/media/concept-art/concept-rune-chamber.webp", "Sepia lighting study of the Rune Chamber", W169, "Lighting study — The Rune Chamber"),
  },
} as const;
