# Aceptación · Recepción unificada de pedidos

Datos sintéticos. Escenarios pendientes de ejecución. Las propuestas son pruebas de diseño condicionales.

### AC004-01 · R004-01 · CONFIRMED

- Given un carrito web completo con avisos denegados
- When ventas lo recupera y cierra por WhatsApp
- Then no vuelve a pedir datos existentes, conserva la baja y distingue ambos canales.

### AC004-02 · R004-02 · CONFIRMED

- Given una cotización de USD 50 vigente con flete al destino
- When se acepta 50 % y luego cambia la tarifa
- Then el resumen retiene USD 50 de producto, USD 25 de anticipo y flete aparte. El saldo sigue en USD 50 hasta aplicar ingresos.

### AC004-03 · R004-03 · CONFIRMED

- Given un pedido mixto habilitado con un grupo pagado y otro con deuda
- When se consulta la elegibilidad de salida del primero
- Then sigue bloqueada y la pieza propia no consume base de tienda.

### AC004-04 · R004-04 · PROPOSED

- Given una pieza de clienta con costura inviable
- When se rechaza tras inspección
- Then se coordina devolución, se registra la decisión y no se solicita anticipo.

### AC004-05 · R004-05 · CONFIRMED

- Given una última base libre y un reporte por el total
- When se crea el pedido y se revisa sin aplicar
- Then la base continúa libre y no hay ficha.

### AC004-06 · R004-06 · PROPOSED

- Given dos pedidos de la misma talla y una sola base
- When ambos alcanzan la mitad simultáneamente
- Then uno obtiene recursos y el otro queda en revisión sin reserva parcial ni pérdida del pago.

### AC004-07 · R004-07 · CONFIRMED

- Given dos actores autorizados con la misma cotización
- When confirman simultáneamente con distintas claves
- Then existe un único pedido y un tercero sin autorización no obtiene sus datos.

**AC004-08 · R004-02** — Given una oferta que vence en el instante de validación, When se intenta consumir, Then no se crea pedido y se solicita recotizar (límite exclusivo propuesto).
