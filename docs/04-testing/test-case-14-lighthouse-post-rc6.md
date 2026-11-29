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

## Retest final publicado en GitHub Pages

El 29/11/2026 se repitió Lighthouse directamente sobre `https://keviineze.github.io/proyecto-web-peliculas/`:

| Perfil  | Performance | Accessibility | Best Practices | SEO |  CLS |
| ------- | ----------: | ------------: | -------------: | --: | ---: |
| Mobile  |          98 |            96 |            100 | 100 | 0.01 |
| Desktop |         100 |            92 |             96 | 100 | 0.01 |

Informes reproducibles:

- [Mobile HTML](./rc9-pages-mobile.report.html)
- [Mobile JSON](./rc9-pages-mobile.report.json)
- [Desktop HTML](./rc9-pages-desktop.report.html)
- [Desktop JSON](./rc9-pages-desktop.report.json)

La medición PageSpeed desktop aportada durante el Code Review registró 75/100 como medición previa. El retest final registra 100/100, por lo que el hallazgo queda resuelto sobre el despliegue público.

## Retest local de accesibilidad posterior a RC14–RC19

- **Fecha:** 2026-11-29
- **URL:** `http://localhost:8000/` (rama de correcciones; aún no publicada en GitHub Pages)
- **Herramientas:** Lighthouse 12.8.2, Chrome Headless 158, preset desktop
- **Resultados:** Accessibility 100; Best Practices 100; SEO 100; Performance 85.
- **Verificaciones RC15/RC17/RC19:** auditoría de contraste sin elementos fallidos; `aria-prohibited-attr` sin elementos fallidos. La región `.catalog-grid` tiene `role="region"`, nombre accesible y `aria-live="polite"`.
- **RC18:** se eliminó el preload de la imagen porque se insertaba después de resolver el fetch; el primer slide usa el mismo recurso del primer registro y conserva `fetchpriority="high"`. El HTML ya no declara un preload de imagen no consumido.
- **RC16:** Jasmine 5.10.0 ejecutó 109 specs, 0 fallos.
- **Issue #106:** permanece cerrada; este retest local justifica el cierre para el defecto de contraste. La verificación publicada deberá repetirse tras desplegar esta rama.
- **Informe Lighthouse JSON:** [`rc15-19-lighthouse-desktop.report.json`](./rc15-19-lighthouse-desktop.report.json).
