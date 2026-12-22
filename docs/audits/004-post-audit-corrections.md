# Correcciones posteriores a la auditoría 00-A.1

Fecha de revisión 21 de diciembre de 2026, America/Caracas. Alcance exclusivamente documental y de simulación. El proyecto original y el ZIP de entrada se conservaron.

## Base y evidencia

- Entrada Flecos-Audit-00A1.zip, SHA-256 d93eac655b1fb4c54425980f525343ccf05acff39dc73629b1552d0801b8ddde, verificado antes de extraer y al finalizar la revisión.
- Copia separada C:\workspace\Flecos-PostAudit-00A1. El manifiesto original verificó 136 de 136 entradas, con 137 archivos en el ZIP.
- OpenAPI original SHA-256 3119f6274c6c3123db1a48930792f871b53531f05bd685bf137f83aba43c600d. OpenAPI corregido SHA-256 7ec64b8c140334b8f56d2e02225b8c27cb994e71f9e42bbcbd5f3296b26898a2.
- La lista exacta de cambios está en 004-modified-files.txt. No se eliminaron archivos de la base.
- Resultados de ejecución en 004-validation-post-00A1.txt. Verificador reproducible en verify-post-00A1.cjs.

## Hallazgos

|Hallazgo|Estado documental|Evidencia|
|---|---|---|
|Roles de disponibilidad, cotización y pagos|RESUELTO|OpenAPI incluye customer en operaciones pertinentes. Confirmar y reversar permanecen restringidos a caja.|
|Acceso por titularidad|RESUELTO como contrato|Política por objeto, alcance operativo, 404 para recurso ajeno o inexistente y 403 para función prohibida. Revalidación al devolver resultados idempotentes y filtrado antes de paginar.|
|Registro al formalizar|RESUELTO|security.md refleja DEC-012 CONFIRMED y el requisito de WhatsApp verificado.|
|R013-03|RESUELTO|La matriz enlaza solo T013-02. Se añadieron vínculos de los nuevos casos y tareas sin crear requisitos.|
|Reclamos|PROPUESTO|Alta y consulta de lista y detalle por titularidad en OpenAPI. Q16 permanece OPEN para estados definitivos, responsables, plazos, retención y atención.|
|Prendas propias|RESUELTO como modelo|Trayectos independientes de recepción y devolución con pagador, costo y moneda, guía y estado. El costo pendiente no equivale a cero.|
|Git y autorización|BLOQUEADO|Q00 P0 continúa abierto. No se autorizó inicializar ni escribir Git.|

## Verificaciones ejecutadas

- Node v24.16.0. node construir.mjs terminó con código 0 y no cambió archivos de demo.
- node --test terminó con código 0. 14 pruebas pasaron, 0 fallaron, 0 omitidas. Son pruebas del simulador y del DOM simulado.
- node docs/audits/verify-post-00A1.cjs terminó con código 0. 22 comprobaciones aprobadas, 0 fallos. Verificó 80 requisitos únicos, huellas de fuentes y referencias a tareas y aceptación, 18 identificadores DEC, 500 referencias locales OpenAPI y 42 operationId únicos. Incluye 15 escenarios de política de roles y titularidad con identidades sintéticas.
- Los 15 escenarios evalúan metadatos del contrato. No ejecutan solicitudes HTTP ni prueban un servidor, controles de acceso reales o persistencia. La cobertura textual de vínculos requiere revisión semántica independiente.
- La búsqueda de patrones de claves privadas, tokens y credenciales no encontró coincidencias en los textos revisados. Tampoco se encontraron correos ni teléfonos con los patrones usados. La búsqueda de secuencias numéricas produjo coincidencias en huellas y en el límite numérico seguro de JSON, sin evidencia de números de tarjeta. La búsqueda es heurística y no garantiza ausencia de secretos. Los nombres aprobados por el propietario se conservan en decisiones de negocio.

## Git

Se ejecutaron en modo lectura git -C C:\dev\Flecos rev-parse --show-toplevel y git -C C:\dev\Flecos status --short --branch. Ambos devolvieron «fatal: not a git repository (or any of the parent directories): .git». El permiso de escritura .git fue reportado como denegado en la revisión anterior. No se intentó escribir ni eludir permisos. Resolver Q00 requiere definir una base Git autorizada y permisos adecuados, además de autorización expresa para cualquier escritura. No se inicializó Git ni se hicieron commits, push o merge.

## Pendientes y autorización

Q16 conserva decisiones operativas pendientes. La validación real de autorización, concurrencia y persistencia corresponde a pruebas futuras con servidor. La validez semántica de la reconciliación queda sujeta a revisión independiente. El manifiesto de exportación se regeneró para esta copia y se excluye a sí mismo.

**00-B NO-GO.** No se inició desarrollo productivo, conexión a servicios reales, infraestructura ni despliegue. Se entrega evidencia para una nueva auditoría independiente.