# FLECOS | MVP de pedidos y cobranza
Revisión del 20 de diciembre de 2026 · Esta revisión sustituye el orden de desarrollo inicial. Las reglas de salida aplican a envíos y delivery. No existe retiro presencial.

## Regla de negocio
No reservar por carrito, cotización, pedido sin pago ni reporte en revisión. Ver specs/001-comercio/spec.md y docs/04-Politicas.md. Aceptar el 50 % de anticipo o el total. Solo los ingresos efectivamente verificados computan como pago. Una captura, la referencia y la respuesta del bot son reportes. Antes de entregar la prenda o liberarla al transportista se exige el 100 % del producto validado y la terminación registrada con foto. El flete con cobro en destino se maneja por separado.

## Orden de entrega
| Ciclo | Desarrollo | Criterio de aceptación |
|---|---|---|
| 00 | Simulador de caja, taller, avisos y salida | Recorrer pedidos al 50 % y 100 %, revisar bloqueos y mensajes |
| 01 | Catálogo y carrito móviles, recepción desde WhatsApp y web, panel, caja manual, permisos, cuenta de cliente y políticas públicas | Un pedido conserva configuración, contacto, importe y método, sin recaptura ni duplicados |
| 02 | Cleo de ventas, atención y cobranza, foto de cierre y seguimiento | Al cerrar taller se notifica una vez a la persona correcta y se suspenden recordatorios al reportar pago |
| 03 | Control de salida, despacho manual y recepción | Ni panel, API, automatización ni exportación logística permiten salida con saldo. Registro de transportista, guía, entrega e incidencias |
| 04 | Publicación del MVP y recorrido demostrativo del probador | Restauración de copia probada, pruebas de extremo a extremo y demo señalizada sin capturar fotos personales |
| 05 | Conciliación asistida de Pago Móvil | Comparar en paralelo contra caja antes de proponer validación automática |
| 06 | Probador real y verificación adicional para fotos | Evaluar imágenes, privacidad, costos y fidelidad de flecos antes de habilitarlo |

## Operación de cada pedido
1. Cleo identifica producto, talla, color, cantidad, fecha solicitada, ciudad y preferencia de entrega. Si viene del carrito, recupera las opciones existentes. Confirma el WhatsApp de destino y la autorización de avisos. Crea un número único y entrega resumen, condiciones y monto. Para prendas propias registrar recepción, condición, etiqueta, aceptación y presupuesto antes de cobrar según la propuesta inicial.
2. Congelar la cotización aceptada y su vigencia. Guardar importes originales por moneda, tasa, instante, equivalente aplicado y criterio de redondeo. Definir antes de publicar si se actualiza la tasa del saldo. En órdenes mixtas desglosar líneas y anticipos. Ninguna salida parcial del mismo pedido mientras exista saldo del producto.
3. Ofrecer pago móvil, Binance, Zelle o divisas en efectivo según configuración. El reporte contiene método, monto, moneda, fecha, referencia y datos mínimos que requiera el canal. En efectivo, caja registra recibo y custodia. Nunca solicitar clave bancaria, PIN ni código de verificación por el chat.
4. Caja coteja abono en la cuenta receptora o dinero recibido, verifica que no se haya usado, registra identificador, operador, hora y decisión. Con menos de la mitad no se ordena coser. Con al menos la mitad confirmada y materiales y cupo disponibles se emite ficha de producción y fecha estimada.
5. Taller busca o escanea el número. Mostrar modelo, talla, color y contacto enmascarado. Tras control de calidad adjuntar foto real de la prenda completa con buena luz, sin rostros, etiquetas de dirección ni datos de otras clientas. Revisar vista previa y confirmar «Listo». Registrar autor, hora y versión. El sistema obtiene el destinatario del pedido. Evitar escribir un teléfono a mano.
6. Al confirmar el cierre, guardar el evento y la orden de aviso en la misma transacción. Cleo envía foto, número y saldo actualizado. Si ya está pagado, coordina entrega. Si hay reporte en revisión, avisa que se está comprobando sin volver a cobrar. Ante fallo del canal, reintentar sin duplicar y escalar a atención para envío manual con constancia.
7. Si hay deuda, Cleo guía al pago con opciones vigentes y enlace privado para reportarlo. Propuesta de seguimiento a las 24 y 48 horas en horario de atención de Caracas y luego gestión humana hasta resolver. Validar plantillas y permisos del canal antes del lanzamiento. Suspender ante pago reportado, disputa, baja de mensajes o intervención humana. Si falla la conciliación, explicar y pedir revisión de la referencia antes de repetir el pago.
8. Al validar un abono parcial, recalcular lo que falta. Al liquidar, cancelar avisos pendientes y confirmar por WhatsApp. Si el pago llega antes de terminar, mantener bloqueo por taller. Una devolución o reverso previo a la salida revoca la autorización y genera revisión.
9. Despacho manual inicial. Confirmar datos de entrega y registrar operador, transportista, guía si aplica y hora. Notificar salida. Registrar entrega, receptor y fecha, o abrir incidente de intento fallido, devolución o daño. Separar liberación de despacho de salida física y de recepción confirmada.

## Mensajes propuestos de Cleo
**Con saldo y foto adjunta**  
¡Hola, Ana! 🤎 Ya terminamos tu jean con flecos rojos. Aquí tienes la foto de tu pedido FL-000125. Recibimos $25 y quedan $25 para completar el pago. ¿Prefieres Pago Móvil, Binance, Zelle o efectivo? Cuando confirmemos el ingreso, coordinamos la entrega.

**Reporte recibido**  
Ya recibí tu referencia para el pedido FL-000125. El equipo está verificando el ingreso. Te aviso apenas esté confirmado. No hace falta volver a pagar.

**Completo y listo**  
¡Pago completo confirmado! Tu pedido FL-000125 está listo para salir. ¿Me confirmas los datos de entrega?

## Controles de implementación
- Llevar un registro de movimientos por pedido con estados reportado, en revisión, aplicado, rechazado y reversado. Calcular saldo como total exigible menos abonos confirmados netos. Tratar diferencias y sobrepagos como incidencias, sin ocultarlos con redondeos.
- Exigir en el servidor al liberar y otra vez al confirmar la salida, dentro de una transacción con bloqueo del pedido, producto totalmente pagado, control de calidad y foto, destino autorizado, sin disputas, revisiones, cancelación ni despacho previo. Ante concurrencia solo una salida. No habilitar excepciones administrativas al saldo.
- Separar caja, taller, atención y despacho. Cleo puede reportar y consultar, nunca aprobar un ingreso. No registrar datos bancarios sensibles en trazas ni en la memoria de IA. Proteger fotos del taller con acceso restringido y acordar retención.
- Identificar de forma única cada movimiento por proveedor, cuenta receptora e ID bancario estable. Una referencia corta aislada puede repetirse. No reutilizar el mismo movimiento en dos pedidos. Registrar cada intento de conciliación y cada cambio de estado.
- Deduplicar avisos por pedido, evento, versión y destinatario. Consultar saldo y preferencias justo antes de enviar. Separar estado de entrega del mensaje de la autorización financiera. Alertar si caja acumula revisiones o falla la foto.
- Tablero diario con pendientes de anticipo, pagos en revisión y antigüedad, prendas en taller, listas por cobrar, saldo total abierto, autorizadas, en tránsito e incidencias. Medir tiempo de respuesta de Cleo, de conciliación y de cobro desde foto, entregas a tiempo y salidas con deuda (objetivo cero).

## Conciliación futura y selección bancaria
Centralizar inicialmente Pago Móvil en una cuenta receptora designada. Conservar conciliaciones separadas por canal para Binance, Zelle y efectivo. Usar API bancaria autorizada de consulta o archivo de movimientos importado por caja. Evitar entregar al bot credenciales de banca en línea o capacidad para mover fondos.

Evaluar Banesco, Banco de Venezuela, Mercantil y BNC por cobertura de pagos entrantes, API o exportación autorizada, muestra anonimizada, ID estable, moneda, estados y reversos. Validar permisos y entorno de prueba. Mantener conciliación manual inicial.
Una referencia pública de Mercantil se conservó en la revisión histórica 00-A. Su cobertura requiere validación y no implica selección.

Probar primero en paralelo sin aplicar fondos. Comparar destino, monto y moneda, fecha, estado acreditado e identificador con el reporte. Sin coincidencia única, ante retraso, reverso, caída o duda, mantener pendiente y escalar. Solo activar aprobación automática en otra fase con autorización expresa tras probar duplicados, pagos iguales, pagos divididos y reversos. Mantener caja manual como alternativa.

## Alcance del simulador
Se ejecuta en el navegador para un pedido ficticio y una foto de producto local. Los botones simulan acciones de distintos roles y el paso del tiempo. Las referencias se controlan solo en esa sesión. No hay almacenamiento, autenticación, cobro, lectura bancaria, conexión a WhatsApp, envío real ni guía. Los controles definitivos deben implementarse en servidor. El probador solo describe el recorrido. La prueba visual interactiva de prendas con ejemplos preparados corresponde al MVP web.

## Registro 00-A · 20 dic 2026

Se contrastaron los ZIP, se construyó el simulador en copia aislada y pasaron 14 pruebas locales. Se completaron la trazabilidad, las políticas preliminares y la especificación 013 de cuenta y políticas para el ciclo 01. El arranque de sesión y los contratos de identidad siguen propuestos. Ver [evidencia y límites](audits/001-close-00A.md).

00-B espera resolución de Q00 y autorización de inicio. El ciclo 01 y la publicación mantienen NO-GO. El ciclo 06 conserva la evaluación del probador real.

## Reconciliación 00-A.1

DEC-001 a DEC-018 gobiernan la oferta y operación. El ciclo 01 exige cuenta al formalizar con WhatsApp verificado. El taller cuenta uno a dos días hábiles desde la elegibilidad, con corte 10:00 inclusive en America/Caracas. Sin express ni retiro. Recepción y devolución de prendas propias se coordinan y cobran por trayecto a la clienta. El transporte se calcula aparte. El banco sigue sin seleccionar y caja manual permanece habilitada.
