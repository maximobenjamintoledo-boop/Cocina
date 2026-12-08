import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { parseRecipeRow, parseRecipeRows } from "./parse-recipes.ts";
import { getYouTubeId } from "./youtube.ts";

describe("parseRecipeRow", () => {
  test("convierte una fila de Supabase con relaciones embebidas", () => {
    const recipe = parseRecipeRow({
      id_receta: 401,
      nombre: "Seitán relleno",
      video_url: "https://www.youtube.com/watch?v=v6aWMO3UQ08",
      canal: "Vida Vegana",
      riesgo_contaminacion: false,
      receta_categoria: [],
      receta_etiqueta: [
        { validada: false, etiquetas: { nombre: "Vegana" } },
        { validada: true, etiquetas: { nombre: "Vegetariana" } },
      ],
    });
    assert.deepEqual(recipe, {
      id: 401,
      name: "Seitán relleno",
      videoUrl: "https://www.youtube.com/watch?v=v6aWMO3UQ08",
      channel: "Vida Vegana",
      categories: [],
      dietaryTags: [
        { name: "Vegana", validated: false },
        { name: "Vegetariana", validated: true },
      ],
      crossContaminationRisk: false,
    });
  });

  test("ignora categorías o etiquetas fuera del catálogo oficial", () => {
    const recipe = parseRecipeRow({
      id_receta: 1,
      nombre: "Panqueques",
      receta_categoria: [{ categorias: { nombre: "Postres" } }, { categorias: { nombre: "Inventada" } }],
      receta_etiqueta: [{ validada: true, etiquetas: { nombre: "Keto" } }],
    });
    assert.deepEqual(recipe?.categories, ["Postres"]);
    assert.deepEqual(recipe?.dietaryTags, []);
  });

  test("descarta filas sin id o nombre y las cuenta", () => {
    const result = parseRecipeRows([{ id_receta: 1, nombre: "Ok" }, { nombre: "Sin id" }, null, "x"]);
    assert.equal(result.recipes.length, 1);
    assert.equal(result.invalidCount, 3);
  });

  test("tolera una respuesta que no es arreglo", () => {
    assert.deepEqual(parseRecipeRows(null), { recipes: [], invalidCount: 0 });
  });
});

describe("getYouTubeId", () => {
  test("acepta los formatos de YouTube", () => {
    assert.equal(getYouTubeId("https://www.youtube.com/watch?v=QOsB-Uoppfo"), "QOsB-Uoppfo");
    assert.equal(getYouTubeId("https://youtu.be/_K4Remo3odA"), "_K4Remo3odA");
    assert.equal(getYouTubeId("https://www.youtube.com/embed/9c2fJZ47xXs"), "9c2fJZ47xXs");
    assert.equal(getYouTubeId("https://youtube.com/shorts/uONwzTEk3gs"), "uONwzTEk3gs");
    assert.equal(getYouTubeId("QOsB-Uoppfo"), "QOsB-Uoppfo");
  });

  test("rechaza otros dominios y URLs peligrosas", () => {
    assert.equal(getYouTubeId("https://evil.example/watch?v=QOsB-Uoppfo"), null);
    assert.equal(getYouTubeId("javascript:alert(1)"), null);
    assert.equal(getYouTubeId("https://www.youtube.com/watch?v=corto"), null);
  });
});
