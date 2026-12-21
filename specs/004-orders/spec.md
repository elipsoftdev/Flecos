# 004 · Recepción unificada de pedidos · Ciclo 01

## Objetivo y alcance
Convertir una cotización aceptada en un pedido único desde tienda o atención asistida en WhatsApp. Cubrir resumen, contacto, condiciones, separación de líneas, clasificación y elegibilidad para taller.

**Exclusiones.** Gestión de cuenta de clienta en 013, automatización de Cleo, control de calidad, despachos y cobro bancario.

## Actores, historias y permisos
Como compradora invitada quiero cambiar de canal sin repetir mi selección. Como ventas quiero recuperar el carrito autorizado, completar solo faltantes y registrar la aceptación. Caja consulta importes y concilia en 005. El número visible no confiere acceso.

## Requisitos funcionales y no funcionales
El último requisito cubre calidad transversal. Fuentes de negocio en docs/01-Negocio.md, diseño preliminar en docs/02-Plataforma.md, secuencia y controles en docs/03-Plan.md y precisiones de LOOP 00-A.

- R004-01 [CONFIRMED] Conservar modelo, talla, tono aplicable, fleco, cantidad, fecha solicitada si existe, ciudad, entrega, WhatsApp confirmado, permiso de avisos, campaña, origen, cierre y método. Al formalizar exigir cuenta activa con WhatsApp verificado. Solicitar datos de entrega solo cuando correspondan.
- R004-02 [CONFIRMED] Validar vigencia y congelar condiciones, cotización y conversión aceptadas en servidor. Emitir número y resumen con anticipo o total y flete separado. No confirmar sin cuenta verificada y aceptación de términos.
- R004-03 [CONFIRMED] Distinguir bases vendidas de prendas recibidas. Desglosar líneas, anticipos y logística por grupo sin autorizar salida parcial con deuda global.
- R004-04 [PROPOSED] Inspeccionar, etiquetar, obtener aceptación y cerrar presupuesto de prenda propia antes de cobrar.
- R004-05 [CONFIRMED] No reservar por crear el pedido ni por recibir comprobante. Requerir al menos 50 % verificado, materiales y cupo para ordenar costura.
- R004-06 [PROPOSED] Reservar al alcanzar la mitad verificada en una operación atómica sobre base, metros y minutos. Con faltante conservar ingreso y escalar.
- R004-07 [CONFIRMED] Impedir pedidos duplicados entre canales y solicitudes concurrentes. Restringir cada consulta al ámbito autorizado.

## Reglas, estados y transiciones
Cotización vigente → aceptada y consumida → pedido pendiente de anticipo. Estado financiero derivado en 005, separado de taller y logística. Elegible para ficha solo con recursos y anticipo suficientes. Pieza propia por recibir → inspección con permiso sobre estado previo y ubicación → aceptada o devolución coordinada. Cancelación tras corte requiere intervención humana.

## Alternativas y errores
Si caducó o cambió una condición que exige nueva aceptación, conservar carrito y volver a cotizar. Si falta tasa vigente, detener cobro en bolívares. Si falta contacto confirmado, completar sin sobrescribir los otros datos. Si la política de mixtos o propia no está aprobada, derivar a consulta sin cobro.

## Dependencias y decisiones pendientes
Depende de 001–003, permisos 006 y eventos 005 para elegibilidad. OPEN asignación de abonos mixtos, plazo de oferta, inspección y compensación ante faltantes. Corte confirmado por DEC-010. Exigir cuenta verificada al formalizar.

## Aceptación y estrategia de pruebas
Casos detallados en [acceptance.md](acceptance.md). Probar vencimiento con reloj controlado, concurrencia en PostgreSQL aislado y recorrido móvil web → ventas → caja.
