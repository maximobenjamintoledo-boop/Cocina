import { getPublishedRecipes } from "@/lib/catalog/get-recipes";
import { CatalogError, CatalogEmpty } from "./catalog-status";
import { RecipeExplorer } from "./recipe-explorer";

/** Lee el catálogo en cada request (dentro de <Suspense>) y lo entrega al explorador. */
export async function Catalog() {
  const result = await getPublishedRecipes();
  if (!result.ok) return <CatalogError />;
  if (result.recipes.length === 0) return <CatalogEmpty />;
  return <RecipeExplorer recipes={result.recipes} />;
}
