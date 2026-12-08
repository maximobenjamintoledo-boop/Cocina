import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchRecipes } from './recipes-api.js';

const CatalogContext = createContext(null);
const INITIAL = { status: 'loading', recipes: [], source: null };

/** Una sola consulta compartida por todas las pantallas. */
export function CatalogProvider({ children }) {
  const [state, setState] = useState(INITIAL);

  const load = useCallback(async () => {
    setState((previous) => ({ ...previous, status: 'loading' }));
    try {
      const { recipes, source } = await fetchRecipes();
      setState({ status: 'ready', recipes, source });
    } catch (error) {
      console.error('[catalog] No se pudo cargar el catálogo:', error?.message ?? error);
      setState({ status: 'error', recipes: [], source: null });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return <CatalogContext.Provider value={{ ...state, reload: load }}>{children}</CatalogContext.Provider>;
}

export const useCatalog = () => useContext(CatalogContext);
