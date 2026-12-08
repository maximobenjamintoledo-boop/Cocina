import { supabase } from '../lib/supabase-client.js';
import { parseRecipes } from './parse-recipes.js';

const COLUMNS = `
  id_receta, nombre, descripcion, instrucciones, video_url, canal, porciones_base, riesgo_contaminacion,
  receta_categoria(categorias(nombre)),
  receta_etiqueta(validada, etiquetas(nombre)),
  receta_ingredientes(
    cantidad, id_unidad,
    unidades(abreviatura, tipo),
    ingredientes(
      id_ingrediente, nombre, estado_gluten,
      nutricion(calorias_100g),
      conversiones(id_unidad, gramos_equivalentes)
    )
  )
`;

async function loadSampleRecipes() {
  const { default: rows } = await import('../data/sample-recipes.json');
  return parseRecipes(rows);
}

/**
 * Devuelve { recipes, source }. Si Supabase no está disponible se usa el catálogo
 * de muestra para que explorar y calcular sigan funcionando (RNF-CON-02, RNF-COM-06).
 */
export async function fetchRecipes() {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('recetas')
        .select(COLUMNS)
        .eq('publicado', true)
        .order('id_receta')
        // Sin reintentos automáticos: demorarían el catálogo de muestra (RNF-REN-01).
        .retry(false)
        // La consulta completa (200 recetas con ingredientes) tarda ~3 s: 5 s dejaba poco margen.
        .abortSignal(AbortSignal.timeout(15000));
      if (error) throw error;
      return { recipes: parseRecipes(data), source: 'supabase' };
    } catch (error) {
      console.error('[catalog] No se pudo leer Supabase:', error?.message ?? error);
    }
  }
  return { recipes: await loadSampleRecipes(), source: 'sample' };
}
