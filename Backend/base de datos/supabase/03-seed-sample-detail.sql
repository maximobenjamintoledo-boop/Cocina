-- ==============================================================================
-- Cocina para Todos: receta de ejemplo con ingredientes y paso a paso.
-- Datos tomados de las capturas del diseño. Sin calorías: no hay fuente oficial (RN-08).
-- video_url queda NULL hasta tener el enlace real del video.
-- Seguro de re-ejecutar. Ejecutar DESPUÉS de 01-schema.sql y 02-seed-recipes.sql.
-- ==============================================================================

begin;

insert into unidades (nombre, abreviatura, tipo) values
  ('Gramo', 'g', 'Masa'), ('Mililitro', 'ml', 'Volumen'), ('Unidad', 'u', 'Unidad')
on conflict do nothing;

insert into ingredientes (nombre, estado_gluten) values
  ('Garbanzos cocidos', 'Desconocido'),
  ('Pepino', 'Sin gluten verificado'),
  ('Tomate', 'Sin gluten verificado'),
  ('Cebolla morada', 'Sin gluten verificado'),
  ('Palta', 'Sin gluten verificado'),
  ('Jugo de limón', 'Sin gluten verificado')
on conflict (nombre) do nothing;

insert into recetas (id_receta, nombre, descripcion, instrucciones, canal, porciones_base, publicado) values
  (600, 'Ensalada de garbanzos y palta', '1 bowl mediano por porción',
   E'Lavá las verduras y cortá el pepino, los tomates y la cebolla en cubos.\nMezclá con los garbanzos cocidos y escurridos.\nProcesá la palta con el jugo de limón y un poco de agua.\nAgregá el aderezo, mezclá y serví.',
   'Puli Cocina', 4, true)
on conflict (id_receta) do nothing;

select setval(pg_get_serial_sequence('recetas', 'id_receta'), (select max(id_receta) from recetas));

insert into receta_ingredientes (id_receta, id_ingrediente, cantidad, id_unidad)
select 600, i.id_ingrediente, v.cantidad, u.id_unidad
from (values
  ('Garbanzos cocidos', 400, 'g'),
  ('Pepino', 1, 'u'),
  ('Tomate', 2, 'u'),
  ('Cebolla morada', 0.5, 'u'),
  ('Palta', 1, 'u'),
  ('Jugo de limón', 30, 'ml')
) as v(nombre, cantidad, abreviatura)
join ingredientes i on i.nombre = v.nombre
join unidades u on u.abreviatura = v.abreviatura
on conflict (id_receta, id_ingrediente) do nothing;

insert into receta_etiqueta (id_receta, id_etiqueta, validada)
select 600, id_etiqueta, false from etiquetas where nombre in ('Vegana', 'Vegetariana')
on conflict (id_receta, id_etiqueta) do nothing;

commit;
