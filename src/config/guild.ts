/** Adventurer's Guild (online prototype) — character classes and name parts. */
export const adventurerClasses = [
  { id: "rune-keeper", name: "Rune Keeper", motto: "Every symbol is a door.", body: "Patient decoders of ancient light. Rune Keepers read the kingdom like a book.", accent: "#F3D9A0", rune: 2 },
  { id: "treasure-hunter", name: "Treasure Hunter", motto: "X marks the start.", body: "Bold, quick and lucky. Treasure Hunters find gold where others find dust.", accent: "#C5A46D", rune: 7 },
  { id: "forest-guardian", name: "Forest Guardian", motto: "Listen first.", body: "Friends of root and leaf. Forest Guardians notice what everyone else walks past.", accent: "#D4E6A0", rune: 6 },
  { id: "shadow-walker", name: "Shadow Walker", motto: "Quiet feet, sharp wits.", body: "Masters of mystery. Shadow Walkers solve riddles before anyone knows they've started.", accent: "#9FD8C8", rune: 3 },
  { id: "spell-weaver", name: "Spell Weaver", motto: "Magic is a song.", body: "Inventive and bright. Spell Weavers combine ideas into something wonderful.", accent: "#F3BD72", rune: 0 },
] as const;

export const nameParts = {
  first: ["Pip", "Wren", "Bramble", "Tobble", "Juniper", "Fennick", "Marigold", "Quill", "Rook", "Sorrel", "Tansy", "Bracken", "Nim", "Clover", "Hollis"],
  last: ["Lanternfoot", "Copperpocket", "Mossbright", "Runewhistle", "Goldglimmer", "Thistledown", "Emberly", "Riddlewick", "Stonebuckle", "Hollowell"],
};
