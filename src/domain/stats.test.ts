import { test, expect } from "vitest";
import { ringOfProtection } from "./items";
import { totalBonus } from "./stats";

test("soma o bônus de armour-class de uma lista de itens", () => {
  expect(totalBonus([ringOfProtection], "armour-class")).toBe(1);
});

test("retorna 0 para uma lista vazia de itens", () => {
  expect(totalBonus([], "armour-class")).toBe(0);
});
