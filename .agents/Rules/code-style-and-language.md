# Reglas de Estilo de Código, Arquitectura e Idioma

## 1. Idioma, Terminología y Nomenclatura
- **Código en Inglés:** Nombres de variables, funciones, módulos, clases, tipos y archivos deben escribirse en **inglés** (`recipes`, `calculateCalories`, `dietaryFilter.js`).
- **Interfaz y Mensajes en Español:** Todo texto visual visible para la persona usuaria debe estar en **español claro y rioplatense/latinoamericano**, respetando estrictamente el glosario oficial del proyecto (RNF-USA-08):
  - Usar `"comensales"` (no "personas" ni "invitados").
  - Usar `"porción"` / `"porciones"`.
  - Usar `"Apto celíacos"` / `"Sin TACC"` (trigo, avena, cebada y centeno).
  - Usar `"kcal"` para energía y calorías.
  - Términos de categorías y dietas exactos: `Postres`, `Carnes`, `Pastas`, `Ensaladas`, `Celíaco`, `Vegetariana`, `Vegana`, `Fitness`.
- **Convención de Nombres:** `PascalCase` para componentes y tipos/interfaces, `camelCase` para variables y funciones, y `kebab-case` para nombres de archivos y carpetas.

## 2. Arquitectura de Código y Separación de Responsabilidades (RNF-MAN-01 a RNF-MAN-03)
- **Monolito Modular en 3 Capas:**
  1. **Capa de Presentación (HTML/CSS):** Estructura semántica accesible y estilos visuales.
  2. **Capa de Lógica (JavaScript / TypeScript):** Módulos desacoplados organizados por función:
     - `catalog`: renderizado y control de tarjetas de recetas y videos.
     - `search-filters`: búsqueda de texto y filtrado por categorías y etiquetas dietéticas (RF-A01, RF-A02, RF-P02).
     - `calculator`: recálculo reactivo de ingredientes y calorías por comensales (RF-A05, RF-P09).
     - `nutrition-diet`: reglas de negocio (RN-01 a RN-09), cálculo de calorías y validación de dietas.
     - `export`: gestión de la lista de compras y llamada al webhook (RF-A06, RF-P11).
  3. **Capa de Datos (JSON / Catálogo):** Datos de recetas e ingredientes separados completamente de la lógica de programación (RNF-MAN-02).
- **Catálogo Único de Ingredientes (RNF-MAN-03):** Las propiedades dietéticas (`contiene_gluten`, `origen_animal`, `contiene_carne_pescado`, `calorias_100g`) residen en un catálogo único centralizado. Las recetas referencian ingredientes por ID, sin duplicar propiedades.

## 3. Calidad de Código y Tipado
- **Tipado Estricto:** Definir tipos e interfaces explícitos para todas las entidades (`Recipe`, `Ingredient`, `DietaryTag`, `NutritionData`, `CartItem`). Prohibido el uso de `any`.
- **Funciones Puras y Responsabilidad Única (SRP):** Los cálculos de porciones, conversiones a gramos y sumatoria de calorías deben ser funciones puras, determinísticas y testeables.
- **Precisión Numérica y Redondeo (RNF-CON-07):** Los cálculos internos deben mantener precisión flotante exacta; el redondeo se aplica **únicamente en la capa de presentación** (ej. calorías redondeadas a números enteros, cantidades de ingredientes a un máximo de 1 o 2 decimales si aplica).
- **Preservación y Documentación:** Documentar únicamente el porqué de decisiones complejas y mantener la coherencia con los códigos de requerimientos (RF-XXX / RNF-XXX).

## 4. Usabilidad, Accesibilidad y UI (RNF-USA-01 a RNF-USA-04, RNF-LEG-01, RNF-LEG-02)
- **Etiquetas Dietéticas Accesibles (RNF-USA-01):** Siempre deben identificarse con **texto e ícono**, nunca únicamente mediante color.
- **Advertencias Visibles de Inmediato (RNF-USA-02, RNF-LEG-02):** Para recetas para celíacos, la etiqueta `Apto celíacos` y las advertencias de contaminación cruzada y verificación de rótulo `"Verificar que el envase indique Sin TACC"` deben ser visibles directamente en la tarjeta/vista sin requerir acciones adicionales del usuario.
- **Aviso Legal Nutricional Obligatorio (RNF-USA-07, RNF-LEG-01):** La información calórica debe mostrar siempre la unidad (`kcal`), el marco de referencia (por porción o por receta) y la leyenda visible obligatoria: *"Los valores son orientativos y no reemplazan la consulta con un profesional de la salud"*.
- **Diseño Adaptable (Responsive) y Accesible (RNF-USA-03, RNF-USA-04):** Garantizar usabilidad fluida desde 320 px (móviles) hasta pantallas de escritorio. Cumplimiento WCAG 2.1 AA (contraste de color suficiente, etiquetas alt en imágenes, soporte de navegación completa con teclado y semántica ARIA).
