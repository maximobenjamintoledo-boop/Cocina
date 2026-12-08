import Image from "next/image";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog";
import { CatalogLoading } from "@/components/catalog-status";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <header className={styles.header}>
        <Image src="/logo-icono.svg" alt="" width={48} height={48} priority />
        <div>
          <h1 className={styles.title}>Cocina para Todos</h1>
          <p className={styles.tagline}>Recetas en video para todas las formas de comer</p>
        </div>
      </header>
      <main id="contenido" className={styles.main}>
        <Suspense fallback={<CatalogLoading />}>
          <Catalog />
        </Suspense>
      </main>
    </>
  );
}
