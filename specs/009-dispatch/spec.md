# 009 · Liberación, salida y recepción · ciclo 03

## Objetivo
Controlar la entrega de la totalidad del pedido y conservar su historial.

## Alcance y exclusiones
Delivery local y envío nacional manual por Zoom o MRW. Sin retiro presencial. Excluye despachos parciales con deuda, excepciones administrativas y automatización de transportistas.

## Actores e historia de usuario
Despacho, atención, caja, receptor. Como operador quiero confirmar la salida solo si sigue autorizada y registrar la entrega o el incidente.

## Requisitos funcionales y reglas de negocio
- R009-01 [CONFIRMED] Exigir al liberar y de nuevo al salir bajo bloqueo del pedido pago íntegro neto del producto, taller listo, calidad, foto y destino autorizado, sin disputa, revisión, cancelación ni salida previa. Todo canal respeta el control.
- R009-02 [CONFIRMED] Impedir salidas duplicadas y parciales con deuda global. Separar flete en destino del producto y auditar operador y hora.
- R009-03 [CONFIRMED] Registrar modalidad, transportista y guía si aplica, notificar salida y diferenciar recepción con receptor y fecha de incidencia. Registrar guía y recepción por trayecto. Sin retiro presencial según DEC-006.

## Estados y transiciones
Pendiente → autorizado → salido → entregado. Autorizado → bloqueado ante reverso o revisión. Salido → incidencia ante daño, devolución o intento fallido.

## Alternativas y errores
- Caso 01 — autorización seguida de reverso previo a salida, al ocurrir «se confirma el despacho», queda bloqueado y se abre revisión.
- Caso 02 — pedido íntegramente pagado y listo con flete en destino, al ocurrir «dos operadores confirman simultáneamente», solo una salida queda registrada y el flete no altera el saldo.
- Caso 03 — un envío en tránsito, al ocurrir «falla la entrega», se registra incidencia y no consta entregado.

## Permisos y requisitos no funcionales
Despacho opera sobre destinos autorizados. Sin excepciones al bloqueo por deuda. Objetivo de cero salidas con deuda. Aplicar la constitución de 000 y los controles de [contrato](contracts/README.md).

## Dependencias
004–008, destino autorizado, permisos y auditoría.

## Decisiones OPEN
Confirmar zonas locales, datos exigidos por transportista y tarifas de ambos trayectos. La clienta paga ambos según DEC-007. Proponer confirmar cada trayecto antes de aceptar.

## Verificación
Competir salida contra reverso y otra salida en transacciones reales de prueba. Recorrer los mismos rechazos desde panel, API, automatización y exportación. Ver [criterios Given/When/Then](acceptance.md), [plan](plan.md), [tareas](tasks.md) y [modelo](data-model.md). Fuentes 01-Negocio, 02-Plataforma y orden de 03-Plan. Los diseños técnicos y criterios para propuestas son preliminares.

- R009-04 [CONFIRMED] Operar solo dentro de Venezuela, online, sin atención presencial ni retiro de clientas. Delivery local y Zoom o MRW nacional. DEC-004 a DEC-007.

- R009-05 [CONFIRMED] Coordinar recepción y devolución de prendas propias en Caracas y nacional. Registrar cada trayecto, costo a cargo de clienta, estado y guía por separado. DEC-007.
