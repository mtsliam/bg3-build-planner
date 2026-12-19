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

export type Recharge = "short-reset" | "long-rest" | "turn" | "none";

export type ItemAction = {
  name: string;
  description: string;
  recharge: Recharge;
};

export type WeaponStats = {
  dice: string;
  damageType: string;
  hands: "one-handed" | "two-handed" | "versatile";
  properties: string[];
};

export type Item = {
  name: string;
  type: string;
  slot: Slot;
  rarity: Rarity;
  enchantment?: number;
  statChanges: StatChange[];
  passiveEffects: PassiveEffect[];
  actions: ItemAction[];
  weapon?: WeaponStats;
};
