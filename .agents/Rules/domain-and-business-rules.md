# Reglas de Dominio, Base de Datos y Lógica de Negocio

Este documento resume el modelo de datos, los valores permitidos y las reglas de negocio formalizadas en los documentos de **Requerimientos Funcionales** y **Requerimientos No Funcionales** de *Cocina para Todos*.

---

## 1. Reglas de Negocio Oficiales (RN-01 a RN-09)

| Código | Regla |
| :--- | :--- |
| **RN-01** | Una receta es `Apto celíacos` **únicamente** si el 100 % de sus ingredientes están confirmados como libres de gluten. |
| **RN-02** | Una receta es `Vegetariana` si no contiene carnes, pescados ni derivados directos de ellos (caldos de carne, grasa animal, etc.). |
| **RN-03** | Una receta es `Vegana` si no contiene ningún ingrediente de origen animal (sin carnes, pescados, lácteos, huevos ni miel). |
| **RN-04** | Toda receta clasificada como `Vegana` es automáticamente considerada `Vegetariana`. |
| **RN-05** | Los ingredientes se clasifican con sus propiedades intrínsecas; las etiquetas de la receta se derivan o validan a partir del catálogo de ingredientes. |
| **RN-06** | Un ingrediente de cumplimiento dudoso o dependiente de la marca comercial no se asume libre de gluten y debe marcarse con advertencia (*"Verificar que el envase indique Sin TACC"*). |
| **RN-07** | $\text{Calorías por porción} = \frac{\text{Calorías totales de la receta}}{\text{Cantidad de porciones base}}$. Al variar comensales, las calorías por porción no se alteran. |
| **RN-08** | Si falta información nutricional de algún ingrediente, el total calórico se reporta como parcial o no disponible; **nunca se inventan valores**. |
| **RN-09** | La información nutricional es orientativa y debe acompañarse del aviso legal correspondiente. |

---

## 2. Modelo de Datos y Esquema de Entidades (Sección 9 RF)

### Tablas Principales
1. **`Recetas`**: `id_receta (PK)`, `nombre`, `descripcion`, `instrucciones`, `imagen_url`, `video_url`, `porciones_base`, `publicado`, `riesgo_contaminacion`.
2. **`Categorias`**: `id_categoria (PK)`, `nombre`, `descripcion`.
3. **`Receta_categoria`**: `id_receta (PK, FK)`, `id_categoria (PK, FK)`.
4. **`Ingredientes`**: `id_ingrediente (PK)`, `nombre`, `origen_animal`, `contiene_carne_pescado`, `estado_gluten`.
5. **`Receta_Ingredientes`**: `id_linea (PK)`, `id_receta (FK)`, `id_ingrediente (FK)`, `cantidad`, `id_unidad (FK)`.
6. **`Unidades`**: `id_unidad (PK)`, `nombre`, `abreviatura`, `tipo`.
7. **`Conversiones`**: `id_conversion (PK)`, `id_ingrediente (FK)`, `id_unidad (FK)`, `gramos_equivalentes` (permite convertir a gramos para cálculos calóricos).
8. **`Nutricion`**: `id_nutricion (PK)`, `id_ingrediente (FK)`, `calorias_100g`, `fuente`, `fecha_actualizacion`.
9. **`Etiquetas`**: `id_etiqueta (PK)`, `nombre`, `descripcion`.
10. **`Receta_etiqueta`**: `id_receta (PK, FK)`, `id_etiqueta (PK, FK)`, `validada`, `observaciones`.
11. **`Administradores`**: `id_admin (PK)`, `nombre`, `email`, `password_hash`.
12. **`Listas_mercaderia`**: `id_lista (PK)`, `fecha_creacion`, `estado`.
13. **`Items_mercaderia`**: `id_item (PK)`, `id_lista (FK)`, `id_ingrediente (FK)`, `cantidad`, `id_unidad`.

---

## 3. Valores Permitidos por Campo (Sección 9.2 RF)

| Campo | Valores Permitidos | Descripción / Uso |
| :--- | :--- | :--- |
| `publicado` | `TRUE` / `FALSE` | Visibilidad de la receta para usuarios generales. |
| `riesgo_contaminacion` | `TRUE` / `FALSE` | Alerta de posible contaminación cruzada en el entorno de preparación. |
| `origen_animal` | `TRUE` / `FALSE` | Clasificación de ingrediente proveniente de animales (lácteos, huevos, etc.). |
| `contiene_carne_pescado`| `TRUE` / `FALSE` | Clasificación de ingrediente que contiene carnes rojas, aves o pescados. |
| `estado_gluten` | `Contiene` / `Sin gluten verificado` / `Desconocido` | Condición del ingrediente respecto del gluten / TACC. |
| `validada` | `TRUE` / `FALSE` | Indica si una etiqueta dietética fue auditada por administración. |
| `tipo` (Unidades) | `Masa` / `Volumen` / `Unidad` | Tipo de unidad de medida. |
| `estado` (Mercadería) | `Pendiente` / `Exportada` / `Error` | Ciclo de vida de la lista enviada al webhook. |
| `nombre` (Etiquetas) | `Apto celíacos` / `Vegetariana` / `Vegana` / `Fitness` | Clasificación dietética oficial. |
| `nombre` (Categorías) | `Postres` / `Carnes` / `Pastas` / `Ensaladas` | Categorización culinaria base. |

---

## 4. Casos de Uso (CU-01 a CU-09, Sección 12 RNF)

- **CU-01:** Explorar por categorías (RF-A01).
- **CU-02:** Buscar recetas por término de búsqueda (RF-A02).
- **CU-03:** Ver receta y su video (carga bajo demanda, RF-A03, RF-A04).
- **CU-04:** Calcular cantidades y calorías por comensales (reactivo ≤ 100 ms, RF-A05, RF-P09).
- **CU-05:** Exportar mercadería a Excel vía webhook externo (con timeout de 15 s, reintento y sin perder datos, RF-A06, RF-P11).
- **CU-06:** Filtrar por tipo de dieta (Apto celíacos, Vegetariana, Vegana, Fitness, RF-P01 a RF-P06).
- **CU-07:** Ver información nutricional (calorías totales, por porción y por ingrediente, RF-P07, RF-P08, RF-P10).
- **CU-08:** Cargar y editar recetas (área administrativa protegida, RF-P12).
- **CU-09:** Validar etiquetas dietéticas automáticamente antes de publicar (RF-P01, RF-P03, RF-P12).

