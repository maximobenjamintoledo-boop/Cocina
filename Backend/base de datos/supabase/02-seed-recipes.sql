-- ==============================================================================
-- Cocina para Todos: datos iniciales de recetas para Supabase (PostgreSQL)
-- Generado el 2026-11-13 desde Cocina-para-todos/Cocina/app.js (nombres ya corregidos).
--
-- 199 recetas: 17 postres, 153 celíacas, 20 veganas, 9 vegetarianas.
--   * Conserva los IDs, las URLs de YouTube y los canales del frontend.
--   * Postres -> categoría 'Postres'. Celíaco, Vegana y Vegetariana -> etiquetas.
--     Las veganas también llevan 'Vegetariana' (RN-04).
--   * Etiquetas con validada = FALSE: los ingredientes no están cargados ni verificados (RN-01).
--   * instrucciones queda NULL hasta cargar el paso a paso.
--
-- Seguro de re-ejecutar: ON CONFLICT DO NOTHING (no duplica registros).
-- Ejecutar en: Supabase > SQL Editor, DESPUÉS de 01-schema.sql.
-- ==============================================================================

begin;

-- Catálogos oficiales (domain-and-business-rules.md, sección 3)
insert into categorias (nombre) values ('Postres'), ('Carnes'), ('Pastas'), ('Ensaladas')
on conflict (nombre) do nothing;
insert into etiquetas (nombre) values ('Apto celíacos'), ('Vegetariana'), ('Vegana'), ('Fitness')
on conflict (nombre) do nothing;

-- Recetas
insert into recetas (id_receta, nombre, video_url, canal, publicado) values
  (1, 'Panqueques', 'https://www.youtube.com/watch?v=J45Af6F8l-8', 'Paulina Cocina', true),
  (2, 'Postre en copa', 'https://www.youtube.com/watch?v=BPwXIup_pRo', 'Paulina Cocina', true),
  (3, 'Tiramisú', 'https://www.youtube.com/watch?v=WC6WPofXFNs', 'Paulina Cocina', true),
  (4, 'Torta de manzana', 'https://www.youtube.com/watch?v=g7cVPgseIVI', 'Paulina Cocina', true),
  (5, 'Postre Balcarce', 'https://www.youtube.com/watch?v=rseLyvNPUAA', 'Paulina Cocina', true),
  (6, 'Torta de chocolate', 'https://www.youtube.com/watch?v=tJmODxtj-Sw', 'Paulina Cocina', true),
  (7, 'Barrita de cereal', 'https://www.youtube.com/watch?v=bAxzaHR6CaY', 'Paulina Cocina', true),
  (8, 'Brownie casero', 'https://www.youtube.com/watch?v=HJkHmAfZPKw', 'Paulina Cocina', true),
  (9, 'Receta Nº 9', 'https://www.youtube.com/watch?v=e6rjwAsbyj0', 'Paulina Cocina', true),
  (10, 'Cheesecake', 'https://www.youtube.com/watch?v=Tpx_AyfWwiI', 'Paulina Cocina', true),
  (11, 'Receta Nº 11', 'https://www.youtube.com/watch?v=OVrhs0_UvP4', 'Paulina Cocina', true),
  (12, 'Postre de vainilla', 'https://www.youtube.com/watch?v=DHCcHIK2TpA', 'Paulina Cocina', true),
  (13, 'Pionono dulce mágico', 'https://www.youtube.com/watch?v=daqfmvQ5K0k', 'Paulina Cocina', true),
  (14, 'Postre de limón', 'https://www.youtube.com/watch?v=0AktyBtNIzw', 'Paulina Cocina', true),
  (15, 'Panqueque alemán', 'https://www.youtube.com/watch?v=QG70hbjfuQQ', 'Paulina Cocina', true),
  (16, 'Cheesecake de chocolate', 'https://www.youtube.com/watch?v=XvkIFT2BcX4', 'Paulina Cocina', true),
  (17, 'Alfajores caseros', 'https://www.youtube.com/watch?v=00CzMbUT0Kk', 'Paulina Cocina', true),
  (100, 'Pan casero sin gluten', 'https://www.youtube.com/watch?v=QOsB-Uoppfo', 'Soy Celíaco No Extraterrestre', true),
  (101, 'Pan de pancho sin TACC', 'https://www.youtube.com/watch?v=JRch07K3lV0', 'Soy Celíaco No Extraterrestre', true),
  (102, 'Calzone sin gluten en airfryer', 'https://www.youtube.com/watch?v=3RuyqcVTdy0', 'Soy Celíaco No Extraterrestre', true),
  (103, 'Galletas saladas sin gluten', 'https://www.youtube.com/watch?v=F912KFSqeGA', 'Soy Celíaco No Extraterrestre', true),
  (104, 'Calzone sin gluten al horno', 'https://www.youtube.com/watch?v=ElO7Bz7N7mQ', 'Soy Celíaco No Extraterrestre', true),
  (105, 'Pan sin gluten esponjoso y elástico', 'https://www.youtube.com/watch?v=Z-KMndWYRcU', 'Soy Celíaco No Extraterrestre', true),
  (106, 'Empanada gallega de atún sin gluten', 'https://www.youtube.com/watch?v=wrIuq5jNCSE', 'Soy Celíaco No Extraterrestre', true),
  (107, 'Sánguche de milanesa sin TACC', 'https://www.youtube.com/watch?v=iGbRTkkRios', 'Soy Celíaco No Extraterrestre', true),
  (108, 'Pan lactal sin gluten', 'https://www.youtube.com/watch?v=kshoPUQyvQo', 'Soy Celíaco No Extraterrestre', true),
  (109, 'Pionono sin gluten', 'https://www.youtube.com/watch?v=nahoi0CKdNQ', 'Soy Celíaco No Extraterrestre', true),
  (110, 'Pan de miga sin gluten', 'https://www.youtube.com/watch?v=U6fGPZ4W5Pc', 'Soy Celíaco No Extraterrestre', true),
  (111, 'Pan sanguchero sin TACC', 'https://www.youtube.com/watch?v=Kd76J5UGfB0', 'Soy Celíaco No Extraterrestre', true),
  (112, 'Pan sin gluten para principiantes', 'https://www.youtube.com/watch?v=42mq5IIek1E', 'Soy Celíaco No Extraterrestre', true),
  (113, 'Pizza sin gluten', 'https://www.youtube.com/watch?v=B94q9MJPHdc', 'Soy Celíaco No Extraterrestre', true),
  (114, 'Pizza sin TACC de miga esponjosa', 'https://www.youtube.com/watch?v=luexNmSbu_A', 'Soy Celíaco No Extraterrestre', true),
  (115, 'Pan sin gluten amasado', 'https://www.youtube.com/watch?v=7g2c6LbqyBM', 'Soy Celíaco No Extraterrestre', true),
  (116, 'Pan baguette sin gluten', 'https://www.youtube.com/watch?v=lqKRrOBfJag', 'Soy Celíaco No Extraterrestre', true),
  (117, 'Tapas de empanadas sin gluten', 'https://www.youtube.com/watch?v=RDHiwKBDbFQ', 'Soy Celíaco No Extraterrestre', true),
  (118, 'Pan de hamburguesa sin gluten', 'https://www.youtube.com/watch?v=NYHiv6rD0uA', 'Soy Celíaco No Extraterrestre', true),
  (119, 'Ñoquis de papa sin TACC', 'https://www.youtube.com/watch?v=b0c2lqtZFRc', 'Soy Celíaco No Extraterrestre', true),
  (120, 'Tortas fritas sin TACC', 'https://www.youtube.com/watch?v=w1tFBEsqVsc', 'Soy Celíaco No Extraterrestre', true),
  (121, 'Panqueques de 3 ingredientes', 'https://www.youtube.com/watch?v=bQXnOw3eR38', 'Soy Celíaco No Extraterrestre', true),
  (122, 'Fideos sin gluten', 'https://www.youtube.com/watch?v=i_eBZN0Kidc', 'Soy Celíaco No Extraterrestre', true),
  (123, 'Fideos caseros sin gluten', 'https://www.youtube.com/watch?v=23ImLm8C4C8', 'Soy Celíaco No Extraterrestre', true),
  (124, 'Pizza sin gluten casera', 'https://www.youtube.com/watch?v=-TCiucDl2ms', 'Soy Celíaco No Extraterrestre', true),
  (125, 'Masa para wraps y burritos sin gluten', 'https://www.youtube.com/watch?v=dy2WatIp4e8', 'Soy Celíaco No Extraterrestre', true),
  (126, 'Pan de molde sin gluten, sin huevo ni leche', 'https://www.youtube.com/watch?v=4XnoF6eTikA', 'Soy Celíaco No Extraterrestre', true),
  (127, 'Masa de empanadas sin gluten y sin huevo', 'https://www.youtube.com/watch?v=q9cXxuMSEG0', 'Soy Celíaco No Extraterrestre', true),
  (128, 'Pan sin gluten de miga elástica', 'https://www.youtube.com/watch?v=qXlwmwWUsno', 'Soy Celíaco No Extraterrestre', true),
  (129, 'Masa de tarta salada sin gluten', 'https://www.youtube.com/watch?v=_K4Remo3odA', 'Soy Celíaco No Extraterrestre', true),
  (130, 'Pan sin gluten esponjoso y elástico', 'https://www.youtube.com/watch?v=wJdPn8BP5Gg', 'Soy Celíaco No Extraterrestre', true),
  (131, 'Pan sin gluten esponjoso y elástico', 'https://www.youtube.com/watch?v=NR_LFXXJ9Dc', 'Soy Celíaco No Extraterrestre', true),
  (132, 'Canelones sin TACC', 'https://www.youtube.com/watch?v=ce1uxcKJkZ0', 'Soy Celíaco No Extraterrestre', true),
  (133, 'Pizza sin gluten de trigo sarraceno y premezcla', 'https://www.youtube.com/watch?v=AtUvOj81YOI', 'Soy Celíaco No Extraterrestre', true),
  (134, 'Ñoquis de papa y maicena sin TACC', 'https://www.youtube.com/watch?v=FljnywG2KT4', 'Soy Celíaco No Extraterrestre', true),
  (135, 'Capeletis sin gluten', 'https://www.youtube.com/watch?v=YyMWYaKwArs', 'Soy Celíaco No Extraterrestre', true),
  (136, 'Galletas de queso sin TACC', 'https://www.youtube.com/watch?v=Il4tf7QXGlM', 'Soy Celíaco No Extraterrestre', true),
  (137, 'Pizza sin gluten de trigo sarraceno integral', 'https://www.youtube.com/watch?v=iueeVdh5tAg', 'Soy Celíaco No Extraterrestre', true),
  (138, 'Scones de queso sin gluten', 'https://www.youtube.com/watch?v=7LgZK4HrD-Q', 'Soy Celíaco No Extraterrestre', true),
  (139, 'Focaccia sin gluten', 'https://www.youtube.com/watch?v=cP6aa-N1oR0', 'Soy Celíaco No Extraterrestre', true),
  (140, 'Masa para tacos sin TACC', 'https://www.youtube.com/watch?v=7hmtO8-Ur4Y', 'Soy Celíaco No Extraterrestre', true),
  (141, 'Masa de tarta sin TACC', 'https://www.youtube.com/watch?v=s2FAfJ_FAw4', 'Soy Celíaco No Extraterrestre', true),
  (142, 'Tortas fritas sin TACC', 'https://www.youtube.com/watch?v=Ljl9a56LGfE', 'Soy Celíaco No Extraterrestre', true),
  (143, 'Pizza sin TACC para congelar', 'https://www.youtube.com/watch?v=vKKnKfsvadM', 'Soy Celíaco No Extraterrestre', true),
  (144, 'Muffins de queso sin TACC', 'https://www.youtube.com/watch?v=sQcdTHDIquo', 'Soy Celíaco No Extraterrestre', true),
  (145, 'Galletas saladas sin gluten', 'https://www.youtube.com/watch?v=xpSquTi5Lp4', 'Soy Celíaco No Extraterrestre', true),
  (146, 'Pizza sin gluten', 'https://www.youtube.com/watch?v=1zChXtreMUM', 'Soy Celíaco No Extraterrestre', true),
  (147, 'Pan de campo sin gluten', 'https://www.youtube.com/watch?v=W1NVd3kUoio', 'Soy Celíaco No Extraterrestre', true),
  (148, 'Pizza sándwich sin gluten', 'https://www.youtube.com/watch?v=kfa0NNps0nI', 'Soy Celíaco No Extraterrestre', true),
  (149, 'Pan sin TACC amasado sin lácteos', 'https://www.youtube.com/watch?v=NdY7e4EF0Dk', 'Soy Celíaco No Extraterrestre', true),
  (150, 'Snacks salados sin gluten', 'https://www.youtube.com/watch?v=J-4vgGxsbW4', 'Soy Celíaco No Extraterrestre', true),
  (151, 'Pan nube', 'https://www.youtube.com/watch?v=irl9I3mLzZo', 'Soy Celíaco No Extraterrestre', true),
  (152, 'Pancitos chips sin TACC', 'https://www.youtube.com/watch?v=54WW3XcjCi4', 'Soy Celíaco No Extraterrestre', true),
  (153, 'Galletas de queso sin gluten', 'https://www.youtube.com/watch?v=5OCEPWisXTY', 'Soy Celíaco No Extraterrestre', true),
  (154, 'Panqueques de arroz sin harina ni leche', 'https://www.youtube.com/watch?v=HJkV68nlY3g', 'Soy Celíaco No Extraterrestre', true),
  (155, 'Pizza sin TACC', 'https://www.youtube.com/watch?v=TNoW0kad0wY', 'Soy Celíaco No Extraterrestre', true),
  (156, 'Masa para tacos sin gluten', 'https://www.youtube.com/watch?v=_f4Q0M6WZX0', 'Soy Celíaco No Extraterrestre', true),
  (157, 'Ñoquis de maicena sin TACC', 'https://www.youtube.com/watch?v=uaXOXUiuNN8', 'Soy Celíaco No Extraterrestre', true),
  (158, 'Pan vegano sin TACC amasado', 'https://www.youtube.com/watch?v=VWeMO9krhIk', 'Soy Celíaco No Extraterrestre', true),
  (159, 'Panqueques sin TACC de 3 ingredientes', 'https://www.youtube.com/watch?v=X_Nl0GmKT7g', 'Soy Celíaco No Extraterrestre', true),
  (160, 'Crackers sin gluten veganas', 'https://www.youtube.com/watch?v=wUfshhnONzQ', 'Soy Celíaco No Extraterrestre', true),
  (161, 'Pan de hamburguesa sin TACC', 'https://www.youtube.com/watch?v=Ylg2iS3YROs', 'Soy Celíaco No Extraterrestre', true),
  (162, 'Pan vegano sin TACC', 'https://www.youtube.com/watch?v=D06b1aCPJME', 'Soy Celíaco No Extraterrestre', true),
  (163, 'Pan bollo sin TACC', 'https://www.youtube.com/watch?v=QGuEMzU9jik', 'Soy Celíaco No Extraterrestre', true),
  (164, 'Pan sin TACC amasado de corteza crocante', 'https://www.youtube.com/watch?v=do_AUiWp9YI', 'Soy Celíaco No Extraterrestre', true),
  (165, 'Tortillas tucumanas sin TACC', 'https://www.youtube.com/watch?v=BvFacmdI8Rg', 'Soy Celíaco No Extraterrestre', true),
  (166, 'Ravioles sin gluten', 'https://www.youtube.com/watch?v=cugtzoMrvyw', 'Soy Celíaco No Extraterrestre', true),
  (167, 'Pionono sin gluten', 'https://www.youtube.com/watch?v=8aAFxVJmweo', 'Soy Celíaco No Extraterrestre', true),
  (168, 'Pan de miga sin TACC', 'https://www.youtube.com/watch?v=9-dZQ80bP5A', 'Soy Celíaco No Extraterrestre', true),
  (169, 'Chivito uruguayo sin gluten', 'https://www.youtube.com/watch?v=f-ghiBD0-TI', 'Soy Celíaco No Extraterrestre', true),
  (170, 'Pan de queso brasileño (pão de queijo)', 'https://www.youtube.com/watch?v=989BDxp6F6o', 'Soy Celíaco No Extraterrestre', true),
  (171, 'Buñuelos de rabanitos sin gluten', 'https://www.youtube.com/watch?v=sukzqtk3DW0', 'Soy Celíaco No Extraterrestre', true),
  (172, 'Pan barbari sin gluten', 'https://www.youtube.com/watch?v=_voLrkJuqGY', 'Soy Celíaco No Extraterrestre', true),
  (173, 'Mote pillo', 'https://www.youtube.com/watch?v=Z_-aezk9n7I', 'Soy Celíaco No Extraterrestre', true),
  (174, 'Tortillas para tacos', 'https://www.youtube.com/watch?v=yktJl0CQVvk', 'Soy Celíaco No Extraterrestre', true),
  (175, 'Pizza sin gluten estilo Chicago', 'https://www.youtube.com/watch?v=Yzlce4W6qZY', 'Soy Celíaco No Extraterrestre', true),
  (176, 'Pan baguette vegano sin gluten', 'https://www.youtube.com/watch?v=0dcVroZfU0U', 'Soy Celíaco No Extraterrestre', true),
  (177, 'Pan vegano sin gluten sin amasar', 'https://www.youtube.com/watch?v=NT4bRMINXXo', 'Soy Celíaco No Extraterrestre', true),
  (178, 'Masa de pizza sin gluten', 'https://www.youtube.com/watch?v=81KSrIJ2NKs', 'Soy Celíaco No Extraterrestre', true),
  (179, 'Tortas fritas sin TACC', 'https://www.youtube.com/watch?v=yYxKpoPwki0', 'Soy Celíaco No Extraterrestre', true),
  (180, 'Tortilla tucumana sin TACC', 'https://www.youtube.com/watch?v=cdn70yUwHV4', 'Soy Celíaco No Extraterrestre', true),
  (181, 'Mbejú', 'https://www.youtube.com/watch?v=AcVXqNAwMkM', 'Soy Celíaco No Extraterrestre', true),
  (182, 'Pizza de papa sin TACC', 'https://www.youtube.com/watch?v=CQ2fpu3yGtc', 'Soy Celíaco No Extraterrestre', true),
  (183, 'Rosca de Pascua salada sin gluten', 'https://www.youtube.com/watch?v=QCQRykYgwts', 'Soy Celíaco No Extraterrestre', true),
  (184, 'Pan chips sin TACC', 'https://www.youtube.com/watch?v=hLpUV7cOvyE', 'Soy Celíaco No Extraterrestre', true),
  (185, 'Focaccia sin TACC', 'https://www.youtube.com/watch?v=F4kqT_MyAdI', 'Soy Celíaco No Extraterrestre', true),
  (186, 'Receta Celíaca 87', 'https://www.youtube.com/watch?v=wzvyXqNG7h4', 'Soy Celíaco No Extraterrestre', true),
  (187, 'Pizza vegana sin gluten', 'https://www.youtube.com/watch?v=Y_Yk7MCB6Fs', 'Soy Celíaco No Extraterrestre', true),
  (188, 'Pan de campo sin gluten', 'https://www.youtube.com/watch?v=3IJWT5f0NPE', 'Soy Celíaco No Extraterrestre', true),
  (189, 'Galletas saladas sin gluten', 'https://www.youtube.com/watch?v=pPwATBEj12A', 'Soy Celíaco No Extraterrestre', true),
  (190, 'Crackers sin gluten', 'https://www.youtube.com/watch?v=j1Eg5vAm9x0', 'Soy Celíaco No Extraterrestre', true),
  (191, 'Pan baguette sin gluten', 'https://www.youtube.com/watch?v=72ZXFRWdUOg', 'Soy Celíaco No Extraterrestre', true),
  (192, 'Pan sin gluten suave sin amasado', 'https://www.youtube.com/watch?v=vvkyqXxA7wg', 'Soy Celíaco No Extraterrestre', true),
  (193, 'Pizza de trigo sarraceno sin amasado', 'https://www.youtube.com/watch?v=xrv7TAh4tgQ', 'Soy Celíaco No Extraterrestre', true),
  (194, 'Chipá sin TACC', 'https://www.youtube.com/watch?v=6B718LQVcIo', 'Soy Celíaco No Extraterrestre', true),
  (195, 'Fideos de trigo sarraceno sin TACC', 'https://www.youtube.com/watch?v=rb3Jo91h_tw', 'Soy Celíaco No Extraterrestre', true),
  (196, 'Sopa de trigo sarraceno con verduras', 'https://www.youtube.com/watch?v=UbPw9SKE0Fk', 'Soy Celíaco No Extraterrestre', true),
  (197, 'Salpicón de verduras con garbanzos', 'https://www.youtube.com/watch?v=O4B26cp_81U', 'Soy Celíaco No Extraterrestre', true),
  (198, 'Locro', 'https://www.youtube.com/watch?v=FJnIAs6RnH4', 'Soy Celíaco No Extraterrestre', true),
  (199, 'Palitos crocantes de papa', 'https://www.youtube.com/watch?v=uONwzTEk3gs', 'Soy Celíaco No Extraterrestre', true),
  (200, 'Ñoquis de batata', 'https://www.youtube.com/watch?v=s-kImNzFqh4', 'Soy Celíaco No Extraterrestre', true),
  (201, 'Pizza sin gluten a la plancha', 'https://www.youtube.com/watch?v=QkPNm-0sm04', 'Soy Celíaco No Extraterrestre', true),
  (202, 'Receta Nº 103', 'https://www.youtube.com/watch?v=-jIBut9I9jw', 'Soy Celíaco No Extraterrestre', true),
  (203, 'Calzone sin gluten', 'https://www.youtube.com/watch?v=9t3C2z23Vww', 'Soy Celíaco No Extraterrestre', true),
  (204, 'Empanadas sin gluten con masa de 2 ingredientes', 'https://www.youtube.com/watch?v=wmdcPdV9U1E', 'Soy Celíaco No Extraterrestre', true),
  (205, 'Tortas fritas sin gluten', 'https://www.youtube.com/watch?v=8V-ahcOrFXI', 'Soy Celíaco No Extraterrestre', true),
  (206, 'Hamburguesa vegana sin gluten', 'https://www.youtube.com/watch?v=L3V5o5s6NFc', 'Soy Celíaco No Extraterrestre', true),
  (207, 'Pan de chía sin TACC', 'https://www.youtube.com/watch?v=L7LnhsFfFEE', 'Soy Celíaco No Extraterrestre', true),
  (208, 'Sánguche de milanesa tucumano sin TACC', 'https://www.youtube.com/watch?v=y41SBgTVD98', 'Soy Celíaco No Extraterrestre', true),
  (209, 'Lehmeyun sin gluten', 'https://www.youtube.com/watch?v=oI3JCaTasVA', 'Soy Celíaco No Extraterrestre', true),
  (210, 'Pan sin gluten sin lactosa y sin huevo', 'https://www.youtube.com/watch?v=EjphmWGAq64', 'Soy Celíaco No Extraterrestre', true),
  (211, 'Masa para tacos sin gluten', 'https://www.youtube.com/watch?v=6vd6f5D98U8', 'Soy Celíaco No Extraterrestre', true),
  (212, 'Empanadas árabes sin gluten', 'https://www.youtube.com/watch?v=_ePjHhCLFus', 'Soy Celíaco No Extraterrestre', true),
  (213, 'Pan de hamburguesa vegano sin gluten', 'https://www.youtube.com/watch?v=ihYjXBmt0VI', 'Soy Celíaco No Extraterrestre', true),
  (214, 'Masa para empanadas sin TACC', 'https://www.youtube.com/watch?v=LmD47r-NH-4', 'Soy Celíaco No Extraterrestre', true),
  (215, 'Figacitas de manteca sin TACC', 'https://www.youtube.com/watch?v=VJFXIw7XK0o', 'Soy Celíaco No Extraterrestre', true),
  (216, 'Pan para panchos sin TACC', 'https://www.youtube.com/watch?v=vbUHH1MRmjY', 'Soy Celíaco No Extraterrestre', true),
  (217, 'Pan de molde sin gluten', 'https://www.youtube.com/watch?v=nYXcPt3UH8c', 'Soy Celíaco No Extraterrestre', true),
  (218, 'Galletas saladas sin gluten', 'https://www.youtube.com/watch?v=XM2_YfOech4', 'Soy Celíaco No Extraterrestre', true),
  (219, 'Sopa paraguaya', 'https://www.youtube.com/watch?v=-FljRRJ0QWc', 'Soy Celíaco No Extraterrestre', true),
  (220, 'Pan vegano en olla sin gluten', 'https://www.youtube.com/watch?v=aAw9TkjOhyA', 'Soy Celíaco No Extraterrestre', true),
  (221, 'Pizza sin gluten', 'https://www.youtube.com/watch?v=EjmD1-4lkEs', 'Soy Celíaco No Extraterrestre', true),
  (222, 'Chipá en licuadora', 'https://www.youtube.com/watch?v=rFUbMUTT_aw', 'Soy Celíaco No Extraterrestre', true),
  (223, 'Arepas de polenta', 'https://www.youtube.com/watch?v=9psuz-gxXiE', 'Soy Celíaco No Extraterrestre', true),
  (224, 'Masa de tarta sin TACC', 'https://www.youtube.com/watch?v=APZ8jtLHHNg', 'Soy Celíaco No Extraterrestre', true),
  (225, 'Pan de queso sin TACC', 'https://www.youtube.com/watch?v=1zoi8Qs2tZE', 'Soy Celíaco No Extraterrestre', true),
  (226, 'Pan de papa sin gluten', 'https://www.youtube.com/watch?v=_sC7KnrvDSU', 'Soy Celíaco No Extraterrestre', true),
  (227, 'Fideos caseros sin TACC', 'https://www.youtube.com/watch?v=eHC7Of0lh2Q', 'Soy Celíaco No Extraterrestre', true),
  (228, 'Pan de sartén sin gluten', 'https://www.youtube.com/watch?v=dZKWHKfddcI', 'Soy Celíaco No Extraterrestre', true),
  (229, 'Pan integral sin gluten', 'https://www.youtube.com/watch?v=r8b0jpPJQ7o', 'Soy Celíaco No Extraterrestre', true),
  (230, 'Pizza sin gluten con harinas integrales', 'https://www.youtube.com/watch?v=HLHskgYc_I0', 'Soy Celíaco No Extraterrestre', true),
  (231, 'Pizza de arroz sin harina', 'https://www.youtube.com/watch?v=JXR_l7oE9U4', 'Soy Celíaco No Extraterrestre', true),
  (232, 'Humita en olla', 'https://www.youtube.com/watch?v=hGVz7jA2mHU', 'Soy Celíaco No Extraterrestre', true),
  (233, 'Panqueques de espinaca sin gluten', 'https://www.youtube.com/watch?v=w6_SilZ1zpo', 'Soy Celíaco No Extraterrestre', true),
  (234, 'Pan sin gluten de corteza fina', 'https://www.youtube.com/watch?v=HSOcioUr1U0', 'Soy Celíaco No Extraterrestre', true),
  (235, 'Torre de panqueques sin gluten', 'https://www.youtube.com/watch?v=TEFgTd30C5c', 'Soy Celíaco No Extraterrestre', true),
  (236, 'Pionono sin TACC', 'https://www.youtube.com/watch?v=eDXxPnJzjl0', 'Soy Celíaco No Extraterrestre', true),
  (237, 'Pan de miga integral sin gluten', 'https://www.youtube.com/watch?v=7JlkOum5jzs', 'Soy Celíaco No Extraterrestre', true),
  (238, 'Pan de miga sin TACC', 'https://www.youtube.com/watch?v=IV9chw2Pgy4', 'Soy Celíaco No Extraterrestre', true),
  (239, 'Masa de empanadas sin TACC', 'https://www.youtube.com/watch?v=TKYc0jky0Jc', 'Soy Celíaco No Extraterrestre', true),
  (240, 'Quipe sin gluten', 'https://www.youtube.com/watch?v=uY066f0yG34', 'Soy Celíaco No Extraterrestre', true),
  (241, 'Galletitas de queso sin gluten', 'https://www.youtube.com/watch?v=pQqYhKykVA0', 'Soy Celíaco No Extraterrestre', true),
  (242, 'Buñuelos de espinaca sin gluten', 'https://www.youtube.com/watch?v=ymRCw7MiAcQ', 'Soy Celíaco No Extraterrestre', true),
  (243, 'Pizza de sartén sin gluten', 'https://www.youtube.com/watch?v=4yHmgpCCzxs', 'Soy Celíaco No Extraterrestre', true),
  (244, 'Hamburguesas de pescado sin gluten', 'https://www.youtube.com/watch?v=LyKzqCwNAhE', 'Soy Celíaco No Extraterrestre', true),
  (245, 'Ñoquis de papa, remolacha y acelga sin gluten', 'https://www.youtube.com/watch?v=6aM8rXXVKTc', 'Soy Celíaco No Extraterrestre', true),
  (246, 'Receta Celíaca 147', 'https://www.youtube.com/watch?v=gnoHTeqN7_U', 'Soy Celíaco No Extraterrestre', true),
  (247, 'Sorrentinos sin gluten', 'https://www.youtube.com/watch?v=CYsa5QAsDtQ', 'Soy Celíaco No Extraterrestre', true),
  (248, 'Palitos salados sin gluten', 'https://www.youtube.com/watch?v=32O-FK6USAU', 'Soy Celíaco No Extraterrestre', true),
  (249, 'Muffins salados sin gluten', 'https://www.youtube.com/watch?v=y7BY9AjkVfY', 'Soy Celíaco No Extraterrestre', true),
  (250, 'Pan de molde sin gluten y sin lactosa', 'https://www.youtube.com/watch?v=wMSh-9o2ha4', 'Soy Celíaco No Extraterrestre', true),
  (251, 'Pan para panchos sin gluten', 'https://www.youtube.com/watch?v=Uwi9UQ-wUNw', 'Soy Celíaco No Extraterrestre', true),
  (252, 'Pan sin gluten esponjoso y elástico', 'https://www.youtube.com/watch?v=ne9XD97RapU', 'Soy Celíaco No Extraterrestre', true),
  (400, 'Receta Nº 1', 'https://www.youtube.com/watch?v=9c2fJZ47xXs', 'Vida Vegana', true),
  (401, 'Seitán relleno', 'https://www.youtube.com/watch?v=v6aWMO3UQ08', 'Vida Vegana', true),
  (402, 'Pan de lentejas', 'https://www.youtube.com/watch?v=y-P-7-8ECMQ', 'Vida Vegana', true),
  (403, 'Receta Nº 4', 'https://www.youtube.com/watch?v=c_X5DGnXEto', 'Vida Vegana', true),
  (404, 'Receta Nº 5', 'https://www.youtube.com/watch?v=PRoOYgbn3nM', 'Vida Vegana', true),
  (405, 'Receta Nº 6', 'https://www.youtube.com/watch?v=8N5JDV-hYw8', 'Vida Vegana', true),
  (406, 'Receta Nº 7', 'https://www.youtube.com/watch?v=ocLOAo3CnC0', 'Vida Vegana', true),
  (407, 'Receta Nº 8', 'https://www.youtube.com/watch?v=X6-1H9jakZE', 'Vida Vegana', true),
  (408, 'Hamburguesa vegana de camote y frijoles', 'https://www.youtube.com/watch?v=PxkCjmwuZEE', 'Vida Vegana', true),
  (409, 'Receta Nº 10', 'https://www.youtube.com/watch?v=y9VhaoCA8-A', 'Vida Vegana', true),
  (410, 'Receta Vegana 11', 'https://www.youtube.com/watch?v=a7TudPaw6V0', 'Vida Vegana', true),
  (411, 'Salsa tampico vegana', 'https://www.youtube.com/watch?v=5iYqYjDlBjY', 'Vida Vegana', true),
  (412, 'Ensalada de verano', 'https://www.youtube.com/watch?v=nnKtmJ6W_XI', 'Vida Vegana', true),
  (413, 'Guiso en caldillo de tomate', 'https://www.youtube.com/watch?v=tMkiyIAY3pU', 'Vida Vegana', true),
  (414, 'Lentejas con salsa quesosa', 'https://www.youtube.com/watch?v=DhncWkJ5U5k', 'Vida Vegana', true),
  (415, 'Hummus negro', 'https://www.youtube.com/watch?v=64d6L_uencE', 'Vida Vegana', true),
  (416, 'Receta Nº 17', 'https://www.youtube.com/watch?v=bO_66QjftWs', 'Vida Vegana', true),
  (417, 'Mole oaxaqueño vegano', 'https://www.youtube.com/watch?v=Se2dsV_iLws', 'Vida Vegana', true),
  (418, 'Tortillas de quinoa', 'https://www.youtube.com/watch?v=7SwzYlrenF8', 'Vida Vegana', true),
  (419, 'Papas con acelga y cebolla', 'https://www.youtube.com/watch?v=xKx0YO7Opps', 'Vida Vegana', true),
  (500, 'Ensalada de la casa con aderezo de ajonjolí', 'https://www.youtube.com/watch?v=yTUWFW5wH0c', 'Cocina Vegetariana', true),
  (501, 'Aderezo de aguacate', 'https://www.youtube.com/watch?v=W31xiZbAQ4g', 'Cocina Vegetariana', true),
  (502, 'Aderezo de mostaza', 'https://www.youtube.com/watch?v=PZ7SYya2qto', 'Cocina Vegetariana', true),
  (503, 'Aderezo de cilantro con tofu', 'https://www.youtube.com/watch?v=GDtz88mH0jE', 'Cocina Vegetariana', true),
  (504, 'Aderezo de mango con cilantro', 'https://www.youtube.com/watch?v=CP6eY3pmRe8', 'Cocina Vegetariana', true),
  (505, 'Salsa de cacahuate estilo morelense', 'https://www.youtube.com/watch?v=pN_0O76x22g', 'Cocina Vegetariana', true),
  (506, 'Mantequilla de ajo sin lácteos', 'https://www.youtube.com/watch?v=PkDN3BS3TKo', 'Cocina Vegetariana', true),
  (507, 'Mantequilla con pimiento morrón', 'https://www.youtube.com/watch?v=9Dn0C6FWw_w', 'Cocina Vegetariana', true),
  (508, 'Mayonesa casera', 'https://www.youtube.com/watch?v=FOn0ucxd7l0', 'Cocina Vegetariana', true)
on conflict (id_receta) do nothing;

-- Que los próximos IDs automáticos continúen después del mayor ID cargado.
select setval(pg_get_serial_sequence('recetas', 'id_receta'), (select max(id_receta) from recetas));

-- Postres -> categoría
insert into receta_categoria (id_receta, id_categoria)
select v.id, c.id_categoria
from (values
    (1), (2), (3), (4), (5), (6), (7), (8), (9), (10), (11), (12),
    (13), (14), (15), (16), (17)
) as v(id)
join categorias c on c.nombre = 'Postres'
on conflict (id_receta, id_categoria) do nothing;

-- Celíaco -> etiqueta 'Apto celíacos' (no validada)
insert into receta_etiqueta (id_receta, id_etiqueta, validada, observaciones)
select v.id, e.id_etiqueta, false, 'Etiqueta tomada del canal de origen; ingredientes sin verificar'
from (values
    (100), (101), (102), (103), (104), (105), (106), (107), (108), (109), (110), (111),
    (112), (113), (114), (115), (116), (117), (118), (119), (120), (121), (122), (123),
    (124), (125), (126), (127), (128), (129), (130), (131), (132), (133), (134), (135),
    (136), (137), (138), (139), (140), (141), (142), (143), (144), (145), (146), (147),
    (148), (149), (150), (151), (152), (153), (154), (155), (156), (157), (158), (159),
    (160), (161), (162), (163), (164), (165), (166), (167), (168), (169), (170), (171),
    (172), (173), (174), (175), (176), (177), (178), (179), (180), (181), (182), (183),
    (184), (185), (186), (187), (188), (189), (190), (191), (192), (193), (194), (195),
    (196), (197), (198), (199), (200), (201), (202), (203), (204), (205), (206), (207),
    (208), (209), (210), (211), (212), (213), (214), (215), (216), (217), (218), (219),
    (220), (221), (222), (223), (224), (225), (226), (227), (228), (229), (230), (231),
    (232), (233), (234), (235), (236), (237), (238), (239), (240), (241), (242), (243),
    (244), (245), (246), (247), (248), (249), (250), (251), (252)
) as v(id)
join etiquetas e on e.nombre = 'Apto celíacos'
on conflict (id_receta, id_etiqueta) do nothing;

-- Vegana -> etiqueta 'Vegana' (no validada)
insert into receta_etiqueta (id_receta, id_etiqueta, validada, observaciones)
select v.id, e.id_etiqueta, false, 'Etiqueta tomada del canal de origen; ingredientes sin verificar'
from (values
    (400), (401), (402), (403), (404), (405), (406), (407), (408), (409), (410), (411),
    (412), (413), (414), (415), (416), (417), (418), (419)
) as v(id)
join etiquetas e on e.nombre = 'Vegana'
on conflict (id_receta, id_etiqueta) do nothing;

-- Vegana y Vegetariana -> etiqueta 'Vegetariana' (RN-04, no validada)
insert into receta_etiqueta (id_receta, id_etiqueta, validada, observaciones)
select v.id, e.id_etiqueta, false, 'Etiqueta tomada del canal de origen; ingredientes sin verificar'
from (values
    (400), (401), (402), (403), (404), (405), (406), (407), (408), (409), (410), (411),
    (412), (413), (414), (415), (416), (417), (418), (419), (500), (501), (502), (503),
    (504), (505), (506), (507), (508)
) as v(id)
join etiquetas e on e.nombre = 'Vegetariana'
on conflict (id_receta, id_etiqueta) do nothing;

commit;

-- Verificación (opcional):
-- select count(*) from recetas;                    -- 199
-- select count(*) from receta_categoria;           -- 17
-- select count(*) from receta_etiqueta;            -- 202 (153 + 20 + 29)
