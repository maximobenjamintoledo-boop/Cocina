"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toggleSavedId, useSavedIds } from "@/lib/catalog/saved-recipes";
import type { Recipe } from "@/lib/catalog/types";
import { CATALOG_FILTERS, countByFilter, filterRecipes, type FilterId } from "@/lib/search-filters/filters";
import { RecipeCard } from "./recipe-card";
import styles from "./recipe-explorer.module.css";

const TOAST_MS = 2500;
const COMING_SOON: ReadonlySet<FilterId> = new Set(["carnes", "fitness"]);

function useToast() {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const show = useCallback((text: string) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), TOAST_MS);
  }, []);
  return { message, show };
}

export function RecipeExplorer({ recipes }: { recipes: Recipe[] }) {
  const [filterId, setFilterId] = useState<FilterId>("todos");
  const [searchTerm, setSearchTerm] = useState("");
  const savedIdList = useSavedIds();
  const savedIds = useMemo(() => new Set(savedIdList), [savedIdList]);
  const counts = useMemo(() => countByFilter(recipes, savedIds), [recipes, savedIds]);
  const visible = useMemo(
    () => filterRecipes(recipes, filterId, searchTerm, savedIds),
    [recipes, filterId, searchTerm, savedIds],
  );
  const toast = useToast();

  const handleToggleSave = useCallback(
    (recipe: Recipe) => {
      const wasSaved = savedIds.has(recipe.id);
      const isSaved = toggleSavedId(recipe.id);
      if (isSaved === wasSaved) {
        toast.show("No se pudo actualizar tus guardadas. Revisá que el navegador permita guardar datos.");
      } else {
        toast.show(isSaved ? "Receta guardada ⭐" : "Receta quitada de guardadas");
      }
    },
    [savedIds, toast],
  );

  const activeLabel = CATALOG_FILTERS.find((f) => f.id === filterId)?.label ?? "";

  return (
    <div className={styles.layout}>
      <nav className={styles.filters} aria-label="Categorías y dietas">
        <ul>
          {CATALOG_FILTERS.map((filter) => (
            <li key={filter.id}>
              <button
                type="button"
                className={styles.filter}
                aria-pressed={filter.id === filterId}
                onClick={() => setFilterId(filter.id)}
              >
                <span aria-hidden="true" className={filter.id === "celiaco" ? styles.crossed : undefined}>
                  {filter.icon}
                </span>
                <span className={styles.filterLabel}>{filter.label}</span>
                <span className={styles.count}>
                  {counts[filter.id]}
                  <span className="visually-hidden"> recetas</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <section className={styles.results} aria-labelledby="resultados">
        <div className={styles.search}>
          <label htmlFor="buscar" className="visually-hidden">
            Buscar recetas
          </label>
          <span aria-hidden="true" className={styles.searchIcon}>
            🔍
          </span>
          <input
            id="buscar"
            type="search"
            placeholder="Buscar por receta, canal o dieta…"
            autoComplete="off"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <h2 id="resultados" className={styles.summary} aria-live="polite">
          {activeLabel}: {visible.length} {visible.length === 1 ? "receta" : "recetas"}
        </h2>

        {visible.length > 0 ? (
          <ul className={styles.grid}>
            {visible.map((recipe) => (
              <li key={recipe.id}>
                <RecipeCard recipe={recipe} saved={savedIds.has(recipe.id)} onToggleSave={handleToggleSave} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState filterId={filterId} searchTerm={searchTerm} hasRecipesInFilter={counts[filterId] > 0} />
        )}
      </section>

      <div className={styles.toast} role="status" aria-live="polite" data-visible={toast.message !== ""}>
        {toast.message}
      </div>
    </div>
  );
}

function EmptyState(props: { filterId: FilterId; searchTerm: string; hasRecipesInFilter: boolean }) {
  const { filterId, searchTerm, hasRecipesInFilter } = props;
  let text = "No encontramos recetas con los filtros seleccionados. Probá quitando alguno de los filtros o modificando la búsqueda.";
  if (!hasRecipesInFilter && filterId === "guardados") {
    text = "Todavía no guardaste recetas. Usá el botón «Guardar» de cualquier receta para encontrarla acá.";
  } else if (!hasRecipesInFilter && COMING_SOON.has(filterId) && searchTerm.trim() === "") {
    text = "Próximamente vas a encontrar recetas en esta categoría.";
  }
  return <p className={styles.empty}>{text}</p>;
}
