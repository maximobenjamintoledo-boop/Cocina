import type { CategoryName, DietaryTag, DietaryTagName } from "@/lib/catalog/types";
import { dietaryTagLabel } from "@/lib/nutrition-diet/dietary-labels";
import styles from "./tag-badge.module.css";

// RNF-USA-01: las etiquetas se identifican con texto + ícono, nunca solo con color.
const TAG_STYLE: Record<DietaryTagName, { icon: string; className: string; crossed?: boolean }> = {
  "Apto celíacos": { icon: "🌾", className: styles.celiaco, crossed: true },
  Vegetariana: { icon: "🥦", className: styles.vegetariana },
  Vegana: { icon: "🌱", className: styles.vegana },
  Fitness: { icon: "💪", className: styles.fitness },
};

const CATEGORY_ICON: Record<CategoryName, string> = {
  Postres: "🍰",
  Carnes: "🥩",
  Pastas: "🍝",
  Ensaladas: "🥗",
};

export function DietaryTagBadge({ tag }: { tag: DietaryTag }) {
  const style = TAG_STYLE[tag.name];
  return (
    <li className={`${styles.badge} ${style.className}`}>
      <span aria-hidden="true" className={style.crossed ? styles.crossed : undefined}>
        {style.icon}
      </span>
      {dietaryTagLabel(tag)}
      {!tag.validated && <span className={styles.unverified}>· sin verificar</span>}
    </li>
  );
}

export function CategoryBadge({ category }: { category: CategoryName }) {
  return (
    <li className={`${styles.badge} ${styles.category}`}>
      <span aria-hidden="true">{CATEGORY_ICON[category]}</span>
      {category}
    </li>
  );
}
