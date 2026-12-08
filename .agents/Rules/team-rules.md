# Reglas de Trabajo en Equipo, Metas de Calidad y Desarrollo

## 1. Trazabilidad con Requerimientos (RF y RNF)
- **Alineación con Especificaciones:** Todo desarrollo, corrección o refactorización debe responder y documentar trazabilidad con los códigos oficiales:
  - **Funcionales Actuales (RF-A01 a RF-A06):** Categorías, Buscador, Tarjetas, Videos, Calculadora por comensales, Exportar a Excel por webhook.
  - **Funcionales Propuestos (RF-P01 a RF-P12):** Etiquetas dietéticas (Apto celíacos, Vegetariana, Vegana, Fitness), Filtro combinado, Información nutricional (calorías totales, por porción y por ingrediente), Calculadora calórica por comensales, Exportación ampliada, Gestión administrativa.
  - **No Funcionales (RNF-XXX):** Rendimiento (REN), Seguridad (SEG), Usabilidad/Accesibilidad (USA), Compatibilidad (COM), Mantenibilidad (MAN), Escalabilidad (ESC), Confiabilidad (CON), Aspectos Legales (LEG).

## 2. Metas de Rendimiento Obligatorias (RNF-REN-01 a RNF-REN-05)
- **Carga Inicial Rápida (RNF-REN-01):** Tiempo de carga de la página principal ≤ 3 segundos en conexión móvil 4G hasta permitir interacción.
- **Respuesta de Filtros y Búsqueda (RNF-REN-02):** El buscador y los filtros de categorías/dietas deben responder en ≤ 200 ms desde que la persona escribe o selecciona una opción.
- **Recálculo Reactivo (RNF-REN-03):** Al cambiar la cantidad de comensales en la calculadora, las cantidades de ingredientes y las calorías totales deben recalcularse en ≤ 100 ms **sin recargar la página**.
- **Carga Diferida de Medios (RNF-REN-04, RNF-REN-05):**
  - Los videos de YouTube deben cargarse bajo demanda (usar miniaturas estáticas y embeber el reproductor iframe solo cuando la persona lo solicite).
  - Imágenes optimizadas con peso ≤ 150 KB por imagen de tarjeta.

## 3. Cumplimiento Estricto de Reglas de Negocio (RN-01 a RN-09)
Las siguientes reglas deben estar centralizadas en el módulo de nutrición y dietas (`nutrition-diet`):
1. **RN-01 (Celiaquía):** Una receta es `Apto celíacos` **únicamente** si el 100 % de sus ingredientes son libres de gluten comprobados.
2. **RN-02 (Vegetariana):** Excluye carnes, pescados y caldos/derivados directos de estos.
3. **RN-03 (Vegana):** Excluye cualquier ingrediente de origen animal (carnes, lácteos, huevos, miel, etc.).
4. **RN-04 (Coherencia Vegana-Vegetariana):** Toda receta clasificada como vegana es automáticamente considerada vegetariana.
5. **RN-05 (Catálogo Único):** Las propiedades dietéticas y calóricas pertenecen al catálogo de ingredientes; las etiquetas de las recetas se derivan o validan a partir de ellos.
6. **RN-06 (Criterio Estricto ante Incertidumbre):** Ingrediente con estado dudoso o dependiente de marca comercial no se asume libre de gluten y se marca con advertencia ("Verificar Sin TACC").
7. **RN-07 (Cálculo Calórico):** $\text{Calorías por porción} = \frac{\text{Calorías totales de la receta}}{\text{Cantidad de porciones base}}$. Al cambiar comensales, las calorías por porción se mantienen fijas; solo cambian las calorías totales y por ingrediente (RF-P09).
8. **RN-08 (Transparencia en Vacíos):** Si falta información nutricional de un ingrediente, el total se reporta como "parcial" y jamás se inventan valores.
9. **RN-09 (Aviso Legal):** Toda cifra nutricional debe acompañarse de la leyenda sobre su carácter orientativo.

## 4. Flujo de Git y Control de `main`
- **Trabajo en `main`:** Verificar siempre estar en la rama `main` sincronizada (`git pull --ff-only`).
- **Commits Atómicos y Claros:** Convención *Conventional Commits* (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`), referenciando el código de requerimiento correspondiente (ej. `feat(calculator): calculate calories per diner RF-P09`).
- **Cero Código Roto en `main`:** Verificar build, formateo, sintaxis y tests antes de integrar cualquier cambio.

## 5. Verificación, Pruebas y Validación Automática (RNF-MAN-05, RNF-MAN-08)
- **Validación Automática de Coherencia de Datos (RNF-MAN-05):** Ejecutar pruebas o scripts de verificación que impidan inconsistencias (ej. una receta marcada como vegana que contenga un ingrediente con `origen_animal = true`, o apta celíacos con `contiene_gluten = true`).
- **Cobertura de Pruebas Automatizadas (RNF-MAN-08):** Mantener una cobertura mínima del 70 % en la lógica de negocio:
  - Pruebas unitarias de la calculadora (cantidades proporcionales y sumatoria de calorías exactas).
  - Pruebas del motor de filtros combinados (categoría AND dietas AND texto de búsqueda).
  - Pruebas del validador de etiquetas dietéticas.
- **Protocolo de Robustez (Code Destroyer & Optimizer):**
  - Protección estricta contra valores nulos/indefinidos (`?.`, `??`).
  - Protección contra clics múltiples en exportaciones asíncronas (`disabled` durante la llamada).
  - Cero dependencias innecesarias en el empaquetado.

## 6. Comunicación y Pair Programming
- **Claridad y Respuestas Directas:** Explicaciones sintéticas y técnicas.
- **Propuesta de 3 Alternativas Técnicas:** Ante decisiones de diseño o algoritmos no triviales, presentar 3 opciones concretas con ventajas y desventajas (rendimiento, mantenibilidad, escalabilidad).
- **Prohibido Inventar ante Incertidumbre:** Si existen dudas de requerimientos no resueltas en los documentos de RF/RNF (como las señaladas en la sección 8 y 15 de los documentos: parámetros de "fitness", fuente oficial de tablas calóricas o límites del webhook), consultar de inmediato a la persona usuaria antes de tomar una decisión arbitraria.
