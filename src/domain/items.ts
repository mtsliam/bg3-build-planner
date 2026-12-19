export type Rarity = "common" | "uncommon" | "rare" | "very-rare" | "legendary";
export type Slot =
  | "main-hand"
  | "off-hand"
  | "ranged"
  | "helmet"
  | "chest"
  | "gloves"
  | "boots"
  | "cloak"
  | "amulet"
  | "ring";

export type Stat =
  | "armour-class"
  | "saving-throws"
  | "strength"
  | "dexterity"
  | "constitution"
  | "intelligence"
  | "wisdom"
  | "charisma";

export type StatChange = {
  stat: Stat;
  mode: "add" | "set";
  value: number;
};

export type PassiveEffect = {
  name: string;
  description: string;
};

export type Recharge = "sort-reset" | "long-rest" | "turn" | "none";

export type ItemAction = {
  name: string;
  description: string;
  recharge: Recharge;
};
