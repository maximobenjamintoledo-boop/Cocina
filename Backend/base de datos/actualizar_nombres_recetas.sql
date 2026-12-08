-- ==============================================================================
-- Actualización de nombres de recetas: Cocina para Todos
-- Fecha: 2026-11-13
-- Motor: MySQL 8.0+ / MariaDB 10.4+
--
-- Reemplaza los nombres genéricos ("Receta Celíaca N", "Receta Vegana N",
-- "Receta Vegetariana N", "Postre N") por el nombre real de la preparación,
-- identificado a partir del título y la descripción de cada video de YouTube.
-- Los videos con varias recetas quedan como "Receta Nº X".
--
-- Alcance: solo modifica la columna Recetas.nombre.
--   * No crea, borra ni inserta filas o tablas.
--   * No toca id_receta, video_url, ni las tablas Receta_categoria / Receta_etiqueta.
--   * Cada UPDATE exige que coincidan el id_receta Y el ID del video de YouTube:
--     si en la base el id no corresponde a ese video, la fila no se modifica.
--   * Es idempotente: se puede ejecutar más de una vez.
-- Total de sentencias: 187
-- ==============================================================================

USE `cocina_para_todos`;

START TRANSACTION;

-- ─── POSTRES ───
UPDATE `Recetas` SET `nombre` = 'Tiramisú' WHERE `id_receta` = 3 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'WC6WPofXFNs') > 0;  -- antes: Tiramisu
UPDATE `Recetas` SET `nombre` = 'Receta Nº 9' WHERE `id_receta` = 9 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'e6rjwAsbyj0') > 0;  -- antes: Postre 9
UPDATE `Recetas` SET `nombre` = 'Cheesecake' WHERE `id_receta` = 10 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Tpx_AyfWwiI') > 0;  -- antes: Cheescake
UPDATE `Recetas` SET `nombre` = 'Receta Nº 11' WHERE `id_receta` = 11 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'OVrhs0_UvP4') > 0;  -- antes: Postre 11
UPDATE `Recetas` SET `nombre` = 'Pionono dulce mágico' WHERE `id_receta` = 13 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'daqfmvQ5K0k') > 0;  -- antes: Pionono dulce magico
UPDATE `Recetas` SET `nombre` = 'Postre de limón' WHERE `id_receta` = 14 AND INSTR(`video_url` COLLATE utf8mb4_bin, '0AktyBtNIzw') > 0;  -- antes: Postre de limon
UPDATE `Recetas` SET `nombre` = 'Panqueque alemán' WHERE `id_receta` = 15 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'QG70hbjfuQQ') > 0;  -- antes: Panqueque aleman
UPDATE `Recetas` SET `nombre` = 'Cheesecake de chocolate' WHERE `id_receta` = 16 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'XvkIFT2BcX4') > 0;  -- antes: Cheescake de chocolate
-- ─── CELIACO ───
UPDATE `Recetas` SET `nombre` = 'Pan casero sin gluten' WHERE `id_receta` = 100 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'QOsB-Uoppfo') > 0;  -- antes: Receta Celíaca 1
UPDATE `Recetas` SET `nombre` = 'Pan de pancho sin TACC' WHERE `id_receta` = 101 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'JRch07K3lV0') > 0;  -- antes: Receta Celíaca 2
UPDATE `Recetas` SET `nombre` = 'Calzone sin gluten en airfryer' WHERE `id_receta` = 102 AND INSTR(`video_url` COLLATE utf8mb4_bin, '3RuyqcVTdy0') > 0;  -- antes: Receta Celíaca 3
UPDATE `Recetas` SET `nombre` = 'Galletas saladas sin gluten' WHERE `id_receta` = 103 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'F912KFSqeGA') > 0;  -- antes: Receta Celíaca 4
UPDATE `Recetas` SET `nombre` = 'Calzone sin gluten al horno' WHERE `id_receta` = 104 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'ElO7Bz7N7mQ') > 0;  -- antes: Receta Celíaca 5
UPDATE `Recetas` SET `nombre` = 'Pan sin gluten esponjoso y elástico' WHERE `id_receta` = 105 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Z-KMndWYRcU') > 0;  -- antes: Receta Celíaca 6
UPDATE `Recetas` SET `nombre` = 'Empanada gallega de atún sin gluten' WHERE `id_receta` = 106 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'wrIuq5jNCSE') > 0;  -- antes: Receta Celíaca 7
UPDATE `Recetas` SET `nombre` = 'Sánguche de milanesa sin TACC' WHERE `id_receta` = 107 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'iGbRTkkRios') > 0;  -- antes: Receta Celíaca 8
UPDATE `Recetas` SET `nombre` = 'Pan lactal sin gluten' WHERE `id_receta` = 108 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'kshoPUQyvQo') > 0;  -- antes: Receta Celíaca 9
UPDATE `Recetas` SET `nombre` = 'Pionono sin gluten' WHERE `id_receta` = 109 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'nahoi0CKdNQ') > 0;  -- antes: Receta Celíaca 10
UPDATE `Recetas` SET `nombre` = 'Pan de miga sin gluten' WHERE `id_receta` = 110 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'U6fGPZ4W5Pc') > 0;  -- antes: Receta Celíaca 11
UPDATE `Recetas` SET `nombre` = 'Pan sanguchero sin TACC' WHERE `id_receta` = 111 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Kd76J5UGfB0') > 0;  -- antes: Receta Celíaca 12
UPDATE `Recetas` SET `nombre` = 'Pan sin gluten para principiantes' WHERE `id_receta` = 112 AND INSTR(`video_url` COLLATE utf8mb4_bin, '42mq5IIek1E') > 0;  -- antes: Receta Celíaca 13
UPDATE `Recetas` SET `nombre` = 'Pizza sin gluten' WHERE `id_receta` = 113 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'B94q9MJPHdc') > 0;  -- antes: Receta Celíaca 14
UPDATE `Recetas` SET `nombre` = 'Pizza sin TACC de miga esponjosa' WHERE `id_receta` = 114 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'luexNmSbu_A') > 0;  -- antes: Receta Celíaca 15
UPDATE `Recetas` SET `nombre` = 'Pan sin gluten amasado' WHERE `id_receta` = 115 AND INSTR(`video_url` COLLATE utf8mb4_bin, '7g2c6LbqyBM') > 0;  -- antes: Receta Celíaca 16
UPDATE `Recetas` SET `nombre` = 'Pan baguette sin gluten' WHERE `id_receta` = 116 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'lqKRrOBfJag') > 0;  -- antes: Receta Celíaca 17
UPDATE `Recetas` SET `nombre` = 'Tapas de empanadas sin gluten' WHERE `id_receta` = 117 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'RDHiwKBDbFQ') > 0;  -- antes: Receta Celíaca 18
UPDATE `Recetas` SET `nombre` = 'Pan de hamburguesa sin gluten' WHERE `id_receta` = 118 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'NYHiv6rD0uA') > 0;  -- antes: Receta Celíaca 19
UPDATE `Recetas` SET `nombre` = 'Ñoquis de papa sin TACC' WHERE `id_receta` = 119 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'b0c2lqtZFRc') > 0;  -- antes: Receta Celíaca 20
UPDATE `Recetas` SET `nombre` = 'Tortas fritas sin TACC' WHERE `id_receta` = 120 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'w1tFBEsqVsc') > 0;  -- antes: Receta Celíaca 21
UPDATE `Recetas` SET `nombre` = 'Panqueques de 3 ingredientes' WHERE `id_receta` = 121 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'bQXnOw3eR38') > 0;  -- antes: Receta Celíaca 22
UPDATE `Recetas` SET `nombre` = 'Fideos sin gluten' WHERE `id_receta` = 122 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'i_eBZN0Kidc') > 0;  -- antes: Receta Celíaca 23
UPDATE `Recetas` SET `nombre` = 'Fideos caseros sin gluten' WHERE `id_receta` = 123 AND INSTR(`video_url` COLLATE utf8mb4_bin, '23ImLm8C4C8') > 0;  -- antes: Receta Celíaca 24
UPDATE `Recetas` SET `nombre` = 'Pizza sin gluten casera' WHERE `id_receta` = 124 AND INSTR(`video_url` COLLATE utf8mb4_bin, '-TCiucDl2ms') > 0;  -- antes: Receta Celíaca 25
UPDATE `Recetas` SET `nombre` = 'Masa para wraps y burritos sin gluten' WHERE `id_receta` = 125 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'dy2WatIp4e8') > 0;  -- antes: Receta Celíaca 26
UPDATE `Recetas` SET `nombre` = 'Pan de molde sin gluten, sin huevo ni leche' WHERE `id_receta` = 126 AND INSTR(`video_url` COLLATE utf8mb4_bin, '4XnoF6eTikA') > 0;  -- antes: Receta Celíaca 27
UPDATE `Recetas` SET `nombre` = 'Masa de empanadas sin gluten y sin huevo' WHERE `id_receta` = 127 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'q9cXxuMSEG0') > 0;  -- antes: Receta Celíaca 28
UPDATE `Recetas` SET `nombre` = 'Pan sin gluten de miga elástica' WHERE `id_receta` = 128 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'qXlwmwWUsno') > 0;  -- antes: Receta Celíaca 29
UPDATE `Recetas` SET `nombre` = 'Masa de tarta salada sin gluten' WHERE `id_receta` = 129 AND INSTR(`video_url` COLLATE utf8mb4_bin, '_K4Remo3odA') > 0;  -- antes: Receta Celíaca 30
UPDATE `Recetas` SET `nombre` = 'Pan sin gluten esponjoso y elástico' WHERE `id_receta` = 130 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'wJdPn8BP5Gg') > 0;  -- antes: Receta Celíaca 31
UPDATE `Recetas` SET `nombre` = 'Pan sin gluten esponjoso y elástico' WHERE `id_receta` = 131 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'NR_LFXXJ9Dc') > 0;  -- antes: Receta Celíaca 32
UPDATE `Recetas` SET `nombre` = 'Canelones sin TACC' WHERE `id_receta` = 132 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'ce1uxcKJkZ0') > 0;  -- antes: Receta Celíaca 33
UPDATE `Recetas` SET `nombre` = 'Pizza sin gluten de trigo sarraceno y premezcla' WHERE `id_receta` = 133 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'AtUvOj81YOI') > 0;  -- antes: Receta Celíaca 34
UPDATE `Recetas` SET `nombre` = 'Ñoquis de papa y maicena sin TACC' WHERE `id_receta` = 134 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'FljnywG2KT4') > 0;  -- antes: Receta Celíaca 35
UPDATE `Recetas` SET `nombre` = 'Capeletis sin gluten' WHERE `id_receta` = 135 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'YyMWYaKwArs') > 0;  -- antes: Receta Celíaca 36
UPDATE `Recetas` SET `nombre` = 'Galletas de queso sin TACC' WHERE `id_receta` = 136 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Il4tf7QXGlM') > 0;  -- antes: Receta Celíaca 37
UPDATE `Recetas` SET `nombre` = 'Pizza sin gluten de trigo sarraceno integral' WHERE `id_receta` = 137 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'iueeVdh5tAg') > 0;  -- antes: Receta Celíaca 38
UPDATE `Recetas` SET `nombre` = 'Scones de queso sin gluten' WHERE `id_receta` = 138 AND INSTR(`video_url` COLLATE utf8mb4_bin, '7LgZK4HrD-Q') > 0;  -- antes: Receta Celíaca 39
UPDATE `Recetas` SET `nombre` = 'Focaccia sin gluten' WHERE `id_receta` = 139 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'cP6aa-N1oR0') > 0;  -- antes: Receta Celíaca 40
UPDATE `Recetas` SET `nombre` = 'Masa para tacos sin TACC' WHERE `id_receta` = 140 AND INSTR(`video_url` COLLATE utf8mb4_bin, '7hmtO8-Ur4Y') > 0;  -- antes: Receta Celíaca 41
UPDATE `Recetas` SET `nombre` = 'Masa de tarta sin TACC' WHERE `id_receta` = 141 AND INSTR(`video_url` COLLATE utf8mb4_bin, 's2FAfJ_FAw4') > 0;  -- antes: Receta Celíaca 42
UPDATE `Recetas` SET `nombre` = 'Tortas fritas sin TACC' WHERE `id_receta` = 142 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Ljl9a56LGfE') > 0;  -- antes: Receta Celíaca 43
UPDATE `Recetas` SET `nombre` = 'Pizza sin TACC para congelar' WHERE `id_receta` = 143 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'vKKnKfsvadM') > 0;  -- antes: Receta Celíaca 44
UPDATE `Recetas` SET `nombre` = 'Muffins de queso sin TACC' WHERE `id_receta` = 144 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'sQcdTHDIquo') > 0;  -- antes: Receta Celíaca 45
UPDATE `Recetas` SET `nombre` = 'Galletas saladas sin gluten' WHERE `id_receta` = 145 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'xpSquTi5Lp4') > 0;  -- antes: Receta Celíaca 46
UPDATE `Recetas` SET `nombre` = 'Pizza sin gluten' WHERE `id_receta` = 146 AND INSTR(`video_url` COLLATE utf8mb4_bin, '1zChXtreMUM') > 0;  -- antes: Receta Celíaca 47
UPDATE `Recetas` SET `nombre` = 'Pan de campo sin gluten' WHERE `id_receta` = 147 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'W1NVd3kUoio') > 0;  -- antes: Receta Celíaca 48
UPDATE `Recetas` SET `nombre` = 'Pizza sándwich sin gluten' WHERE `id_receta` = 148 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'kfa0NNps0nI') > 0;  -- antes: Receta Celíaca 49
UPDATE `Recetas` SET `nombre` = 'Pan sin TACC amasado sin lácteos' WHERE `id_receta` = 149 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'NdY7e4EF0Dk') > 0;  -- antes: Receta Celíaca 50
UPDATE `Recetas` SET `nombre` = 'Snacks salados sin gluten' WHERE `id_receta` = 150 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'J-4vgGxsbW4') > 0;  -- antes: Receta Celíaca 51
UPDATE `Recetas` SET `nombre` = 'Pan nube' WHERE `id_receta` = 151 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'irl9I3mLzZo') > 0;  -- antes: Receta Celíaca 52
UPDATE `Recetas` SET `nombre` = 'Pancitos chips sin TACC' WHERE `id_receta` = 152 AND INSTR(`video_url` COLLATE utf8mb4_bin, '54WW3XcjCi4') > 0;  -- antes: Receta Celíaca 53
UPDATE `Recetas` SET `nombre` = 'Galletas de queso sin gluten' WHERE `id_receta` = 153 AND INSTR(`video_url` COLLATE utf8mb4_bin, '5OCEPWisXTY') > 0;  -- antes: Receta Celíaca 54
UPDATE `Recetas` SET `nombre` = 'Panqueques de arroz sin harina ni leche' WHERE `id_receta` = 154 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'HJkV68nlY3g') > 0;  -- antes: Receta Celíaca 55
UPDATE `Recetas` SET `nombre` = 'Pizza sin TACC' WHERE `id_receta` = 155 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'TNoW0kad0wY') > 0;  -- antes: Receta Celíaca 56
UPDATE `Recetas` SET `nombre` = 'Masa para tacos sin gluten' WHERE `id_receta` = 156 AND INSTR(`video_url` COLLATE utf8mb4_bin, '_f4Q0M6WZX0') > 0;  -- antes: Receta Celíaca 57
UPDATE `Recetas` SET `nombre` = 'Ñoquis de maicena sin TACC' WHERE `id_receta` = 157 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'uaXOXUiuNN8') > 0;  -- antes: Receta Celíaca 58
UPDATE `Recetas` SET `nombre` = 'Pan vegano sin TACC amasado' WHERE `id_receta` = 158 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'VWeMO9krhIk') > 0;  -- antes: Receta Celíaca 59
UPDATE `Recetas` SET `nombre` = 'Panqueques sin TACC de 3 ingredientes' WHERE `id_receta` = 159 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'X_Nl0GmKT7g') > 0;  -- antes: Receta Celíaca 60
UPDATE `Recetas` SET `nombre` = 'Crackers sin gluten veganas' WHERE `id_receta` = 160 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'wUfshhnONzQ') > 0;  -- antes: Receta Celíaca 61
UPDATE `Recetas` SET `nombre` = 'Pan de hamburguesa sin TACC' WHERE `id_receta` = 161 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Ylg2iS3YROs') > 0;  -- antes: Receta Celíaca 62
UPDATE `Recetas` SET `nombre` = 'Pan vegano sin TACC' WHERE `id_receta` = 162 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'D06b1aCPJME') > 0;  -- antes: Receta Celíaca 63
UPDATE `Recetas` SET `nombre` = 'Pan bollo sin TACC' WHERE `id_receta` = 163 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'QGuEMzU9jik') > 0;  -- antes: Receta Celíaca 64
UPDATE `Recetas` SET `nombre` = 'Pan sin TACC amasado de corteza crocante' WHERE `id_receta` = 164 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'do_AUiWp9YI') > 0;  -- antes: Receta Celíaca 65
UPDATE `Recetas` SET `nombre` = 'Tortillas tucumanas sin TACC' WHERE `id_receta` = 165 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'BvFacmdI8Rg') > 0;  -- antes: Receta Celíaca 66
UPDATE `Recetas` SET `nombre` = 'Ravioles sin gluten' WHERE `id_receta` = 166 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'cugtzoMrvyw') > 0;  -- antes: Receta Celíaca 67
UPDATE `Recetas` SET `nombre` = 'Pionono sin gluten' WHERE `id_receta` = 167 AND INSTR(`video_url` COLLATE utf8mb4_bin, '8aAFxVJmweo') > 0;  -- antes: Receta Celíaca 68
UPDATE `Recetas` SET `nombre` = 'Pan de miga sin TACC' WHERE `id_receta` = 168 AND INSTR(`video_url` COLLATE utf8mb4_bin, '9-dZQ80bP5A') > 0;  -- antes: Receta Celíaca 69
UPDATE `Recetas` SET `nombre` = 'Chivito uruguayo sin gluten' WHERE `id_receta` = 169 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'f-ghiBD0-TI') > 0;  -- antes: Receta Celíaca 70
UPDATE `Recetas` SET `nombre` = 'Pan de queso brasileño (pão de queijo)' WHERE `id_receta` = 170 AND INSTR(`video_url` COLLATE utf8mb4_bin, '989BDxp6F6o') > 0;  -- antes: Receta Celíaca 71
UPDATE `Recetas` SET `nombre` = 'Buñuelos de rabanitos sin gluten' WHERE `id_receta` = 171 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'sukzqtk3DW0') > 0;  -- antes: Receta Celíaca 72
UPDATE `Recetas` SET `nombre` = 'Pan barbari sin gluten' WHERE `id_receta` = 172 AND INSTR(`video_url` COLLATE utf8mb4_bin, '_voLrkJuqGY') > 0;  -- antes: Receta Celíaca 73
UPDATE `Recetas` SET `nombre` = 'Mote pillo' WHERE `id_receta` = 173 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Z_-aezk9n7I') > 0;  -- antes: Receta Celíaca 74
UPDATE `Recetas` SET `nombre` = 'Tortillas para tacos' WHERE `id_receta` = 174 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'yktJl0CQVvk') > 0;  -- antes: Receta Celíaca 75
UPDATE `Recetas` SET `nombre` = 'Pizza sin gluten estilo Chicago' WHERE `id_receta` = 175 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Yzlce4W6qZY') > 0;  -- antes: Receta Celíaca 76
UPDATE `Recetas` SET `nombre` = 'Pan baguette vegano sin gluten' WHERE `id_receta` = 176 AND INSTR(`video_url` COLLATE utf8mb4_bin, '0dcVroZfU0U') > 0;  -- antes: Receta Celíaca 77
UPDATE `Recetas` SET `nombre` = 'Pan vegano sin gluten sin amasar' WHERE `id_receta` = 177 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'NT4bRMINXXo') > 0;  -- antes: Receta Celíaca 78
UPDATE `Recetas` SET `nombre` = 'Masa de pizza sin gluten' WHERE `id_receta` = 178 AND INSTR(`video_url` COLLATE utf8mb4_bin, '81KSrIJ2NKs') > 0;  -- antes: Receta Celíaca 79
UPDATE `Recetas` SET `nombre` = 'Tortas fritas sin TACC' WHERE `id_receta` = 179 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'yYxKpoPwki0') > 0;  -- antes: Receta Celíaca 80
UPDATE `Recetas` SET `nombre` = 'Tortilla tucumana sin TACC' WHERE `id_receta` = 180 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'cdn70yUwHV4') > 0;  -- antes: Receta Celíaca 81
UPDATE `Recetas` SET `nombre` = 'Mbejú' WHERE `id_receta` = 181 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'AcVXqNAwMkM') > 0;  -- antes: Receta Celíaca 82
UPDATE `Recetas` SET `nombre` = 'Pizza de papa sin TACC' WHERE `id_receta` = 182 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'CQ2fpu3yGtc') > 0;  -- antes: Receta Celíaca 83
UPDATE `Recetas` SET `nombre` = 'Rosca de Pascua salada sin gluten' WHERE `id_receta` = 183 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'QCQRykYgwts') > 0;  -- antes: Receta Celíaca 84
UPDATE `Recetas` SET `nombre` = 'Pan chips sin TACC' WHERE `id_receta` = 184 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'hLpUV7cOvyE') > 0;  -- antes: Receta Celíaca 85
UPDATE `Recetas` SET `nombre` = 'Focaccia sin TACC' WHERE `id_receta` = 185 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'F4kqT_MyAdI') > 0;  -- antes: Receta Celíaca 86
UPDATE `Recetas` SET `nombre` = 'Pizza vegana sin gluten' WHERE `id_receta` = 187 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Y_Yk7MCB6Fs') > 0;  -- antes: Receta Celíaca 88
UPDATE `Recetas` SET `nombre` = 'Pan de campo sin gluten' WHERE `id_receta` = 188 AND INSTR(`video_url` COLLATE utf8mb4_bin, '3IJWT5f0NPE') > 0;  -- antes: Receta Celíaca 89
UPDATE `Recetas` SET `nombre` = 'Galletas saladas sin gluten' WHERE `id_receta` = 189 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'pPwATBEj12A') > 0;  -- antes: Receta Celíaca 90
UPDATE `Recetas` SET `nombre` = 'Crackers sin gluten' WHERE `id_receta` = 190 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'j1Eg5vAm9x0') > 0;  -- antes: Receta Celíaca 91
UPDATE `Recetas` SET `nombre` = 'Pan baguette sin gluten' WHERE `id_receta` = 191 AND INSTR(`video_url` COLLATE utf8mb4_bin, '72ZXFRWdUOg') > 0;  -- antes: Receta Celíaca 92
UPDATE `Recetas` SET `nombre` = 'Pan sin gluten suave sin amasado' WHERE `id_receta` = 192 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'vvkyqXxA7wg') > 0;  -- antes: Receta Celíaca 93
UPDATE `Recetas` SET `nombre` = 'Pizza de trigo sarraceno sin amasado' WHERE `id_receta` = 193 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'xrv7TAh4tgQ') > 0;  -- antes: Receta Celíaca 94
UPDATE `Recetas` SET `nombre` = 'Chipá sin TACC' WHERE `id_receta` = 194 AND INSTR(`video_url` COLLATE utf8mb4_bin, '6B718LQVcIo') > 0;  -- antes: Receta Celíaca 95
UPDATE `Recetas` SET `nombre` = 'Fideos de trigo sarraceno sin TACC' WHERE `id_receta` = 195 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'rb3Jo91h_tw') > 0;  -- antes: Receta Celíaca 96
UPDATE `Recetas` SET `nombre` = 'Sopa de trigo sarraceno con verduras' WHERE `id_receta` = 196 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'UbPw9SKE0Fk') > 0;  -- antes: Receta Celíaca 97
UPDATE `Recetas` SET `nombre` = 'Salpicón de verduras con garbanzos' WHERE `id_receta` = 197 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'O4B26cp_81U') > 0;  -- antes: Receta Celíaca 98
UPDATE `Recetas` SET `nombre` = 'Locro' WHERE `id_receta` = 198 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'FJnIAs6RnH4') > 0;  -- antes: Receta Celíaca 99
UPDATE `Recetas` SET `nombre` = 'Palitos crocantes de papa' WHERE `id_receta` = 199 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'uONwzTEk3gs') > 0;  -- antes: Receta Celíaca 100
UPDATE `Recetas` SET `nombre` = 'Ñoquis de batata' WHERE `id_receta` = 200 AND INSTR(`video_url` COLLATE utf8mb4_bin, 's-kImNzFqh4') > 0;  -- antes: Receta Celíaca 101
UPDATE `Recetas` SET `nombre` = 'Pizza sin gluten a la plancha' WHERE `id_receta` = 201 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'QkPNm-0sm04') > 0;  -- antes: Receta Celíaca 102
UPDATE `Recetas` SET `nombre` = 'Receta Nº 103' WHERE `id_receta` = 202 AND INSTR(`video_url` COLLATE utf8mb4_bin, '-jIBut9I9jw') > 0;  -- antes: Receta Celíaca 103
UPDATE `Recetas` SET `nombre` = 'Calzone sin gluten' WHERE `id_receta` = 203 AND INSTR(`video_url` COLLATE utf8mb4_bin, '9t3C2z23Vww') > 0;  -- antes: Receta Celíaca 104
UPDATE `Recetas` SET `nombre` = 'Empanadas sin gluten con masa de 2 ingredientes' WHERE `id_receta` = 204 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'wmdcPdV9U1E') > 0;  -- antes: Receta Celíaca 105
UPDATE `Recetas` SET `nombre` = 'Tortas fritas sin gluten' WHERE `id_receta` = 205 AND INSTR(`video_url` COLLATE utf8mb4_bin, '8V-ahcOrFXI') > 0;  -- antes: Receta Celíaca 106
UPDATE `Recetas` SET `nombre` = 'Hamburguesa vegana sin gluten' WHERE `id_receta` = 206 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'L3V5o5s6NFc') > 0;  -- antes: Receta Celíaca 107
UPDATE `Recetas` SET `nombre` = 'Pan de chía sin TACC' WHERE `id_receta` = 207 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'L7LnhsFfFEE') > 0;  -- antes: Receta Celíaca 108
UPDATE `Recetas` SET `nombre` = 'Sánguche de milanesa tucumano sin TACC' WHERE `id_receta` = 208 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'y41SBgTVD98') > 0;  -- antes: Receta Celíaca 109
UPDATE `Recetas` SET `nombre` = 'Lehmeyun sin gluten' WHERE `id_receta` = 209 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'oI3JCaTasVA') > 0;  -- antes: Receta Celíaca 110
UPDATE `Recetas` SET `nombre` = 'Pan sin gluten sin lactosa y sin huevo' WHERE `id_receta` = 210 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'EjphmWGAq64') > 0;  -- antes: Receta Celíaca 111
UPDATE `Recetas` SET `nombre` = 'Masa para tacos sin gluten' WHERE `id_receta` = 211 AND INSTR(`video_url` COLLATE utf8mb4_bin, '6vd6f5D98U8') > 0;  -- antes: Receta Celíaca 112
UPDATE `Recetas` SET `nombre` = 'Empanadas árabes sin gluten' WHERE `id_receta` = 212 AND INSTR(`video_url` COLLATE utf8mb4_bin, '_ePjHhCLFus') > 0;  -- antes: Receta Celíaca 113
UPDATE `Recetas` SET `nombre` = 'Pan de hamburguesa vegano sin gluten' WHERE `id_receta` = 213 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'ihYjXBmt0VI') > 0;  -- antes: Receta Celíaca 114
UPDATE `Recetas` SET `nombre` = 'Masa para empanadas sin TACC' WHERE `id_receta` = 214 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'LmD47r-NH-4') > 0;  -- antes: Receta Celíaca 115
UPDATE `Recetas` SET `nombre` = 'Figacitas de manteca sin TACC' WHERE `id_receta` = 215 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'VJFXIw7XK0o') > 0;  -- antes: Receta Celíaca 116
UPDATE `Recetas` SET `nombre` = 'Pan para panchos sin TACC' WHERE `id_receta` = 216 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'vbUHH1MRmjY') > 0;  -- antes: Receta Celíaca 117
UPDATE `Recetas` SET `nombre` = 'Pan de molde sin gluten' WHERE `id_receta` = 217 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'nYXcPt3UH8c') > 0;  -- antes: Receta Celíaca 118
UPDATE `Recetas` SET `nombre` = 'Galletas saladas sin gluten' WHERE `id_receta` = 218 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'XM2_YfOech4') > 0;  -- antes: Receta Celíaca 119
UPDATE `Recetas` SET `nombre` = 'Sopa paraguaya' WHERE `id_receta` = 219 AND INSTR(`video_url` COLLATE utf8mb4_bin, '-FljRRJ0QWc') > 0;  -- antes: Receta Celíaca 120
UPDATE `Recetas` SET `nombre` = 'Pan vegano en olla sin gluten' WHERE `id_receta` = 220 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'aAw9TkjOhyA') > 0;  -- antes: Receta Celíaca 121
UPDATE `Recetas` SET `nombre` = 'Pizza sin gluten' WHERE `id_receta` = 221 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'EjmD1-4lkEs') > 0;  -- antes: Receta Celíaca 122
UPDATE `Recetas` SET `nombre` = 'Chipá en licuadora' WHERE `id_receta` = 222 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'rFUbMUTT_aw') > 0;  -- antes: Receta Celíaca 123
UPDATE `Recetas` SET `nombre` = 'Arepas de polenta' WHERE `id_receta` = 223 AND INSTR(`video_url` COLLATE utf8mb4_bin, '9psuz-gxXiE') > 0;  -- antes: Receta Celíaca 124
UPDATE `Recetas` SET `nombre` = 'Masa de tarta sin TACC' WHERE `id_receta` = 224 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'APZ8jtLHHNg') > 0;  -- antes: Receta Celíaca 125
UPDATE `Recetas` SET `nombre` = 'Pan de queso sin TACC' WHERE `id_receta` = 225 AND INSTR(`video_url` COLLATE utf8mb4_bin, '1zoi8Qs2tZE') > 0;  -- antes: Receta Celíaca 126
UPDATE `Recetas` SET `nombre` = 'Pan de papa sin gluten' WHERE `id_receta` = 226 AND INSTR(`video_url` COLLATE utf8mb4_bin, '_sC7KnrvDSU') > 0;  -- antes: Receta Celíaca 127
UPDATE `Recetas` SET `nombre` = 'Fideos caseros sin TACC' WHERE `id_receta` = 227 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'eHC7Of0lh2Q') > 0;  -- antes: Receta Celíaca 128
UPDATE `Recetas` SET `nombre` = 'Pan de sartén sin gluten' WHERE `id_receta` = 228 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'dZKWHKfddcI') > 0;  -- antes: Receta Celíaca 129
UPDATE `Recetas` SET `nombre` = 'Pan integral sin gluten' WHERE `id_receta` = 229 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'r8b0jpPJQ7o') > 0;  -- antes: Receta Celíaca 130
UPDATE `Recetas` SET `nombre` = 'Pizza sin gluten con harinas integrales' WHERE `id_receta` = 230 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'HLHskgYc_I0') > 0;  -- antes: Receta Celíaca 131
UPDATE `Recetas` SET `nombre` = 'Pizza de arroz sin harina' WHERE `id_receta` = 231 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'JXR_l7oE9U4') > 0;  -- antes: Receta Celíaca 132
UPDATE `Recetas` SET `nombre` = 'Humita en olla' WHERE `id_receta` = 232 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'hGVz7jA2mHU') > 0;  -- antes: Receta Celíaca 133
UPDATE `Recetas` SET `nombre` = 'Panqueques de espinaca sin gluten' WHERE `id_receta` = 233 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'w6_SilZ1zpo') > 0;  -- antes: Receta Celíaca 134
UPDATE `Recetas` SET `nombre` = 'Pan sin gluten de corteza fina' WHERE `id_receta` = 234 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'HSOcioUr1U0') > 0;  -- antes: Receta Celíaca 135
UPDATE `Recetas` SET `nombre` = 'Torre de panqueques sin gluten' WHERE `id_receta` = 235 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'TEFgTd30C5c') > 0;  -- antes: Receta Celíaca 136
UPDATE `Recetas` SET `nombre` = 'Pionono sin TACC' WHERE `id_receta` = 236 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'eDXxPnJzjl0') > 0;  -- antes: Receta Celíaca 137
UPDATE `Recetas` SET `nombre` = 'Pan de miga integral sin gluten' WHERE `id_receta` = 237 AND INSTR(`video_url` COLLATE utf8mb4_bin, '7JlkOum5jzs') > 0;  -- antes: Receta Celíaca 138
UPDATE `Recetas` SET `nombre` = 'Pan de miga sin TACC' WHERE `id_receta` = 238 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'IV9chw2Pgy4') > 0;  -- antes: Receta Celíaca 139
UPDATE `Recetas` SET `nombre` = 'Masa de empanadas sin TACC' WHERE `id_receta` = 239 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'TKYc0jky0Jc') > 0;  -- antes: Receta Celíaca 140
UPDATE `Recetas` SET `nombre` = 'Quipe sin gluten' WHERE `id_receta` = 240 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'uY066f0yG34') > 0;  -- antes: Receta Celíaca 141
UPDATE `Recetas` SET `nombre` = 'Galletitas de queso sin gluten' WHERE `id_receta` = 241 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'pQqYhKykVA0') > 0;  -- antes: Receta Celíaca 142
UPDATE `Recetas` SET `nombre` = 'Buñuelos de espinaca sin gluten' WHERE `id_receta` = 242 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'ymRCw7MiAcQ') > 0;  -- antes: Receta Celíaca 143
UPDATE `Recetas` SET `nombre` = 'Pizza de sartén sin gluten' WHERE `id_receta` = 243 AND INSTR(`video_url` COLLATE utf8mb4_bin, '4yHmgpCCzxs') > 0;  -- antes: Receta Celíaca 144
UPDATE `Recetas` SET `nombre` = 'Hamburguesas de pescado sin gluten' WHERE `id_receta` = 244 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'LyKzqCwNAhE') > 0;  -- antes: Receta Celíaca 145
UPDATE `Recetas` SET `nombre` = 'Ñoquis de papa, remolacha y acelga sin gluten' WHERE `id_receta` = 245 AND INSTR(`video_url` COLLATE utf8mb4_bin, '6aM8rXXVKTc') > 0;  -- antes: Receta Celíaca 146
UPDATE `Recetas` SET `nombre` = 'Sorrentinos sin gluten' WHERE `id_receta` = 247 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'CYsa5QAsDtQ') > 0;  -- antes: Receta Celíaca 148
UPDATE `Recetas` SET `nombre` = 'Palitos salados sin gluten' WHERE `id_receta` = 248 AND INSTR(`video_url` COLLATE utf8mb4_bin, '32O-FK6USAU') > 0;  -- antes: Receta Celíaca 149
UPDATE `Recetas` SET `nombre` = 'Muffins salados sin gluten' WHERE `id_receta` = 249 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'y7BY9AjkVfY') > 0;  -- antes: Receta Celíaca 150
UPDATE `Recetas` SET `nombre` = 'Pan de molde sin gluten y sin lactosa' WHERE `id_receta` = 250 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'wMSh-9o2ha4') > 0;  -- antes: Receta Celíaca 151
UPDATE `Recetas` SET `nombre` = 'Pan para panchos sin gluten' WHERE `id_receta` = 251 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Uwi9UQ-wUNw') > 0;  -- antes: Receta Celíaca 152
UPDATE `Recetas` SET `nombre` = 'Pan sin gluten esponjoso y elástico' WHERE `id_receta` = 252 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'ne9XD97RapU') > 0;  -- antes: Receta Celíaca 153
-- ─── VEGANA ───
UPDATE `Recetas` SET `nombre` = 'Receta Nº 1' WHERE `id_receta` = 400 AND INSTR(`video_url` COLLATE utf8mb4_bin, '9c2fJZ47xXs') > 0;  -- antes: Receta Vegana 1
UPDATE `Recetas` SET `nombre` = 'Seitán relleno' WHERE `id_receta` = 401 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'v6aWMO3UQ08') > 0;  -- antes: Receta Vegana 2
UPDATE `Recetas` SET `nombre` = 'Pan de lentejas' WHERE `id_receta` = 402 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'y-P-7-8ECMQ') > 0;  -- antes: Receta Vegana 3
UPDATE `Recetas` SET `nombre` = 'Receta Nº 4' WHERE `id_receta` = 403 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'c_X5DGnXEto') > 0;  -- antes: Receta Vegana 4
UPDATE `Recetas` SET `nombre` = 'Receta Nº 5' WHERE `id_receta` = 404 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'PRoOYgbn3nM') > 0;  -- antes: Receta Vegana 5
UPDATE `Recetas` SET `nombre` = 'Receta Nº 6' WHERE `id_receta` = 405 AND INSTR(`video_url` COLLATE utf8mb4_bin, '8N5JDV-hYw8') > 0;  -- antes: Receta Vegana 6
UPDATE `Recetas` SET `nombre` = 'Receta Nº 7' WHERE `id_receta` = 406 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'ocLOAo3CnC0') > 0;  -- antes: Receta Vegana 7
UPDATE `Recetas` SET `nombre` = 'Receta Nº 8' WHERE `id_receta` = 407 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'X6-1H9jakZE') > 0;  -- antes: Receta Vegana 8
UPDATE `Recetas` SET `nombre` = 'Hamburguesa vegana de camote y frijoles' WHERE `id_receta` = 408 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'PxkCjmwuZEE') > 0;  -- antes: Receta Vegana 9
UPDATE `Recetas` SET `nombre` = 'Receta Nº 10' WHERE `id_receta` = 409 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'y9VhaoCA8-A') > 0;  -- antes: Receta Vegana 10
UPDATE `Recetas` SET `nombre` = 'Salsa tampico vegana' WHERE `id_receta` = 411 AND INSTR(`video_url` COLLATE utf8mb4_bin, '5iYqYjDlBjY') > 0;  -- antes: Receta Vegana 12
UPDATE `Recetas` SET `nombre` = 'Ensalada de verano' WHERE `id_receta` = 412 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'nnKtmJ6W_XI') > 0;  -- antes: Receta Vegana 13
UPDATE `Recetas` SET `nombre` = 'Guiso en caldillo de tomate' WHERE `id_receta` = 413 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'tMkiyIAY3pU') > 0;  -- antes: Receta Vegana 14
UPDATE `Recetas` SET `nombre` = 'Lentejas con salsa quesosa' WHERE `id_receta` = 414 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'DhncWkJ5U5k') > 0;  -- antes: Receta Vegana 15
UPDATE `Recetas` SET `nombre` = 'Hummus negro' WHERE `id_receta` = 415 AND INSTR(`video_url` COLLATE utf8mb4_bin, '64d6L_uencE') > 0;  -- antes: Receta Vegana 16
UPDATE `Recetas` SET `nombre` = 'Receta Nº 17' WHERE `id_receta` = 416 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'bO_66QjftWs') > 0;  -- antes: Receta Vegana 17
UPDATE `Recetas` SET `nombre` = 'Mole oaxaqueño vegano' WHERE `id_receta` = 417 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'Se2dsV_iLws') > 0;  -- antes: Receta Vegana 18
UPDATE `Recetas` SET `nombre` = 'Tortillas de quinoa' WHERE `id_receta` = 418 AND INSTR(`video_url` COLLATE utf8mb4_bin, '7SwzYlrenF8') > 0;  -- antes: Receta Vegana 19
UPDATE `Recetas` SET `nombre` = 'Papas con acelga y cebolla' WHERE `id_receta` = 419 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'xKx0YO7Opps') > 0;  -- antes: Receta Vegana 20
-- ─── VEGETARIANA ───
UPDATE `Recetas` SET `nombre` = 'Ensalada de la casa con aderezo de ajonjolí' WHERE `id_receta` = 500 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'yTUWFW5wH0c') > 0;  -- antes: Receta Vegetariana 1
UPDATE `Recetas` SET `nombre` = 'Aderezo de aguacate' WHERE `id_receta` = 501 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'W31xiZbAQ4g') > 0;  -- antes: Receta Vegetariana 2
UPDATE `Recetas` SET `nombre` = 'Aderezo de mostaza' WHERE `id_receta` = 502 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'PZ7SYya2qto') > 0;  -- antes: Receta Vegetariana 3
UPDATE `Recetas` SET `nombre` = 'Aderezo de cilantro con tofu' WHERE `id_receta` = 503 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'GDtz88mH0jE') > 0;  -- antes: Receta Vegetariana 4
UPDATE `Recetas` SET `nombre` = 'Aderezo de mango con cilantro' WHERE `id_receta` = 504 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'CP6eY3pmRe8') > 0;  -- antes: Receta Vegetariana 5
UPDATE `Recetas` SET `nombre` = 'Salsa de cacahuate estilo morelense' WHERE `id_receta` = 505 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'pN_0O76x22g') > 0;  -- antes: Receta Vegetariana 6
UPDATE `Recetas` SET `nombre` = 'Mantequilla de ajo sin lácteos' WHERE `id_receta` = 506 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'PkDN3BS3TKo') > 0;  -- antes: Receta Vegetariana 7
UPDATE `Recetas` SET `nombre` = 'Mantequilla con pimiento morrón' WHERE `id_receta` = 507 AND INSTR(`video_url` COLLATE utf8mb4_bin, '9Dn0C6FWw_w') > 0;  -- antes: Receta Vegetariana 8
UPDATE `Recetas` SET `nombre` = 'Mayonesa casera' WHERE `id_receta` = 508 AND INSTR(`video_url` COLLATE utf8mb4_bin, 'FOn0ucxd7l0') > 0;  -- antes: Receta Vegetariana 9

COMMIT;
