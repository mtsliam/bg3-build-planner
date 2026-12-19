import type { Item, Stat } from "./item";

export function totalBonus(items: Item[], stat: Stat): number {
  let total = 0;
  for (const item of items) {
    for (const change of item.statChanges) {
      if (change.stat === stat && change.mode === "add") {
        total += change.value;
      }
    }
  }
  return total;
}
