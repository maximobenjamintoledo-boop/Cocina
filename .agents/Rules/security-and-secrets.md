# Reglas de Seguridad, Privacidad y Manejo de Secretos

## 1. Cero Secretos en Código y Manejo de Webhooks (RNF-SEG-03, RNF-SEG-04)
- **Código de Navegador Público:** Dado que el código cliente es completamente accesible al usuario final, está terminantemente prohibido incluir API Keys privadas, tokens de acceso o credenciales en el frontend.
- **Seguridad del Webhook de Exportación (RNF-SEG-03):** La URL del webhook de exportación a Excel solo debe ejecutar la generación de la planilla; no debe otorgar acceso a operaciones destructivas ni de base de datos. Si el servicio requiere cabeceras con secretos o autenticación, debe interponerse un servicio backend o función serverless como proxy.
- **Minimización de Datos (RNF-SEG-04):** El payload enviado al webhook se limita estrictamente a la lista de mercadería consolidada (`nombre_ingrediente`, `cantidad`, `unidad`). Jamás enviar nombres, correos, direcciones IP ni datos de perfil.

## 2. Prevención de Inyección y Sanitización de Datos (RNF-SEG-02)
- **Defensa contra XSS (Cross-Site Scripting):** Todo texto ingresado por el usuario (por ejemplo, términos de búsqueda en el input de recetas) o consumido desde orígenes de datos debe ser tratado como no confiable.
- **Renderizado Seguro:**
  - Evitar el uso inseguro de `innerHTML` concatenando cadenas de texto crudo sin sanear.
  - Priorizar el uso de `textContent`, creación programática de nodos (`document.createElement`) o librerías de sanitización (como DOMPurify) antes de renderizar contenido dinámico en el DOM.

## 3. Control de Frecuencia y Tamaño de Payloads (RNF-SEG-05, RNF-ESC-05)
- **Protección contra Abusos en Exportación:** Validar los datos antes del envío:
  - Limitar la lista de mercadería a un máximo de 100 ítems por exportación (RNF-ESC-05).
  - Implementar bloqueo de botón / debouncing (`disabled` durante la llamada activa) para impedir peticiones concurrentes o ráfagas involuntarias de clics al webhook.

## 4. Política de Seguridad de Contenido y Tráfico Seguro (RNF-SEG-01, RNF-SEG-06)
- **HTTPS Exclusivo (RNF-SEG-01):** Todo el tráfico web y peticiones de red deben servirse bajo protocolo HTTPS.
- **Content Security Policy (CSP) (RNF-SEG-06):** Definir reglas CSP restrictivas permitiendo únicamente orígenes explícitamente autorizados:
  - Scripts y estilos: orígenes propios y fuentes oficiales (Google Fonts).
  - Imágenes y miniaturas: dominio propio y servidores de YouTube (`img.youtube.com`, `i.ytimg.com`).
  - Videos embebidos: iframe únicamente hacia `www.youtube.com` o `www.youtube-nocookie.com`.
  - Conexiones (`connect-src`): únicamente hacia el endpoint de webhook autorizado.

## 5. Privacidad y Protección de Datos de Salud (RNF-SEG-09)
- **No Rastreo de Condiciones de Salud:** La aplicación no recopila, registra ni vincula la condición médica (ej. ser celíaco) ni las preferencias dietéticas con la identidad de ninguna persona. Los filtros actúan en memoria de sesión o almacenamiento local anónimo.

## 6. Control de Acceso y Gestión de Contenido (RNF-SEG-08, RF-P12)
- Si se habilita la interfaz de administración (RF-P12 / Administradores):
  - El acceso requiere autenticación obligatoria y contraseñas hasheadas (`password_hash`).
  - La modificación de etiquetas dietéticas y datos nutricionales queda restringida a roles autorizados con verificación previa de coherencia (RN-01 a RN-05).
