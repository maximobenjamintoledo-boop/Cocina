import styles from "./catalog-status.module.css";
import { RetryButton } from "./retry-button";

export function CatalogLoading() {
  return (
    <p className={styles.message} role="status">
      Cargando recetas…
    </p>
  );
}

export function CatalogError() {
  return (
    <div className={`${styles.message} ${styles.error}`} role="alert">
      <p>No pudimos cargar las recetas en este momento.</p>
      <p>Verificá tu conexión y volvé a intentar.</p>
      <RetryButton className={styles.retry} />
    </div>
  );
}

export function CatalogEmpty() {
  return (
    <p className={styles.message} role="status">
      Todavía no hay recetas publicadas. Volvé a visitarnos pronto.
    </p>
  );
}
