# Ciclo 01 | Cuenta, disponibilidad, cobro y políticas
Revisión del 20 de diciembre de 2026. Sustituye cualquier reserva sin pago y el aplazamiento de la cuenta. Los controles técnicos son propuestas de implementación.

## Decisiones confirmadas
- INV-01. No existe apartado sin pago. Carrito, cotización, creación del pedido y comprobante pendiente no descuentan existencias ni bloquean metros o taller. Sin temporizador de reserva gratuita.
- PAY-01. Ofrecer dos opciones iniciales sobre el producto, 50 % o 100 %. Caja verifica el ingreso. Solo cuentan fondos confirmados netos. El flete por cobrar en destino va aparte.
- ACC-01. Cuenta de cliente operativa en el ciclo 01. Se puede explorar y armar el carrito sin cuenta. El registro es obligatorio al formalizar según DEC-012.
- LEG-01. Elaborar políticas comerciales y de la web desde el ciclo 01. Acceso público sin iniciar sesión. Ver documento 04.
- OUT-01. Mantener el bloqueo de salida con deuda, sin foto, sin control de calidad o con incidencia abierta en delivery y envío. Sin retiro presencial según DEC-006.

## Diseño propuesto
- Al emitir instrucciones de pago volver a consultar disponibilidad. Avisar que no hay apartado. Al conciliar, bloquear el pedido y recursos en orden consistente. Registrar el ingreso real una sola vez. Si el neto alcanza el umbral, intentar asignar base, metros y cupo de forma indivisible. Con prenda propia verificar también recepción y aceptación. Al liquidar saldo no repetir la asignación.
- Si faltan recursos, conservar el ingreso y crear caso PAGADO_SIN_DISPONIBILIDAD con saldo real. No iniciar costura ni prometer fecha. Ofrecer reposición, alternativa aceptada expresamente o reintegro, con responsable y constancia. No perder el pago por revertir la transacción de inventario.
- No ofrecer otros porcentajes. Registrar diferencias reales para revisión. Definir redondeo de mitad de importes impares, tasa de saldo y prioridad entre pagos concurrentes. Ante reverso bloquear salida y revisar materiales ya cortados.
- Cuenta con registro, verificación de contacto, acceso, cierre de sesión, recuperación, perfil, pedidos, detalle, pagos, saldo y reclamos. Verificar titularidad en servidor. Conservar carrito al acceder. Vincular pedidos de WhatsApp mediante prueba de control del contacto y del pedido, nunca por teléfono declarado o número de pedido aislado. OTP de acceso y proveedor por decidir. No esperar al probador para habilitar acceso seguro.
- Registrar versión de términos, fecha, pedido, canal y acción afirmativa. Mostrar resumen antes de pagar y conservar copia accesible. Marketing y publicación de fotografías son opcionales e independientes.

## Pruebas de aceptación propuestas
| ID | Dado | Cuando | Entonces |
|---|---|---|---|
| T01 INV-01 | Última base libre | Dos personas crean pedidos y reportan pago | Sigue libre hasta verificar fondos |
| T02 PAY-01 | Jean de USD 50 | Caja confirma USD 25 con recursos disponibles | Una asignación, saldo USD 25, salida bloqueada |
| T03 PAY-01 | Mismo pedido | Caja confirma los otros USD 25 | Saldo cero, una sola asignación |
| T04 OUT-01 | Pago inicial completo | Falta foto o control | Salida bloqueada |
| T05 INV-01 | Dos pagos por una unidad | Se concilian en paralelo | Una asignación, dos ingresos registrados y un caso humano |
| T06 ACC-01 | Dos cuentas distintas | Una solicita el pedido o foto de la otra por API | Acceso denegado sin revelar datos |
| T07 LEG-01 | Cambian términos publicados | Se consulta una compra anterior | Conserva la versión aceptada |
| T08 LEG-01 | Publicidad rechazada | Se aceptan términos y continúa la compra | Compra permitida sin suscripción |
| T09 PAY-01 | Un movimiento ya aplicado | Llega confirmación repetida | Sin duplicar ingreso ni asignación |
| T10 ACC-01 | Carrito configurado | La persona se registra, recupera acceso y consulta su compra | Conserva selección y ve solo sus abonos y saldo |
| T11 INV-01 | Jean de USD 50 | Se verifican USD 20 | Registrar diferencia sin reservar ni coser |
| T12 LEG-01 | Visitante sin cuenta | Abre políticas desde pie de página y checkout | Textos vigentes legibles y descargables |
