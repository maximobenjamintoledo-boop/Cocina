import type { DietaryTag, Recipe } from "@/lib/catalog/types";

/**
 * Texto visible de una etiqueta dietética.
 * RN-01: la leyenda "Apto celíacos" solo se muestra si la etiqueta fue validada
 * contra el 100 % de los ingredientes; si no, se muestra "Celíaco".
 */
export function dietaryTagLabel(tag: DietaryTag): string {
  if (tag.name === "Apto celíacos") return tag.validated ? "Apto celíacos" : "Celíaco";
  return tag.name;
}

/** RNF-USA-02 / RN-06: las recetas para celíacos muestran siempre el aviso de rotulado. */
export function needsGlutenLabelWarning(recipe: Recipe): boolean {
  return recipe.dietaryTags.some((tag) => tag.name === "Apto celíacos");
}

export const GLUTEN_LABEL_WARNING = "Verificar que el envase indique Sin TACC";
export const CROSS_CONTAMINATION_WARNING = "Posible contaminación cruzada con gluten";
