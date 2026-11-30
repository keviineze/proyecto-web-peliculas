# Testing Doc — Actividad Obligatoria N°2

**Proyecto:** Mini Letterboxd — Películas y series

**Repositorio:** `keviineze/proyecto-web-peliculas`

**Rol:** Documentador / QA Tester

**Rama de trabajo:** `feature/doc-qa-tester-add-test-cases`

**URL local:** http://localhost:3000

**Estado:** Completado

---

# Índice de Test Cases

1. [Test Case 1 — Compatibilidad en navegadores desktop](./test-case-1.md)
2. [Test Case 2 — Responsive en dispositivos móviles](./test-case-2.md)
3. [Test Case 3 — Performance y carga](./test-case-3.md)
4. [Test Case 4 — Accesibilidad web](./test-case-4.md)
5. [Test Case 5 — Estructura HTML semántica y CSS](./test-case-5.md)

### Test Cases del Segundo Parcial (Tester QA/JS — auditorías Lighthouse)

6. [Test Case 11 — Auditoría Lighthouse: baseline inicial](./test-case-11-lighthouse-baseline.md)
7. [Test Case 12 — Auditoría Lighthouse: post-fetch/API](./test-case-12-lighthouse-post-fetch.md)
8. [Test Case 13 — Auditoría Lighthouse: post-integración de librería externa](./test-case-13-lighthouse-post-library.md)
9. [Test Case 14 — Lighthouse posterior a RC6](./test-case-14-lighthouse-post-rc6.md)
10. [Test Case 15 — Retest responsive posterior a PR #144](./test-case-15-responsive-post-144.md)
11. [Test Case 16 — Controles del carrusel e ícono del menú móvil (RC37)](./test-case-16-rc37-carousel-controls.md)

---

# Resumen

Este documento centraliza la documentación de las pruebas de QA realizadas sobre el proyecto durante la Actividad Obligatoria N°2.

El testing se divide en dos momentos:

- **Momento 1:** Testing de integración parcial, antes del merge de las ramas `feature/` a `develop`.
- **Momento 2:** Testing de integración final, después del merge de las ramas `feature/` a `develop`.

Los cinco test cases fueron ejecutados utilizando Playwright MCP y las herramientas específicas indicadas para cada prueba.

Durante las pruebas se documentaron resultados, evidencias mediante capturas y los issues correspondientes a los bugs detectados.

---

# Herramientas utilizadas

## Playwright MCP

Se utilizó Playwright MCP para ejecutar las pruebas automatizadas mediante Copilot Agent y controlar el navegador.

Usos:

- compatibilidad visual en diferentes viewports;
- emulación de dispositivos móviles;
- pruebas responsive;
- medición de performance;
- evaluación de accesibilidad;
- obtención del accessibility snapshot;
- inspección de la aplicación.

## GitHub MCP

Se utilizó GitHub MCP para crear y gestionar los issues correspondientes a los bugs relevantes detectados durante las pruebas.

Los issues fueron creados únicamente cuando se identificó un hallazgo reproducible que correspondía a un problema real.

## axe-core

Se utilizó `axe-core 4.7.2` para realizar la evaluación automatizada de accesibilidad correspondiente al Test Case 4.

## W3C Validator

Se utilizó la validación W3C para comprobar la estructura HTML y los archivos CSS correspondientes al Test Case 5.

---

# Test Cases

| Test Case | Prueba                 | Herramienta                         | Momento 1 | Momento 2 | Estado     |
| --------- | ---------------------- | ----------------------------------- | --------- | --------- | ---------- |
| TC1       | Compatibilidad desktop | Playwright MCP                      | PASS      | PASS      | Completado |
| TC2       | Responsive             | Playwright MCP + viewport emulation | PASS      | PASS\*    | Completado |
| TC3       | Performance y carga    | Playwright MCP + Performance API    | PASS      | PASS      | Completado |
| TC4       | Accesibilidad          | Playwright MCP + axe-core           | FAIL      | PASS      | Completado |
| TC5       | HTML semántico y CSS   | Playwright MCP + W3C                | FAIL      | PASS      | Completado |

\* El Momento 2 presentó inicialmente el Issue #31. Luego de la corrección integrada en `develop`, se realizó un retest específico y se verificó que el problema quedó corregido.

---

# Momento 1 — Testing pre-merge

## Objetivo

Ejecutar los cinco test cases sobre las ramas `feature/` del Desarrollador Frontend y del Especialista en Responsive Design antes de realizar el merge a `develop`.

Las pruebas se realizaron sobre el proyecto local utilizando `http://localhost:3000`.

## Estado

**Completado.**

## Resultados

### TC1 — Compatibilidad desktop

**Resultado:** PASS

Se verificaron los viewports correspondientes al test:

- Chrome — 1920×1080
- Firefox/Safari — 1280×800
- Edge — 1280×800
- 1440×900

No se detectaron problemas de desbordamiento horizontal, cortes visuales ni problemas relevantes en header, navegación, contenido, tablas o footer.

**Issue:** Ninguno.

---

### TC2 — Responsive

**Resultado:** PASS

Se verificaron:

- iPhone 14 Pro — 390×844
- Samsung Galaxy S23 — 412×915
- iPad Air — 820×1180

La navegación, contenido, formularios y tabla se adaptaron correctamente en los viewports evaluados.

No se detectaron bugs durante este momento.

**Issue:** Ninguno.

---

### TC3 — Performance y carga

**Resultado:** PASS

Se verificaron las métricas de Performance API correspondientes a:

- DOMContentLoaded
- DOM Interactive
- Load completo
- recursos cargados
- tamaño de recursos
- tiempo de descarga

No se detectaron recursos que generaran un problema relevante según los criterios establecidos para el test.

**Issue:** Ninguno.

---

### TC4 — Accesibilidad

**Resultado:** FAIL

axe-core detectó tres violaciones correspondientes a la regla:

`link-in-text-block`

Las violaciones correspondían a enlaces del catálogo y presentaban un contraste de `2.16:1`, inferior al requerido por la regla para este caso.

Las tres detecciones correspondían al mismo problema de accesibilidad.

**Issue creado:** [Issue #27](https://github.com/keviineze/proyecto-web-peliculas/issues/27)

El problema fue posteriormente corregido por el equipo de desarrollo antes del merge.

---

### TC5 — Estructura HTML semántica y CSS

**Resultado:** FAIL

La estructura HTML presentó los controles y elementos semánticos esperados.

La validación HTML no presentó errores relevantes.

La validación de `styles.css` tampoco presentó errores relevantes.

Sin embargo, `responsive.css` presentó errores de validación CSS debido a contenido que no correspondía a código CSS dentro del archivo.

El archivo `components.css` no se consideró un bug durante este momento debido a que correspondía a la rama del Frontend y todavía no formaba parte de la rama Responsive evaluada.

**Issue creado:** [Issue #29](https://github.com/keviineze/proyecto-web-peliculas/issues/29)

El problema de `responsive.css` fue posteriormente corregido por el equipo de desarrollo antes del merge.

---

## Issues generados — Momento 1

| Issue                                                                | Test Case | Descripción                                                               | Estado    |
| -------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------- | --------- |
| [#27](https://github.com/keviineze/proyecto-web-peliculas/issues/27) | TC4       | Violaciones de accesibilidad `link-in-text-block` en enlaces del catálogo | Corregido |
| [#29](https://github.com/keviineze/proyecto-web-peliculas/issues/29) | TC5       | Contenido no perteneciente a CSS dentro de `responsive.css`               | Corregido |

**Total de issues creados en Momento 1: 2**

---

# Momento 2 — Testing post-merge

## Objetivo

Ejecutar nuevamente los cinco test cases sobre la rama `develop` después de la integración de las ramas de Frontend y Responsive Design.

Este momento permitió verificar el comportamiento de la aplicación integrada y comprobar que los problemas encontrados durante el Momento 1 hubieran sido corregidos.

## Estado

**Completado.**

## Resultados

### TC1 — Compatibilidad desktop

**Resultado:** PASS

Se verificaron los viewports establecidos para compatibilidad desktop.

No se detectaron problemas visuales, cortes, desbordamientos ni inconvenientes relevantes de visualización.

**Issue:** Ninguno.

---

### TC2 — Responsive

**Resultado:** FAIL

Se verificaron:

- iPhone 14 Pro — 390×844
- Samsung Galaxy S23 — 412×915
- iPad Air — 820×1180

En iPhone 14 Pro y Samsung Galaxy S23 se detectó que la tabla del catálogo tiene un ancho superior al espacio disponible y que las columnas ubicadas a la derecha quedan inaccesibles.

No se detectó scroll horizontal global de la página ni un contenedor desplazable que permitiera consultar las columnas restantes.

En iPad Air la tabla se visualizó correctamente.

**Issue creado:** [Issue #31](https://github.com/keviineze/proyecto-web-peliculas/issues/31)

**Severidad:** Media.

### Retest TC2 — Issue #31

Luego de la corrección del problema responsive y su integración en `develop`, se realizó una prueba de regresión específica mediante Playwright MCP.

Se verificaron nuevamente:

- iPhone 14 Pro — 390×844
- Samsung Galaxy S23 — 412×915
- iPad Air — 820×1180

En iPhone y Samsung la tabla pudo desplazarse horizontalmente mediante su propio contenedor, permitiendo consultar la columna final "Estado".

Se verificó además que la página no presenta scroll horizontal global.

En iPad Air las cinco columnas continúan visibles sin necesidad de desplazamiento.

**Resultado del retest:** PASS.

**Issue #31:** Corregido y verificado.

---

### TC3 — Performance y carga

**Resultado:** PASS

Se ejecutaron las mediciones correspondientes mediante Performance API.

No se detectaron problemas relevantes según los criterios definidos para el test.

**Issue:** Ninguno.

---

### TC4 — Accesibilidad

**Resultado:** PASS

Se ejecutó nuevamente la evaluación mediante axe-core sobre la versión integrada en `develop`.

No se detectaron nuevas violaciones relevantes.

El problema registrado previamente en el Issue #27 no volvió a presentarse durante el Momento 2.

**Issue:** Ninguno nuevo.

---

### TC5 — Estructura HTML semántica y CSS

**Resultado:** PASS

Se verificó la estructura semántica de la aplicación y la validación HTML.

También se validaron los tres archivos CSS correspondientes a la versión integrada:

- `css/styles.css`
- `css/components.css`
- `css/responsive.css`

No se detectaron nuevos errores relevantes.

El problema documentado anteriormente en el Issue #29 no volvió a presentarse durante el Momento 2.

**Issue:** Ninguno nuevo.

---

## Issues generados — Momento 2

| Issue                                                                | Test Case | Descripción                                                                   | Estado                 |
| -------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------- | ---------------------- |
| [#31](https://github.com/keviineze/proyecto-web-peliculas/issues/31) | TC2       | La tabla del catálogo queda parcialmente inaccesible en los viewports móviles | Corregido y verificado |

**Total de issues creados en Momento 2: 1**

---

# Resumen general de Issues

## Momento 1

**Issues creados: 2**

- [Issue #27](https://github.com/keviineze/proyecto-web-peliculas/issues/27) — Accesibilidad `link-in-text-block`.
- [Issue #29](https://github.com/keviineze/proyecto-web-peliculas/issues/29) — Errores en `responsive.css`.

Ambos problemas fueron corregidos antes del merge a `develop`.

## Momento 2

**Issues creados: 1**

- [Issue #31](https://github.com/keviineze/proyecto-web-peliculas/issues/31) — Tabla del catálogo inaccesible completamente en dispositivos móviles. El Issue #31 fue corregido mediante una nueva PR del equipo de desarrollo e integrado en `develop`. La corrección fue posteriormente verificada mediante una prueba de regresión de TC2 utilizando Playwright MCP.

---

# Resumen final de resultados

| Test Case | Momento 1 | Momento 2 | Issues  |
| --------- | --------- | --------- | ------- |
| TC1       | PASS      | PASS      | Ninguno |
| TC2       | PASS      | PASS\*    | #31     |
| TC3       | PASS      | PASS      | Ninguno |
| TC4       | FAIL      | PASS      | #27     |
| TC5       | FAIL      | PASS      | #29     |

\* El resultado inicial del Momento 2 fue FAIL debido al Issue #31. Luego de la corrección se realizó un retest y el resultado final fue PASS.

**Total de Test Cases ejecutados:** 5

**Total de ejecuciones:** 10

**Issues creados:** 3

**Issues corregidos antes del merge:** 2

**Issues pendientes detectados después del merge:** 0

**Issues corregidos y verificados después del merge:** 1

---

# Evidencias

Las capturas de las pruebas se almacenan dentro de:

```text
docs/04-testing/capturas/
```

---

# Segundo Parcial — Tester QA/JS: auditorías Lighthouse (TC11–TC13)

Los tres test cases del Segundo Parcial se ejecutaron con **Chrome DevTools → pestaña Lighthouse** (preset Mobile, categorías Performance, Accessibility, Best Practices y SEO) sobre los tres momentos de desarrollo definidos en la consigna. Umbrales mínimos: **≥95 en las cuatro categorías**.

| Test Case                                                         | Momento                                       | Estado auditado                                   | URL                                                   | Fecha      | Resultado                                                            |
| ----------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------- | ----------------------------------------------------- | ---------- | -------------------------------------------------------------------- |
| [TC11 — Baseline inicial](./test-case-11-lighthouse-baseline.md)  | Antecedente antes de las features del parcial | GitHub Pages histórico (`release/cuarta-entrega`) | `https://keviineze.github.io/proyecto-web-peliculas/` | 2026-11-26 | Histórico mobile 72 / 96 / 100 / 100                                 |
| [TC12 — Post-fetch](./test-case-12-lighthouse-post-fetch.md)      | Antecedente tras PR #124 (fetch)              | Servidor local, commit `0f8d075`                  | `http://localhost:8001/`                              | 2026-11-27 | Histórico mobile 72 / 96 / 100 / 100                                 |
| [TC13 — Post-librería](./test-case-13-lighthouse-post-library.md) | Antecedente tras PR #125 (Toastify)           | Servidor local, rama de testing                   | `http://localhost:8000/`                              | 2026-11-27 | Histórico mobile 70 / 96 / 100 / 100                                 |
| Retest RC22 (TC11–TC13)                                           | Evidencia histórica publicada                 | GitHub Pages                                      | `https://keviineze.github.io/proyecto-web-peliculas/` | 2026-11-29 | Histórico: Mobile 95 / 100 / 100 / 100; Desktop 85 / 100 / 100 / 100 |
| Retest público RC24                                               | Antecedente publicado                         | GitHub Pages, rama `release/segundo-parcial`      | `https://keviineze.github.io/proyecto-web-peliculas/` | 2026-11-29 | Mediana Desktop 95 / 100 / 100 / 100; Mobile 95 / 100 / 100 / 100    |
| [TC16 — Retest público RC37](./test-case-16-rc37-carousel-controls.md) | Evidencia final vigente                 | GitHub Pages, commit `95df849` (PR #153)          | `https://keviineze.github.io/proyecto-web-peliculas/` | 2026-11-30 | Mediana Desktop 100 / 100 / 100 / 100; Mobile 100 / 100 / 100 / 100  |

Los informes RC22 con Desktop 85 se conservan como antecedente histórico y fueron reemplazados por los informes públicos RC24, a su vez superados por el retest público vigente RC37. La medición final sobre GitHub Pages cumple Performance ≥95 en desktop y móvil. Las corridas locales 72/72/70 permanecen como evidencia histórica de TC11–TC13, no como estado final.

## Issues generadas por las auditorías

| Issue                                                                  | Test case          | Descripción                                                                                                         | Asignación      | Estado                                                                                                                      |
| ---------------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [#103](https://github.com/keviineze/proyecto-web-peliculas/issues/103) | TC11               | Optimizar tamaño y formato de imágenes para mejorar el LCP                                                          | @GonzaloBarbano | Cerrada; retest público RC24 justifica el cierre                                                                            |
| [#104](https://github.com/keviineze/proyecto-web-peliculas/issues/104) | TC11 / TC12 / TC13 | Corregir layout shifts (CLS 0.71 → 0.713)                                                                           | @GonzaloBarbano | Cerrada; retest público RC24 justifica el cierre                                                                            |
| [#105](https://github.com/keviineze/proyecto-web-peliculas/issues/105) | TC11 / TC12 / TC13 | Eliminar render-blocking requests y reducir CSS/JS sin usar                                                         | @GonzaloBarbano | Cerrada; retest público RC24 justifica el cierre                                                                            |
| [#106](https://github.com/keviineze/proyecto-web-peliculas/issues/106) | TC11 / TC12 / TC13 | Corregir contraste insuficiente entre texto y fondo                                                                 | @GonzaloBarbano | Cerrada; retest público RC24 registra Accessibility 100                                                                     |
| [#126](https://github.com/keviineze/proyecto-web-peliculas/issues/126) | TC12               | Reducir el JavaScript agregado por la integración de fetch (63 KiB por minificar, 97 KiB sin usar, 2 tareas largas) | @Davidsoria99   | Cerrada; retest público RC24 y [PR #133](https://github.com/keviineze/proyecto-web-peliculas/pull/133) justifican el cierre |
| [#127](https://github.com/keviineze/proyecto-web-peliculas/issues/127) | TC13               | Hacer no render-blocking el CSS de Toastify (render-blocking 980 → 1.130 ms)                                        | @Davidsoria99   | Cerrada; retest público RC24 y [PR #132](https://github.com/keviineze/proyecto-web-peliculas/pull/132) justifican el cierre |
| [#102](https://github.com/keviineze/proyecto-web-peliculas/issues/102) | Tarea Tester QA/JS | Issue de trazabilidad del rol (TC11–TC13)                                                                           | @keviineze      | Cerrada en GitHub desde el 2026-11-29                                                                                       |

## Evidencias

Las capturas de Lighthouse de los tres momentos se almacenan en `docs/04-testing/screenshots/`:

```text
docs/04-testing/screenshots/
├── lighthouse-baseline-{performance,performance-insights,accessibility,best-practices,seo}.png
├── lighthouse-post-fetch-{performance,performance-insights,accessibility,best-practices,seo}.png
└── lighthouse-post-library-{performance,performance-insights,accessibility,best-practices,seo}.png
```
