# Test Case 16 — Controles del carrusel e ícono del menú móvil (RC37)

## Objetivo

Verificar que los controles `Prev`/`Next` del carrusel de destacadas vuelven a dibujar sus flechas con contraste visible, que ambos botones avanzan y retroceden entre slides, y que la corrección mantiene Lighthouse `Performance`, `Accessibility`, `Best Practices` y `SEO` en `≥95`.

- **Fecha:** 2026-11-30
- **Observación:** [RC37 — PR #129](https://github.com/keviineze/proyecto-web-peliculas/pull/129#discussion_r4741054030)
- **Rama:** `fix/rc36-37`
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

## Lighthouse local (pre-merge)

Ejecutado con Lighthouse 12.8.2 sobre la rama `fix/rc36-37` servida localmente (`python3 -m http.server`).

| Perfil  | Performance | Accessibility | Best Practices | SEO |
| ------- | ----------: | ------------: | -------------: | --: |
| Desktop |          95 |           100 |            100 | 100 |
| Mobile  |          98 |           100 |            100 | 100 |

Informes: [Desktop JSON](./rc37-local-desktop.report.json) · [Desktop HTML](./rc37-local-desktop.report.html) · [Mobile JSON](./rc37-local-mobile.report.json) · [Mobile HTML](./rc37-local-mobile.report.html)

El Performance desktop local (95) coincide con el de la misma rama sin la corrección: la diferencia frente a GitHub Pages proviene del servidor local sin compresión ni caché (CLS 0.141 local frente a 0.005 en el [retest público RC35](./rc35-post-144-desktop-1366.report.json)). Los íconos son data URIs, por lo que no agregan peticiones ni afectan LCP.

## Retest público (GitHub Pages)

GitHub Pages publica desde `release/segundo-parcial`. El retest público desktop/mobile se ejecuta luego de mergear `fix/rc36-37` y de que finalice el deploy de Pages:

```bash
npx lighthouse@12.8.2 https://keviineze.github.io/proyecto-web-peliculas/ --preset=desktop \
  --output=json --output=html --output-path=docs/04-testing/rc37-pages-desktop
npx lighthouse@12.8.2 https://keviineze.github.io/proyecto-web-peliculas/ \
  --output=json --output=html --output-path=docs/04-testing/rc37-pages-mobile
```

## Cierre RC37

Las flechas del carrusel y el ícono del menú móvil se dibujan con el verde de marca y sombra de contraste; ambos controles avanzan y retroceden (incluido el recorrido circular y el uso por teclado), y la suite Jasmine queda en 111 specs sin fallos.
