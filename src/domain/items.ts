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

export const foebreaker: Item = {
  name: "Foebreaker",
  type: "Maul",
  slot: "main-hand",
  rarity: "very-rare",
  enchantment: 2,
  statChanges: [],
  passiveEffects: [
    {
      name: "Lethal Weapon",
      description: "Ignores resistance to Bludgeoning damage (main hand only)",
    },
    {
      name: "Tenacity",
      description:
        "When the holder misses a melee attack, deals Strength modifies Bludgeoning damage anyway, minimum 1 (main hand only)",
    },
  ],
  actions: [
    {
      name: "Backbreaker",
      description: "Strike that can knock the target Prone",
      recharge: "short-rest",
    },
    {
      name: "Concussive Smash",
      description: "Deals damage and can Daze the target",
      recharge: "short-rest",
    },
  ],
  weapon: {
    dice: "2d6",
    damageType: "bludgeoning",
    hands: "two-handed",
    properties: ["Dippable"],
  },
};
