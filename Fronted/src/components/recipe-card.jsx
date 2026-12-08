import { ArrowRight, ExternalLink, Flame, Play, TriangleAlert } from 'lucide-react';
import { memo } from 'react';
import { getThumbnailUrl, getWatchUrl, getYouTubeId } from '../catalog/youtube.js';
import { caloriesPerServing, formatKcal } from '../nutrition-diet/calories.js';
import { CROSS_CONTAMINATION_WARNING, needsGlutenWarning } from '../nutrition-diet/dietary-labels.js';
import SaveButton from './save-button.jsx';
import TagList from './tag-badge.jsx';

function calorieLabel(recipe) {
  const { perServing, status } = caloriesPerServing(recipe);
  if (status === 'unavailable') return 'Sin dato calórico';
  return status === 'partial' ? 'Total calórico parcial' : `${formatKcal(perServing)} por porción`;
}

function RecipeCard({ recipe, onOpen }) {
  const videoId = recipe.videoUrl ? getYouTubeId(recipe.videoUrl) : null;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-borde bg-white shadow-sm">
      <div className="relative aspect-video bg-lino">
        {videoId ? (
          <img
            src={getThumbnailUrl(videoId)}
            alt={`Miniatura del video: ${recipe.name}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <p className="flex h-full items-center justify-center text-sm text-cacao-suave">Video no disponible</p>
        )}
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-azafran px-3 py-1.5 text-xs font-bold text-cacao">
          <Flame size={14} aria-hidden="true" />
          {calorieLabel(recipe)}
        </span>
        {videoId && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-[11px] font-bold uppercase text-white">
            <Play size={11} aria-hidden="true" className="fill-white" />
            Video receta
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <TagList recipe={recipe} />
        <h3 className="text-lg font-bold leading-6">{recipe.name}</h3>
        {recipe.channel && (
          <p className="flex items-center gap-2 text-sm text-cacao-suave">
            <span aria-hidden="true" className="rounded bg-tomate-claro p-1 text-tomate">
              <Play size={9} className="fill-current" />
            </span>
            {recipe.channel}
          </p>
        )}
        {recipe.ingredients.length > 0 && (
          <p className="text-xs text-cacao-suave">por porción · rinde {recipe.baseServings} porciones</p>
        )}
        {needsGlutenWarning(recipe) && (
          <p className="flex items-start gap-2 border-l-4 border-aviso-borde bg-aviso-fondo p-3 text-xs text-aviso">
            <TriangleAlert size={16} aria-hidden="true" className="shrink-0" />
            <span>
              Verificar que el envase indique <strong>Sin TACC.</strong> {CROSS_CONTAMINATION_WARNING}.
            </span>
          </p>
        )}

        <div className="mt-auto flex items-center gap-2 border-t border-borde pt-3">
          <button
            type="button"
            onClick={() => onOpen(recipe.id)}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-tomate px-4 text-sm font-bold text-white hover:bg-tomate-oscuro"
          >
            Ver receta
            <ArrowRight size={16} aria-hidden="true" />
            <span className="sr-only">: {recipe.name}</span>
          </button>
          <SaveButton recipe={recipe} />
          {videoId && (
            <a
              href={getWatchUrl(videoId)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-9 items-center justify-center text-cacao-suave hover:text-tomate"
            >
              <ExternalLink size={18} aria-hidden="true" />
              <span className="sr-only">Ver {recipe.name} en YouTube (se abre en otra pestaña)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default memo(RecipeCard);
