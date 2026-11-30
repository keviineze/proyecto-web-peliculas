# Test Case 14: Auditoría Lighthouse posterior a RC6

## Validación posterior a RC6

- **Fecha:** 2026-11-29
- **URL:** `http://localhost:8001/`
- **Entorno:** servidor HTTP local, Chrome headless, preset móvil predeterminado de Lighthouse
- **Artefacto aplicado:** `js/api/apiService.min.js`, cargado por `js/script.js`
- **Reducción verificable del artefacto:** fuente 7.773 bytes; minificado 3.224 bytes; reducción de 58,5%

## Resultados obtenidos

| Categoría      | Resultado | Umbral | Estado |
| -------------- | --------: | -----: | ------ |
| Performance    |        95 |    ≥95 | Cumple |
| Accessibility  |        96 |    ≥95 | Cumple |
| Best Practices |       100 |    ≥95 | Cumple |
| SEO            |       100 |    ≥95 | Cumple |

| Métrica     | Valor |
| ----------- | ----: |
| LCP         | 2.5 s |
| CLS         | 0.075 |
| FCP         | 1.8 s |
| Speed Index | 1.8 s |
| TBT         |  0 ms |

## Evidencia reproducible

- [Informe HTML](./rc6-lighthouse-mobile.report.html)
- [Datos JSON](./rc6-lighthouse-mobile.report.json)

## Estado de RC6

- Se eliminó el wrapper de instancia `hideLoading` sin consumidores y la exportación default redundante.
- Se agregó `js/api/apiService.min.js` y la aplicación lo carga desde `js/script.js`.
- Se verificó una reducción de 58,5% sobre el tamaño fuente.
- Lighthouse posterior registra Performance 95/100, Accessibility 96/100, Best Practices 100/100 y SEO 100/100; los cuatro umbrales definidos quedan cumplidos.

## Retest final publicado en GitHub Pages — RC22

El 29/11/2026 se repitió Lighthouse directamente sobre `https://keviineze.github.io/proyecto-web-peliculas/`:

| Perfil  | Estado         | Performance | Accessibility | Best Practices | SEO |  CLS |
| ------- | -------------- | ----------: | ------------: | -------------: | --: | ---: |
| Mobile  | Histórico RC22 |          95 |           100 |            100 | 100 | 0.01 |
| Desktop | Histórico RC22 |          85 |           100 |            100 | 100 | 0.01 |

Informes reproducibles:

- [Mobile HTML](./rc22-pages-mobile.report.html)
- [Mobile JSON](./rc22-pages-mobile.report.json)
- [Desktop HTML](./rc22-pages-desktop.report.html)
- [Desktop JSON](./rc22-pages-desktop.report.json)

Los informes RC22 se conservan como medición histórica: el Performance desktop de 85 no debe presentarse como estado final. El retest RC24 registró 95/100/100/100 en desktop; los resultados posteriores a la corrección RC35 están documentados en el [Test Case 15](./test-case-15-responsive-post-144.md) y el retest público vigente RC37 (Desktop 100/100/100/100, Mobile 100/100/100/100) en el [Test Case 16](./test-case-16-rc37-carousel-controls.md).

## Cierre documentado de la issue #106

La [issue #106](https://github.com/keviineze/proyecto-web-peliculas/issues/106) queda cerrada con esta evidencia: ambos perfiles publicados alcanzan Accessibility 100 y los informes no incluyen hallazgos fallidos de contraste ni atributos ARIA prohibidos. Jasmine sigue verificando 109 specs, 0 fallos. No se considera suficiente un resultado local; el requisito quedó demostrado sobre la URL pública versionada.

## Retest público posterior a RC14–RC19

- **Fecha:** 2026-11-29
- **URL:** `https://keviineze.github.io/proyecto-web-peliculas/`
- **Herramientas:** Lighthouse 12.8.2, Chrome Headless 158, preset desktop
- **Resultados:** Accessibility 100; Best Practices 100; SEO 100; Performance 95.
- **Verificaciones RC15/RC17/RC19:** auditoría pública de contraste sin elementos fallidos; `aria-prohibited-attr` sin elementos fallidos. La región `.catalog-grid` mantiene `role="region"`, nombre accesible y `aria-live="polite"`.
- **RC18:** se eliminó el preload de imagen no consumido; el primer slide usa el recurso del primer registro y conserva `fetchpriority="high"`.
- **RC16:** Jasmine 5.10.0 ejecutó 109 specs, 0 fallos.
- **Issue #106:** permanece cerrada y el cierre queda respaldado por Accessibility 100 y ausencia de fallos automatizados en el informe público.
- **Informe Lighthouse JSON:** [`rc15-19-lighthouse-desktop.report.json`](./rc15-19-lighthouse-desktop.report.json).
