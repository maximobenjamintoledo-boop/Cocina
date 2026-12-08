-- ==============================================================================
-- Cocina para Todos: ingredientes de las 9 recetas del canal "Cocina Vegetariana"
-- (IDs 500 a 508: ensalada, aderezos, salsa, mantequillas y mayonesa).
-- Inserta las unidades faltantes, los ingredientes en el catálogo único y los
-- asocia en receta_ingredientes.
--
-- Convenciones (las mismas que 04 y 05):
--   * "al gusto" / sin cantidad en el video -> 1.00 con unidad c/n (cantidad necesaria).
--   * Los ingredientes opcionales también se cargan (no hay columna "opcional").
--   * Rangos ("1 a 3 cabezas de ajo") -> se carga el mínimo.
--   * origen_animal = true solo en huevo, mantequilla y miel de abeja.
--
-- Seguro de re-ejecutar: usa ON CONFLICT.
-- Ejecutar en: Supabase > SQL Editor, DESPUÉS de 01-schema.sql y 02-seed-recipes.sql
-- (04 y 05 no son obligatorios: los ingredientes compartidos se vuelven a declarar aquí).
-- ==============================================================================

begin;

-- ------------------------------------------------------------------------------
-- 1. Unidades de medida necesarias
-- ------------------------------------------------------------------------------
insert into unidades (nombre, abreviatura, tipo) values
  ('Gramo', 'g', 'Masa'),
  ('Mililitro', 'ml', 'Volumen'),
  ('Unidad', 'u', 'Unidad'),
  ('Cucharada', 'cda', 'Volumen'),
  ('Cucharadita', 'cdita', 'Volumen'),
  ('Taza', 'taza', 'Volumen'),
  ('Chorrito', 'chorrito', 'Volumen'),
  ('Pizca', 'pizca', 'Masa'),
  ('Cantidad necesaria', 'c/n', 'Masa'),
  ('Cabeza', 'cabeza', 'Unidad')
on conflict do nothing;

-- ------------------------------------------------------------------------------
-- 2. Catálogo de ingredientes
-- ------------------------------------------------------------------------------
insert into ingredientes (nombre, origen_animal, contiene_carne_pescado, estado_gluten) values
  ('Aceite de oliva', false, false, 'Sin gluten verificado'),
  ('Aceite neutro', false, false, 'Desconocido'),
  ('Aguacate', false, false, 'Sin gluten verificado'),
  ('Agua', false, false, 'Sin gluten verificado'),
  ('Ajo', false, false, 'Sin gluten verificado'),
  ('Ajonjolí tostado', false, false, 'Desconocido'),
  ('Apio', false, false, 'Sin gluten verificado'),
  ('Betabel', false, false, 'Sin gluten verificado'),
  ('Cacahuates sin sal', false, false, 'Desconocido'),
  ('Cebolla', false, false, 'Sin gluten verificado'),
  ('Chile chipotle', false, false, 'Desconocido'),
  ('Chiles de árbol secos', false, false, 'Sin gluten verificado'),
  ('Chiles jalapeños', false, false, 'Sin gluten verificado'),
  ('Cilantro', false, false, 'Sin gluten verificado'),
  ('Col morada', false, false, 'Sin gluten verificado'),
  ('Diente de ajo', false, false, 'Sin gluten verificado'),
  ('Huevo', true, false, 'Sin gluten verificado'),
  ('Jícama', false, false, 'Sin gluten verificado'),
  ('Jugo de limón', false, false, 'Sin gluten verificado'),
  ('Lechugas variadas', false, false, 'Sin gluten verificado'),
  ('Limón', false, false, 'Sin gluten verificado'),
  ('Mango', false, false, 'Sin gluten verificado'),
  ('Mantequilla', true, false, 'Desconocido'),
  ('Miel', true, false, 'Desconocido'),
  ('Mostaza Dijon', false, false, 'Desconocido'),
  ('Pepinillos', false, false, 'Sin gluten verificado'),
  ('Pimiento morrón', false, false, 'Sin gluten verificado'),
  ('Pimiento morrón rojo', false, false, 'Sin gluten verificado'),
  ('Sal', false, false, 'Desconocido'),
  ('Tofu firme', false, false, 'Desconocido'),
  ('Vinagre', false, false, 'Desconocido'),
  ('Zanahoria', false, false, 'Sin gluten verificado'),
  ('Zucchini', false, false, 'Sin gluten verificado')
on conflict (nombre) do nothing;

-- ------------------------------------------------------------------------------
-- 3. Ingredientes por receta (IDs 500 a 508)
-- ------------------------------------------------------------------------------
insert into receta_ingredientes (id_receta, id_ingrediente, cantidad, id_unidad)
select v.id_receta, i.id_ingrediente, v.cantidad, u.id_unidad
from (values
  -- 500. Ensalada de la casa con aderezo de ajonjolí
  (500, 'Lechugas variadas', 1.00, 'c/n'),
  (500, 'Zanahoria', 1.00, 'c/n'),
  (500, 'Pimiento morrón rojo', 1.00, 'c/n'),
  (500, 'Jícama', 1.00, 'c/n'),
  (500, 'Apio', 1.00, 'c/n'),
  (500, 'Col morada', 1.00, 'c/n'),
  (500, 'Zucchini', 1.00, 'c/n'),
  (500, 'Pepinillos', 1.00, 'c/n'),
  (500, 'Ajonjolí tostado', 0.50, 'taza'),
  (500, 'Jugo de limón', 1.00, 'c/n'),
  (500, 'Diente de ajo', 1.00, 'u'),
  (500, 'Sal', 1.00, 'c/n'),
  (500, 'Agua', 1.00, 'c/n'),
  (500, 'Aceite de oliva', 1.00, 'c/n'),

  -- 501. Aderezo de aguacate
  (501, 'Aguacate', 1.00, 'u'),
  (501, 'Jugo de limón', 1.00, 'c/n'),
  (501, 'Aceite de oliva', 1.00, 'c/n'),
  (501, 'Diente de ajo', 1.00, 'u'),
  (501, 'Cilantro', 1.00, 'c/n'),
  (501, 'Sal', 1.00, 'c/n'),
  (501, 'Agua', 1.00, 'chorrito'),

  -- 502. Aderezo de mostaza
  (502, 'Mostaza Dijon', 1.00, 'cda'),
  (502, 'Aceite de oliva', 3.00, 'cda'),
  (502, 'Vinagre', 2.00, 'cda'),
  (502, 'Miel', 1.00, 'cda'),
  (502, 'Limón', 1.00, 'u'),

  -- 503. Aderezo de cilantro con tofu
  (503, 'Tofu firme', 125.00, 'g'),
  (503, 'Cilantro', 1.00, 'c/n'),
  (503, 'Cebolla', 1.00, 'c/n'),
  (503, 'Diente de ajo', 1.00, 'u'),
  (503, 'Jugo de limón', 125.00, 'ml'),
  (503, 'Aceite de oliva', 60.00, 'ml'),
  (503, 'Sal', 1.00, 'c/n'),

  -- 504. Aderezo de mango con cilantro
  (504, 'Mango', 1.00, 'c/n'),
  (504, 'Cilantro', 1.00, 'c/n'),
  (504, 'Jugo de limón', 1.00, 'c/n'),
  (504, 'Aceite de oliva', 1.00, 'c/n'),
  (504, 'Ajo', 1.00, 'c/n'),
  (504, 'Sal', 1.00, 'c/n'),

  -- 505. Salsa de cacahuate estilo morelense
  (505, 'Cacahuates sin sal', 0.50, 'taza'),
  (505, 'Chiles de árbol secos', 1.00, 'c/n'),
  (505, 'Ajo', 1.00, 'c/n'),
  (505, 'Sal', 1.00, 'c/n'),
  (505, 'Agua', 1.00, 'c/n'),

  -- 506. Mantequilla de ajo sin lácteos
  (506, 'Ajo', 1.00, 'cabeza'),
  (506, 'Aceite de oliva', 1.00, 'c/n'),
  (506, 'Sal', 1.00, 'c/n'),

  -- 507. Mantequilla con pimiento morrón
  (507, 'Mantequilla', 1.00, 'c/n'),
  (507, 'Pimiento morrón', 1.00, 'c/n'),
  (507, 'Sal', 1.00, 'c/n'),

  -- 508. Mayonesa casera
  (508, 'Huevo', 1.00, 'u'),
  (508, 'Aceite neutro', 1.00, 'taza'),
  (508, 'Vinagre', 1.00, 'cdita'),
  (508, 'Limón', 1.00, 'u'),
  (508, 'Sal', 1.00, 'pizca'),
  (508, 'Mostaza Dijon', 1.00, 'cdita'),
  (508, 'Diente de ajo', 1.00, 'u'),
  (508, 'Betabel', 1.00, 'c/n'),
  (508, 'Cebolla', 1.00, 'c/n'),
  (508, 'Chile chipotle', 1.00, 'c/n'),
  (508, 'Chiles jalapeños', 1.00, 'c/n')
) as v(id_receta, nombre, cantidad, abreviatura)
join ingredientes i on i.nombre = v.nombre
join unidades u on u.abreviatura = v.abreviatura
on conflict (id_receta, id_ingrediente) do update
set cantidad = excluded.cantidad,
    id_unidad = excluded.id_unidad;

commit;

-- Verificación (opcional): cada receta 500 a 508 debe mostrar al menos 3 ingredientes.
-- select id_receta, count(*) from receta_ingredientes where id_receta between 500 and 508 group by 1 order by 1;
