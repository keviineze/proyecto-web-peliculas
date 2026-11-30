# Test Case 16 — Controles del carrusel e ícono del menú móvil (RC37)

## Objetivo

Verificar que los controles `Prev`/`Next` del carrusel de destacadas vuelven a dibujar sus flechas con contraste visible, que ambos botones avanzan y retroceden entre slides, y que la corrección mantiene Lighthouse `Performance`, `Accessibility`, `Best Practices` y `SEO` en `≥95`.

- **Fecha:** 2026-11-30
- **Observación:** [RC37 — PR #129](https://github.com/keviineze/proyecto-web-peliculas/pull/129#discussion_r4741054030)
- **Ramas:** `fix/rc36-37` ([PR #148](https://github.com/keviineze/proyecto-web-peliculas/pull/148)), `fix/rc37-38` ([PR #150](https://github.com/keviineze/proyecto-web-peliculas/pull/150), retest público y corrección de CLS) y `fix/rc40` ([PR #153](https://github.com/keviineze/proyecto-web-peliculas/pull/153), retest público final integrado mediante PR). El commit [`dba4a03`](https://github.com/keviineze/proyecto-web-peliculas/commit/dba4a03d101843830dbab510bc4e3d1e8682a030) (`fix/rc37-retest-final`, issue [#152](https://github.com/keviineze/proyecto-web-peliculas/issues/152)) ingresó directamente a `release/segundo-parcial` sin PR; RC40 registra ese desvío de GitFlow y la evidencia vigente se reintegra por la PR de `fix/rc40`
- **Herramientas:** Jasmine 5.10.0, Puppeteer (Chrome headless), Lighthouse 12.8.2
- **Estado:** PASS

## Causa raíz

`index.html` no carga `css/vendor/bootstrap.min.css`; usa `css/bootstrap-compatible.css`, que reemplazaba las reglas de Bootstrap necesarias. Las reglas `.carousel-control-prev-icon` / `.carousel-control-next-icon` solo definían tamaño y `background: no-repeat`, sin `background-image`, por lo que el área de clic existía pero la flecha no se dibujaba. El mismo defecto afectaba a `.navbar-toggler-icon` (`background: transparent`), por lo que el botón hamburguesa del menú móvil tampoco mostraba su ícono.

## Corrección

| Archivo                       | Cambio                                                                                                                                                                                                                                                     |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `css/bootstrap-compatible.css` | `background-image` con SVG embebido (data URI) para `.carousel-control-prev-icon`, `.carousel-control-next-icon` y `.navbar-toggler-icon`. Sin peticiones de red adicionales.                                                                               |
| `css/bootstrap-compatible.css` | Los SVG se dibujan en negro (`#000`): el `filter` existente en `css/bootstrap-overrides.css` está calibrado para una fuente negra y la convierte en el verde de marca `#00e054`. Con fuente blanca el mismo filtro producía un verde oscuro de bajo contraste. |
| `css/bootstrap-overrides.css`  | Se agregó `drop-shadow(0 0 2px rgba(0, 0, 0, 0.9))` al filtro de los íconos del carrusel para mantener el contraste también sobre pósters claros.                                                                                                          |
| `js/test/script.spec.js`       | Dos specs nuevas de regresión RC37 (navegación circular Prev/Next y presencia de SVG, tamaño, filtro y opacidad de los íconos).                                                                                                                             |
| `js/test/test-runner.html`     | El fixture del carrusel incluye los botones `Prev`/`Next` con el mismo marcado que `index.html`.                                                                                                                                                           |

## Verificación funcional

| Prueba                                   | Desktop 1366×768                       | Mobile 390×844                         | Resultado |
| ---------------------------------------- | -------------------------------------- | -------------------------------------- | --------- |
| `background-image` de Prev/Next          | SVG data URI, 32×32 px, opacidad 1     | SVG data URI, 32×32 px, opacidad 1     | PASS      |
| Secuencia Next, Next, Prev, Prev, Prev   | Slide activo `0 → 1 → 2 → 1 → 0 → 5`   | Slide activo `0 → 1 → 2 → 1 → 0 → 5`   | PASS      |
| Teclado (`Enter` sobre Next con foco)    | `5 → 0`                                | `5 → 0`                                | PASS      |
| Ícono hamburguesa `.navbar-toggler-icon` | Oculto por diseño (`display: none`)    | SVG visible 30×30 px                   | PASS      |
| Jasmine                                  | **111 specs, 0 failures**              | —                                      | PASS      |

Evidencias:

- [Carrusel desktop](./capturas/tc-rc37/rc37-carousel-desktop.png)
- [Carrusel mobile](./capturas/tc-rc37/rc37-carousel-mobile.png)
- [Menú móvil](./capturas/tc-rc37/rc37-navbar-mobile.png)
- [Runner Jasmine 111 specs](../../js/test/capturas/captura-runner-111-specs.png)

## Retest público (GitHub Pages) posterior al merge de la PR #148 — antecedente

- **URL:** https://keviineze.github.io/proyecto-web-peliculas/
- **Deploy auditado:** commit `61fd2bd` (merge de la [PR #148](https://github.com/keviineze/proyecto-web-peliculas/pull/148) en `release/segundo-parcial`); el CSS publicado es idéntico al de la corrección RC37.
- **Fecha:** 2026-11-30, Lighthouse 12.8.2, Chrome headless. Tres ejecuciones por perfil; se versiona el informe de la mediana.

| Perfil                     | Ejecución 1     | Ejecución 2     | Ejecución 3     | Mediana (Perf/Acc/BP/SEO) |
| -------------------------- | --------------- | --------------- | --------------- | ------------------------- |
| Desktop (preset, 1350×940) | 94/100/100/100  | 95/100/100/100  | 95/100/100/100  | **95/100/100/100**        |
| Mobile (Moto G Power)      | 99/100/100/100  | 100/100/100/100 | 100/100/100/100 | **100/100/100/100**       |

Informes públicos versionados (mediana): [Desktop JSON](./rc37-pages-desktop.report.json) · [Desktop HTML](./rc37-pages-desktop.report.html) · [Mobile JSON](./rc37-pages-mobile.report.json) · [Mobile HTML](./rc37-pages-mobile.report.html)

Los cuatro puntajes quedan en `≥95` en ambos perfiles. Los íconos son data URIs, por lo que no agregan peticiones ni afectan LCP.

## Corrección adicional de CLS desktop

El retest público mostró que el margen desktop era mínimo (una ejecución en 94) por un CLS preexistente de **0.141**, ajeno a los íconos: `.featured-carousel .carousel-inner` reservaba `min-height: 380px`, pero desde ~860 px de ancho el slide real mide `clamp(200px, 32vw, 320px)` de imagen más ~105 px de caption (426.8 px a 1350 px). Al renderizarse el carrusel tras el `fetch`, `main > div.row` bajaba 46.8 px dentro del viewport. El retest RC35 a 1366×768 no lo detectaba porque el desplazamiento quedaba bajo el pliegue.

Corrección en `css/bootstrap-overrides.css`: `min-height: max(380px, calc(clamp(200px, 32vw, 320px) + 110px))`. Mantiene 380 px donde ese valor ya era suficiente (sin cambio visual en mobile/tablet; el breakpoint móvil conserva 370 px) y reserva el alto real en desktop.

| Medición desktop 1350×940             | Antes   | Después |
| ------------------------------------- | ------- | ------- |
| Alto del carrusel antes del fetch     | 380 px  | 430 px  |
| Alto del carrusel con slides          | 426.8 px | 430 px |
| CLS                                   | 0.141   | 0.004   |

## Retest público final (integrado por la PR de `fix/rc40`)

- **Deploy auditado:** commit `95df849` de `release/segundo-parcial`, que contiene las correcciones de código de las PR [#148](https://github.com/keviineze/proyecto-web-peliculas/pull/148) y [#150](https://github.com/keviineze/proyecto-web-peliculas/pull/150). `index.html`, `js/script.js`, `css/bootstrap-compatible.css` y `css/bootstrap-overrides.css` publicados son idénticos a los del repositorio.
- **Fecha:** 2026-11-30 20:00 UTC, Lighthouse 12.8.2, Chrome headless. Tres ejecuciones por perfil; se versiona el informe de la mediana. Esta ejecución reemplaza los informes que ingresaron por el commit directo `dba4a03`, de modo que la evidencia vigente se integra mediante PR.

| Perfil                     | Ejecución 1     | Ejecución 2     | Ejecución 3     | Mediana (Perf/Acc/BP/SEO) | CLS   |
| -------------------------- | --------------- | --------------- | --------------- | ------------------------- | ----: |
| Desktop (preset, 1350×940) | 100/100/100/100 | 100/100/100/100 | 100/100/100/100 | **100/100/100/100**       | 0.004 |
| Mobile (Moto G Power)      | 99/100/100/100  | 100/100/100/100 | 100/100/100/100 | **100/100/100/100**       | 0     |

Informes públicos finales (mediana): [Desktop JSON](./rc37-pages-final-desktop.report.json) · [Desktop HTML](./rc37-pages-final-desktop.report.html) · [Mobile JSON](./rc37-pages-final-mobile.report.json) · [Mobile HTML](./rc37-pages-final-mobile.report.html)

### Regresión responsive (viewports de TC15)

| Viewport          | Lighthouse (Perf/Acc/BP/SEO) | CLS   | Columnas del catálogo | Tarjetas | Overflow horizontal | Alto carrusel | Flechas visibles |
| ----------------- | ---------------------------- | ----: | --------------------: | -------: | ------------------- | ------------: | ---------------- |
| Mobile 360×800    | 100/100/100/100              | 0     |                     1 |        6 | No                  |        370 px | Sí               |
| Tablet 768×1024   | 99/100/100/100               | 0.064 |                     2 |        6 | No                  |        380 px | Sí               |
| Desktop 1024×768  | 100/100/100/100              | 0     |                     3 |        6 | No                  |        430 px | Sí               |
| Desktop 1366×768  | 100/100/100/100              | 0     |                     3 |        6 | No                  |        430 px | Sí               |
| Desktop 1920×1080 | 100/100/100/100              | 0.03  |                     — |        — | —                   |             — | —                |

La corrección de CLS no altera la distribución responsive verificada en [Test Case 15](./test-case-15-responsive-post-144.md).

## Lighthouse local con la versión final de la rama

Ejecutado con Lighthouse 12.8.2 sobre la versión final (íconos RC37 + corrección de CLS) servida localmente (`python3 -m http.server`). Tres ejecuciones desktop consecutivas dieron 100/100/100/100.

| Perfil  | Performance | Accessibility | Best Practices | SEO | CLS   |
| ------- | ----------: | ------------: | -------------: | --: | ----: |
| Desktop |         100 |           100 |            100 | 100 | 0.004 |
| Mobile  |          99 |           100 |            100 | 100 | 0     |

Informes: [Desktop JSON](./rc37-local-desktop.report.json) · [Desktop HTML](./rc37-local-desktop.report.html) · [Mobile JSON](./rc37-local-mobile.report.json) · [Mobile HTML](./rc37-local-mobile.report.html)

## Cierre RC37

Las flechas del carrusel y el ícono del menú móvil se dibujan con el verde de marca y sombra de contraste; ambos controles avanzan y retroceden (incluido el recorrido circular y el uso por teclado), la suite Jasmine queda en 111 specs sin fallos. El retest público final sobre GitHub Pages, ejecutado sobre el código de la PR #150 e integrado mediante la PR #153 (`fix/rc40`), registra medianas **Desktop 100/100/100/100** y **Mobile 100/100/100/100**; el retest previo a la corrección de CLS (Desktop 95, Mobile 100) se conserva como antecedente.
