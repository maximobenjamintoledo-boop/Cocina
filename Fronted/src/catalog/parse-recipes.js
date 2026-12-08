const asArray = (value) => (Array.isArray(value) ? value : []);
// PostgREST devuelve un recurso embebido como objeto o como arreglo, según la relación.
const one = (value) => (Array.isArray(value) ? value[0] : value) ?? null;
const toNumber = (value) => (value === null || value === undefined ? null : Number(value));

function parseIngredient(row) {
  const ingredient = one(row.ingredientes);
  const unit = one(row.unidades);
  if (!ingredient || !unit) return null;
  const conversion = asArray(ingredient.conversiones).find((c) => c.id_unidad === row.id_unidad);
  return {
    id: ingredient.id_ingrediente,
    name: ingredient.nombre,
    quantity: Number(row.cantidad),
    unit: { abbr: unit.abreviatura, type: unit.tipo },
    glutenStatus: ingredient.estado_gluten ?? 'Desconocido',
    kcalPer100g: toNumber(one(ingredient.nutricion)?.calorias_100g),
    gramsPerUnit: toNumber(conversion?.gramos_equivalentes),
  };
}

/** Fila de `recetas` con sus relaciones embebidas al modelo de la app; null si es inválida. */
export function parseRecipe(row) {
  if (typeof row?.id_receta !== 'number' || typeof row.nombre !== 'string') return null;
  return {
    id: row.id_receta,
    name: row.nombre,
    // El esquema no tiene columna de tamaño de porción: se usa `descripcion` (RF-P10).
    portionDescription: row.descripcion ?? '',
    instructions: (row.instrucciones ?? '')
      .split('\n')
      .map((step) => step.trim())
      .filter(Boolean),
    videoUrl: row.video_url ?? null,
    channel: row.canal ?? '',
    baseServings: row.porciones_base ?? 1,
    crossContaminationRisk: row.riesgo_contaminacion === true,
    categories: asArray(row.receta_categoria)
      .map((link) => one(link.categorias)?.nombre)
      .filter(Boolean),
    dietaryTags: asArray(row.receta_etiqueta).flatMap((link) => {
      const name = one(link.etiquetas)?.nombre;
      return name ? [{ name, validated: link.validada === true }] : [];
    }),
    ingredients: asArray(row.receta_ingredientes).map(parseIngredient).filter(Boolean),
  };
}

/** Las recetas con ingredientes cargados van primero: son las que permiten calcular. */
export function parseRecipes(rows) {
  return asArray(rows)
    .map(parseRecipe)
    .filter(Boolean)
    .sort((a, b) => Number(b.ingredients.length > 0) - Number(a.ingredients.length > 0) || a.id - b.id);
}
