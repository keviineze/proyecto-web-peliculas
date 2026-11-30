# 📦 [GRUPO N°1][Segundo Parcial] Entrega Final – Release a master

> ⚠️ GitHub permite usar diferentes plantillas de Pull Request según la rama.
>
> Este archivo corresponde a la entrega final desde `release/segundo-parcial` hacia `master`.

---

## 🧾 Descripción General de la Entrega

Esta Pull Request representa la **entrega final del Segundo Parcial** de la materia **Programación Web I**.

Incluye la integración de todos los aportes realizados por los integrantes del grupo, previamente mergeados en `develop`.

Se incorporaron:

- Consumo asíncrono de datos mediante `fetch()`, JSON y Promises.
- Integración de la librería externa Toastify-js.
- Estados de carga, éxito, vacío y error.
- Procesamiento de datos con `map()`, `filter()` y `reduce()`.
- Nuevas suites de testing con Jasmine.
- Auditorías Lighthouse antes y después de las integraciones.
- Actualización de documentación y changelog.

---

## 👥 Integrantes del Grupo

| Nombre completo | Rol asignado en esta entrega                    | Usuario GitHub                                       |
| --------------- | ----------------------------------------------- | ---------------------------------------------------- |
| Gonzalo Barbano | Coordinador / DevOps                            | [@GonzaloBarbano](https://github.com/GonzaloBarbano) |
| Kevin Sosa      | Tester QA / JS                                  | [@keviineze](https://github.com/keviineze)           |
| David Soria     | Desarrollador JS Asíncrono y Librerías Externas | [@Davidsoria99](https://github.com/Davidsoria99)     |

---

## 📂 Archivos y entregables principales incluidos

- `README.md` → Descripción general y estado actualizado del proyecto.
- `index.html` → Integración de Toastify-js y actualización de recursos.
- `api/peliculas.json` → Catálogo JSON consumido mediante `fetch()`.
- `js/api/apiService.js` → Servicio asíncrono de API.
- `js/utils/notifications.js` → Wrapper de notificaciones Toastify-js.
- `js/test/api.spec.js` → Pruebas de éxito y error de fetch.
- `js/test/library.spec.js` → Pruebas de la librería externa.
- `js/test/test-runner.html` → Ejecución de las 111 specs verificadas.
- `docs/03-specs/segundo-parcial/` → Especificaciones de los roles.
- `docs/04-testing/test-case-11-lighthouse-baseline.md` → Auditoría inicial.
- `docs/04-testing/test-case-12-lighthouse-post-fetch.md` → Auditoría post-fetch.
- `docs/04-testing/test-case-13-lighthouse-post-library.md` → Auditoría post-librería.
- `docs/07-librerias/libreria-doc.md` → Documentación de Toastify-js.
- `changelog.md` → Registro de Pull Requests e Issues.

---

## 🧪 Resultados de validación

- **Jasmine:** 111 specs PASS / 0 specs FAIL (Jasmine 5.10.0).
- **Lighthouse baseline:** Performance 72; Accessibility 96; Best Practices 100; SEO 100.
- **Lighthouse post-fetch:** Performance 72; Accessibility 96; Best Practices 100; SEO 100.
- **Lighthouse post-librería:** Performance 70; Accessibility 96; Best Practices 100; SEO 100.
- **Lighthouse final (GitHub Pages, RC37):** Desktop 100/100/100/100; Mobile 100/100/100/100 (mediana de 3 ejecuciones, `docs/04-testing/test-case-16-rc37-carousel-controls.md`).

Las evidencias, capturas y observaciones fueron registradas en `docs/04-testing/`.

---

## 📋 Pull Requests integradas

- [PR #122](https://github.com/keviineze/proyecto-web-peliculas/pull/122) — Coordinador / DevOps.
- [PR #124](https://github.com/keviineze/proyecto-web-peliculas/pull/124) — Fetch y API asíncrona.
- [PR #125](https://github.com/keviineze/proyecto-web-peliculas/pull/125) — Librería externa Toastify-js.
- [PR #128](https://github.com/keviineze/proyecto-web-peliculas/pull/128) — Testing avanzado y Lighthouse.

---

## 📋 Checklist de revisión antes de merge

- [x] Todas las ramas `feature/*` fueron mergeadas en `develop`.
- [x] Se resolvieron todos los conflictos.
- [x] La estructura de carpetas y archivos sigue el formato solicitado.
- [x] Se completó correctamente el archivo `changelog.md`.
- [x] Se revisaron los comentarios de revisión en cada PR individual.
- [x] Las funcionalidades del Segundo Parcial fueron integradas y probadas.
- [x] Esta Pull Request se realiza desde `release/segundo-parcial` hacia `master`.
- [x] Se publicó la notificación en el canal de comunicación del curso con el enlace efectivo de esta PR.

---

## 📣 Comunicación en Slack / Canal del curso

La notificación ya fue entregada en el canal de Slack/Campus con el enlace efectivo de esta PR:

```text
[Segundo Parcial][GRUPO 1](https://github.com/keviineze/proyecto-web-peliculas/pull/129)
```

Luego iniciamos un hilo mencionando a **@Matías Velasquez** indicando el contenido general de la entrega.

Usaremos los siguientes emojis durante la revisión:

- 💬 `:speech_balloon:` → Comentarios pendientes
- ✅ `:white_check_mark:` → Correcciones realizadas
- 🟢 `:lgtm:` → Aprobado para merge por el docente
- 🔀 `:twisted_rightwards_arrows:` → Merge completado

---

## Correcciones de revisión por IA

- **RC11:** revisión completada y trazable en [`docs/04-testing/rc11-ai-review.md`](https://github.com/keviineze/proyecto-web-peliculas/blob/release/segundo-parcial/docs/04-testing/rc11-ai-review.md). Se revisaron las PR [#130](https://github.com/keviineze/proyecto-web-peliculas/pull/130), [#132](https://github.com/keviineze/proyecto-web-peliculas/pull/132), [#133](https://github.com/keviineze/proyecto-web-peliculas/pull/133), [#134](https://github.com/keviineze/proyecto-web-peliculas/pull/134) y [#136](https://github.com/keviineze/proyecto-web-peliculas/pull/136). No quedan afirmaciones de fuentes inaccesibles ni hallazgos pendientes dentro de ese alcance.
- **RC24/RC25:** retest público con 95 Performance en desktop y mobile, 100 Accessibility, 100 Best Practices y 100 SEO, conservado como antecedente del retest vigente RC37. Desktop 85 queda registrado como histórico RC22, no como resultado final.
- **RC35/RC36:** retest posterior al merge de [#144](https://github.com/keviineze/proyecto-web-peliculas/pull/144) documentado en 360/768/1024 px y la trazabilidad RC11 se conserva con las referencias reales.
- **RC31/RC38:** las entradas de `changelog.md` de las PR [#142](https://github.com/keviineze/proyecto-web-peliculas/pull/142) y [#138](https://github.com/keviineze/proyecto-web-peliculas/pull/138) reproducen carácter por carácter los títulos reales de GitHub con la trazabilidad mínima (rama, título, issue, PR, autor y rol).
- **RC37:** flechas del carrusel e ícono del menú móvil restaurados ([#148](https://github.com/keviineze/proyecto-web-peliculas/pull/148)), CLS desktop corregido de 0.141 a 0.004 ([#150](https://github.com/keviineze/proyecto-web-peliculas/pull/150)) y retest público final Desktop 100/100/100/100 y Mobile 100/100/100/100, documentado en `docs/04-testing/test-case-16-rc37-carousel-controls.md`.
- **RC39/RC40:** el commit [`dba4a03`](https://github.com/keviineze/proyecto-web-peliculas/commit/dba4a03d101843830dbab510bc4e3d1e8682a030) ingresó directamente a `release/segundo-parcial` sin PR; `changelog.md` lo registra con su issue real [#152](https://github.com/keviineze/proyecto-web-peliculas/issues/152) y sin PR. El retest público final se volvió a ejecutar y se integró mediante la PR [#153](https://github.com/keviineze/proyecto-web-peliculas/pull/153) desde `fix/rc40`. Todas las correcciones posteriores se integran únicamente por PR `fix/*` contra `release/segundo-parcial`.
