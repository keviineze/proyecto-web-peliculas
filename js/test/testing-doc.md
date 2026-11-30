# Pruebas automatizadas

## Ejecución

Desde la raíz del proyecto, inicia un servidor HTTP local:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000/js/test/test-runner.html` en el navegador. Jasmine 5.10.0 se carga desde `js/test/vendor/jasmine-5.10.0/` y ejecuta automáticamente las cinco suites. El servidor es necesario para que el navegador permita cargar los módulos ES.

## Suites

- `models.spec.js`: constructores, validaciones, operaciones, encapsulamiento y serialización de `Content`, `Catalog`, `LibraryEntry` y `Library`, incluidos JSON parcialmente inválido e IDs inexistentes.
- `storage.spec.js`: operaciones CRUD de `StorageAPI` en `localStorage` y `sessionStorage`, además de fallos simulados en lectura, eliminación, limpieza, listado y actualización, JSON corrupto, serialización y cuota excedida.
- `script.spec.js`: integración de la interfaz con el catálogo, la biblioteca, la búsqueda, los filtros de Mi Lista, los controles de calificación, compartir y la persistencia; incluye las verificaciones de prioridad y carga diferida de imágenes de RC6 y las opciones únicas del catálogo.
- `api.spec.js` _(Segundo Parcial)_: `ApiService.fetchCatalog()` con respuesta exitosa (lista y payload envuelto en `catalog`), error HTTP (404/500/403), error de red con conservación de `cause`, payload inválido, procesamiento con `map`/`filter`/`reduce` (`processCollection`, `filterByCategory`, `calculateStats`) e integración con el DOM (`showLoading`, `hideLoading`, `showError` con botón "Reintentar"). También valida la presencia y reducción del artefacto `apiService.min.js`. Mock de `fetch` mediante `spyOn(window, "fetch")`.
- `library.spec.js` _(Segundo Parcial)_: wrapper `showToast()` de `js/utils/notifications.js` sobre la librería externa **Toastify-js 1.12.0** — inicialización (carga vía CDN con SRI en `index.html`), precargas RC6, CSS no bloqueante RC8, configuración, funcionalidad principal, manejo de errores y interacción con Mi Lista/Favoritos.

Las suites se ejecutan en el navegador y el reporte de Jasmine muestra el total de specs y fallos.

## Limitaciones

- Las pruebas de interfaz usan un DOM reducido incluido en el runner; no validan el diseño visual completo de `index.html`. La única excepción es la regresión RC37, que aplica `css/bootstrap-overrides.css` y `css/bootstrap-compatible.css` en un Shadow DOM aislado para comprobar que los íconos del carrusel y del menú móvil tengan `background-image`.
- `library.spec.js` carga `index.html` vía `fetch` para validar la etiqueta del CDN, por lo que la suite requiere el servidor HTTP local (no corre sobre `file://`).

## Resultados y Evidencias

- **Última ejecución verificada:** 2026-11-30 — **111 specs, 0 failures (100% PASS)** en Jasmine 5.10.0. Incluye las regresiones RC37 de navegación Prev/Next del carrusel y de los íconos SVG del carrusel y del menú móvil ([Test Case 16](../../docs/04-testing/test-case-16-rc37-carousel-controls.md)). Incluye además las regresiones RC7 de los mensajes de Favoritos, la verificación RC8 de la carga no bloqueante del CSS CDN, la validación RC6 del artefacto minificado y las regresiones RC14/RC17/RC18 para endpoint, región accesible y ausencia de preload de imagen no consumido.
- **Auditoría Lighthouse posterior a RC6:** [Test Case 14](../../docs/04-testing/test-case-14-lighthouse-post-rc6.md). Resultado final: Performance 95, Accessibility 96, Best Practices 100, SEO 100; LCP 2.5 s y CLS 0.075.
- **Capturas de resultados:**

![Resumen completo de todas las suites (111 specs, 0 failures)](capturas/captura-runner-111-specs.png)

![Specs de modelos POO](capturas/captura-models-spec.png)

![Specs de Storage](capturas/captura-storage-spec.png)

![Specs de interfaz y DOM](capturas/captura-script-spec.png)
