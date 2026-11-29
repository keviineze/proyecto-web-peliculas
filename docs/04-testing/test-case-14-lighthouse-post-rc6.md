# Test Case 14: Auditoría Lighthouse posterior a RC6

## Validación posterior a RC6

- **Fecha:** 2026-11-29
- **URL:** `http://localhost:8001/`
- **Entorno:** servidor HTTP local, Chrome headless, preset móvil predeterminado de Lighthouse
- **Artefacto aplicado:** `js/api/apiService.min.js`, cargado por `js/script.js`
- **Reducción verificable del artefacto:** fuente 7.773 bytes; minificado 3.224 bytes; reducción de 58,5%

## Resultados obtenidos

| Categoría      | Resultado | Umbral | Estado    |
| -------------- | --------: | -----: | --------- |
| Performance    |        95 |    ≥95 | Cumple    |
| Accessibility  |        96 |    ≥95 | Cumple    |
| Best Practices |       100 |    ≥95 | Cumple    |
| SEO            |       100 |    ≥95 | Cumple    |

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
