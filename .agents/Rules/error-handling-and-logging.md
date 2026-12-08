# Reglas de Manejo de Errores, Resiliencia y Logging

## 1. Resiliencia y Aislamiento de Fallas (RNF-CON-02 a RNF-CON-04, RNF-COM-06)

- **Aislamiento Funcional (Graceful Degradation):** Un fallo en una función secundaria o servicio externo jamás debe romper el resto del sistema.
  - Si el servicio externo de exportación a Excel (webhook) falla o se encuentra caído, las funciones esenciales (navegar recetas, buscar, ver detalles y usar la calculadora) deben continuar funcionando con total normalidad (RNF-COM-06).
  - Si un video de YouTube no carga, está restringido o es privado, la tarjeta y la información de la receta deben permanecer accesibles con un aviso visual amigable (RNF-CON-04).
- **Gestión de Errores en Webhook de Exportación (RNF-CON-02, RNF-CON-03):**
  - Implementar un tiempo máximo de espera estricto (*timeout* de 15 segundos) en la petición al webhook para no bloquear la interfaz.
  - Si la llamada falla o se agota el tiempo de espera, mostrar una notificación clara con opción de reintento.
  - **Preservación de Estado:** Prohibido resetear o vaciar la lista de mercadería ante un error de red o timeout; los datos acumulados deben conservarse intactos para permitir reintentos.

## 2. Integridad de Datos y Manejo de Información Incompleta (RN-06, RN-08, RNF-CON-05, RNF-CON-06)

- **Cero Datos Inventados (RNF-CON-05):** Si falta el dato nutricional o calórico de un ingrediente o receta, está estrictamente prohibido mostrar estimaciones inventadas o valores por defecto engañosos. Se debe indicar explícitamente `"Información nutricional no disponible"` o `"Total calórico parcial"` (RN-08).
- **Principio de Máxima Seguridad en Celiaquía (RN-06, RNF-CON-06):**
  - Ante cualquier ingrediente con estado desconocido o dependiente de la marca comercial, no se asume libre de gluten bajo ninguna circunstancia.
  - La receta no podrá ostentar la etiqueta `Apto celíacos` a menos que el 100% de sus ingredientes estén validados como libres de gluten (RN-01).

## 3. Mensajes al Usuario Orientados a la Acción (RNF-USA-06)

- Todo mensaje de error o pantalla vacía debe orientar a una solución práctica e intuitiva.
  - Búsqueda/filtros sin resultados: `"No encontramos recetas con los filtros seleccionados. Probá quitando alguno de los filtros o modificando la búsqueda."`
  - Falla de webhook: `"No se pudo generar la planilla de Excel en este momento. Por favor, verificá tu conexión y volvé a intentar."`

## 4. Auditoría, Niveles de Logging y Privacidad (RNF-SEG-09, RNF-CON-09)

- **Cero Datos Personales en Logs (RNF-SEG-09):** Queda estrictamente prohibido registrar en logs de consola o almacenamiento datos personales (PII) o condiciones de salud del usuario (por ejemplo, registrar si un usuario específico es celíaco o sus filtros seleccionados asociados a su identidad).
- **Niveles de Log:**
  - `error`: Exclusivo para fallas de red, inconsistencias en validación de datos o excepciones no controladas.
  - `warn`: Para ingredientes sin datos nutricionales o respuestas lentas del webhook.
  - Eliminar o deshabilitar cualquier `console.log` o salida de depuración antes de hacer commit a la rama `main`.
