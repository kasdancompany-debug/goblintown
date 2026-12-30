/**
 * Website demonstration riddles (used by the GTM demo and the Adventurer's Guild).
 * These are for the website only and are NOT used in the physical attraction.
 */
export type Riddle = { id: string; prompt: string; answers: string[]; hint: string; reward: number; from: string };

export const riddles: Riddle[] = [
  { id: "coin", prompt: "I have a head and a tail but no body. Goblins love me more than breakfast. What am I?", answers: ["coin", "a coin", "gold coin", "goblin gold"], hint: "Gribble keeps millions of me.", reward: 25, from: "Gribble Goldtooth" },
  { id: "map", prompt: "I have cities but no houses, forests but no trees, and water but no fish. What am I?", answers: ["map", "a map"], hint: "Every adventurer should carry one.", reward: 30, from: "Captain Ironroot" },
  { id: "echo", prompt: "I speak without a mouth and hear without ears. I live in the Forgotten Mines and repeat everything you say. What am I?", answers: ["echo", "an echo"], hint: "Shout into a tunnel and listen.", reward: 35, from: "The Shadow Merchant" },
  { id: "candle", prompt: "The longer I stand, the shorter I grow. I bring light to the tavern but cry wax tears. What am I?", answers: ["candle", "a candle"], hint: "Look at the tavern tables.", reward: 25, from: "Donobaris" },
  { id: "footsteps", prompt: "The more you take, the more you leave behind. What are they?", answers: ["footsteps", "steps", "footprints", "foot steps"], hint: "Bramblewick hears them in the hollow.", reward: 40, from: "Bramblewick" },
];

export const normalise = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z\s]/g, "").replace(/\s+/g, " ");

export const checkRiddle = (r: Riddle, guess: string) => r.answers.some((a) => normalise(a) === normalise(guess));
