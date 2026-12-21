# Plan técnico · carrito móvil

1. T003-01 tras 002. Vincular carrito a sesión y autorizar cada lectura. Usar versión para impedir pérdida de cambios. Conservar selección ante fallos de red.
2. T003-02 y T003-03 comparten política monetaria con 004 y 005. Releer catálogo, consolidar recursos por variante, color y jornada. Devolver diferencias visibles antes de aceptar. Sin saldo real reducido ni reserva.
3. T003-05 y T003-04 coordinadas con 006. Transferir referencia opaca en mensaje preparado. Ventas valida destinatario por canal acordado antes de revelar información. El canje nunca crea el pedido por sí mismo. Usar la misma clave en reintento de una intención.

## Estrategia de pruebas

Unidad de redondeo una vez aprobada la política, anticipo, total, mezcla venta y servicio, conversión ausente y vencida. Integración con dos sesiones, doble clic, respuesta perdida, caducidad de enlace, dos líneas que agotan juntas un material y cotización vencida al aceptar. E2E móvil web → WhatsApp simulado → ventas y WhatsApp directo → ventas. Verificar una orden, cero reservas sin pago y ausencia de datos personales en trazas. Guardar evidencia por AC.
