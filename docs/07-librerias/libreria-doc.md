# Toastify-js

## Identificación

- **Nombre:** Toastify-js
- **Versión:** 1.12.0
- **Distribución:** CDN de jsDelivr
- **Uso:** notificaciones breves de confirmación en Mini Letterboxd.

## Justificación

Toastify-js es liviana, no requiere dependencias adicionales y permite dar
feedback visual inmediato sin interrumpir la navegación. Sus avisos están
personalizados con el fondo oscuro y los acentos verde y azul del tema. El
feedback accesible que ya se muestra en el DOM se mantiene; el helper no-op
cuando la librería no está disponible, como ocurre en el runner Jasmine.

## Instalación vía CDN

El CSS se carga de forma no bloqueante: usa `media="print"` hasta que termina
la descarga y, al cargar, cambia a `media="all"`. El bloque `<noscript>` conserva
una hoja estándar si JavaScript está deshabilitado. Ambos enlaces preservan SRI
y `crossorigin="anonymous"`. El JavaScript usa `defer` para no bloquear el
parseo del documento. Esta optimización responde al hallazgo de render-blocking
de Toastify en TC13 (Issue #127).

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/toastify-js@1.12.0/src/toastify.min.css"
  integrity="sha384-GSJP6bR4yv1SbLGhL+ntxb4LDi6RC5j8eM8OAh5lwPYdvj9cflIWJiFZdAFr2gyP"
  crossorigin="anonymous"
  media="print"
  onload="this.media='all'"
/>
<noscript>
  <link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/toastify-js@1.12.0/src/toastify.min.css"
    integrity="sha384-GSJP6bR4yv1SbLGhL+ntxb4LDi6RC5j8eM8OAh5lwPYdvj9cflIWJiFZdAFr2gyP"
    crossorigin="anonymous"
  />
</noscript>
<script
  defer
  src="https://cdn.jsdelivr.net/npm/toastify-js@1.12.0/src/toastify.min.js"
  integrity="sha384-HV48j9xMNfX80v1dhiML90VeD4a38xrehnBK+dNSSe8P4fija/zP36u52q7TpB6O"
  crossorigin="anonymous"
></script>
```

La aplicación encapsula la llamada global en `js/utils/notifications.js`.
`showToast(message, type)` admite los tipos `success`, `warning`, `error` e
`info`, con `info` como valor predeterminado.

## Ejemplos usados en el proyecto

### Agregar o quitar un título de Favoritos

En `js/script.js`, el aviso refleja el título y la acción confirmada:

```js
const message = isFavorite
  ? `${content.getTitle()} se agregó a Favoritos.`
  : `${content.getTitle()} se quitó de Favoritos.`;
renderMessage(document.getElementById("library-feedback"), message, "success");
showToast(message, "success");
```

### Cambiar el estado o calificación en Biblioteca

Tras guardar correctamente una actualización:

```js
showToast("Estado de visualización actualizado.", "success");
// Al guardar una calificación válida:
showToast("Calificación guardada.", "success");
```

### Preparar una exportación de Mi Lista

Al preparar el formato seleccionado para copiar o compartir:

```js
showToast("Mi Lista está lista para compartir.", "success");
```

## Evidencias visuales

- Toast al agregar o quitar un título de Mi Lista:
  ![Toast de Mi Lista](screenshots/toast-mi-lista.png)
- Toast al confirmar una acción de Biblioteca:
  ![Toast de Biblioteca](screenshots/toast-biblioteca.png)
