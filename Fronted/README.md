# Cocina para Todos: frontend

React (`.jsx`) + Vite + Tailwind CSS + Supabase.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # lógica de negocio
npm run build    # compilación en dist/
```

## Configurar Supabase

1. Copiá `.env.example` como `.env.local` con la URL del proyecto y la clave **publicable**.
2. En el SQL Editor ejecutá, en orden, los archivos de `../Backend/base de datos/supabase/`:
   `01-schema.sql`, `02-seed-recipes.sql` y `03-seed-sample-detail.sql`.
3. En Authentication > URL Configuration agregá `http://localhost:5173` como *Site URL* y *Redirect URL*
   (y después la URL publicada).
4. El acceso es sin contraseña: llega un enlace al Gmail y se abre en el mismo navegador.
   El correo de prueba de Supabase tiene un límite bajo de envíos; para producción configurá un SMTP propio.

Si Supabase no responde, la app muestra un aviso y usa `src/data/sample-recipes.json`.

## Estructura (`src/`)

| Carpeta | Contenido |
| --- | --- |
| `auth/` | Sesión de Supabase, modo visitante y validación del formulario |
| `catalog/` | Consulta a Supabase, lectura de filas y YouTube |
| `search-filters/` | Categorías, dietas, búsqueda y colecciones |
| `nutrition-diet/` | Calorías y reglas de etiquetas (RN-01, RN-06 a RN-09) |
| `calculator/` | Cantidades según comensales |
| `storage/` | Favoritos y lista de compras (solo en el navegador) |
| `export/` | Envío de la lista al webhook (`VITE_EXPORT_WEBHOOK_URL`) |
| `components/`, `pages/` | Interfaz |

Para mostrar las tarjetas de una categoría en cualquier pantalla:

```jsx
<RecipeGrid recipes={recipes.filter((r) => inCollection(r, { tag: 'Vegana' }))} />
```

## Límites conocidos

- La restricción a `@gmail.com` se valida solo en el navegador. Para exigirla de verdad hace falta
  un *Auth Hook* en Supabase.
- Para publicar, el hosting tiene que redirigir todas las rutas a `index.html`.
- No hay área de administración (RF-P12).
