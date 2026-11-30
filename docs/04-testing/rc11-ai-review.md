# Revisión asistida por IA — RC11

## Alcance y estado

- **Fecha de verificación:** 2026-11-29
- **Alcance solicitado:** PRs `fix/*` del Segundo Parcial contra `release/segundo-parcial`: #130, #132, #133, #134 y #136.
- **Estado:** revisión completada sobre los diffs públicos y el estado final mergeado de cada PR. El registro reemplaza cualquier afirmación anterior de inaccesibilidad.
- **Correcciones posteriores:** los hallazgos asociados se verificaron en el estado final del repositorio y no quedan pendientes dentro del alcance de estas cinco PR.

## Prompt de revisión

```text
Revisa cada PR fix/* del Segundo Parcial contra release/segundo-parcial, incluidas las PR ya mergeadas. Analiza el diff y su contexto para encontrar defectos funcionales, regresiones, problemas de accesibilidad y cobertura insuficiente. Para cada hallazgo informa PR, archivo y línea, severidad, evidencia, sugerencia y decisión final (aceptar, solicitar cambios o descartar). No infieras cambios cuyo diff no esté disponible; verifica las fuentes públicas y el estado final mergeado.
```

## Disponibilidad de fuentes

Las cinco referencias indicadas son verificables en GitHub:

- [PR #130](https://github.com/keviineze/proyecto-web-peliculas/pull/130), rama `fix/rc1-rc5-fetch-catalogo`, mergeada sobre `release/segundo-parcial`.
- [PR #132](https://github.com/keviineze/proyecto-web-peliculas/pull/132), rama `fix/rc7-rc8-toastify-libreria`, mergeada sobre `release/segundo-parcial`.
- [PR #133](https://github.com/keviineze/proyecto-web-peliculas/pull/133), rama `fix/rc6-rendimiento-fetch`, mergeada sobre `release/segundo-parcial`.
- [PR #134](https://github.com/keviineze/proyecto-web-peliculas/pull/134), rama `fix/rc5-10`, mergeada sobre `release/segundo-parcial`.
- [PR #136](https://github.com/keviineze/proyecto-web-peliculas/pull/136), rama `fix/rc13-a-19`, mergeada sobre `release/segundo-parcial`.

La referencia [#137](https://github.com/keviineze/proyecto-web-peliculas/issues/137) corresponde a una **issue**, no a una PR. La PR [#144](https://github.com/keviineze/proyecto-web-peliculas/pull/144) es posterior al alcance de RC11 y sí está disponible y mergeada en `release/segundo-parcial`; no modifica el conjunto de las cinco PR revisadas.

## Registro de revisión

| PR   | Prompt / hallazgo revisado                                        | Archivo / línea                                                                                                                                                                                                                                               | Severidad                                       | Sugerencia                                                                                                              | Decisión final                                                                                                                                                                                                      |
| ---- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #130 | Consistencia del endpoint, filtros dinámicos, carga y pruebas.    | `api/peliculas.json`; `js/api/apiService.js:47-58`; `js/script.js:48-94`; `css/components.css:1-80`                                                                                                                                                           | Ninguna hallada                                 | Mantener la ruta relativa y las validaciones documentadas.                                                              | **Aprobar / descartar hallazgo**: no se encontró una regresión reproducible; el propio diff mantiene la migración de `api/data.json` a `api/peliculas.json` en código, pruebas y documentos.                        |
| #132 | Evidencia de Jasmine y cobertura real de Toastify/Favoritos.      | `js/test/testing-doc.md:30`; `js/test/library.spec.js:177-213`                                                                                                                                                                                                | Baja-media                                      | Reemplazar evidencia de 104 specs por 109 actuales y hacer que las notificaciones validen el flujo real de `Favoritos`. | **Aprobar con corrección posterior**: la suite final usa 109 specs, muestra 105 donde corresponde y contiene pruebas de `Favoritos`; no persiste una discrepancia funcional bloqueante.                             |
| #133 | Cierre de RC6 y trazabilidad de Lighthouse/minificación.          | `js/api/apiService.js`; `js/api/apiService.min.js:1`; `index.html:1-35`; `docs/04-testing/test-case-14-lighthouse-post-rc6.md:44-68`                                                                                                                          | Media                                           | Mantener el artefacto minificado cargado por la aplicación y respaldar los puntajes con informes reproducibles.         | **Aprobar con corrección posterior**: el estado final carga `apiService.min.js`, incluye evidencia Lighthouse y cubre 109 specs; el hallazgo inicial de falta de trazabilidad quedó cubierto por las PR siguientes. |
| #134 | Publicación de informes y actualización de test cases.            | `docs/04-testing/test-case-11-lighthouse-baseline.md:98-106`; `docs/04-testing/test-case-12-lighthouse-post-fetch.md:150-157`; `docs/04-testing/test-case-13-lighthouse-post-library.md:168-174`; `docs/04-testing/test-case-14-lighthouse-post-rc6.md:42-68` | Ninguna hallada                                 | Mantener desglosados los resultados mobile/desktop y conservar los informes JSON/HTML.                                  | **Aprobar / descartar hallazgo**: no se encontró una regresión técnica independiente; esta PR aporta la evidencia publicada original y las métricas finales históricas.                                             |
| #136 | Correcciones RC13–RC19: contraste, ARIA, preload y accesibilidad. | `css/bootstrap-overrides.css:1-40`; `index.html:1-45`; `js/test/library.spec.js:177-213`; `docs/04-testing/test-case-14-lighthouse-post-rc6.md:58-68`                                                                                                         | Crítica si se reproduce el defecto de contraste | Verificar contraste, atributos ARIA válidos, ausencia de preload no consumido y pruebas finales.                        | **Aprobar**: el estado final incorpora los ajustes, 109 specs pasan y Lighthouse desktop local alcanza Accessibility 100; el mismo objetivo queda respaldado por el retest público RC22.                            |

## Hallazgos individuales y decisión

1. **#132 — nomenclatura/evidencia de Favoritos.** El diff original contenía una referencia de documentación a 104 specs y una parte de la suite centrada en `Mi Lista`; la suite actual conserva el caso real de `Favoritos` y el resultado documentado pasó a 109 specs. **Decisión: corregido en el estado final y aceptado**, sin crear un nuevo hallazgo en el alcance cerrado.
2. **#133 — cierre de RC6 sin trazabilidad suficiente.** El artefacto publicado inicialmente no contenía suficiente evidencia verificable. El estado final carga `js/api/apiService.min.js` y contiene informes Lighthouse publicados. **Decisión: corregido por la evidencia posterior y aceptado**.
3. **#130, #134 y #136.** No se detectó una regresión independiente nueva en #130 ni #134. En #136, el defecto de accesibilidad fue corregido en lugar de postergado. **Decisión: aceptar**.

## Decisión final

RC11 queda cerrado: las cinco PR reales fueron identificadas y revisadas contra sus fuentes públicas. Se descartó la afirmación anterior de inaccesibilidad y se documentaron prompt, archivo/línea, severidad, sugerencia y decisión para cada PR. No se detectó ningún defecto abierto atribuible a #130, #132, #133, #134 o #136 que siga pendiente de corrección en esta rama.
