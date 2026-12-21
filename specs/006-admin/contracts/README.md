# Contratos preliminares · Panel, permisos y auditoría

Semántica PROPOSED para el contrato HTTP central. Los nombres lógicos siguientes no fijan rutas ni obligan a crear endpoints adicionales.

GET /api/admin/dashboard devuelve agregados por ámbito, fecha y moneda. GET /api/admin/audit aplica permiso explícito, filtros y cursor. PUT /api/admin/products/{id}, /rates/{id}, /resources/{id} y /users/{id}/roles bajo el mismo prefijo requieren versión esperada y privilegio específico. Validar que los identificadores existan, tasa positiva, intervalos válidos y roles admitidos. Responder con versión actualizada o conflicto sin sobrescritura.

Autenticar y autorizar antes de devolver repeticiones. En mutaciones persistir clave de idempotencia acotada por actor y operación, huella del contenido y resultado junto al cambio. Mismo contenido devuelve el resultado existente. Contenido diferente con la misma clave produce conflicto. Devolver código estable y correlación sin detalles privados.
