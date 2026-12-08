import { useCatalog } from '../catalog/catalog-context.jsx';
import RecipeGrid from '../components/recipe-grid.jsx';
import { useSavedIds } from '../storage/saved-recipes.js';

export default function FavoritesPage() {
  const { recipes } = useCatalog();
  const savedIds = useSavedIds();
  return (
    <>
      <h1 className="mb-6 text-3xl font-extrabold">Mis favoritos</h1>
      <RecipeGrid
        recipes={recipes.filter((r) => savedIds.has(r.id))}
        emptyText="Todavía no guardaste recetas. Usá el botón «Guardar» de cualquier receta para encontrarla acá."
      />
    </>
  );
}
