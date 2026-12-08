// Valores oficiales (domain-and-business-rules.md, sección 3).
export const CATEGORY_NAMES = ["Postres", "Carnes", "Pastas", "Ensaladas"] as const;
export type CategoryName = (typeof CATEGORY_NAMES)[number];

export const DIETARY_TAG_NAMES = ["Apto celíacos", "Vegetariana", "Vegana", "Fitness"] as const;
export type DietaryTagName = (typeof DIETARY_TAG_NAMES)[number];

export interface DietaryTag {
  name: DietaryTagName;
  /** TRUE solo si un administrador la verificó contra los ingredientes (RN-01 a RN-05). */
  validated: boolean;
}

export interface Recipe {
  id: number;
  name: string;
  videoUrl: string | null;
  channel: string | null;
  categories: CategoryName[];
  dietaryTags: DietaryTag[];
  crossContaminationRisk: boolean;
}
