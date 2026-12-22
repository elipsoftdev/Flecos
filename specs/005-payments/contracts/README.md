# Contratos preliminares · Reporte y conciliación manual

Semántica PROPOSED para el contrato HTTP central. Los nombres lógicos siguientes no fijan rutas ni obligan a crear endpoints adicionales.

POST /api/payments registra reporte. GET /api/payments y GET /api/payments/{id} devuelven bandeja paginada y detalle filtrados. POST /api/payments/{id}/review, /confirm, /reject y /reverse bajo el mismo prefijo requieren caja, versión esperada y motivos trazables. Confirmar exige evidencia del ingreso, reversar identifica el original. Respuesta con estado y saldo actualizado bajo autorización. Rechazar estado incompatible o versión obsoleta sin escritura financiera.

Autenticar y autorizar antes de devolver repeticiones. En mutaciones persistir clave de idempotencia acotada por actor y operación, huella del contenido y resultado junto al cambio. Mismo contenido devuelve el resultado existente. Contenido diferente con la misma clave produce conflicto. Devolver código estable y correlación sin detalles privados.

La respuesta propuesta incluye saldo firmado actualizado en unidades menores. El exceso se conserva y abre incidencia. El reverso identifica origen y cuantía explícita. Permitir reversos parciales sigue PROPOSED hasta resolver Q03 y Q07. Bloquear salida durante revisión y revocar autorización cuando cambie el neto.
