import { Star } from 'lucide-react';
import { toggleSaved, useSavedIds } from '../storage/saved-recipes.js';
import { useToast } from './toast.jsx';

const MESSAGES = {
  saved: 'Receta guardada',
  removed: 'Receta quitada de guardadas',
  error: 'No se pudo guardar. Revisá que el navegador permita almacenar datos.',
};

export default function SaveButton({ recipe }) {
  const saved = useSavedIds().has(recipe.id);
  const toast = useToast();
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => toast(MESSAGES[toggleSaved(recipe.id)])}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm font-medium text-cacao-suave hover:text-tomate"
    >
      <Star size={18} aria-hidden="true" className={saved ? 'fill-azafran text-azafran' : ''} />
      {saved ? 'Guardada' : 'Guardar'}
      <span className="sr-only">: {recipe.name}</span>
    </button>
  );
}
