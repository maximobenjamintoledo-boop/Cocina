import { Beef, CakeSlice, CookingPot, Flame, Leaf, Salad, Sprout, WheatOff, Wheat } from 'lucide-react';
import { dietaryTagLabel } from '../nutrition-diet/dietary-labels.js';

// RNF-USA-01: cada etiqueta se reconoce por texto e ícono, no solo por color.
export const DIET_STYLE = {
  'Apto celíacos': { Icon: WheatOff, tone: 'text-celiaco bg-celiaco-fondo border-celiaco/40', solid: 'text-white bg-celiaco border-celiaco' },
  Vegetariana: { Icon: Leaf, tone: 'text-vegetariana bg-vegetariana-fondo border-vegetariana/40', solid: 'text-white bg-vegetariana border-vegetariana' },
  Vegana: { Icon: Sprout, tone: 'text-vegana bg-vegana-fondo border-vegana/40', solid: 'text-white bg-vegana border-vegana' },
  Fitness: { Icon: Flame, tone: 'text-fitness bg-fitness-fondo border-fitness/40', solid: 'text-white bg-fitness border-fitness' },
};

const CATEGORY_ICON = { Postres: CakeSlice, Carnes: Beef, Pastas: Wheat, Ensaladas: Salad };
const BADGE = 'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold';

export default function TagList({ recipe, showCategories = true }) {
  if (recipe.categories.length + recipe.dietaryTags.length === 0) return null;
  return (
    <ul aria-label="Clasificación" className="flex flex-wrap gap-1.5">
      {showCategories &&
        recipe.categories.map((category) => {
          const Icon = CATEGORY_ICON[category] ?? CookingPot;
          return (
            <li key={category} className={`${BADGE} border-borde bg-lino text-cacao-suave`}>
              <Icon size={13} aria-hidden="true" />
              {category}
            </li>
          );
        })}
      {recipe.dietaryTags.map((tag) => {
        const style = DIET_STYLE[tag.name];
        if (!style) return null;
        return (
          <li key={tag.name} className={`${BADGE} ${style.tone}`}>
            <style.Icon size={13} aria-hidden="true" />
            {dietaryTagLabel(tag)}
          </li>
        );
      })}
    </ul>
  );
}
