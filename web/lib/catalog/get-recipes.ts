import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { parseRecipeRows } from "./parse-recipes";
import type { Recipe } from "./types";

const RECIPE_COLUMNS = [
  "id_receta",
  "nombre",
  "video_url",
  "canal",
  "riesgo_contaminacion",
  "receta_categoria(categorias(nombre))",
  "receta_etiqueta(validada, etiquetas(nombre))",
].join(", ");

export type RecipesResult = { ok: true; recipes: Recipe[] } | { ok: false };

/** Recetas publicadas (RF-A01). RLS ya filtra las no publicadas; el filtro explícito documenta la intención. */
export async function getPublishedRecipes(): Promise<RecipesResult> {
  // Fuera del try: durante el prerender Next rechaza cookies() a propósito para marcar
  // esta parte como dinámica, y ese rechazo no debe tratarse como una falla de Supabase.
  const cookieStore = await cookies();
  try {
    const supabase = createClient(cookieStore);
    const { data, error } = await supabase
      .from("recetas")
      .select(RECIPE_COLUMNS)
      .eq("publicado", true)
      .order("id_receta");

    if (error) {
      console.error("[catalog] Supabase rechazó la consulta de recetas:", error.code, error.message);
      return { ok: false };
    }

    const { recipes, invalidCount } = parseRecipeRows(data);
    if (invalidCount > 0) {
      console.error(`[catalog] Se omitieron ${invalidCount} recetas con formato inválido.`);
    }
    return { ok: true, recipes };
  } catch (err) {
    console.error("[catalog] Falla al conectar con Supabase:", err instanceof Error ? err.message : err);
    return { ok: false };
  }
}
