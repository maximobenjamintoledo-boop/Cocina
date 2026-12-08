export const NUTRITION_DISCLAIMER =
  'Los valores son orientativos y no reemplazan la consulta con un profesional de la salud';

function toGrams({ quantity, unit, gramsPerUnit }) {
  if (unit.abbr === 'g') return quantity;
  if (unit.abbr === 'kg') return quantity * 1000;
  return gramsPerUnit == null ? null : quantity * gramsPerUnit;
}

/** kcal de una línea de ingrediente; null si falta algún dato (nunca se estima: RN-08). */
export function lineCalories(line) {
  const grams = toGrams(line);
  return grams == null || line.kcalPer100g == null ? null : (grams * line.kcalPer100g) / 100;
}

/** status: 'complete' | 'partial' | 'unavailable' (RN-08). */
export function totalCalories(ingredients) {
  const known = ingredients.map(lineCalories).filter((value) => value !== null);
  if (known.length === 0) return { total: null, status: 'unavailable' };
  return {
    total: known.reduce((sum, value) => sum + value, 0),
    status: known.length === ingredients.length ? 'complete' : 'partial',
  };
}

/** RN-07: por porción = total de la receta base / porciones base. */
export function caloriesPerServing(recipe) {
  const { total, status } = totalCalories(recipe.ingredients);
  if (total === null || recipe.baseServings <= 0) return { perServing: null, status: 'unavailable' };
  return { perServing: total / recipe.baseServings, status };
}

export const formatKcal = (value) => `${Math.round(value)} kcal`;
