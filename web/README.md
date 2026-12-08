# Cocina para Todos: web

App en Next.js 16 que lee el catálogo de recetas desde Supabase.
Reemplaza a `../Cocina/app.js`, que tenía las recetas escritas en el código.

## Puesta en marcha

1. **Base de datos.** En Supabase > SQL Editor, ejecutá en este orden:
   1. `Backend/base de datos/supabase/01-schema.sql`: crea las tablas y activa la seguridad (RLS).
   2. `Backend/base de datos/supabase/02-seed-recipes.sql`: carga las 199 recetas.

   Los dos se pueden volver a ejecutar sin borrar ni duplicar datos.
2. **Variables de entorno.** Copiá `.env.example` como `.env.local` y completá la URL del proyecto y la
   clave **publicable** (`sb_publishable_...`).
3. **Dependencias y servidor de desarrollo:**

   ```bash
   npm install
   npm run dev
   ```

   Abrí http://localhost:3000.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` / `npm start` | Compilación y servidor de producción |
| `npm run lint` | ESLint |
| `npm test` | Pruebas unitarias (motor de filtros, reglas dietéticas, lectura de datos) |

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `app/` | Página principal y layout. El catálogo se carga dentro de `<Suspense>`. |
| `components/` | Explorador (filtros + búsqueda), tarjetas y etiquetas. |
| `lib/catalog/` | Modelo `Recipe`, lectura desde Supabase, guardadas (localStorage) y helpers de YouTube. |
| `lib/search-filters/` | Filtro combinado categoría/dieta + búsqueda (RF-A01, RF-A02, RF-P02). |
| `lib/nutrition-diet/` | Reglas de etiquetas dietéticas (RN-01, RNF-USA-02). |
| `utils/supabase/` | Clientes de Supabase (servidor, navegador) y refresco de sesión. |
| `proxy.ts` | Refresca la sesión de Supabase Auth (en Next 16, "middleware" se llama "proxy"). |

## Seguridad

- En el navegador solo va la clave publicable. **Nunca** pongas la clave secreta (`sb_secret_...`)
  ni la `service_role` en `.env.local` ni en el código.
- La protección real está en la base: RLS permite **solo lectura** del catálogo publicado.
  No hay políticas de escritura, así que la clave publicable no puede modificar datos.
