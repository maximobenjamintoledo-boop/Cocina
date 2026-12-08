import {
  ArrowRight, ChefHat, ChevronDown, Compass, CookingPot, Heart, House, ListChecks, ShoppingBasket, Sparkles, Star,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/auth-context.jsx';
import { useCatalog } from '../catalog/catalog-context.jsx';
import { useSavedIds } from '../storage/saved-recipes.js';
import { useShoppingList } from '../storage/shopping-list.js';
import { useOpenRecipe } from './use-open-recipe.js';

function useNavItems() {
  const savedIds = useSavedIds();
  const items = useShoppingList();
  const { recipes } = useCatalog();
  return [
    { to: '/', label: 'Inicio', short: 'Inicio', Icon: House },
    { to: '/explorar', label: 'Explorar recetas', short: 'Explorar', Icon: Compass },
    { to: '/favoritos', label: 'Mis favoritos', short: 'Favoritos', Icon: Heart, count: recipes.filter((r) => savedIds.has(r.id)).length },
    { to: '/lista', label: 'Lista de compras', short: 'Compras', Icon: ListChecks, count: items.length },
  ];
}

function useSession() {
  const { user, username, signOut } = useAuth();
  const navigate = useNavigate();
  return {
    user,
    name: user ? username : 'Visitante',
    actionLabel: user ? 'Cerrar sesión' : 'Iniciar sesión',
    async act() {
      await signOut();
      navigate('/ingresar');
    },
  };
}

function SurpriseCard() {
  const { recipes } = useCatalog();
  const openRecipe = useOpenRecipe();
  const surprise = () => {
    if (recipes.length > 0) openRecipe(recipes[Math.floor(Math.random() * recipes.length)].id);
  };
  return (
    <div className="rounded-2xl border border-oliva/20 bg-oliva-claro p-4">
      <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-oliva text-white">
        <Sparkles size={20} aria-hidden="true" />
      </span>
      <p className="text-sm font-bold">¿No sabés qué cocinar?</p>
      <p className="mb-2 mt-1 text-xs text-cacao-suave">Dejá que te demos una idea.</p>
      <button type="button" onClick={surprise} className="inline-flex min-h-11 items-center gap-2 text-xs font-bold">
        Sorprendeme <ArrowRight size={15} aria-hidden="true" />
      </button>
    </div>
  );
}

export function Sidebar() {
  const nav = useNavItems();
  const session = useSession();
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-8 overflow-y-auto border-r border-borde bg-crema p-4 lg:flex">
      <Link to="/" className="flex items-center gap-3 px-1 pt-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-tomate text-white">
          <ChefHat size={24} aria-hidden="true" />
        </span>
        <span className="text-base leading-4">
          Cocina<br />
          <strong>para Todos</strong>
        </span>
      </Link>

      <nav aria-label="Principal">
        <ul className="space-y-1">
          {nav.map(({ to, label, Icon, count }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm ${isActive ? 'bg-tomate-claro font-bold text-tomate-oscuro' : 'text-cacao-suave hover:bg-lino'}`
                }
              >
                <Icon size={19} aria-hidden="true" />
                <span className="flex-1">{label}</span>
                {count !== undefined && <span className="rounded-full bg-lino px-2 py-0.5 text-xs">{count}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto space-y-4">
        <SurpriseCard />
        <div className="flex items-center gap-3 border-t border-borde pt-4">
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-tomate-oscuro text-xs font-bold uppercase text-white">
            {session.name.slice(0, 2)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-bold">{session.name}</span>
            <span className="block truncate text-[11px] text-cacao-suave">
              {session.user ? `@${session.name}` : 'Sin cuenta'}
            </span>
          </span>
          <button type="button" onClick={session.act} className="flex h-11 w-9 items-center justify-center" title={session.actionLabel}>
            <ArrowRight size={17} aria-hidden="true" />
            <span className="sr-only">{session.actionLabel}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export function TopBar() {
  const session = useSession();
  const [open, setOpen] = useState(false);
  const savedCount = useNavItems()[2].count;
  const listCount = useShoppingList().length;

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-borde bg-white px-4 py-4 sm:px-10">
      <Link to="/" className="flex items-center gap-3">
        <CookingPot size={40} aria-hidden="true" className="text-tomate" />
        <span>
          <span className="block text-xl font-extrabold sm:text-2xl">
            Cocina para Todos<span className="text-tomate">.</span>
          </span>
          <span className="block text-[11px] text-cacao-suave">Recetas en video para todas las formas de comer</span>
        </span>
      </Link>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="relative" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="inline-flex min-h-11 items-center gap-2 text-sm text-cacao-suave">
            <span aria-hidden="true" className={`h-2 w-2 rounded-full ${session.user ? 'bg-vegetariana' : 'bg-borde-campo'}`} />
            {session.user ? `@${session.name}` : 'Modo visitante'}
            <ChevronDown size={15} aria-hidden="true" />
          </button>
          {open && (
            <button type="button" onClick={session.act} className="absolute left-0 top-full z-20 min-h-11 whitespace-nowrap rounded-xl border border-borde bg-white px-4 text-sm font-semibold shadow-lg">
              {session.actionLabel}
            </button>
          )}
        </div>
        <Link to="/favoritos" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium sm:border-l sm:border-borde sm:pl-4">
          <Star size={18} aria-hidden="true" />
          <span className="max-sm:sr-only">Guardadas</span>
          <span className="rounded-full bg-lino px-2.5 py-0.5 text-xs">{savedCount}</span>
        </Link>
        <Link to="/lista" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-tomate px-5 text-sm font-bold text-white hover:bg-tomate-oscuro">
          <ShoppingBasket size={17} aria-hidden="true" />
          <span className="max-sm:sr-only">Mi lista de compras</span>
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs">{listCount}</span>
        </Link>
      </div>
    </header>
  );
}

export function BottomNav() {
  const nav = useNavItems();
  return (
    <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-30 border-t border-borde bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="grid grid-cols-4">
        {nav.map(({ to, short, Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) => `flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] ${isActive ? 'font-bold text-tomate' : 'text-cacao-suave'}`}
            >
              <Icon size={19} aria-hidden="true" />
              {short}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
