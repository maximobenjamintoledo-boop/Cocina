import { useState } from 'react';
import { NUTRITION_DISCLAIMER } from '../nutrition-diet/calories.js';
import RecipeCard from './recipe-card.jsx';
import { useOpenRecipe } from './use-open-recipe.js';

const PAGE_SIZE = 24;
const EMPTY_TEXT =
  'No encontramos recetas con los filtros seleccionados. Probá quitando alguno de los filtros o modificando la búsqueda.';

/** Grilla reutilizable para cualquier selección de recetas (categoría, dieta, guardadas). */
export default function RecipeGrid({ recipes, emptyText = EMPTY_TEXT, limit, showDisclaimer = true }) {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const openRecipe = useOpenRecipe();

  if (recipes.length === 0) {
    return <p className="rounded-3xl border border-dashed border-borde bg-white p-8 text-center text-cacao-suave">{emptyText}</p>;
  }

  const shown = recipes.slice(0, limit ?? visible);
  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((recipe) => (
          <li key={recipe.id}>
            <RecipeCard recipe={recipe} onOpen={openRecipe} />
          </li>
        ))}
      </ul>
      {!limit && shown.length < recipes.length && (
        <button
          type="button"
          onClick={() => setVisible((n) => n + PAGE_SIZE)}
          className="mx-auto mt-8 block min-h-11 rounded-full border border-tomate px-6 text-sm font-bold text-tomate hover:bg-tomate-claro"
        >
          Ver más recetas ({recipes.length - shown.length} restantes)
        </button>
      )}
      {showDisclaimer && <p className="mt-6 text-center text-xs text-cacao-suave">{NUTRITION_DISCLAIMER}.</p>}
    </>
  );
}
