import assert from "node:assert/strict";
import { describe, test } from "node:test";
import type { Recipe } from "../catalog/types.ts";
import { dietaryTagLabel, needsGlutenLabelWarning } from "./dietary-labels.ts";

const base: Recipe = {
  id: 1,
  name: "Receta",
  videoUrl: null,
  channel: null,
  categories: [],
  dietaryTags: [],
  crossContaminationRisk: false,
};

describe("dietaryTagLabel (RN-01)", () => {
  test("solo muestra 'Apto celíacos' si la etiqueta está validada", () => {
    assert.equal(dietaryTagLabel({ name: "Apto celíacos", validated: true }), "Apto celíacos");
    assert.equal(dietaryTagLabel({ name: "Apto celíacos", validated: false }), "Celíaco");
  });

  test("las demás etiquetas muestran su nombre", () => {
    assert.equal(dietaryTagLabel({ name: "Vegana", validated: false }), "Vegana");
    assert.equal(dietaryTagLabel({ name: "Vegetariana", validated: true }), "Vegetariana");
  });
});

describe("needsGlutenLabelWarning (RNF-USA-02)", () => {
  test("aplica a recetas con etiqueta celíaca, validada o no", () => {
    assert.equal(needsGlutenLabelWarning({ ...base, dietaryTags: [{ name: "Apto celíacos", validated: false }] }), true);
    assert.equal(needsGlutenLabelWarning({ ...base, dietaryTags: [{ name: "Apto celíacos", validated: true }] }), true);
  });

  test("no aplica a otras recetas", () => {
    assert.equal(needsGlutenLabelWarning({ ...base, dietaryTags: [{ name: "Vegana", validated: false }] }), false);
    assert.equal(needsGlutenLabelWarning(base), false);
  });
});
