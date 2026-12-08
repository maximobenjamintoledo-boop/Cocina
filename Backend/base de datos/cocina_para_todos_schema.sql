-- ==============================================================================
-- Script de Creación de Base de Datos Relacional: Cocina para Todos
-- Motor: MySQL 8.0+ / MariaDB
-- Motor de Almacenamiento: InnoDB
-- Codificación: UTF-8 (utf8mb4 / utf8mb4_unicode_ci)
-- ==============================================================================

-- 1. Creación y selección de la base de datos
CREATE DATABASE IF NOT EXISTS `cocina_para_todos`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `cocina_para_todos`;

-- Desactivar temporalmente revisión de FK para evitar bloqueos en ejecuciones repetidas
SET FOREIGN_KEY_CHECKS = 0;

-- Borrado ordenado de tablas si ya existen (orden inverso de dependencias)
DROP TABLE IF EXISTS `Items_mercaderia`;
DROP TABLE IF EXISTS `Listas_mercaderia`;
DROP TABLE IF EXISTS `Receta_ingredientes`;
DROP TABLE IF EXISTS `Receta_etiqueta`;
DROP TABLE IF EXISTS `Receta_categoria`;
DROP TABLE IF EXISTS `Recetas`;
DROP TABLE IF EXISTS `Conversiones`;
DROP TABLE IF EXISTS `Nutricion`;
DROP TABLE IF EXISTS `Administradores`;
DROP TABLE IF EXISTS `Ingredientes`;
DROP TABLE IF EXISTS `Unidades`;
DROP TABLE IF EXISTS `Etiquetas`;
DROP TABLE IF EXISTS `Categorias`;

SET FOREIGN_KEY_CHECKS = 1;

-- ==============================================================================
-- BLOQUE 1: TABLAS INDEPENDIENTES / CATÁLOGOS BASE
-- ==============================================================================

-- 1.1 Tabla: Categorias
-- Almacena las agrupaciones culinarias principales (Postres, Carnes, Pastas, Ensaladas).
CREATE TABLE `Categorias` (
  `id_categoria` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único de la categoría',
  `nombre` VARCHAR(100) NOT NULL COMMENT 'Nombre de la categoría culinaria (ej. Postres, Carnes)',
  `descripcion` VARCHAR(255) NULL COMMENT 'Descripción orientativa del tipo de preparación',
  PRIMARY KEY (`id_categoria`),
  UNIQUE KEY `uk_categoria_nombre` (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Catálogo de categorías culinarias base';

-- 1.2 Tabla: Etiquetas
-- Almacena las clasificaciones dietéticas oficiales (Apto celíacos, Vegetariana, Vegana, Fitness).
CREATE TABLE `Etiquetas` (
  `id_etiqueta` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único de la etiqueta dietética',
  `nombre` VARCHAR(50) NOT NULL COMMENT 'Nombre de la dieta (Apto celíacos, Vegetariana, Vegana, Fitness)',
  `descripcion` VARCHAR(255) NULL COMMENT 'Criterio dietético y alcance de la etiqueta',
  PRIMARY KEY (`id_etiqueta`),
  UNIQUE KEY `uk_etiqueta_nombre` (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Catálogo de etiquetas y tipos de alimentación';

-- 1.3 Tabla: Unidades
-- Unidades de medida para cuantificar ingredientes (Masa, Volumen, Unidad).
CREATE TABLE `Unidades` (
  `id_unidad` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único de la unidad de medida',
  `nombre` VARCHAR(50) NOT NULL COMMENT 'Nombre completo (Gramos, Mililitros, Cucharada, Unidad)',
  `abreviatura` VARCHAR(15) NOT NULL COMMENT 'Abreviatura estándar (g, ml, cda, u)',
  `tipo` ENUM('Masa', 'Volumen', 'Unidad') NOT NULL COMMENT 'Naturaleza física de la medida según Sección 9.2 RF',
  PRIMARY KEY (`id_unidad`),
  UNIQUE KEY `uk_unidad_nombre` (`nombre`),
  UNIQUE KEY `uk_unidad_abreviatura` (`abreviatura`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Unidades de medida para ingredientes';

-- 1.4 Tabla: Ingredientes
-- Catálogo centralizado único de ingredientes con sus propiedades dietéticas e intrínsecas (RNF-MAN-03).
CREATE TABLE `Ingredientes` (
  `id_ingrediente` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único del ingrediente',
  `nombre` VARCHAR(150) NOT NULL COMMENT 'Nombre común del alimento/ingrediente',
  `origen_animal` BOOLEAN NOT NULL DEFAULT FALSE COMMENT 'TRUE si proviene de animales (huevos, leche, carnes, miel) [RN-03]',
  `contiene_carne_pescado` BOOLEAN NOT NULL DEFAULT FALSE COMMENT 'TRUE si contiene carnes rojas, aves o pescados [RN-02]',
  `estado_gluten` ENUM('Contiene', 'Sin gluten verificado', 'Desconocido') NOT NULL DEFAULT 'Desconocido' COMMENT 'Condición estricta de gluten según Sección 9.2 RF y RN-06',
  PRIMARY KEY (`id_ingrediente`),
  UNIQUE KEY `uk_ingrediente_nombre` (`nombre`),
  INDEX `idx_ingrediente_gluten` (`estado_gluten`),
  INDEX `idx_ingrediente_origen` (`origen_animal`, `contiene_carne_pescado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Catálogo maestro de ingredientes y propiedades dietéticas';

-- 1.5 Tabla: Administradores
-- Personal con permisos para auditar, gestionar recetas y validar etiquetas dietéticas (RF-P12, RNF-SEG-08).
CREATE TABLE `Administradores` (
  `id_admin` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único del administrador',
  `nombre` VARCHAR(100) NOT NULL COMMENT 'Nombre y apellido del administrador',
  `email` VARCHAR(150) NOT NULL COMMENT 'Correo electrónico para autenticación',
  `password_hash` VARCHAR(255) NOT NULL COMMENT 'Hash criptográfico de la contraseña (bcrypt/argon2)',
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Fecha de alta del usuario administrativo',
  PRIMARY KEY (`id_admin`),
  UNIQUE KEY `uk_admin_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Usuarios con permisos administrativos sobre recetas y catálogo';


-- ==============================================================================
-- BLOQUE 2: TABLAS DEPENDIENTES DE INGREDIENTES
-- ==============================================================================

-- 2.1 Tabla: Nutricion
-- Almacena la densidad calórica base de los ingredientes por cada 100 gramos (RF-P07, RF-P08).
CREATE TABLE `Nutricion` (
  `id_nutricion` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único del registro nutricional',
  `id_ingrediente` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando al ingrediente correspondiente',
  `calorias_100g` DECIMAL(7, 2) UNSIGNED NOT NULL COMMENT 'Kilocalorías por cada 100 gramos de ingrediente neto',
  `fuente` VARCHAR(150) NULL COMMENT 'Fuente bibliográfica o tabla de composición de alimentos (RNF-LEG-03)',
  `fecha_actualizacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Fecha de última verificación nutricional',
  PRIMARY KEY (`id_nutricion`),
  UNIQUE KEY `uk_nutricion_ingrediente` (`id_ingrediente`),
  CONSTRAINT `fk_nutricion_ingrediente`
    FOREIGN KEY (`id_ingrediente`) REFERENCES `Ingredientes` (`id_ingrediente`)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Datos calóricos y nutricionales base por cada 100g';

-- 2.2 Tabla: Conversiones
-- Permite transformar cualquier unidad (ej. taza, cucharada, unidad) a su equivalente en gramos para el cálculo calórico exacto.
CREATE TABLE `Conversiones` (
  `id_conversion` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único de la regla de conversión',
  `id_ingrediente` INT UNSIGNED NOT NULL COMMENT 'Ingrediente específico al que aplica la densidad/equivalencia',
  `id_unidad` INT UNSIGNED NOT NULL COMMENT 'Unidad de origen (volumen o pieza)',
  `gramos_equivalentes` DECIMAL(8, 3) UNSIGNED NOT NULL COMMENT 'Equivalente en gramos para 1 unidad de dicha medida',
  PRIMARY KEY (`id_conversion`),
  UNIQUE KEY `uk_conversion_ingrediente_unidad` (`id_ingrediente`, `id_unidad`),
  INDEX `idx_conversion_unidad` (`id_unidad`),
  CONSTRAINT `fk_conversiones_ingrediente`
    FOREIGN KEY (`id_ingrediente`) REFERENCES `Ingredientes` (`id_ingrediente`)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT `fk_conversiones_unidad`
    FOREIGN KEY (`id_unidad`) REFERENCES `Unidades` (`id_unidad`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Equivalencias en gramos para cálculo calórico por ingrediente y unidad';


-- ==============================================================================
-- BLOQUE 3: TABLAS RELACIONALES, PRINCIPALES Y TRANSACCIONALES
-- ==============================================================================

-- 3.1 Tabla: Recetas
-- Entidad central del sistema: platos, instrucciones, porciones base y banderas de seguridad alimentaria.
CREATE TABLE `Recetas` (
  `id_receta` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único de la receta',
  `nombre` VARCHAR(200) NOT NULL COMMENT 'Título de la receta',
  `descripcion` TEXT NULL COMMENT 'Breve introducción o reseña del plato',
  `instrucciones` TEXT NOT NULL COMMENT 'Procedimiento paso a paso para la elaboración',
  `imagen_url` VARCHAR(500) NULL COMMENT 'URL de la imagen de portada optimizada (<= 150 KB, RNF-REN-05)',
  `video_url` VARCHAR(500) NULL COMMENT 'Enlace o ID al video de YouTube (carga diferida, RNF-REN-04)',
  `porciones_base` SMALLINT UNSIGNED NOT NULL DEFAULT 1 COMMENT 'Cantidad de comensales/porciones para las que se calcularon los ingredientes',
  `publicado` BOOLEAN NOT NULL DEFAULT FALSE COMMENT 'TRUE si está visible para usuarios finales en el catálogo (RF-A01)',
  `riesgo_contaminacion` BOOLEAN NOT NULL DEFAULT FALSE COMMENT 'TRUE si requiere advertencia sobre contaminación cruzada por trazas de gluten [RNF-USA-02]',
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Fecha de registro de la receta',
  PRIMARY KEY (`id_receta`),
  INDEX `idx_recetas_publicado` (`publicado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Entidad principal con la información de las recetas';

-- 3.2 Tabla: Receta_categoria
-- Relación muchos a muchos (N:M) entre Recetas y Categorias culinarias.
CREATE TABLE `Receta_categoria` (
  `id_receta` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando a la receta',
  `id_categoria` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando a la categoría culinaria',
  PRIMARY KEY (`id_receta`, `id_categoria`),
  INDEX `idx_receta_categoria_cat` (`id_categoria`),
  CONSTRAINT `fk_rc_receta`
    FOREIGN KEY (`id_receta`) REFERENCES `Recetas` (`id_receta`)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT `fk_rc_categoria`
    FOREIGN KEY (`id_categoria`) REFERENCES `Categorias` (`id_categoria`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Asociación entre recetas y categorías culinarias';

-- 3.3 Tabla: Receta_etiqueta
-- Relación muchos a muchos (N:M) entre Recetas y Etiquetas dietéticas, con auditoría de validación.
CREATE TABLE `Receta_etiqueta` (
  `id_receta` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando a la receta',
  `id_etiqueta` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando a la etiqueta dietética',
  `validada` BOOLEAN NOT NULL DEFAULT FALSE COMMENT 'TRUE si fue verificada contra ingredientes por un administrador [RN-01 a RN-05]',
  `observaciones` VARCHAR(255) NULL COMMENT 'Notas del revisor o advertencias particulares (ej. verificar rotulado Sin TACC)',
  PRIMARY KEY (`id_receta`, `id_etiqueta`),
  INDEX `idx_receta_etiqueta_etiq` (`id_etiqueta`),
  CONSTRAINT `fk_re_receta`
    FOREIGN KEY (`id_receta`) REFERENCES `Recetas` (`id_receta`)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT `fk_re_etiqueta`
    FOREIGN KEY (`id_etiqueta`) REFERENCES `Etiquetas` (`id_etiqueta`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Asociación entre recetas y dietas con control de validación';

-- 3.4 Tabla: Receta_ingredientes (Líneas de ingredientes de la receta)
-- Relaciona cada receta con sus ingredientes, cantidades requeridas y unidades de medida (RF-A05).
CREATE TABLE `Receta_ingredientes` (
  `id_linea` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único de la línea de ingrediente',
  `id_receta` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando a la receta',
  `id_ingrediente` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando al ingrediente del catálogo',
  `cantidad` DECIMAL(8, 2) UNSIGNED NOT NULL COMMENT 'Cantidad numérica necesaria para las porciones_base',
  `id_unidad` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando a la unidad de medida',
  PRIMARY KEY (`id_linea`),
  UNIQUE KEY `uk_receta_ingrediente` (`id_receta`, `id_ingrediente`),
  INDEX `idx_ri_ingrediente` (`id_ingrediente`),
  INDEX `idx_ri_unidad` (`id_unidad`),
  CONSTRAINT `fk_ri_receta`
    FOREIGN KEY (`id_receta`) REFERENCES `Recetas` (`id_receta`)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT `fk_ri_ingrediente`
    FOREIGN KEY (`id_ingrediente`) REFERENCES `Ingredientes` (`id_ingrediente`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT `fk_ri_unidad`
    FOREIGN KEY (`id_unidad`) REFERENCES `Unidades` (`id_unidad`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Composición de ingredientes y cantidades por receta';

-- 3.5 Tabla: Listas_mercaderia
-- Registro de cabecera de las listas de compras generadas para exportar a Excel mediante webhook (RF-A06, RNF-CON-02).
CREATE TABLE `Listas_mercaderia` (
  `id_lista` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único de la lista de compras/mercadería',
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Fecha y hora en que el usuario generó la lista',
  `estado` ENUM('Pendiente', 'Exportada', 'Error') NOT NULL DEFAULT 'Pendiente' COMMENT 'Estado del procesamiento con el webhook externo',
  PRIMARY KEY (`id_lista`),
  INDEX `idx_listas_fecha` (`fecha_creacion`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Cabecera de listas de compras para exportación a Excel';

-- 3.6 Tabla: Items_mercaderia
-- Detalle de insumos consolidados que componen una lista de mercadería (máximo 100 ítems según RNF-ESC-05).
CREATE TABLE `Items_mercaderia` (
  `id_item` INT UNSIGNED AUTO_INCREMENT COMMENT 'Identificador único del ítem de compra',
  `id_lista` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando a la lista de mercadería',
  `id_ingrediente` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando al ingrediente a comprar',
  `cantidad` DECIMAL(8, 2) UNSIGNED NOT NULL COMMENT 'Cantidad total calculada según comensales',
  `id_unidad` INT UNSIGNED NOT NULL COMMENT 'Clave foránea referenciando a la unidad de medida correspondiente',
  PRIMARY KEY (`id_item`),
  INDEX `idx_im_lista` (`id_lista`),
  INDEX `idx_im_ingrediente` (`id_ingrediente`),
  INDEX `idx_im_unidad` (`id_unidad`),
  CONSTRAINT `fk_im_lista`
    FOREIGN KEY (`id_lista`) REFERENCES `Listas_mercaderia` (`id_lista`)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT `fk_im_ingrediente`
    FOREIGN KEY (`id_ingrediente`) REFERENCES `Ingredientes` (`id_ingrediente`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT `fk_im_unidad`
    FOREIGN KEY (`id_unidad`) REFERENCES `Unidades` (`id_unidad`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Líneas de insumos que componen una lista de mercadería a exportar';

