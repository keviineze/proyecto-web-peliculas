# Revisión asistida por IA — RC11

## Alcance y estado

- **Fecha de verificación:** 2026-11-29
- **Alcance solicitado:** PRs `fix/*` del Segundo Parcial contra `release/segundo-parcial`, incluidas las ya mergeadas; referencias indicadas: #136, #137 y #144.
- **Estado:** revisión técnica bloqueada por falta de acceso a las PR. Este documento registra el intento y no representa una aprobación ni una revisión completada.

## Prompt de revisión

```text
Revisa cada PR fix/* del Segundo Parcial contra release/segundo-parcial, incluidas las PR ya mergeadas. Analiza el diff y su contexto para encontrar defectos funcionales, regresiones, problemas de accesibilidad y cobertura insuficiente. Para cada hallazgo informa PR, archivo y línea, severidad, evidencia, sugerencia y decisión final (aceptar, solicitar cambios o descartar). No infieras cambios cuyo diff no esté disponible; registra explícitamente cualquier limitación de acceso.
```

## Disponibilidad de fuentes

La rama local y `origin/release/segundo-parcial` apuntan al merge #134 (`326d245c8c3003162003be8be204487d3fbd9fef`). `git ls-remote` devolvió únicamente `refs/pull/129/head` entre las refs consultadas (#129, #136, #137 y #144). GitHub CLI no pudo resolver la PR #136; la consulta web de GitHub devolvió 404 para #136, #137 y #144.

## Registro de revisión

| PR   | Archivo / línea | Severidad                      | Hallazgo y sugerencia                                                                           | Decisión                            |
| ---- | --------------- | ------------------------------ | ----------------------------------------------------------------------------------------------- | ----------------------------------- |
| #136 | No disponible   | Bloqueante: fuente inaccesible | No es posible determinar hallazgos sin diff. Proveer una URL accesible o la ref/patch de la PR. | Sin aprobación; revisión pendiente. |
| #137 | No disponible   | Bloqueante: fuente inaccesible | No es posible determinar hallazgos sin diff. Proveer una URL accesible o la ref/patch de la PR. | Sin aprobación; revisión pendiente. |
| #144 | No disponible   | Bloqueante: fuente inaccesible | No es posible determinar hallazgos sin diff. Proveer una URL accesible o la ref/patch de la PR. | Sin aprobación; revisión pendiente. |

## Decisión final

No se aplicaron cambios atribuidos a estas PR y no se reportan hallazgos técnicos, porque no se pudo inspeccionar su código. Para cerrar RC11 se necesita acceso a las PR correctas o sus diffs. El procedimiento excepcional no se considera satisfecho por este registro; tampoco se afirma que la notificación a Campus haya sido publicada.
