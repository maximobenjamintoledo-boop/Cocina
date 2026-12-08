import assert from "node:assert/strict";
import { describe, test } from "node:test";
import type { Recipe } from "../catalog/types.ts";
import { countByFilter, filterRecipes, normalizeText } from "./filters.ts";

const recipe = (overrides: Partial<Recipe> & Pick<Recipe, "id" | "name">): Recipe => ({
  videoUrl: null,
  channel: null,
  categories: [],
  dietaryTags: [],
  crossContaminationRisk: false,
  ...overrides,
});

const RECIPES: Recipe[] = [
  recipe({ id: 3, name: "Tiramisú", channel: "Paulina Cocina", categories: ["Postres"] }),
  recipe({
    id: 100,
    name: "Pan casero sin gluten",
    channel: "Soy Celíaco, No Extraterrestre",
    dietaryTags: [{ name: "Apto celíacos", validated: false }],
  }),
  recipe({
    id: 401,
    name: "Seitán relleno",
    channel: "VIDA VEGANA",
    dietaryTags: [
      { name: "Vegana", validated: false },
      { name: "Vegetariana", validated: false },
    ],
  }),
  recipe({ id: 508, name: "Mayonesa casera", dietaryTags: [{ name: "Vegetariana", validated: false }] }),
];
const NONE = new Set<number>();
const ids = (list: Recipe[]) => list.map((r) => r.id);

describe("normalizeText", () => {
  test("ignora mayúsculas y tildes", () => {
    assert.equal(normalizeText("  TiRaMiSú "), "tiramisu");
    assert.equal(normalizeText("Ñoquis"), "noquis");
  });
});

describe("filterRecipes", () => {
  test("'todos' sin búsqueda devuelve todo", () => {
    assert.deepEqual(ids(filterRecipes(RECIPES, "todos", "", NONE)), [3, 100, 401, 508]);
  });

  test("filtra por categoría", () => {
    assert.deepEqual(ids(filterRecipes(RECIPES, "postres", "", NONE)), [3]);
  });

  test("filtra por etiqueta dietética", () => {
    assert.deepEqual(ids(filterRecipes(RECIPES, "celiaco", "", NONE)), [100]);
    assert.deepEqual(ids(filterRecipes(RECIPES, "vegana", "", NONE)), [401]);
  });

  test("RN-04: las veganas aparecen también en Vegetariana", () => {
    assert.deepEqual(ids(filterRecipes(RECIPES, "vegetariana", "", NONE)), [401, 508]);
  });

  test("la búsqueda no distingue tildes", () => {
    assert.deepEqual(ids(filterRecipes(RECIPES, "todos", "tiramisu", NONE)), [3]);
    assert.deepEqual(ids(filterRecipes(RECIPES, "todos", "seitan", NONE)), [401]);
  });

  test("la búsqueda incluye canal y nombre de la dieta", () => {
    assert.deepEqual(ids(filterRecipes(RECIPES, "todos", "paulina", NONE)), [3]);
    assert.deepEqual(ids(filterRecipes(RECIPES, "todos", "celiaco", NONE)), [100]);
  });

  test("combina filtro AND búsqueda", () => {
    assert.deepEqual(ids(filterRecipes(RECIPES, "vegetariana", "mayonesa", NONE)), [508]);
    assert.deepEqual(ids(filterRecipes(RECIPES, "postres", "mayonesa", NONE)), []);
  });

  test("'guardados' devuelve solo los IDs guardados", () => {
    assert.deepEqual(ids(filterRecipes(RECIPES, "guardados", "", new Set([508, 3]))), [3, 508]);
    assert.deepEqual(ids(filterRecipes(RECIPES, "guardados", "", NONE)), []);
  });
});

describe("countByFilter", () => {
  test("cuenta por filtro, incluidas categorías vacías", () => {
    const counts = countByFilter(RECIPES, new Set([100]));
    assert.equal(counts.todos, 4);
    assert.equal(counts.guardados, 1);
    assert.equal(counts.postres, 1);
    assert.equal(counts.carnes, 0);
    assert.equal(counts.vegetariana, 2);
    assert.equal(counts.fitness, 0);
  });
});
