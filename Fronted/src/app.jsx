import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth/auth-context.jsx';
import { CatalogProvider } from './catalog/catalog-context.jsx';
import AppLayout from './components/app-layout.jsx';
import ExplorePage from './pages/explore-page.jsx';
import FavoritesPage from './pages/favorites-page.jsx';
import HomePage from './pages/home-page.jsx';
import LoginPage from './pages/login-page.jsx';
import ShoppingListPage from './pages/shopping-list-page.jsx';

/** Se entra con sesión de Supabase o como visitante. */
function RequireAccess({ children }) {
  const { loading, user, isGuest } = useAuth();
  if (loading) return <p role="status" className="p-10 text-center">Cargando…</p>;
  return user || isGuest ? children : <Navigate to="/ingresar" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/ingresar" element={<LoginPage />} />
      <Route
        element={
          <RequireAccess>
            <CatalogProvider>
              <AppLayout />
            </CatalogProvider>
          </RequireAccess>
        }
      >
        <Route index element={<HomePage />} />
        <Route path="explorar/:slug?" element={<ExplorePage />} />
        <Route path="favoritos" element={<FavoritesPage />} />
        <Route path="lista" element={<ShoppingListPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
