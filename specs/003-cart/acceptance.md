# Escenarios · cart

Los escenarios de propuestas son condicionales a su aprobación.

## AC003-01 · R003-01

**Given** dos líneas **When** se edita cantidad y elimina una **Then** queda la configuración esperada sin reserva.

**Given** otro visitante **When** intenta abrir ese carrito **Then** no recibe contenido.

## AC003-02 · R003-02

**Given** jean USD 50 y top USD 20 sin flete incluido **When** se pide anticipo **Then** producto USD 70, anticipo USD 35, saldo previsto USD 35 y deuda real aún USD 70.

**Given** misma cesta **When** se elige pago total **Then** se solicitan USD 70 de producto sin deducir comprobantes.

## AC003-03 · R003-03

**Given** tasa vencida **When** se elige pago en bolívares **Then** se bloquea ese cobro sin perder la cesta.

**Given** precio modificado desde navegador **When** se cotiza **Then** prevalece tarifa vigente del servidor.

## AC003-04 · R003-04

**Given** carrito completo **When** ventas retoma por WhatsApp y reintenta convertir **Then** ve el resumen sin repetir preguntas y obtiene un pedido único.

**Given** sin permiso de avisos **When** se retoma la compra **Then** no se activa mensajería opcional.

## AC003-05 · R003-05

**Given** enlace caducado **When** se intenta canjear **Then** no se exponen datos y la titular puede regenerarlo.

**Given** dos pestañas editan la misma versión **When** se guarda la segunda tras la primera **Then** se detecta conflicto y se conserva el primer cambio.
