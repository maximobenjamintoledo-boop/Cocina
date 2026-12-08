import { Link, Navigate, useParams } from 'react-router-dom';
import { useCatalog } from '../catalog/catalog-context.jsx';
import RecipeGrid from '../components/recipe-grid.jsx';
import { COLLECTIONS, inCollection } from '../search-filters/filters.js';

const SOON = 'Próximamente vas a encontrar recetas en esta categoría.';

export default function ExplorePage() {
  const { slug } = useParams();
  const { recipes } = useCatalog();
  const selected = COLLECTIONS.find((c) => c.slug === slug);

  if (slug && !selected) return <Navigate to="/explorar" replace />;

  if (selected) {
    return (
      <>
        <Link to="/explorar" className="text-sm font-bold text-tomate">← Todas las categorías</Link>
        <h1 className="mb-6 mt-3 text-3xl font-extrabold">{selected.title}</h1>
        <RecipeGrid key={slug} recipes={recipes.filter((r) => inCollection(r, selected))} emptyText={SOON} />
      </>
    );
  }

  return (
    <>
      <h1 className="mb-8 text-3xl font-extrabold">Explorar recetas</h1>
      {COLLECTIONS.map((collection) => {
        const matches = recipes.filter((r) => inCollection(r, collection));
        return (
          <section key={collection.slug} aria-labelledby={collection.slug} className="mb-10">
            <div className="mb-4 flex items-baseline justify-between gap-3">
              <h2 id={collection.slug} className="text-xl font-extrabold">{collection.title}</h2>
              {matches.length > 3 && (
                <Link to={`/explorar/${collection.slug}`} className="text-sm font-bold text-tomate">
                  Ver las {matches.length}
                </Link>
              )}
            </div>
            <RecipeGrid recipes={matches} limit={3} emptyText={SOON} showDisclaimer={false} />
          </section>
        );
      })}
    </>
  );
}
