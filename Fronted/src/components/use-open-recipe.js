import { useCallback, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';

export const RECIPE_PARAM = 'receta';

/** El detalle abierto vive en la URL: se puede compartir y "atrás" lo cierra. */
export function useOpenRecipe() {
  const [, setParams] = useSearchParams();
  // El setter cambia en cada navegación; la ref mantiene estable el callback de las tarjetas.
  const setter = useRef(setParams);
  setter.current = setParams;

  return useCallback((id) => {
    setter.current((previous) => {
      const next = new URLSearchParams(previous);
      next.set(RECIPE_PARAM, String(id));
      return next;
    });
  }, []);
}
