import {
  CATEGORY_NAMES,
  DIETARY_TAG_NAMES,
  type CategoryName,
  type DietaryTag,
  type DietaryTagName,
  type Recipe,
} from "./types.ts";

type UnknownRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isCategoryName = (value: unknown): value is CategoryName =>
  typeof value === "string" && (CATEGORY_NAMES as readonly string[]).includes(value);

const isDietaryTagName = (value: unknown): value is DietaryTagName =>
  typeof value === "string" && (DIETARY_TAG_NAMES as readonly string[]).includes(value);

const asArray = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

/** Nombre de un recurso embebido por PostgREST (objeto, o arreglo de un elemento). */
function embeddedName(row: unknown, key: string): unknown {
  if (!isRecord(row)) return undefined;
  const embedded = Array.isArray(row[key]) ? asArray(row[key])[0] : row[key];
  return isRecord(embedded) ? embedded.nombre : undefined;
}

/** Convierte una fila de `recetas` (con relaciones embebidas) al modelo de la app. */
export function parseRecipeRow(row: unknown): Recipe | null {
  if (!isRecord(row) || typeof row.id_receta !== "number" || typeof row.nombre !== "string") {
    return null;
  }

  const categories = asArray(row.receta_categoria)
    .map((link) => embeddedName(link, "categorias"))
    .filter(isCategoryName);

  const dietaryTags = asArray(row.receta_etiqueta).flatMap((link): DietaryTag[] => {
    const name = embeddedName(link, "etiquetas");
    if (!isRecord(link) || !isDietaryTagName(name)) return [];
    return [{ name, validated: link.validada === true }];
  });

  return {
    id: row.id_receta,
    name: row.nombre,
    videoUrl: typeof row.video_url === "string" ? row.video_url : null,
    channel: typeof row.canal === "string" ? row.canal : null,
    categories,
    dietaryTags,
    crossContaminationRisk: row.riesgo_contaminacion === true,
  };
}

export function parseRecipeRows(rows: unknown): { recipes: Recipe[]; invalidCount: number } {
  const parsed = asArray(rows).map(parseRecipeRow);
  const recipes = parsed.filter((r): r is Recipe => r !== null);
  return { recipes, invalidCount: parsed.length - recipes.length };
}
