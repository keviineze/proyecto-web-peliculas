# Test Case 15 — Retest responsive posterior a PR #144

## Objetivo

Verificar sobre GitHub Pages que la corrección mergeada por la [PR #144](https://github.com/keviineze/proyecto-web-peliculas/pull/144) conserva la distribución responsive del catálogo sin desbordamiento ni pérdida de tarjetas.

- **Fecha:** 2026-11-30
- **URL:** https://keviineze.github.io/proyecto-web-peliculas/
- **Herramienta visual:** Playwright MCP
- **Herramienta Lighthouse:** Lighthouse 12.8.2, Chrome Headless
- **Estado:** PASS

## Inspección visual

| Viewport | Columnas esperadas | Resultado observado            | Tarjetas inspeccionadas | Overflow horizontal | Evidencia                                                 |
| -------- | ------------------ | ------------------------------ | ----------------------- | ------------------- | --------------------------------------------------------- |
| 360×800  | 1                  | 1 columna, 294 px por tarjeta  | 6                       | PASS                | [Captura 360](./capturas/tc-rc35/rc35-post-144-360.png)   |
| 768×1024 | 2                  | 2 columnas, 345 px por tarjeta | 6                       | PASS                | [Captura 768](./capturas/tc-rc35/rc35-post-144-768.png)   |
| 1024×768 | 3                  | 3 columnas, 227 px por tarjeta | 6                       | PASS                | [Captura 1024](./capturas/tc-rc35/rc35-post-144-1024.png) |

## Auditorías Lighthouse posteriores al merge

| Perfil/viewport  | Performance | Accessibility | Best Practices | SEO |
| ---------------- | ----------: | ------------: | -------------: | --: |
| Mobile 360×800   |          99 |           100 |            100 | 100 |
| Mobile 390×844   |         100 |           100 |            100 | 100 |
| Tablet 768×1024  |         100 |           100 |            100 | 100 |
| Desktop 1024×768 |         100 |           100 |            100 | 100 |
| Desktop 1366×768 |         100 |           100 |            100 | 100 |

Informes reproducibles:

- [Mobile JSON 360](./rc35-post-144-mobile-360.report.json) · [Mobile HTML 360](./rc35-post-144-mobile-360.report.html)
- [Mobile JSON 390](./rc35-post-144-mobile-390.report.json) · [Mobile HTML 390](./rc35-post-144-mobile-390.report.html)
- [Tablet JSON 768](./rc35-post-144-tablet-768.report.json) · [Tablet HTML 768](./rc35-post-144-tablet-768.report.html)
- [Desktop JSON 1024](./rc35-post-144-desktop-1024.report.json) · [Desktop HTML 1024](./rc35-post-144-desktop-1024.report.html)
- [Desktop JSON 1366](./rc35-post-144-desktop-1366.report.json) · [Desktop HTML 1366](./rc35-post-144-desktop-1366.report.html)

## Cierre RC35

La regla restaurada por `#144` conserva `flex-wrap`, aplica 1 columna por defecto, 2 columnas desde 768 px y 3 columnas desde 992 px. Las seis cards permanecieron visibles en los tres viewports y no se reprodujo el desbordamiento ni la distribución incorrecta anterior.
