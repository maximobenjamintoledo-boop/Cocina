import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';
import { normalizeUsername, validateLogin } from '../src/auth/validation.js';
import { formatQuantity, scaleIngredients } from '../src/calculator/scale.js';
import { parseRecipe, parseRecipes } from '../src/catalog/parse-recipes.js';
import { getYouTubeId } from '../src/catalog/youtube.js';
import { buildPayload, exportShoppingList } from '../src/export/export-list.js';
import { caloriesPerServing, lineCalories, totalCalories } from '../src/nutrition-diet/calories.js';
import { dietaryTagLabel, needsGlutenWarning } from '../src/nutrition-diet/dietary-labels.js';
import { COLLECTIONS, filterRecipes, inCollection } from '../src/search-filters/filters.js';
import { mergeItems } from '../src/storage/merge-items.js';

const sample = parseRecipes(
  JSON.parse(readFileSync(new URL('../src/data/sample-recipes.json', import.meta.url), 'utf8')),
);
const salad = sample.find((r) => r.id === 600);
const flour = { name: 'Harina', quantity: 200, unit: { abbr: 'g', type: 'Masa' }, kcalPer100g: 365, gramsPerUnit: null };
const egg = { name: 'Huevo', quantity: 2, unit: { abbr: 'u', type: 'Unidad' }, kcalPer100g: 150, gramsPerUnit: 50 };

describe('calculadora (RF-A05, RF-P09)', () => {
  test('escala cantidades en proporción a los comensales', () => {
    const [first] = scaleIngredients(salad.ingredients, salad.baseServings, 6);
    assert.equal(first.quantity, 600);
  });

  test('formatea unidades en singular y plural', () => {
    assert.equal(formatQuantity(1, { abbr: 'u', type: 'Unidad' }), '1 unidad');
    assert.equal(formatQuantity(0.5, { abbr: 'u', type: 'Unidad' }), '0,5 unidad');
    assert.equal(formatQuantity(2, { abbr: 'u', type: 'Unidad' }), '2 unidades');
    assert.equal(formatQuantity(30, { abbr: 'ml', type: 'Volumen' }), '30 ml');
  });

  test('suma calorías convirtiendo unidades a gramos', () => {
    assert.equal(lineCalories(flour), 730);
    assert.deepEqual(totalCalories([flour, egg]), { total: 880, status: 'complete' });
  });

  test('RN-07: por porción usa las porciones base', () => {
    assert.equal(caloriesPerServing({ ingredients: [flour, egg], baseServings: 4 }).perServing, 220);
  });

  test('RN-08: marca parcial o no disponible, sin inventar', () => {
    assert.equal(totalCalories([flour, { ...egg, gramsPerUnit: null }]).status, 'partial');
    assert.deepEqual(totalCalories(salad.ingredients), { total: null, status: 'unavailable' });
    assert.equal(totalCalories([]).status, 'unavailable');
  });
});

describe('filtros combinados (RF-A01, RF-A02, RF-P02)', () => {
  test('exige todas las dietas elegidas', () => {
    assert.equal(filterRecipes(sample, { diets: ['vegan', 'vegetarian'] }).length, 21);
    assert.equal(filterRecipes(sample, { diets: ['vegan', 'celiac'] }).length, 0);
  });

  test('combina categoría y texto sin distinguir tildes', () => {
    const found = filterRecipes(sample, { category: 'desserts', search: 'tiramisu' });
    assert.deepEqual(found.map((r) => r.name), ['Tiramisú']);
  });

  test('busca por ingrediente y filtra guardadas', () => {
    assert.ok(filterRecipes(sample, { search: 'cebolla morada' }).some((r) => r.id === 600));
    assert.deepEqual(filterRecipes(sample, { category: 'saved', savedIds: new Set([3]) }).map((r) => r.id), [3]);
  });

  test('cada colección toma solo sus recetas', () => {
    const counts = Object.fromEntries(COLLECTIONS.map((c) => [c.slug, sample.filter((r) => inCollection(r, c)).length]));
    assert.deepEqual(counts, { fitness: 0, vegano: 21, vegetariano: 30, celiaco: 153, postres: 17 });
  });
});

describe('etiquetas y avisos (RN-01, RN-06)', () => {
  test('sin validar nunca dice "Apto celíacos"', () => {
    assert.equal(dietaryTagLabel({ name: 'Apto celíacos', validated: false }), 'Celíaco · sin verificar');
    assert.equal(dietaryTagLabel({ name: 'Apto celíacos', validated: true }), 'Apto celíacos');
  });

  test('un ingrediente dudoso muestra la advertencia', () => {
    assert.equal(needsGlutenWarning(salad), true);
  });
});

describe('datos', () => {
  test('la receta de muestra llega completa y primera', () => {
    assert.equal(sample.length, 200);
    assert.equal(sample[0].id, 600);
    assert.equal(salad.ingredients.length, 6);
    assert.equal(salad.instructions.length, 4);
  });

  test('descarta filas inválidas', () => {
    assert.equal(parseRecipe({ nombre: 'sin id' }), null);
    assert.deepEqual(parseRecipes(null), []);
  });

  test('solo acepta videos de YouTube', () => {
    assert.equal(getYouTubeId('https://www.youtube.com/watch?v=J45Af6F8l-8'), 'J45Af6F8l-8');
    assert.equal(getYouTubeId('https://evil.example/watch?v=J45Af6F8l-8'), null);
  });
});

describe('lista de mercadería (RF-A06)', () => {
  const items = mergeItems(mergeItems([], [flour]), [flour, egg]);

  test('consolida ingrediente y unidad', () => {
    assert.deepEqual(items.map((i) => [i.name, i.quantity]), [['Harina', 400], ['Huevo', 2]]);
  });

  test('el webhook recibe solo la mercadería (RNF-SEG-04)', () => {
    assert.deepEqual(buildPayload(items)[0], { nombre_ingrediente: 'Harina', cantidad: 400, unidad: 'g' });
  });

  test('rechaza listas de más de 100 ítems y respuestas fallidas', async () => {
    await assert.rejects(exportShoppingList(Array(101).fill(items[0]), 'https://x.test'));
    await assert.rejects(exportShoppingList(items, 'https://x.test', async () => ({ ok: false, status: 500 })));
  });
});

describe('inicio de sesión', () => {
  test('solo admite @gmail.com y un usuario válido', () => {
    assert.deepEqual(validateLogin({ email: ' Ana@Gmail.com ', username: '@ana_cocina' }), {});
    assert.deepEqual(Object.keys(validateLogin({ email: 'ana@gmail.com.ar', username: 'an' })), ['email', 'username']);
    assert.equal(normalizeUsername('@ana'), 'ana');
  });
});
