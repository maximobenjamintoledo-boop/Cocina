export const GLUTEN_LABEL_WARNING = 'Verificar que el envase indique Sin TACC';
export const CROSS_CONTAMINATION_WARNING = 'Evitar la contaminación cruzada';

/** RN-01: "Apto celíacos" solo si la etiqueta fue validada contra todos los ingredientes. */
export function dietaryTagLabel(tag) {
  if (tag.name === 'Apto celíacos') return tag.validated ? 'Apto celíacos' : 'Celíaco · sin verificar';
  return tag.name;
}

/** RN-06: todo ingrediente sin gluten no confirmado exige revisar el rótulo. */
export const needsGlutenCheck = (line) => line.glutenStatus !== 'Sin gluten verificado';

/** RNF-USA-02: el aviso se ve en la tarjeta sin acciones adicionales. */
export function needsGlutenWarning(recipe) {
  return (
    recipe.crossContaminationRisk ||
    recipe.dietaryTags.some((tag) => tag.name === 'Apto celíacos') ||
    recipe.ingredients.some(needsGlutenCheck)
  );
}
