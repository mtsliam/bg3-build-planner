import type { Item } from "./item";

export const ringOfProtection: Item = {
  name: "Ring of Protection",
  type: "Ring",
  slot: "ring",
  rarity: "rare",
  statChanges: [
    { stat: "armour-class", mode: "add", value: 1 },
    { stat: "saving-throws", mode: "add", value: 1 },
  ],
  passiveEffects: [],
  actions: [],
};
