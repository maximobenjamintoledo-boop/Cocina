import { Check, ExternalLink, Info, Minus, Plus, ShoppingBasket, TriangleAlert, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { clampDiners, formatQuantity, MAX_DINERS, MIN_DINERS, scaleIngredients } from '../calculator/scale.js';
import { useCatalog } from '../catalog/catalog-context.jsx';
import { getEmbedUrl, getWatchUrl, getYouTubeId } from '../catalog/youtube.js';
import { formatKcal, lineCalories, NUTRITION_DISCLAIMER, totalCalories } from '../nutrition-diet/calories.js';
import { GLUTEN_LABEL_WARNING, needsGlutenCheck, needsGlutenWarning } from '../nutrition-diet/dietary-labels.js';
import { addToShoppingList } from '../storage/shopping-list.js';
import SaveButton from './save-button.jsx';
import TagList from './tag-badge.jsx';
import { useToast } from './toast.jsx';
import { RECIPE_PARAM } from './use-open-recipe.js';

const ROUND = 'flex h-11 w-11 items-center justify-center rounded-full disabled:opacity-30';

function Video({ recipe }) {
  const videoId = recipe.videoUrl ? getYouTubeId(recipe.videoUrl) : null;
  if (!videoId) {
    return (
      <p className="bg-lino px-6 py-10 text-center text-sm text-cacao-suave">
        Esta receta todavía no tiene video. Podés seguirla con el paso a paso.
      </p>
    );
  }
  return (
    <>
      {/* El reproductor se carga solo al abrir el detalle (RNF-REN-04). */}
      <iframe
        className="aspect-video w-full"
        src={getEmbedUrl(videoId)}
        title={`Video: ${recipe.name}`}
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <p className="flex flex-wrap items-center gap-2 bg-lino px-6 py-3 text-xs text-cacao-suave">
        <Info size={14} aria-hidden="true" />
        Si el video no está disponible, podés seguir cocinando.
        <a href={getWatchUrl(videoId)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-tomate underline">
          Ver en YouTube <ExternalLink size={12} aria-hidden="true" />
        </a>
      </p>
    </>
  );
}

function Calories({ recipe, lines }) {
  const total = totalCalories(lines);
  const base = totalCalories(recipe.ingredients);
  return (
    <div className="rounded-2xl bg-lino p-4 text-sm" aria-live="polite">
      {total.status === 'unavailable' ? (
        <p className="font-semibold">Información nutricional no disponible</p>
      ) : (
        <>
          <p className="font-semibold">
            {total.status === 'partial' ? 'Total calórico parcial' : 'Total'}: {formatKcal(total.total)}
          </p>
          {total.status === 'complete' && recipe.baseServings > 0 && (
            <p>Por porción: {formatKcal(base.total / recipe.baseServings)}</p>
          )}
        </>
      )}
      <p className="mt-1 text-xs text-cacao-suave">{NUTRITION_DISCLAIMER}.</p>
    </div>
  );
}

function Cooking({ recipe }) {
  const initial = clampDiners(recipe.baseServings || 1);
  const [diners, setDiners] = useState(initial);
  const [done, setDone] = useState(() => new Set());
  const [includeDone, setIncludeDone] = useState(false);
  const toast = useToast();
  const lines = scaleIngredients(recipe.ingredients, recipe.baseServings, diners);

  const toggle = (id) =>
    setDone((previous) => {
      const next = new Set(previous);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  function handleAdd() {
    const selected = lines.filter((line) => includeDone || !done.has(line.id));
    if (selected.length === 0) {
      toast('Tachaste todos los ingredientes: no hay nada para agregar.');
      return;
    }
    const ok = addToShoppingList(selected.map((line) => ({ ...line, needsGlutenCheck: needsGlutenCheck(line) })));
    toast(ok ? `Agregaste ${selected.length} ingredientes a tu lista` : 'No se pudo guardar la lista en este navegador.');
  }

  return (
    <>
      <div className="flex items-center justify-between gap-4 border-b border-borde pb-5">
        <div>
          <h3 className="text-lg font-bold">Una mesa a tu medida</h3>
          <p className="text-sm text-cacao-suave">Cantidad de comensales</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-borde-campo p-1">
          <button type="button" className={ROUND} disabled={diners <= MIN_DINERS} onClick={() => setDiners(clampDiners(diners - 1))}>
            <Minus size={16} aria-hidden="true" />
            <span className="sr-only">Quitar un comensal</span>
          </button>
          <output aria-label="Comensales" className="w-8 text-center text-lg font-bold">{diners}</output>
          <button type="button" className={ROUND} disabled={diners >= MAX_DINERS} onClick={() => setDiners(clampDiners(diners + 1))}>
            <Plus size={16} aria-hidden="true" />
            <span className="sr-only">Sumar un comensal</span>
          </button>
        </div>
      </div>

      <section aria-labelledby="ingredientes">
        <div className="flex items-baseline justify-between">
          <h3 id="ingredientes" className="text-xl font-bold">Ingredientes</h3>
          <span className="text-xs text-cacao-suave">{done.size} de {lines.length} listos</span>
        </div>
        <ul className="divide-y divide-borde">
          {lines.map((line) => {
            const checked = done.has(line.id);
            const kcal = lineCalories(line);
            return (
              <li key={line.id}>
                <label className={`flex cursor-pointer items-center gap-3 py-4 ${checked ? 'opacity-50' : ''}`}>
                  <input type="checkbox" className="peer sr-only" checked={checked} onChange={() => toggle(line.id)} />
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border peer-focus-visible:ring-4 peer-focus-visible:ring-cacao ${checked ? 'border-vegetariana bg-vegetariana text-white' : 'border-borde-campo'}`}
                  >
                    {checked && <Check size={14} />}
                  </span>
                  <span className="flex-1">
                    <span className={`block text-sm font-medium ${checked ? 'line-through' : ''}`}>{line.name}</span>
                    {needsGlutenCheck(line) && (
                      <span className="mt-1 inline-flex items-center gap-1 rounded bg-aviso-fondo px-2 py-0.5 text-[11px] text-aviso">
                        <TriangleAlert size={11} aria-hidden="true" /> Verificar Sin TACC
                      </span>
                    )}
                  </span>
                  <span className="text-right">
                    <span className="block text-sm font-bold">{formatQuantity(line.quantity, line.unit)}</span>
                    <span className="text-[11px] text-cacao-suave">{kcal === null ? 'kcal no disponible' : formatKcal(kcal)}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      <Calories recipe={recipe} lines={lines} />
      <Steps recipe={recipe} />

      <label className="flex items-center gap-3 text-sm text-cacao-suave">
        <input type="checkbox" className="h-5 w-5 accent-tomate" checked={includeDone} onChange={(e) => setIncludeDone(e.target.checked)} />
        Agregar también los ingredientes tachados
      </label>
      <button
        type="button"
        onClick={handleAdd}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-tomate px-4 text-sm font-bold text-white hover:bg-tomate-oscuro"
      >
        <ShoppingBasket size={18} aria-hidden="true" />
        Agregar ingredientes a mi lista de mercadería
      </button>
    </>
  );
}

function Steps({ recipe }) {
  if (recipe.instructions.length === 0) return null;
  return (
    <section aria-labelledby="pasos">
      <h3 id="pasos" className="mb-3 text-xl font-bold">Paso a paso</h3>
      <ol className="space-y-4">
        {recipe.instructions.map((step, index) => (
          <li key={step} className="flex items-start gap-3 text-sm text-cacao-suave">
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tomate-claro text-xs font-bold text-tomate">
              {index + 1}
            </span>
            <span className="pt-1">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function DrawerContent({ recipe, onClose }) {
  const subtitle = [recipe.channel, recipe.portionDescription].filter(Boolean).join(' · ');
  return (
    <>
      <header className="flex items-start justify-between gap-4 p-6">
        <div>
          <p className="text-xs font-bold uppercase text-tomate">A la cocina</p>
          <h2 id="recipe-title" className="mt-2 text-2xl font-extrabold">{recipe.name}</h2>
          <p className="text-sm text-cacao-suave">{subtitle}</p>
        </div>
        <button type="button" onClick={onClose} className={`${ROUND} shrink-0 bg-lino`}>
          <X size={18} aria-hidden="true" />
          <span className="sr-only">Cerrar receta</span>
        </button>
      </header>

      <Video recipe={recipe} />

      <div className="space-y-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TagList recipe={recipe} showCategories={false} />
          <SaveButton recipe={recipe} />
        </div>
        {needsGlutenWarning(recipe) && (
          <p className="flex items-start gap-2 border-l-4 border-aviso-borde bg-aviso-fondo p-3 text-xs text-aviso">
            <TriangleAlert size={16} aria-hidden="true" className="shrink-0" />
            {GLUTEN_LABEL_WARNING}. Evitar la contaminación cruzada de utensilios, tablas y superficies.
          </p>
        )}
        {recipe.ingredients.length > 0 ? (
          <Cooking recipe={recipe} />
        ) : (
          <>
            <p className="rounded-2xl bg-lino p-4 text-sm text-cacao-suave">
              Todavía no cargamos los ingredientes de esta receta, así que no se pueden calcular comensales ni calorías.
              Seguila con el video.
            </p>
            <Steps recipe={recipe} />
          </>
        )}
      </div>
    </>
  );
}

export default function RecipeDrawer() {
  const [params, setParams] = useSearchParams();
  const { recipes } = useCatalog();
  const id = Number(params.get(RECIPE_PARAM));
  const recipe = recipes.find((r) => r.id === id) ?? null;

  const [renderedRecipe, setRenderedRecipe] = useState(null);
  const [visible, setVisible] = useState(false);
  const dialog = useRef(null);
  const closingId = useRef(null);
  const timer = useRef(null);

  const clearTimer = () => {
    if (timer.current !== null) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const finishClose = (clearUrl) => {
    clearTimer();
    closingId.current = null;
    setRenderedRecipe(null);
    if (clearUrl) {
      setParams((previous) => {
        if (!previous.has(RECIPE_PARAM)) return previous;
        const next = new URLSearchParams(previous);
        next.delete(RECIPE_PARAM);
        return next;
      });
    }
  };

  const requestClose = (clearUrl = true) => {
    if (!renderedRecipe || closingId.current === renderedRecipe.id) return;
    closingId.current = renderedRecipe.id;
    setVisible(false);
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      finishClose(clearUrl);
      return;
    }
    clearTimer();
    timer.current = setTimeout(() => finishClose(clearUrl), 200);
  };

  useEffect(() => {
    if (recipe) {
      if (closingId.current === recipe.id) return;
      clearTimer();
      closingId.current = null;
      setRenderedRecipe(recipe);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    if (renderedRecipe && closingId.current !== renderedRecipe.id) {
      requestClose(false);
    }
  }, [recipe, renderedRecipe]);

  useEffect(() => {
    // <dialog> modal: foco atrapado y cierre con Escape nativo.
    if (renderedRecipe && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [renderedRecipe]);

  useEffect(() => clearTimer, []);

  if (!renderedRecipe) return null;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="recipe-title"
      onCancel={(event) => {
        event.preventDefault();
        requestClose(true);
      }}
      onClick={(event) => event.target === event.currentTarget && requestClose(true)}
      className={`fixed inset-0 z-50 m-0 flex h-dvh w-screen max-h-none max-w-none items-center justify-center border-0 bg-black/60 p-2 backdrop-blur-xs backdrop:bg-transparent transition-opacity duration-200 ease-out sm:p-4 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div
        className={`max-h-[90vh] w-[95%] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl bg-white text-cacao shadow-2xl transition-all duration-200 ease-out ${
          visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        <DrawerContent key={renderedRecipe.id} recipe={renderedRecipe} onClose={() => requestClose(true)} />
      </div>
    </dialog>
  );
}
