export const CATEGORY_FILTERS = [
  { id: 'all', label: 'Todas' },
  { id: 'saved', label: 'Guardadas' },
  { id: 'desserts', label: 'Postres', category: 'Postres' },
  { id: 'meats', label: 'Carnes', category: 'Carnes' },
];

export const DIET_FILTERS = [
  { id: 'celiac', label: 'Apto celíacos', tag: 'Apto celíacos' },
  { id: 'vegetarian', label: 'Vegetariana', tag: 'Vegetariana' },
  { id: 'vegan', label: 'Vegana', tag: 'Vegana' },
  { id: 'fitness', label: 'Fitness', tag: 'Fitness' },
];

/** Colecciones de "Explorar": cada una reutiliza la misma grilla de tarjetas. */
export const COLLECTIONS = [
  { slug: 'fitness', title: 'Fitness', tag: 'Fitness' },
  { slug: 'vegano', title: 'Veganas', tag: 'Vegana' },
  { slug: 'vegetariano', title: 'Vegetarianas', tag: 'Vegetariana' },
  { slug: 'celiaco', title: 'Para celíacos', tag: 'Apto celíacos' },
  { slug: 'postres', title: 'Postres', category: 'Postres' },
];

export function normalizeText(text) {
  return (text ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

const hasTag = (recipe, name) => recipe.dietaryTags.some((tag) => tag.name === name);

export function inCollection(recipe, { tag, category }) {
  return tag ? hasTag(recipe, tag) : recipe.categories.includes(category);
}

function matchesCategory(recipe, filterId, savedIds) {
  if (filterId === 'all') return true;
  if (filterId === 'saved') return savedIds.has(recipe.id);
  const filter = CATEGORY_FILTERS.find((f) => f.id === filterId);
  return filter ? recipe.categories.includes(filter.category) : false;
}

function searchableText(recipe) {
  return normalizeText(
    [
      recipe.name,
      recipe.channel,
      ...recipe.categories,
      ...recipe.dietaryTags.map((tag) => tag.name),
      ...recipe.ingredients.map((line) => line.name),
    ].join(' '),
  );
}

/** Categoría AND todas las dietas elegidas AND texto (RF-A01, RF-A02, RF-P02). */
export function filterRecipes(recipes, { category = 'all', diets = [], search = '', savedIds = new Set() }) {
  const term = normalizeText(search);
  const tags = DIET_FILTERS.filter((f) => diets.includes(f.id)).map((f) => f.tag);
  return recipes.filter(
    (recipe) =>
      matchesCategory(recipe, category, savedIds) &&
      tags.every((tag) => hasTag(recipe, tag)) &&
      (term === '' || searchableText(recipe).includes(term)),
  );
}
