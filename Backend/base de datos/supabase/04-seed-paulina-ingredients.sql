-- ==============================================================================
-- Cocina para Todos: ingredientes de las 17 recetas de Paulina Cocina (Postres).
-- Actualiza nombres/descripciones de contexto (recetas 9, 11 y 17) e inserta
-- unidades, ingredientes y su relación en receta_ingredientes (IDs 1 a 17).
--
-- Seguro de re-ejecutar: usa ON CONFLICT.
-- Ejecutar en: Supabase > SQL Editor, DESPUÉS de 01-schema.sql y 02-seed-recipes.sql.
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
  ('Vaso', 'vaso', 'Volumen'),
  ('Chorrito', 'chorrito', 'Volumen'),
  ('Pizca', 'pizca', 'Masa'),
  ('Puñado', 'puñado', 'Masa'),
  ('Paquete', 'paq.', 'Masa'),
  ('Pote', 'pote', 'Masa'),
  ('Cantidad necesaria', 'c/n', 'Masa')
on conflict do nothing;

-- ------------------------------------------------------------------------------
-- 2. Detalles y descripciones de las recetas de Paulina Cocina (IDs 1 a 17)
-- ------------------------------------------------------------------------------
update recetas set descripcion = 'Masa base de panqueques y rellenos opcionales (sal, azúcar, dulce de leche, azúcar impalpable y chocolate rallado)' where id_receta = 1;
update recetas set descripcion = 'Crema base con 3 versiones: Frutos rojos, Dulce de leche y Chocolate' where id_receta = 2;
update recetas set descripcion = 'Tiramisú clásico con crema de yemas y mascarpone' where id_receta = 3;
update recetas set descripcion = 'Torta invertida en sartén (1ª parte caramelo y fruta + 2ª parte masa)' where id_receta = 4;
update recetas set descripcion = 'Postre Balcarce clásico' where id_receta = 5;
update recetas set descripcion = 'Torta mosaico de chocolate sin horno (incluye coco rallado opcional)' where id_receta = 6;
update recetas set descripcion = 'Barrita de cereal con extras opcionales a elección' where id_receta = 7;
update recetas set descripcion = 'Brownie casero sin horno' where id_receta = 8;
update recetas set nombre = '3 Postres en vasitos', descripcion = 'Copa 1: Key Lime Pie · Copa 2: Pavlova · Copa 3: Tiramisú' where id_receta = 9;
update recetas set descripcion = 'Cheesecake sin horno con galletitas de chocolate rellenas' where id_receta = 10;
update recetas set nombre = '2 Postres sin horno en vaso', descripcion = 'Copa Banoffee y Copa Sambayón' where id_receta = 11;
update recetas set descripcion = 'Postre casero de vainilla y dulce de leche' where id_receta = 12;
update recetas set descripcion = 'Pionono dulce mágico con vainillas' where id_receta = 13;
update recetas set descripcion = 'Lemon Posset sin horno' where id_receta = 14;
update recetas set descripcion = 'Dutch Baby (con azúcar extra opcional para espolvorear)' where id_receta = 15;
update recetas set descripcion = 'Tarta de ricota y chocolate (más chocolate extra para decorar)' where id_receta = 16;
update recetas set descripcion = 'Rinde 4 alfajores en 10 minutos', porciones_base = 4 where id_receta = 17;

-- ------------------------------------------------------------------------------
-- 3. Catálogo de ingredientes (propiedades dietéticas según RN-02, RN-03, RN-06)
-- ------------------------------------------------------------------------------
insert into ingredientes (nombre, origen_animal, contiene_carne_pescado, estado_gluten) values
  ('Agua', false, false, 'Sin gluten verificado'),
  ('Agua caliente', false, false, 'Sin gluten verificado'),
  ('Almendras', false, false, 'Desconocido'),
  ('Arándanos', false, false, 'Sin gluten verificado'),
  ('Avena', false, false, 'Contiene'),
  ('Azúcar', false, false, 'Desconocido'),
  ('Azúcar impalpable', false, false, 'Desconocido'),
  ('Banana', false, false, 'Sin gluten verificado'),
  ('Budín con chips de chocolate', true, false, 'Contiene'),
  ('Budín de vainilla', true, false, 'Contiene'),
  ('Cacao amargo en polvo', false, false, 'Desconocido'),
  ('Cacao en polvo', false, false, 'Desconocido'),
  ('Café', false, false, 'Sin gluten verificado'),
  ('Canela', false, false, 'Desconocido'),
  ('Chips de chocolate', false, false, 'Desconocido'),
  ('Chocolate cobertura', false, false, 'Desconocido'),
  ('Chocolate derretido', false, false, 'Desconocido'),
  ('Chocolate rallado', false, false, 'Desconocido'),
  ('Chocolate semiamargo', false, false, 'Desconocido'),
  ('Coco rallado', false, false, 'Desconocido'),
  ('Crema de leche', true, false, 'Desconocido'),
  ('Dátiles sin carozo', false, false, 'Sin gluten verificado'),
  ('Dulce de batata en cubitos', false, false, 'Desconocido'),
  ('Dulce de leche', true, false, 'Desconocido'),
  ('Dulce de leche repostero', true, false, 'Desconocido'),
  ('Esencia de vainilla', false, false, 'Desconocido'),
  ('Frutillas', false, false, 'Sin gluten verificado'),
  ('Frutos secos / nueces picadas', false, false, 'Desconocido'),
  ('Galletitas de chocolate', false, false, 'Contiene'),
  ('Galletitas de chocolate rellenas', false, false, 'Contiene'),
  ('Galletitas de coco', false, false, 'Contiene'),
  ('Galletitas de frutos rojos', false, false, 'Contiene'),
  ('Galletitas de vainilla', false, false, 'Contiene'),
  ('Galletitas María', false, false, 'Contiene'),
  ('Galletitas trituradas', false, false, 'Contiene'),
  ('Garrapiñadas', false, false, 'Desconocido'),
  ('Granola', false, false, 'Contiene'),
  ('Harina', false, false, 'Contiene'),
  ('Harina 0000', false, false, 'Contiene'),
  ('Harina leudante', false, false, 'Contiene'),
  ('Helado de crema americana', true, false, 'Desconocido'),
  ('Huevo', true, false, 'Sin gluten verificado'),
  ('Jugo de naranja (u oporto)', false, false, 'Desconocido'),
  ('Leche', true, false, 'Desconocido'),
  ('Leche chocolatada', true, false, 'Desconocido'),
  ('Leche condensada', true, false, 'Desconocido'),
  ('Lima o limón', false, false, 'Sin gluten verificado'),
  ('Limón', false, false, 'Sin gluten verificado'),
  ('Maicena (almidón de maíz)', false, false, 'Desconocido'),
  ('Manteca', true, false, 'Desconocido'),
  ('Manteca (extra para ganache)', true, false, 'Desconocido'),
  ('Manzana', false, false, 'Sin gluten verificado'),
  ('Merenguitos', true, false, 'Desconocido'),
  ('Mermelada de frutos rojos', false, false, 'Desconocido'),
  ('Nueces', false, false, 'Desconocido'),
  ('Nueces picadas', false, false, 'Desconocido'),
  ('Pionono', true, false, 'Contiene'),
  ('Queso crema', true, false, 'Desconocido'),
  ('Queso mascarpone', true, false, 'Desconocido'),
  ('Ricota', true, false, 'Desconocido'),
  ('Sal', false, false, 'Desconocido'),
  ('Semillas (girasol, sésamo, chía)', false, false, 'Desconocido'),
  ('Vainillas', true, false, 'Contiene'),
  ('Yema de huevo', true, false, 'Sin gluten verificado')
on conflict (nombre) do nothing;

-- ------------------------------------------------------------------------------
-- 4. Ingredientes por receta (IDs 1 a 17)
-- ------------------------------------------------------------------------------
insert into receta_ingredientes (id_receta, id_ingrediente, cantidad, id_unidad)
select v.id_receta, i.id_ingrediente, v.cantidad, u.id_unidad
from (values
  -- 1. Panqueques
  (1, 'Huevo', 2.00, 'u'),
  (1, 'Leche', 250.00, 'ml'),
  (1, 'Harina 0000', 125.00, 'g'),
  (1, 'Manteca', 1.00, 'c/n'),
  (1, 'Sal', 1.00, 'pizca'),
  (1, 'Dulce de leche repostero', 1.00, 'c/n'),
  (1, 'Azúcar impalpable', 1.00, 'c/n'),
  (1, 'Chocolate rallado', 1.00, 'c/n'),

  -- 2. Postre en copa (3 versiones)
  (2, 'Queso crema', 500.00, 'g'),
  (2, 'Azúcar impalpable', 200.00, 'g'),
  (2, 'Crema de leche', 700.00, 'g'),
  (2, 'Galletitas de frutos rojos', 1.00, 'c/n'),
  (2, 'Frutillas', 1.00, 'c/n'),
  (2, 'Mermelada de frutos rojos', 1.00, 'c/n'),
  (2, 'Dulce de leche', 1.00, 'c/n'),
  (2, 'Budín de vainilla', 1.00, 'c/n'),
  (2, 'Nueces', 1.00, 'c/n'),
  (2, 'Merenguitos', 1.00, 'c/n'),
  (2, 'Cacao en polvo', 1.00, 'c/n'),
  (2, 'Chips de chocolate', 1.00, 'c/n'),
  (2, 'Budín con chips de chocolate', 1.00, 'c/n'),
  (2, 'Garrapiñadas', 1.00, 'c/n'),

  -- 3. Tiramisú
  (3, 'Crema de leche', 200.00, 'g'),
  (3, 'Café', 1.00, 'taza'),
  (3, 'Azúcar', 5.00, 'cda'),
  (3, 'Yema de huevo', 4.00, 'u'),
  (3, 'Agua', 2.00, 'cda'),
  (3, 'Queso mascarpone', 300.00, 'g'),
  (3, 'Vainillas', 1.00, 'c/n'),
  (3, 'Cacao amargo en polvo', 1.00, 'c/n'),

  -- 4. Torta de manzana invertida en sartén
  (4, 'Manteca', 150.00, 'g'),
  (4, 'Azúcar', 1.00, 'taza'),
  (4, 'Canela', 2.00, 'cdita'),
  (4, 'Manzana', 3.00, 'u'),
  (4, 'Nueces', 1.00, 'puñado'),
  (4, 'Harina leudante', 1.00, 'taza'),
  (4, 'Huevo', 1.00, 'u'),
  (4, 'Leche', 0.33, 'taza'),
  (4, 'Agua', 0.33, 'taza'),

  -- 5. Postre Balcarce
  (5, 'Pionono', 1.00, 'u'),
  (5, 'Crema de leche', 500.00, 'ml'),
  (5, 'Azúcar', 100.00, 'g'),
  (5, 'Coco rallado', 1.00, 'cda'),
  (5, 'Nueces', 1.00, 'c/n'),
  (5, 'Merenguitos', 3.00, 'taza'),
  (5, 'Dulce de batata en cubitos', 0.50, 'taza'),
  (5, 'Dulce de leche repostero', 300.00, 'g'),
  (5, 'Azúcar impalpable', 1.00, 'c/n'),
  (5, 'Garrapiñadas', 1.00, 'c/n'),

  -- 6. Torta de chocolate sin horno (mosaico)
  (6, 'Galletitas de coco', 400.00, 'g'),
  (6, 'Almendras', 1.00, 'puñado'),
  (6, 'Cacao amargo en polvo', 40.00, 'g'),
  (6, 'Azúcar', 150.00, 'g'),
  (6, 'Manteca', 100.00, 'g'),
  (6, 'Manteca (extra para ganache)', 1.00, 'cdita'),
  (6, 'Agua', 200.00, 'g'),
  (6, 'Esencia de vainilla', 1.00, 'cdita'),
  (6, 'Crema de leche', 120.00, 'g'),
  (6, 'Chocolate semiamargo', 120.00, 'g'),
  (6, 'Sal', 1.00, 'pizca'),
  (6, 'Coco rallado', 1.00, 'c/n'),

  -- 7. Barrita de cereal
  (7, 'Dátiles sin carozo', 1.00, 'taza'),
  (7, 'Avena', 1.00, 'taza'),
  (7, 'Agua caliente', 1.00, 'chorrito'),
  (7, 'Almendras', 1.00, 'c/n'),
  (7, 'Semillas (girasol, sésamo, chía)', 1.00, 'c/n'),
  (7, 'Granola', 1.00, 'c/n'),
  (7, 'Chips de chocolate', 1.00, 'c/n'),
  (7, 'Coco rallado', 1.00, 'c/n'),
  (7, 'Cacao en polvo', 1.00, 'c/n'),

  -- 8. Brownie casero sin horno
  (8, 'Galletitas trituradas', 1.00, 'taza'),
  (8, 'Nueces picadas', 0.50, 'taza'),
  (8, 'Cacao en polvo', 2.00, 'cda'),
  (8, 'Sal', 0.50, 'cdita'),
  (8, 'Leche condensada', 0.75, 'taza'),
  (8, 'Chocolate derretido', 100.00, 'g'),

  -- 9. 3 Postres en vasitos
  (9, 'Galletitas de vainilla', 1.00, 'c/n'),
  (9, 'Leche condensada', 1.00, 'c/n'),
  (9, 'Lima o limón', 1.00, 'c/n'),
  (9, 'Crema de leche', 1.00, 'c/n'),
  (9, 'Azúcar impalpable', 3.00, 'cda'),
  (9, 'Merenguitos', 1.00, 'c/n'),
  (9, 'Frutillas', 1.00, 'c/n'),
  (9, 'Arándanos', 1.00, 'c/n'),
  (9, 'Mermelada de frutos rojos', 1.00, 'c/n'),
  (9, 'Vainillas', 1.00, 'c/n'),
  (9, 'Café', 1.00, 'c/n'),
  (9, 'Queso mascarpone', 1.00, 'c/n'),
  (9, 'Esencia de vainilla', 1.00, 'c/n'),
  (9, 'Cacao amargo en polvo', 1.00, 'c/n'),

  -- 10. Cheesecake sin horno
  (10, 'Galletitas de chocolate rellenas', 2.00, 'paq.'),
  (10, 'Manteca', 2.00, 'cda'),
  (10, 'Crema de leche', 1.00, 'c/n'),
  (10, 'Queso crema', 1.00, 'c/n'),
  (10, 'Azúcar impalpable', 1.00, 'c/n'),
  (10, 'Esencia de vainilla', 1.00, 'c/n'),
  (10, 'Frutillas', 1.00, 'c/n'),

  -- 11. 2 Postres sin horno en vaso
  (11, 'Crema de leche', 400.00, 'g'),
  (11, 'Azúcar', 9.00, 'cda'),
  (11, 'Galletitas de vainilla', 1.00, 'c/n'),
  (11, 'Banana', 1.00, 'u'),
  (11, 'Manteca', 50.00, 'g'),
  (11, 'Dulce de leche', 1.00, 'c/n'),
  (11, 'Chocolate rallado', 1.00, 'c/n'),
  (11, 'Yema de huevo', 4.00, 'u'),
  (11, 'Jugo de naranja (u oporto)', 4.00, 'cda'),
  (11, 'Helado de crema americana', 1.00, 'c/n'),
  (11, 'Nueces', 1.00, 'c/n'),

  -- 12. Postre de vainilla
  (12, 'Leche', 500.00, 'ml'),
  (12, 'Maicena (almidón de maíz)', 2.00, 'cda'),
  (12, 'Azúcar', 2.00, 'cda'),
  (12, 'Dulce de leche', 2.00, 'cda'),
  (12, 'Esencia de vainilla', 1.00, 'c/n'),

  -- 13. Pionono dulce mágico
  (13, 'Vainillas', 2.00, 'paq.'),
  (13, 'Dulce de leche repostero', 1.00, 'pote'),
  (13, 'Queso crema', 1.00, 'pote'),
  (13, 'Banana', 2.00, 'u'),
  (13, 'Azúcar', 1.00, 'c/n'),
  (13, 'Leche', 1.00, 'c/n'),

  -- 14. Postre de limón sin horno (Lemon Posset)
  (14, 'Crema de leche', 500.00, 'ml'),
  (14, 'Azúcar', 150.00, 'g'),
  (14, 'Limón', 2.00, 'u'),

  -- 15. Panqueque alemán (Dutch Baby)
  (15, 'Huevo', 3.00, 'u'),
  (15, 'Harina', 0.50, 'taza'),
  (15, 'Leche', 1.00, 'taza'),
  (15, 'Manteca', 1.00, 'cda'),
  (15, 'Azúcar', 1.00, 'cda'),
  (15, 'Limón', 1.00, 'u'),
  (15, 'Esencia de vainilla', 1.00, 'cdita'),
  (15, 'Sal', 1.00, 'pizca'),

  -- 16. Cheesecake de chocolate fácil
  (16, 'Chocolate semiamargo', 300.00, 'g'),
  (16, 'Azúcar', 200.00, 'g'),
  (16, 'Crema de leche', 200.00, 'g'),
  (16, 'Ricota', 800.00, 'g'),
  (16, 'Galletitas de chocolate', 1.00, 'c/n'),

  -- 17. Alfajores caseros en 10 minutos
  (17, 'Galletitas María', 8.00, 'u'),
  (17, 'Dulce de leche repostero', 4.00, 'cda'),
  (17, 'Leche chocolatada', 0.50, 'vaso'),
  (17, 'Chocolate cobertura', 1.00, 'c/n'),
  (17, 'Frutos secos / nueces picadas', 1.00, 'c/n')
) as v(id_receta, nombre, cantidad, abreviatura)
join ingredientes i on i.nombre = v.nombre
join unidades u on u.abreviatura = v.abreviatura
on conflict (id_receta, id_ingrediente) do update
set cantidad = excluded.cantidad,
    id_unidad = excluded.id_unidad;

commit;
