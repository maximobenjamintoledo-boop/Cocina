import {
  Beef, BookOpen, CakeSlice, CookingPot, Heart, Search, SlidersHorizontal, Sparkles, Sprout, Star,
} from 'lucide-react';
import { useDeferredValue, useState } from 'react';
import { useCatalog } from '../catalog/catalog-context.jsx';
import RecipeGrid from '../components/recipe-grid.jsx';
import { DIET_STYLE } from '../components/tag-badge.jsx';
import { CATEGORY_FILTERS, DIET_FILTERS, filterRecipes } from '../search-filters/filters.js';
import { useSavedIds } from '../storage/saved-recipes.js';

const CATEGORY_ICON = { all: BookOpen, saved: Star, desserts: CakeSlice, meats: Beef };
const CHIP = 'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-xs font-bold';

export default function HomePage() {
  const { recipes } = useCatalog();
  const savedIds = useSavedIds();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [diets, setDiets] = useState([]);
  const deferredSearch = useDeferredValue(search);
  const visible = filterRecipes(recipes, { category, diets, search: deferredSearch, savedIds });
  const filtering = category !== 'all' || diets.length > 0 || search !== '';

  const toggleDiet = (id) =>
    setDiets((previous) => (previous.includes(id) ? previous.filter((d) => d !== id) : [...previous, id]));

  const clear = () => {
    setSearch('');
    setCategory('all');
    setDiets([]);
  };

  return (
    <>
      <div className="flex items-center justify-between gap-6">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase text-tomate">
            <span aria-hidden="true" className="h-0.5 w-4 bg-tomate" />
            Tu cocina, tus reglas
          </p>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            ¿Qué cocinamos <span className="text-tomate">hoy?</span>
          </h1>
          <p className="mt-3 text-sm text-cacao-suave">
            Encontrá tu próxima receta favorita. Hay lugar para todos en la mesa.
          </p>
        </div>
        <div aria-hidden="true" className="hidden -rotate-6 items-center gap-4 text-sm text-cacao-suave md:flex">
          <Sprout size={32} />
          <span>Rico, simple<br />y a tu manera</span>
          <Heart size={20} className="text-tomate" />
        </div>
      </div>

      <div className="mt-8 flex h-16 items-center gap-3 rounded-2xl border border-borde-campo bg-white px-5 focus-within:ring-2 focus-within:ring-tomate">
        <Search size={20} aria-hidden="true" className="text-tomate" />
        <label htmlFor="search" className="sr-only">Buscar recetas</label>
        <input
          id="search"
          type="search"
          autoComplete="off"
          placeholder="Buscar por receta, ingrediente, canal o dieta…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
        />
        <CookingPot size={20} aria-hidden="true" className="text-borde-campo" />
      </div>

      <div role="group" aria-label="Categorías" className="mt-5 flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((filter) => {
          const Icon = CATEGORY_ICON[filter.id];
          const active = category === filter.id;
          const count = filterRecipes(recipes, { category: filter.id, savedIds }).length;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(filter.id)}
              className={`${CHIP} ${active ? 'border-tomate bg-tomate text-white' : 'border-borde bg-white text-cacao-suave'}`}
            >
              <Icon size={16} aria-hidden="true" />
              {filter.label}
              <span className={`rounded-full px-2 py-0.5 ${active ? 'bg-white/20' : 'bg-lino'}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div role="group" aria-label="Dietas" className="mt-4 flex flex-wrap items-center gap-2 border-b border-borde pb-6">
        <span className="mr-1 inline-flex items-center gap-2 text-xs text-cacao-suave">
          <SlidersHorizontal size={15} aria-hidden="true" />
          A tu manera
        </span>
        {DIET_FILTERS.map((filter) => {
          const style = DIET_STYLE[filter.tag];
          const active = diets.includes(filter.id);
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => toggleDiet(filter.id)}
              className={`${CHIP} ${active ? style.solid : style.tone}`}
            >
              <style.Icon size={16} aria-hidden="true" />
              {filter.label}
            </button>
          );
        })}
        {filtering && (
          <button type="button" onClick={clear} className="min-h-11 px-2 text-xs font-bold text-tomate underline">
            Quitar filtros
          </button>
        )}
      </div>

      <div className="my-6 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="flex flex-wrap items-baseline gap-3 text-xl font-extrabold">
          Un poco de inspiración
          <span role="status" className="text-xs font-normal text-cacao-suave">
            Mostrando {visible.length} {visible.length === 1 ? 'receta' : 'recetas'}
          </span>
        </h2>
        <p className="inline-flex items-center gap-2 text-xs text-tomate">
          <Sparkles size={14} aria-hidden="true" />
          Selección para tu mesa
        </p>
      </div>

      {/* La key reinicia la paginación cuando cambian los filtros. */}
      <RecipeGrid key={`${category}|${diets.join()}|${deferredSearch}`} recipes={visible} />
    </>
  );
}
