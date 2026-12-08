import Image from "next/image";
import type { Recipe } from "@/lib/catalog/types";
import { getThumbnailUrl, getWatchUrl, getYouTubeId } from "@/lib/catalog/youtube";
import {
  CROSS_CONTAMINATION_WARNING,
  GLUTEN_LABEL_WARNING,
  needsGlutenLabelWarning,
} from "@/lib/nutrition-diet/dietary-labels";
import styles from "./recipe-card.module.css";
import { CategoryBadge, DietaryTagBadge } from "./tag-badge";

interface RecipeCardProps {
  recipe: Recipe;
  saved: boolean;
  onToggleSave: (recipe: Recipe) => void;
}

export function RecipeCard({ recipe, saved, onToggleSave }: RecipeCardProps) {
  const videoId = recipe.videoUrl ? getYouTubeId(recipe.videoUrl) : null;
  const hasBadges = recipe.categories.length + recipe.dietaryTags.length > 0;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {videoId ? (
          <Image
            src={getThumbnailUrl(videoId)}
            alt={`Miniatura del video: ${recipe.name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className={styles.thumb}
          />
        ) : (
          <p className={styles.noVideo}>Video no disponible</p>
        )}
      </div>

      <div className={styles.body}>
        {hasBadges && (
          <ul className={styles.badges} aria-label="Clasificación">
            {recipe.categories.map((category) => (
              <CategoryBadge key={category} category={category} />
            ))}
            {recipe.dietaryTags.map((tag) => (
              <DietaryTagBadge key={tag.name} tag={tag} />
            ))}
          </ul>
        )}

        <h3 className={styles.title}>{recipe.name}</h3>
        {recipe.channel && (
          <p className={styles.channel}>
            <span aria-hidden="true">📺 </span>
            <span className="visually-hidden">Canal: </span>
            {recipe.channel}
          </p>
        )}

        {needsGlutenLabelWarning(recipe) && (
          <p className={styles.warning}>
            <span aria-hidden="true">⚠️ </span>
            {GLUTEN_LABEL_WARNING}
          </p>
        )}
        {recipe.crossContaminationRisk && (
          <p className={styles.warning}>
            <span aria-hidden="true">⚠️ </span>
            {CROSS_CONTAMINATION_WARNING}
          </p>
        )}

        <div className={styles.actions}>
          {videoId && (
            <a className={styles.watch} href={getWatchUrl(videoId)} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true">▶ </span>Ver video
              <span className="visually-hidden">: {recipe.name} (se abre en otra pestaña)</span>
            </a>
          )}
          <button type="button" className={styles.save} aria-pressed={saved} onClick={() => onToggleSave(recipe)}>
            <span aria-hidden="true">{saved ? "★ " : "☆ "}</span>
            {saved ? "Guardada" : "Guardar"}
            <span className="visually-hidden">: {recipe.name}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
