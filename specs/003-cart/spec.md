# 003 · Carrito, cotización y traspaso

## Objetivo, alcance y exclusiones

Conservar la intención de compra entre móvil y atención en WhatsApp hasta entregar una cotización a 004. Incluye edición, agrupación, importes y autorización de avisos. Excluye cuentas de clientes, envío automático de Cleo, conciliación y reserva previa al pago. Fuentes [Negocio](../../docs/01-Negocio.md), [Plataforma](../../docs/02-Plataforma.md) y [Plan](../../docs/03-Plan.md).

## Actores, historias y permisos

Como visitante quiero comparar anticipo y total sin abrir cuenta. Como clienta quiero continuar en WhatsApp sin repetir datos. Como ventas quiero recuperar la combinación y preguntar solo lo pendiente. Solo sesión propietaria o ventas con acceso autorizado. Un número de pedido por sí solo no concede acceso.

## Requisitos funcionales y no funcionales

- R003-01 [CONFIRMED] Agregar, editar y eliminar líneas sin cuenta. Conservar configuración, cantidad y modalidad, sin reservar inventario. Exigir cuenta verificada al formalizar según DEC-012 y conservar carrito durante autenticación.
- R003-02 [CONFIRMED] Cotizar en servidor por grupo y línea, separando flete, producto, anticipo del 50 %, total y saldo previsto. Congelar condiciones aceptadas.
- R003-03 [CONFIRMED] Mostrar conversión BCV con fuente, instante, vigencia y criterio de redondeo. Detener cobro en bolívares sin tasa vigente.
- R003-04 [CONFIRMED] Pasar a web o ventas por WhatsApp selección, contacto confirmado, autorización de avisos, fecha solicitada, ciudad, entrega, método e importe sin recaptura ni duplicados.
- R003-05 [PROPOSED] Usar traspaso opaco temporal canjeable por ventas y edición condicionada a versión. No exponer datos personales en URL.

## Estados y reglas

Vacío → editable → cotizado → aceptado y convertido en 004. Una edición o vencimiento exige recotizar y reconfirmar. Traspaso propuesto emitido → canjeado o vencido. No convertir un clic a WhatsApp en pedido ni pago. Dinero en unidades menores, tasa decimal y vigencia por instante, visualización America/Caracas. Saldo proyectado tras anticipo no reduce deuda contabilizada. Ninguna separación de líneas permite salida con deuda del pedido.

## Alternativas, errores y dependencias

Entrada directa por WhatsApp asistida por ventas en 006, misma API y validación. Si falla el canal, conservar carrito y ofrecer continuar en web. Cambios concurrentes exigen recuperar versión actual y conciliar sin sobrescribir. Depende de 000–002 y configuración de 006. Entrega a 004 y 005, integración automatizada en 008.

## Decisiones pendientes

OPEN vigencia de cotización, tasa de saldo, redondeo, distribución de anticipos mixtos, política de prendas propias, TTL del enlace y validación del destinatario. Bloquear conversión afectada sin regla aprobada. Ver [acceptance.md](acceptance.md) y [plan.md](plan.md).
