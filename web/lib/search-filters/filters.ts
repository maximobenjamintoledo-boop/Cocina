import type { CategoryName, DietaryTagName, Recipe } from "@/lib/catalog/types";

export type FilterId =
  | "todos"
  | "guardados"
  | "postres"
  | "carnes"
  | "celiaco"
  | "vegetariana"
  | "vegana"
  | "fitness";

export interface CatalogFilter {
  id: FilterId;
  label: string;
  icon: string;
}

export const CATALOG_FILTERS: readonly CatalogFilter[] = [
  { id: "todos", label: "Todas", icon: "🍽️" },
  { id: "guardados", label: "Guardadas", icon: "⭐" },
  { id: "postres", label: "Postres", icon: "🍰" },
  { id: "carnes", label: "Carnes", icon: "🥩" },
  { id: "celiaco", label: "Celíaco", icon: "🌾" },
  { id: "vegetariana", label: "Vegetariana", icon: "🥦" },
  { id: "vegana", label: "Vegana", icon: "🌱" },
  { id: "fitness", label: "Fitness", icon: "💪" },
];

const CATEGORY_BY_FILTER: Partial<Record<FilterId, CategoryName>> = {
  postres: "Postres",
  carnes: "Carnes",
};

// RN-04: las veganas también llevan la etiqueta Vegetariana, así que aparecen en ambos filtros.
const TAG_BY_FILTER: Partial<Record<FilterId, DietaryTagName>> = {
  celiaco: "Apto celíacos",
  vegetariana: "Vegetariana",
  vegana: "Vegana",
  fitness: "Fitness",
};

/** Minúsculas y sin tildes, para que "tiramisu" encuentre "Tiramisú". */
export function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

export function matchesFilter(recipe: Recipe, filterId: FilterId, savedIds: ReadonlySet<number>): boolean {
  if (filterId === "todos") return true;
  if (filterId === "guardados") return savedIds.has(recipe.id);
  const category = CATEGORY_BY_FILTER[filterId];
  if (category) return recipe.categories.includes(category);
  const tag = TAG_BY_FILTER[filterId];
  return tag !== undefined && recipe.dietaryTags.some((t) => t.name === tag);
}

function searchableText(recipe: Recipe): string {
  const filterLabels = CATALOG_FILTERS.filter(
    (f) => f.id !== "todos" && f.id !== "guardados" && matchesFilter(recipe, f.id, new Set()),
  ).map((f) => f.label);
  return normalizeText(
    [recipe.name, recipe.channel ?? "", ...recipe.categories, ...recipe.dietaryTags.map((t) => t.name), ...filterLabels].join(" "),
  );
}

/** Filtro combinado: categoría/dieta AND texto de búsqueda (RF-A01, RF-A02, RF-P02). */
export function filterRecipes(
  recipes: readonly Recipe[],
  filterId: FilterId,
  searchTerm: string,
  savedIds: ReadonlySet<number>,
): Recipe[] {
  const term = normalizeText(searchTerm);
  return recipes.filter(
    (recipe) => matchesFilter(recipe, filterId, savedIds) && (term === "" || searchableText(recipe).includes(term)),
  );
}

export function countByFilter(recipes: readonly Recipe[], savedIds: ReadonlySet<number>): Record<FilterId, number> {
  const counts = Object.fromEntries(CATALOG_FILTERS.map((f) => [f.id, 0])) as Record<FilterId, number>;
  for (const filter of CATALOG_FILTERS) {
    counts[filter.id] = recipes.filter((r) => matchesFilter(r, filter.id, savedIds)).length;
  }
  return counts;
}
