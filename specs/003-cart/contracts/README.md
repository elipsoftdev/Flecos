# Contrato propuesto · bajo /api

- POST /carts inicia sesión comercial de carrito para invitada o ventas. GET /carts/{id} devuelve proyección autorizada. PUT /carts/{id} con If-Match actualiza sin sobrescribir cambios concurrentes.
- POST /quotes recibe cartId y cartVersion. Recalcular en servidor, devolver desglose, vigencia y medios disponibles. Error de versión obliga a refrescar.
- POST /whatsapp/intake registra entrada directa con proveedor, cuenta receptora e ID externo estable. Unicidad global por esos tres campos. Dos ventas con claves distintas no crean dos carritos. Si no se puede verificar el origen, escalar a revisión sin crear un segundo pedido. El mismo origen con contenido distinto requiere revisión autorizada.
- POST /handoffs emite referencia temporal. POST /handoffs/redeem reservado a ventas. Rechazar token inválido, expirado o consumido sin revelar datos. Un reintento idempotente del canje original no concede acceso adicional.
- POST /orders pertenece a 004. Aceptar solo la cotización vigente del contexto autorizado.

Escrituras con X-CSRF-Token e Idempotency-Key. Un mismo intento con contenido cambiado es conflicto. Ningún enlace incluye identificadores bancarios o contacto. Ver esquemas del OpenAPI central.
