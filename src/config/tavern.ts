/**
 * Kasdan Tavern menu — PROVISIONAL. Nothing here is a guaranteed offering until `confirmed: true`.
 * `price: null` displays as "Price to be announced".
 */
import { media, type MediaImage } from "./media";

export type MenuItem = { name: string; description: string; price: number | null; tags?: string[] };
export type MenuCategory = { id: string; name: string; epithet: string; image: MediaImage; items: MenuItem[] };

export const tavern = {
  name: "Kasdan Tavern",
  confirmed: false,
  intro:
    "A fantasy-themed gathering place where adventurers and their families can relax, eat and share stories by the great hearth.",
  dietaryNote:
    "Allergen and dietary information will be published with the confirmed menu. Please speak to our team about allergies before ordering.",
  categories: [
    {
      id: "dragons-breath",
      name: "Dragon's Breath Refreshments",
      epithet: "Cold drinks with a little smoke and a lot of drama",
      image: media.food.dragonsBreath,
      items: [
        { name: "Dragon's Breath Fizz", description: "A sparkling, ice-cold refreshment served with a theatrical swirl", price: null },
        { name: "Ember Lemonade", description: "Bright, tart and glowing gold", price: null },
      ],
    },
    {
      id: "elixirs",
      name: "Enchanted Elixirs",
      epithet: "Colour-shifting potions for brave sippers",
      image: media.food.elixirs,
      items: [
        { name: "Hollow Glow Elixir", description: "A fruity elixir inspired by the Enchanted Hollow", price: null },
        { name: "Moonstone Elixir", description: "Cool, pale and mysteriously refreshing", price: null },
      ],
    },
    {
      id: "pizza",
      name: "Goblin-Approved Pizza",
      epithet: "Tested by goblins. Mostly survived by goblins.",
      image: media.food.pizza,
      items: [
        { name: "The Treasury Cheese", description: "Classic cheese pizza, golden as a goblin's dreams", price: null },
        { name: "Captain's Pepperoni", description: "A dependable favourite, like the Captain himself", price: null },
      ],
    },
    {
      id: "donuts",
      name: "Freshly Prepared Donuts",
      epithet: "Round, like a coin. Better than a coin.",
      image: media.food.donuts,
      items: [
        { name: "Goldtooth Glaze", description: "A honey-glazed classic", price: null },
        { name: "Bramble Sugar Ring", description: "Dusted with cinnamon sugar", price: null },
      ],
    },
    {
      id: "snacks",
      name: "Adventurer's Snacks",
      epithet: "Provisions for the road ahead",
      image: media.food.hearth,
      items: [
        { name: "Pouch of Provisions", description: "A snack selection for questing on the move", price: null },
        { name: "Mine Cart Pretzel", description: "Warm, salted and hearty", price: null },
      ],
    },
    {
      id: "sweets",
      name: "Sweet Treasures",
      epithet: "Small rewards for great deeds",
      image: media.food.sweets,
      items: [
        { name: "Treasure Chest Treats", description: "A little chest of sweets", price: null },
        { name: "Golden Mushroom Cookie", description: "Entirely uncursed, we promise", price: null },
      ],
    },
    {
      id: "coffee",
      name: "Coffee & Specialty Beverages",
      epithet: "For the grown-ups who brought the adventurers",
      image: media.food.coffee,
      items: [
        { name: "Hearthside Coffee", description: "Freshly brewed, strong as Captain Ironroot", price: null },
        { name: "Wizard's Latte", description: "A warming specialty latte", price: null },
        { name: "Hot Chocolate of the Realm", description: "Rich and comforting", price: null },
      ],
    },
  ] satisfies MenuCategory[],
};
