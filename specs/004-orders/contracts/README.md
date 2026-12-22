# Contratos preliminares · Recepción unificada de pedidos

Semántica PROPOSED para el contrato HTTP central. Los nombres lógicos siguientes no fijan rutas ni obligan a crear endpoints adicionales.

- POST /api/orders con quoteId y termsVersion. Recuperar la selección y autorización de la oferta vinculada, ignorar cualquier precio externo como fuente de verdad. Resultado con identificador, número, estado y resumen. Oferta vencida o ya usada por otra operación → conflicto sin segundo pedido.
- GET /api/orders para personal autorizado con cursor opaco acotado a filtros y rol. GET /api/orders/{id} exige control de objeto y proyección de campos.
- POST /api/handoffs/redeem para ventas. Exigir vínculo temporal válido, canje atómico y registro del operador. Rechazar reutilización por terceros. El canje por sí solo no constituye aceptación.

Autenticar y autorizar antes de devolver repeticiones. En mutaciones persistir clave de idempotencia acotada por actor y operación, huella del contenido y resultado junto al cambio. Mismo contenido devuelve el resultado existente. Contenido diferente con la misma clave produce conflicto. Devolver código estable y correlación sin detalles privados.
