import { Outlet } from 'react-router-dom';
import { useCatalog } from '../catalog/catalog-context.jsx';
import { BottomNav, Sidebar, TopBar } from './navigation.jsx';
import RecipeDrawer from './recipe-drawer.jsx';

const RETRY = 'min-h-11 font-bold underline';

function CatalogGate() {
  const { status, source, reload } = useCatalog();
  if (status === 'loading') return <p role="status" className="py-16 text-center text-cacao-suave">Cargando recetas…</p>;
  if (status === 'error') {
    return (
      <div role="alert" className="rounded-3xl bg-error-fondo p-8 text-center text-error">
        <p>No pudimos cargar las recetas. Verificá tu conexión y volvé a intentar.</p>
        <button type="button" onClick={reload} className={RETRY}>Reintentar</button>
      </div>
    );
  }
  return (
    <>
      {source === 'sample' && (
        <p role="status" className="mb-6 flex flex-wrap items-center gap-x-3 rounded-2xl bg-aviso-fondo px-4 py-2 text-sm text-aviso">
          No pudimos conectar con la base de datos. Estás viendo el catálogo de muestra.
          <button type="button" onClick={reload} className={RETRY}>Reintentar</button>
        </p>
      )}
      <Outlet />
    </>
  );
}

export default function AppLayout() {
  return (
    <div className="flex min-h-dvh">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cacao focus:p-3 focus:text-white">
        Saltar al contenido
      </a>
      <Sidebar />
      <div className="min-w-0 flex-1 pb-20 lg:pb-0">
        <TopBar />
        <main id="contenido" className="mx-auto max-w-6xl px-4 py-8 sm:px-10">
          <CatalogGate />
        </main>
      </div>
      <BottomNav />
      <RecipeDrawer />
    </div>
  );
}
