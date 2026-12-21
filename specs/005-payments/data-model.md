# Modelo lógico propuesto · Reporte y conciliación manual

- Reporte N:1 pedido, ID interno, método, cantidad menor positiva, moneda, fecha efectiva, referencia protegida, estado y versión. Índice (estado, recibido_en, id). Intentos N:1 reporte con actor, hora, resultado y motivo.
- Movimiento acreditado único por (proveedor, cuenta receptora, identificador estable), ligado a un solo pedido incluso tras reverso. Efectivo con recibo único por caja y custodio. Contramovimientos ligados al original, suma reversada ≤ original.
- Persistir importes originales y aplicados, tasa decimal y fecha, moneda de cuenta y regla de redondeo. Prohibir coma flotante binaria. Conciliar libro y proyección tras cada prueba. Evento deduplicado por pedido, tipo, versión y destinatario al notificar.
