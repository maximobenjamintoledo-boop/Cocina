-- ==============================================================================
-- Cocina para Todos: ingredientes de las 10 primeras recetas de Vida Vegana (IDs 400 a 409).
-- Actualiza títulos descriptivos, agrega unidades faltantes, inserta ingredientes
-- en el catálogo único y los asocia en receta_ingredientes.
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
  ('Chorrito', 'chorrito', 'Volumen'),
  ('Pizca', 'pizca', 'Masa'),
  ('Paquete', 'paq.', 'Masa'),
  ('Cantidad necesaria', 'c/n', 'Masa'),
  ('Bloque', 'bloque', 'Masa'),
  ('Manojo', 'manojo', 'Masa'),
  ('Medida', 'medida', 'Masa'),
  ('Cuadrito', 'cuadrito', 'Masa')
on conflict do nothing;

-- ------------------------------------------------------------------------------
-- 2. Títulos y descripciones de las recetas de Vida Vegana (IDs 400 a 409)
-- ------------------------------------------------------------------------------
update recetas set
  nombre = 'Comidas ultra fáciles para el día a día',
  descripcion = 'Avena cocida con manzana, calabacitas rellenas de tofu, pudín de chocolate y pasta con lentejas a la boloñesa'
where id_receta = 400;

update recetas set
  nombre = 'Seitán relleno para Navidad',
  descripcion = 'Relleno navideño, masa de seitán con tofu silken y base de horneado con gravy'
where id_receta = 401;

update recetas set
  nombre = 'Pan de lentejas de 4 ingredientes',
  descripcion = 'Pan sin amasado con lentejas remojadas (semillas o almendra opcionales para decorar)'
where id_receta = 402;

update recetas set
  nombre = 'Menú semanal vegano',
  descripcion = 'Garbanzos base, pasta cremosa con brócoli, hummus, ensalada rápida de garbanzos y snack'
where id_receta = 403;

update recetas set
  nombre = 'Comida para la semana #2',
  descripcion = 'Bases cocidas (frijoles, arroz integral, papas, camotes) y combinaciones dulces y saladas de la semana'
where id_receta = 404;

update recetas set
  nombre = 'Cenas para cuando llegas cansada del trabajo',
  descripcion = 'Tacos de alambre, pasta proteinosa, ensalada tipo rusa y tofu revuelto con fideos'
where id_receta = 405;

update recetas set
  nombre = 'Comidas fáciles con mucha proteína en menos de 30 min',
  descripcion = 'Soya marinada, alubias base, ensalada César, quesadillas crujientes, alubias al chipotle y tostadas de garbanzo'
where id_receta = 406;

update recetas set
  nombre = 'Antojitos veganos saludables',
  descripcion = 'Taquitos dorados, tlacoyos sabrosos y nachos machos con queso de papa'
where id_receta = 407;

update recetas set
  nombre = 'Hamburguesa vegana fácil',
  descripcion = 'Medallón de camote y frijoles peruanos, camotes horneados y armado completo'
where id_receta = 408;

update recetas set
  nombre = '3 barras de proteína caseras',
  descripcion = 'Barras de galleta con chispas, barras de brownie/chocolate y barras de limón y coco'
where id_receta = 409;

-- ------------------------------------------------------------------------------
-- 3. Catálogo de ingredientes (origen_animal = false, contiene_carne_pescado = false)
-- ------------------------------------------------------------------------------
insert into ingredientes (nombre, origen_animal, contiene_carne_pescado, estado_gluten) values
  ('Aceite', false, false, 'Desconocido'),
  ('Aceite de ajonjolí', false, false, 'Desconocido'),
  ('Aceite de oliva', false, false, 'Sin gluten verificado'),
  ('Aceite vegetal', false, false, 'Desconocido'),
  ('Aguacate', false, false, 'Sin gluten verificado'),
  ('Agua', false, false, 'Sin gluten verificado'),
  ('Agua tibia', false, false, 'Sin gluten verificado'),
  ('Ajo', false, false, 'Sin gluten verificado'),
  ('Ajo en polvo', false, false, 'Desconocido'),
  ('Ajo picado', false, false, 'Sin gluten verificado'),
  ('Alcaparras machacadas', false, false, 'Desconocido'),
  ('Alfalfa', false, false, 'Sin gluten verificado'),
  ('Alubias cocidas', false, false, 'Sin gluten verificado'),
  ('Alubias remojadas', false, false, 'Sin gluten verificado'),
  ('Apio picado', false, false, 'Sin gluten verificado'),
  ('Arroz integral', false, false, 'Sin gluten verificado'),
  ('Avena', false, false, 'Contiene'),
  ('Avena molida', false, false, 'Contiene'),
  ('Brócoli', false, false, 'Sin gluten verificado'),
  ('Cacahuates', false, false, 'Desconocido'),
  ('Calabacitas', false, false, 'Sin gluten verificado'),
  ('Caldo de cocción', false, false, 'Sin gluten verificado'),
  ('Caldo de vegetales sin sodio', false, false, 'Desconocido'),
  ('Camote', false, false, 'Sin gluten verificado'),
  ('Canela', false, false, 'Desconocido'),
  ('Cebolla', false, false, 'Sin gluten verificado'),
  ('Cebolla en polvo', false, false, 'Desconocido'),
  ('Cebolla picada', false, false, 'Sin gluten verificado'),
  ('Chiles chipotle en adobo', false, false, 'Desconocido'),
  ('Chocolate vegano', false, false, 'Desconocido'),
  ('Chorizo de soya', false, false, 'Desconocido'),
  ('Cilantro', false, false, 'Sin gluten verificado'),
  ('Cocoa en polvo', false, false, 'Desconocido'),
  ('Comino', false, false, 'Desconocido'),
  ('Crema de almendra o cacahuate', false, false, 'Desconocido'),
  ('Crema de cacahuate', false, false, 'Desconocido'),
  ('Crema de nuez de la India', false, false, 'Desconocido'),
  ('Crema vegana', false, false, 'Desconocido'),
  ('Cúrcuma', false, false, 'Desconocido'),
  ('Dátiles', false, false, 'Sin gluten verificado'),
  ('Dátiles sin hueso', false, false, 'Sin gluten verificado'),
  ('Diente de ajo', false, false, 'Sin gluten verificado'),
  ('Edamames congelados', false, false, 'Sin gluten verificado'),
  ('Espinacas', false, false, 'Sin gluten verificado'),
  ('Extracto de vainilla', false, false, 'Desconocido'),
  ('Fécula de maíz', false, false, 'Desconocido'),
  ('Fideos vermicelli', false, false, 'Desconocido'),
  ('Frijoles', false, false, 'Sin gluten verificado'),
  ('Frijoles negros', false, false, 'Sin gluten verificado'),
  ('Frijoles peruanos cocidos', false, false, 'Sin gluten verificado'),
  ('Frijoles refritos', false, false, 'Desconocido'),
  ('Fruto del monje (o estevia)', false, false, 'Desconocido'),
  ('Frutos secos / deshidratados', false, false, 'Desconocido'),
  ('Garbanzos cocidos', false, false, 'Desconocido'),
  ('Garbanzos remojados', false, false, 'Sin gluten verificado'),
  ('Granola', false, false, 'Contiene'),
  ('Harina de almendra', false, false, 'Desconocido'),
  ('Harina de coco', false, false, 'Desconocido'),
  ('Harina de gluten', false, false, 'Contiene'),
  ('Hierbas italianas', false, false, 'Desconocido'),
  ('Higos', false, false, 'Sin gluten verificado'),
  ('Jícama rallada', false, false, 'Sin gluten verificado'),
  ('Jitomate', false, false, 'Sin gluten verificado'),
  ('Jitomates cherry', false, false, 'Sin gluten verificado'),
  ('Jugo de limón', false, false, 'Sin gluten verificado'),
  ('Leche de soya', false, false, 'Desconocido'),
  ('Leche vegetal', false, false, 'Desconocido'),
  ('Lechuga', false, false, 'Sin gluten verificado'),
  ('Lentejas', false, false, 'Sin gluten verificado'),
  ('Levadura nutricional', false, false, 'Desconocido'),
  ('Levadura seca', false, false, 'Desconocido'),
  ('Licuado de zanahoria', false, false, 'Sin gluten verificado'),
  ('Limón', false, false, 'Sin gluten verificado'),
  ('Mantequilla vegetal', false, false, 'Desconocido'),
  ('Manzana', false, false, 'Sin gluten verificado'),
  ('Mezcla campesina congelada', false, false, 'Desconocido'),
  ('Miel de agave', false, false, 'Desconocido'),
  ('Mostaza', false, false, 'Desconocido'),
  ('Mousse de Reese''s vegano', false, false, 'Desconocido'),
  ('Nuez de la India cruda', false, false, 'Desconocido'),
  ('Orégano', false, false, 'Desconocido'),
  ('Pan de hamburguesa', false, false, 'Contiene'),
  ('Pan de masa madre con pasas y nuez', false, false, 'Contiene'),
  ('Pan tostado', false, false, 'Contiene'),
  ('Papa', false, false, 'Sin gluten verificado'),
  ('Papas cocidas', false, false, 'Sin gluten verificado'),
  ('Paprika', false, false, 'Desconocido'),
  ('Pasitas', false, false, 'Sin gluten verificado'),
  ('Pasta (de quinoa, maíz y arroz)', false, false, 'Desconocido'),
  ('Pasta de curry rojo', false, false, 'Desconocido'),
  ('Pasta de legumbres', false, false, 'Desconocido'),
  ('Pasta miso', false, false, 'Desconocido'),
  ('Pasta sin gluten', false, false, 'Desconocido'),
  ('Pepinillos en vinagre', false, false, 'Desconocido'),
  ('Pepino', false, false, 'Sin gluten verificado'),
  ('Perejil', false, false, 'Sin gluten verificado'),
  ('Pico de gallo', false, false, 'Sin gluten verificado'),
  ('Pimienta', false, false, 'Desconocido'),
  ('Pimienta negra', false, false, 'Desconocido'),
  ('Pimientos (verde, rojo y amarillo)', false, false, 'Sin gluten verificado'),
  ('Plátano', false, false, 'Sin gluten verificado'),
  ('Proteína de chícharo', false, false, 'Desconocido'),
  ('Proteína en polvo', false, false, 'Desconocido'),
  ('Queso de papa', false, false, 'Desconocido'),
  ('Queso vegano', false, false, 'Desconocido'),
  ('Ralladura de limón', false, false, 'Sin gluten verificado'),
  ('Romero', false, false, 'Desconocido'),
  ('Sal', false, false, 'Desconocido'),
  ('Sal de grano', false, false, 'Desconocido'),
  ('Sal de mar', false, false, 'Desconocido'),
  ('Salchichas veganas', false, false, 'Contiene'),
  ('Salsa barbecue', false, false, 'Desconocido'),
  ('Salsa de soya', false, false, 'Desconocido'),
  ('Salsa picante', false, false, 'Desconocido'),
  ('Salsa picante / catsup', false, false, 'Desconocido'),
  ('Semillas de ajonjolí', false, false, 'Desconocido'),
  ('Semillas de ajonjolí o almendra molida', false, false, 'Desconocido'),
  ('Soya texturizada', false, false, 'Desconocido'),
  ('Tahini', false, false, 'Desconocido'),
  ('Tlacoyos de maíz azul', false, false, 'Desconocido'),
  ('Tofu a las hierbas', false, false, 'Desconocido'),
  ('Tofu firme', false, false, 'Desconocido'),
  ('Tofu silken', false, false, 'Desconocido'),
  ('Tomillo', false, false, 'Desconocido'),
  ('Tortillas', false, false, 'Desconocido'),
  ('Tortillas de maíz', false, false, 'Desconocido'),
  ('Tostadas', false, false, 'Desconocido'),
  ('Vainilla', false, false, 'Desconocido'),
  ('Vinagre de arroz (o manzana)', false, false, 'Desconocido'),
  ('Vinagre de manzana', false, false, 'Desconocido'),
  ('Zanahoria', false, false, 'Sin gluten verificado'),
  ('Zanahoria rallada', false, false, 'Sin gluten verificado')
on conflict (nombre) do nothing;

-- ------------------------------------------------------------------------------
-- 4. Ingredientes por receta (IDs 400 a 409)
-- ------------------------------------------------------------------------------
insert into receta_ingredientes (id_receta, id_ingrediente, cantidad, id_unidad)
select v.id_receta, i.id_ingrediente, v.cantidad, u.id_unidad
from (values
  -- 400. Comidas ultra fáciles para el día a día
  (400, 'Avena', 1.00, 'c/n'),
  (400, 'Agua', 1.00, 'c/n'),
  (400, 'Manzana', 1.00, 'c/n'),
  (400, 'Pasitas', 1.00, 'c/n'),
  (400, 'Leche de soya', 1.00, 'c/n'),
  (400, 'Crema de cacahuate', 1.00, 'c/n'),
  (400, 'Canela', 1.00, 'c/n'),
  (400, 'Calabacitas', 1.00, 'c/n'),
  (400, 'Tofu firme', 1.00, 'c/n'),
  (400, 'Jitomate', 1.00, 'c/n'),
  (400, 'Cebolla', 1.00, 'c/n'),
  (400, 'Ajo en polvo', 1.00, 'c/n'),
  (400, 'Sal', 1.00, 'c/n'),
  (400, 'Pimienta', 1.00, 'c/n'),
  (400, 'Aguacate', 1.00, 'c/n'),
  (400, 'Frijoles', 1.00, 'c/n'),
  (400, 'Tostadas', 1.00, 'c/n'),
  (400, 'Tofu silken', 2.00, 'paq.'),
  (400, 'Cocoa en polvo', 0.25, 'taza'),
  (400, 'Crema de almendra o cacahuate', 0.25, 'taza'),
  (400, 'Miel de agave', 0.25, 'taza'),
  (400, 'Leche vegetal', 0.25, 'taza'),
  (400, 'Granola', 1.00, 'c/n'),
  (400, 'Lentejas', 1.00, 'c/n'),
  (400, 'Chorizo de soya', 1.00, 'c/n'),
  (400, 'Cilantro', 1.00, 'c/n'),
  (400, 'Ajo picado', 1.00, 'c/n'),
  (400, 'Zanahoria', 1.00, 'c/n'),
  (400, 'Orégano', 1.00, 'c/n'),
  (400, 'Sal de mar', 1.00, 'c/n'),
  (400, 'Espinacas', 1.00, 'c/n'),
  (400, 'Pasta (de quinoa, maíz y arroz)', 1.00, 'c/n'),
  (400, 'Aceite de oliva', 1.00, 'c/n'),
  (400, 'Levadura nutricional', 1.00, 'c/n'),

  -- 401. Seitán relleno para Navidad
  (401, 'Salchichas veganas', 1.00, 'c/n'),
  (401, 'Cebolla', 1.00, 'c/n'),
  (401, 'Ajo picado', 1.00, 'c/n'),
  (401, 'Zanahoria', 1.00, 'c/n'),
  (401, 'Apio picado', 1.00, 'c/n'),
  (401, 'Perejil', 1.00, 'c/n'),
  (401, 'Pan de masa madre con pasas y nuez', 3.00, 'taza'),
  (401, 'Frutos secos / deshidratados', 1.00, 'c/n'),
  (401, 'Caldo de vegetales sin sodio', 2.00, 'taza'),
  (401, 'Sal', 1.00, 'c/n'),
  (401, 'Pimienta negra', 1.00, 'c/n'),
  (401, 'Harina de gluten', 350.00, 'g'),
  (401, 'Tofu silken', 1.00, 'bloque'),
  (401, 'Tahini', 0.25, 'taza'),
  (401, 'Pasta miso', 2.00, 'cdita'),
  (401, 'Vinagre de arroz (o manzana)', 1.00, 'cdita'),
  (401, 'Sal de grano', 1.00, 'cdita'),
  (401, 'Ajo en polvo', 1.00, 'cdita'),
  (401, 'Cebolla en polvo', 1.00, 'cdita'),
  (401, 'Diente de ajo', 1.00, 'u'),
  (401, 'Papa', 1.00, 'c/n'),
  (401, 'Romero', 1.00, 'c/n'),
  (401, 'Tomillo', 1.00, 'c/n'),
  (401, 'Pimienta', 1.00, 'c/n'),
  (401, 'Agua', 1.00, 'c/n'),
  (401, 'Aceite vegetal', 1.00, 'c/n'),
  (401, 'Mantequilla vegetal', 1.00, 'c/n'),
  (401, 'Fécula de maíz', 1.00, 'cdita'),

  -- 402. Pan de lentejas de 4 ingredientes
  (402, 'Lentejas', 400.00, 'g'),
  (402, 'Agua tibia', 0.50, 'taza'),
  (402, 'Aceite de oliva', 0.25, 'taza'),
  (402, 'Sal de mar', 1.00, 'cdita'),
  (402, 'Levadura seca', 1.00, 'cdita'),
  (402, 'Semillas de ajonjolí o almendra molida', 1.00, 'c/n'),

  -- 403. Menú semanal vegano
  (403, 'Garbanzos remojados', 1.00, 'c/n'),
  (403, 'Ajo picado', 1.00, 'c/n'),
  (403, 'Sal', 1.00, 'c/n'),
  (403, 'Pimienta', 1.00, 'c/n'),
  (403, 'Pasta sin gluten', 1.00, 'c/n'),
  (403, 'Brócoli', 1.00, 'c/n'),
  (403, 'Cebolla', 1.00, 'c/n'),
  (403, 'Ajo', 1.00, 'c/n'),
  (403, 'Tofu silken', 1.00, 'bloque'),
  (403, 'Jugo de limón', 1.00, 'c/n'),
  (403, 'Ajo en polvo', 1.00, 'c/n'),
  (403, 'Cebolla en polvo', 1.00, 'c/n'),
  (403, 'Perejil', 1.00, 'manojo'),
  (403, 'Aceite de oliva', 1.00, 'c/n'),
  (403, 'Tofu a las hierbas', 1.00, 'c/n'),
  (403, 'Garbanzos cocidos', 3.00, 'taza'),
  (403, 'Caldo de cocción', 0.50, 'taza'),
  (403, 'Diente de ajo', 1.00, 'u'),
  (403, 'Tahini', 0.25, 'taza'),
  (403, 'Paprika', 1.00, 'c/n'),
  (403, 'Jitomates cherry', 1.00, 'c/n'),
  (403, 'Mousse de Reese''s vegano', 1.00, 'c/n'),
  (403, 'Cocoa en polvo', 1.00, 'c/n'),
  (403, 'Licuado de zanahoria', 1.00, 'c/n'),

  -- 404. Comida para la semana #2
  (404, 'Frijoles', 2.00, 'taza'),
  (404, 'Cebolla', 1.00, 'c/n'),
  (404, 'Sal', 1.00, 'c/n'),
  (404, 'Arroz integral', 1.00, 'taza'),
  (404, 'Papas cocidas', 3.00, 'u'),
  (404, 'Camote', 1.00, 'c/n'),
  (404, 'Calabacitas', 1.00, 'c/n'),
  (404, 'Aguacate', 1.00, 'c/n'),
  (404, 'Jitomate', 1.00, 'c/n'),
  (404, 'Avena', 1.00, 'c/n'),
  (404, 'Manzana', 1.00, 'c/n'),
  (404, 'Plátano', 1.00, 'c/n'),
  (404, 'Dátiles', 1.00, 'c/n'),
  (404, 'Higos', 1.00, 'c/n'),
  (404, 'Vainilla', 1.00, 'c/n'),
  (404, 'Leche de soya', 1.00, 'c/n'),
  (404, 'Espinacas', 1.00, 'c/n'),
  (404, 'Tortillas', 1.00, 'c/n'),
  (404, 'Pimienta', 1.00, 'c/n'),

  -- 405. Cenas para cuando llegas cansada del trabajo
  (405, 'Soya texturizada', 1.00, 'c/n'),
  (405, 'Salchichas veganas', 4.00, 'u'),
  (405, 'Cebolla', 1.50, 'u'),
  (405, 'Pimientos (verde, rojo y amarillo)', 3.00, 'u'),
  (405, 'Aceite', 1.00, 'c/n'),
  (405, 'Salsa de soya', 1.00, 'c/n'),
  (405, 'Ajo en polvo', 1.00, 'c/n'),
  (405, 'Salsa barbecue', 1.00, 'c/n'),
  (405, 'Queso vegano', 1.00, 'c/n'),
  (405, 'Agua', 0.33, 'taza'),
  (405, 'Tortillas', 1.00, 'c/n'),
  (405, 'Pasta de legumbres', 1.00, 'c/n'),
  (405, 'Aceite de oliva', 1.00, 'c/n'),
  (405, 'Edamames congelados', 0.50, 'paq.'),
  (405, 'Espinacas', 1.00, 'c/n'),
  (405, 'Levadura nutricional', 1.00, 'c/n'),
  (405, 'Sal', 1.00, 'c/n'),
  (405, 'Pimienta', 1.00, 'c/n'),
  (405, 'Tahini', 0.33, 'taza'),
  (405, 'Limón', 1.00, 'u'),
  (405, 'Miel de agave', 1.00, 'cdita'),
  (405, 'Mostaza', 0.50, 'cdita'),
  (405, 'Mezcla campesina congelada', 340.00, 'g'),
  (405, 'Garbanzos cocidos', 1.00, 'c/n'),
  (405, 'Tostadas', 1.00, 'c/n'),
  (405, 'Tofu firme', 1.00, 'c/n'),
  (405, 'Cúrcuma', 1.00, 'c/n'),
  (405, 'Cebolla en polvo', 1.00, 'c/n'),
  (405, 'Fideos vermicelli', 170.00, 'g'),
  (405, 'Pasta de curry rojo', 1.00, 'c/n'),
  (405, 'Aceite de ajonjolí', 1.00, 'c/n'),
  (405, 'Semillas de ajonjolí', 1.00, 'c/n'),

  -- 406. Comidas fáciles con mucha proteína en menos de 30 min
  (406, 'Soya texturizada', 4.00, 'taza'),
  (406, 'Salsa de soya', 1.00, 'c/n'),
  (406, 'Ajo en polvo', 1.00, 'cdita'),
  (406, 'Salsa barbecue', 1.00, 'c/n'),
  (406, 'Alubias remojadas', 1.00, 'c/n'),
  (406, 'Agua', 0.50, 'taza'),
  (406, 'Ajo picado', 4.00, 'cdita'),
  (406, 'Sal', 1.00, 'c/n'),
  (406, 'Pimienta', 1.00, 'c/n'),
  (406, 'Tahini', 0.33, 'taza'),
  (406, 'Levadura nutricional', 0.75, 'taza'),
  (406, 'Alcaparras machacadas', 1.00, 'cdita'),
  (406, 'Limón', 3.00, 'u'),
  (406, 'Mostaza', 1.00, 'cdita'),
  (406, 'Lechuga', 3.00, 'taza'),
  (406, 'Pepino', 0.50, 'u'),
  (406, 'Pan tostado', 1.00, 'c/n'),
  (406, 'Aceite de oliva', 1.00, 'c/n'),
  (406, 'Nuez de la India cruda', 1.50, 'taza'),
  (406, 'Sal de mar', 0.50, 'cdita'),
  (406, 'Pimienta negra', 1.00, 'c/n'),
  (406, 'Cebolla en polvo', 1.00, 'cdita'),
  (406, 'Vinagre de manzana', 1.00, 'chorrito'),
  (406, 'Tortillas', 3.00, 'u'),
  (406, 'Frijoles refritos', 1.00, 'c/n'),
  (406, 'Queso vegano', 1.00, 'c/n'),
  (406, 'Aceite', 1.00, 'c/n'),
  (406, 'Cebolla', 0.50, 'u'),
  (406, 'Jitomate', 3.00, 'u'),
  (406, 'Jitomates cherry', 1.50, 'taza'),
  (406, 'Alubias cocidas', 4.00, 'taza'),
  (406, 'Caldo de cocción', 0.75, 'taza'),
  (406, 'Leche de soya', 1.00, 'taza'),
  (406, 'Chiles chipotle en adobo', 1.00, 'c/n'),
  (406, 'Espinacas', 1.00, 'c/n'),
  (406, 'Garbanzos cocidos', 3.00, 'taza'),
  (406, 'Aguacate', 0.50, 'u'),
  (406, 'Crema de nuez de la India', 2.00, 'cda'),
  (406, 'Pepinillos en vinagre', 1.00, 'c/n'),
  (406, 'Alfalfa', 1.00, 'c/n'),

  -- 407. Antojitos veganos saludables
  (407, 'Tortillas de maíz', 1.00, 'c/n'),
  (407, 'Espinacas', 1.00, 'c/n'),
  (407, 'Jícama rallada', 1.00, 'c/n'),
  (407, 'Zanahoria rallada', 1.00, 'c/n'),
  (407, 'Lechuga', 1.00, 'c/n'),
  (407, 'Pico de gallo', 1.00, 'c/n'),
  (407, 'Aguacate', 1.00, 'c/n'),
  (407, 'Crema vegana', 1.00, 'c/n'),
  (407, 'Tlacoyos de maíz azul', 1.00, 'c/n'),
  (407, 'Cebolla', 1.00, 'c/n'),
  (407, 'Ajo', 1.00, 'c/n'),
  (407, 'Jitomate', 1.00, 'c/n'),
  (407, 'Tofu firme', 1.00, 'c/n'),
  (407, 'Comino', 1.00, 'c/n'),
  (407, 'Sal', 1.00, 'c/n'),
  (407, 'Frijoles refritos', 1.00, 'c/n'),
  (407, 'Cilantro', 1.00, 'c/n'),
  (407, 'Queso de papa', 1.00, 'c/n'),
  (407, 'Papas cocidas', 1.00, 'c/n'),
  (407, 'Cacahuates', 1.00, 'c/n'),
  (407, 'Levadura nutricional', 1.00, 'c/n'),
  (407, 'Agua', 1.00, 'c/n'),
  (407, 'Limón', 1.00, 'c/n'),
  (407, 'Frijoles negros', 1.00, 'c/n'),
  (407, 'Salsa picante', 1.00, 'c/n'),

  -- 408. Hamburguesa vegana fácil
  (408, 'Camote', 2.00, 'u'),
  (408, 'Diente de ajo', 1.00, 'u'),
  (408, 'Frijoles peruanos cocidos', 1.00, 'taza'),
  (408, 'Cebolla picada', 1.00, 'c/n'),
  (408, 'Hierbas italianas', 1.00, 'c/n'),
  (408, 'Sal', 1.00, 'c/n'),
  (408, 'Pimienta', 1.00, 'c/n'),
  (408, 'Avena molida', 0.75, 'taza'),
  (408, 'Pan de hamburguesa', 1.00, 'c/n'),
  (408, 'Espinacas', 1.00, 'c/n'),
  (408, 'Mostaza', 1.00, 'c/n'),
  (408, 'Pico de gallo', 1.00, 'c/n'),
  (408, 'Aguacate', 1.00, 'c/n'),
  (408, 'Salsa picante / catsup', 1.00, 'c/n'),

  -- 409. 3 barras de proteína caseras
  (409, 'Garbanzos cocidos', 3.00, 'taza'),
  (409, 'Harina de almendra', 0.50, 'taza'),
  (409, 'Crema de cacahuate', 0.50, 'taza'),
  (409, 'Extracto de vainilla', 1.00, 'cdita'),
  (409, 'Fruto del monje (o estevia)', 1.00, 'c/n'),
  (409, 'Sal', 2.00, 'pizca'),
  (409, 'Proteína de chícharo', 4.00, 'medida'),
  (409, 'Chocolate vegano', 4.00, 'cuadrito'),
  (409, 'Cocoa en polvo', 0.25, 'taza'),
  (409, 'Miel de agave', 1.00, 'c/n'),
  (409, 'Leche de soya', 2.00, 'cda'),
  (409, 'Dátiles sin hueso', 10.00, 'u'),
  (409, 'Tofu silken', 0.50, 'paq.'),
  (409, 'Vainilla', 1.00, 'cdita'),
  (409, 'Ralladura de limón', 1.00, 'cdita'),
  (409, 'Limón', 3.00, 'u'),
  (409, 'Harina de coco', 1.00, 'taza'),
  (409, 'Proteína en polvo', 1.00, 'medida')
) as v(id_receta, nombre, cantidad, abreviatura)
join ingredientes i on i.nombre = v.nombre
join unidades u on u.abreviatura = v.abreviatura
on conflict (id_receta, id_ingrediente) do update
set cantidad = excluded.cantidad,
    id_unidad = excluded.id_unidad;

commit;
