# 002 · Configuración y disponibilidad

## Objetivo y alcance

Configurar una referencia publicada para añadirla al carrito con información fiable sobre viabilidad. Cubre opciones, guía y consulta de capacidad. Excluye reserva, corte, inspección física, cotización vinculante y probador. Fuentes [Negocio](../../docs/01-Negocio.md), [Plataforma](../../docs/02-Plataforma.md) y [Plan](../../docs/03-Plan.md).

## Actores, historias y permisos

Como compradora quiero elegir fleco y talla y consultar una fecha de evento. Como persona que aporta una prenda quiero saber qué requiere revisión. Ventas puede asistir en su sesión autorizada. Visitante y ventas consultan, sin cambiar recetas, tarifas ni existencias. Taller confirma viabilidad operativa.

## Requisitos funcionales y no funcionales

- R002-01 [CONFIRMED] Validar en servidor jean vendido en tallas 2, 4, 6, 8, 10, 12, 14 o 16 y top vendido en talla única. Mostrar solo tonos válidos y medidas reales.
- R002-02 [CONFIRMED] Presentar muestras reales nombradas negro, verde oscuro, crema, rojo, azul marino, fucsia, blanco y oliva. La elección será operable sin distinguir colores.
- R002-03 [CONFIRMED] Calcular viabilidad por base o reposición confirmada, metros útiles y minutos libres según cantidad. Consultar sin reservar.
- R002-04 [CONFIRMED] Conservar fecha deseada y distinguirla del compromiso del taller. Remitir diseños tricolor o de concierto a cotización.
- R002-05 [PROPOSED] Derivar piezas propias a inspección, aceptación y presupuesto antes del cobro.

## Reglas de negocio y estados

Incompleta → combinación válida → consulta → viable, no disponible o pendiente de revisión. Editar selección invalida resultado previo. Una configuración viable es una estimación. La validación final ocurre al cotizar y antes de reservar con pago comprobado. Los 5 cm de caída no son metros consumidos. La tela propia no descuenta una base de tienda.

## Alternativas y errores

Si faltan materiales, proponer cambiar manualmente la selección. Sin receta, medición o cupo fiable indicar «Por confirmar» y ofrecer atención. La cantidad agregada debe considerar las otras líneas al cotizar. Ignorar respuestas tardías para una combinación anterior. Una caída de red no indica agotamiento.

## Dependencias y decisiones pendientes

000, 001 y disponibilidad administrada en 006. Entrega a 003. OPEN matriz real de tonos y tallas, recetas con merma, reposición, minutos de taller, cortes y cómputo de horas. PROPOSED inspección y presupuesto antes de cobrar servicio propio. Ver [acceptance.md](acceptance.md) y estrategia en [plan.md](plan.md).
