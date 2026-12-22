# Modelo lógico y relacional de FLECOS

**CONFIRMED** PostgreSQL exclusivo, reglas del encargo y de 03-Plan. **PROPOSED** tablas, índices y límites siguientes. Es diseño para revisión, sin DDL ni conexión. La primera entrega comercial cubre hasta caja manual, disponibilidad, cuenta, políticas y panel. El ciclo 02 completa taller y avisos, 03 la salida, 04 la demo sin datos personales, 05 cotejo asistido y 06 el probador real.

DEC-007, DEC-010 y DEC-014 a DEC-018 requieren identidades de proveedor vinculadas con prueba, unicidad de WhatsApp verificado, desafío por propósito, instante de elegibilidad y calendario hábil versionado. Modelar trayectos independientes de recepción y devolución con pagador, costo, guía y estado. Separar cuenta receptora y titular legal. Usar puerto bancario independiente con conciliación manual inicial. Ver [matriz de datos](../personal-data-matrix.md). Los detalles de persistencia siguen propuestos.

## Relaciones principales

Cada línea pertenece a una cotización o pedido concreto según la etapa. Los diagramas resumen el núcleo y la tabla posterior completa las relaciones.

```mermaid
erDiagram
    PRODUCTO ||--o{ VARIANTE : ofrece
    VARIANTE ||--o{ RECETA : requiere
    COLOR ||--o{ RECETA : distingue
    RECETA ||--|{ INSUMO : detalla
    RECURSO ||--o{ INSUMO : suministra
    RECURSO ||--o{ MOVIMIENTO_STOCK : contabiliza
    RECURSO ||--o{ RESERVA : compromete
    LINEA ||--o{ RESERVA : necesita
    VARIANTE ||--o{ LINEA : identifica
    COLOR ||--o{ LINEA : aplica
    CONTACTO ||--o{ PEDIDO : solicita
    CARRITO ||--o{ COTIZACION : origina
    COTIZACION ||--o| PEDIDO : convierte
    PEDIDO ||--|{ LINEA : contiene
    LINEA ||--o{ PRENDA_PROPIA : recibe
    PEDIDO ||--o{ REPORTE : declara
    REPORTE ||--o{ INTENTO : revisa
    PEDIDO ||--o{ INGRESO : acredita
    INGRESO ||--o{ REVERSO : descuenta
    INGRESO ||--|{ APLICACION : distribuye
    LINEA ||--o{ APLICACION : imputa
    LINEA ||--o{ FICHA : produce
    FICHA ||--o{ CIERRE : documenta
    ARCHIVO ||--o| CIERRE : evidencia
    PEDIDO ||--o{ ENVIO : coordina
    PEDIDO ||--o{ EVENTO : genera
    EVENTO ||--o{ AVISO : programa
```

## Diccionario de escritura

Cada tabla lleva id opaco como PK. Las referencias de la tabla son FK salvo identificadores externos o copias históricas explícitas. U = unicidad, V = versión para control optimista. Rechazar borrado en cascada de historial comercial. Registrar instantes en timestamptz y mostrar en America/Caracas. Fecha solicitada y día de capacidad son fechas locales, distintas de la fecha comprometida. Valores monetarios enteros bigint en unidades menores con moneda y escala declaradas, tasa numeric positiva. Metros decimales exactos, piezas y minutos enteros. Prohibir cantidades negativas o cero en solicitudes.

| Área | Relaciones, claves y restricciones propuestas |
|---|---|
| Oferta | producto(slug U, tipo venta o servicio, estado, V), variante(producto, talla, tono, código U, activa), color(código U, nombre, muestra), medio(producto, variante opcional, posición, referencia aprobada, texto), tarifa(producto, moneda, valor, desde, hasta, V). Una tarifa vigente por oferta y moneda, intervalos sin solape. Validar talla según producto. Variante de servicio sin base vendible. |
| Material y agenda | receta(variante, color, V, vigente) U por combinación y versión. insumo(receta, clase, cantidad, recurso) vincula base, fleco y capacidad. Para taller se resuelve el recurso del día al evaluar fecha. recurso(clave U, clase, unidad, día si cupo, físico, comprometido, V), movimiento_stock(recurso, delta firmado, causa, operación U), reserva(línea, recurso, cantidad, estado, V) única activa por par. Reposición con evidencia y fecha confirmada antes de computar disponibilidad futura. |
| Identidad | principal(tipo personal, invitado o servicio, activo), sesión(principal, hash U, expira, revocada), rol(código U), asignación(principal, rol, vigencia), permiso(rol, acción U por rol). contacto(destino protegido, canal, confirmación), consentimiento(contacto, finalidad, versión, origen, instante, revocación). Contacto confirmado para avisos no acredita propiedad de pedidos. |
| Entrada | carrito(principal, V, campaña, estado), ítem(carrito, variante, color, cantidad, diseño, grupo), enlace(carrito, V, hash U, vence, consumido, operador). Entrada directa U por proveedor, cuenta receptora e ID de mensaje estable, vinculada a un solo carrito. Sin identidad verificable escalar. Mantener vínculo al origen cuando cierre por WhatsApp. tasa(par, fuente, valor, instante, vigencia, redondeo), método(canal, cuenta receptora interna, activo, V). |
| Precio | cotización(carrito, V origen, tasa opcional, vence, total producto, moneda, regla, estado), detalle(cotización, ítem, cantidad, copia diseño y precio, anticipo, grupo). Congelar al aceptar, preservar desglose, vigencia y condiciones. Registrar nueva versión al recotizar. |
| Pedido | pedido(número U, cotización U, contacto, canal cierre, fecha solicitada, ciudad, modalidad, opción 50 o 100, método, total producto, flete separado, moneda, estado, V), línea(pedido, detalle U, variante, color, copia aceptada, cantidad, grupo, total, anticipo), prenda_propia(línea, etiqueta U, condición, permiso, evaluación, aceptación, presupuesto, devolución). Solo servicio admite recepción. incidencia(pedido, tipo, estado, autor, resolución). |
| Caja | reporte(pedido, método, importe original, moneda, fecha, referencia, estado, evidencia privada opcional), intento(reporte, operador, instante, decisión, motivo, coincidencia), ingreso(pedido, reporte, proveedor, cuenta, id estable, importe original, moneda, equivalente, tasa, regla, autor, instante) U por proveedor + cuenta + id estable, todos obligatorios. Efectivo usa recibo único, caja y custodio. aplicación(ingreso, línea, pedido, importe) con FK compuestas a ingreso y línea del mismo pedido. reverso(ingreso, identificador U por origen, importe aplicado, motivo, autor, instante) y reparto por aplicación. Nunca editar un ingreso para rectificarlo. |
| Ejecución | ficha(línea, receta, cantidad, instrucciones, fecha, responsable, estado), cierre(ficha, V, archivo, calidad, autor, hora) U por ficha y versión. archivo(clave privada U, propósito, propietario, estado, retención). envío(pedido, destino autorizado, V, modalidad, operador, transportista, guía, liberación, salida, receptor, recepción). Índice único parcial por pedido con salida física para el despacho inicial único. Registrar intentos e incidencias vinculados, sin generar segundos egresos automáticos. |
| Fiabilidad | solicitud(principal, acción, clave, huella, resultado mínimo) U por los tres primeros. auditoría(actor, acción, entidad, id objeto, transición, resultado, correlación, instante). evento(agregado, id objeto, versión, tipo, carga mínima, próximo intento, estado) U por agregado, objeto, versión y tipo. aviso(pedido, tipo de evento, versión, destinatario, estado, id externo), U por los cuatro primeros. |
| Extensiones | conversación(contacto, canal, responsable), mensaje(conversación, canal, cuenta receptora, id externo U por canal y cuenta, dirección, estado), cotejo(intento, origen, id externo, evidencia mínima, resultado). Cuenta desde 01(principal, contacto verificado), desafío(cuenta, canal, propósito, hash, expira, intentos), vínculoPedido(cuenta, pedido, prueba, instante), aceptación(versión, pedido, canal, instante). Prueba de imagen desde 06(cuenta, variante, autorización, original y resultado privados, estado, borrado). Sin migrar invitados por coincidencia telefónica. |

**Índices de consulta** además de U y FK frecuentes. Producto por estado y slug, receta vigente por variante y color, recurso por clase y día, reserva por recurso y estado, pedido por canal y creación, reporte por estado y antigüedad, ingreso por pedido e instante, ficha por estado y fecha, evento pendiente por próximo intento, auditoría por objeto e instante. Validar con planes de consulta y volumen representativo antes de añadir otros.

## Límites transaccionales y fallos

1. **Cotizar y convertir.** Recalcular en servidor con versiones vigentes. Al aceptar bloquear carrito y cotización, comprobar titularidad, versión, caducidad y disponibilidad. Consumir una vez, persistir cabecera, copias de líneas, auditoría y evento juntos. Dos claves para la misma cotización devuelven el mismo pedido autorizado o conflicto. Un carrito ya convertido no vuelve a convertir sus otras cotizaciones. Sin reserva por crear, reportar ni revisar.
2. **Conciliar.** Bloquear pedido y reporte. Insertar intento y aplicar una sola vez con unicidad global del movimiento. Si colisiona, conservar intento fallido sin crear ingreso. Validar que la suma de aplicaciones iguale el equivalente y que ningún reverso acumulado exceda lo aplicado. Neto = suma de equivalentes acreditados menos reversos. Saldo firmado = total de producto menos neto. Exceso o diferencia abre incidencia, sin truncar. Flete fuera de ese cálculo. Si falta tasa vigente impedir cobro en bolívares. **OPEN** actualización de tasa, redondeo y distribución de residuos por línea.
3. **PROPOSED** al alcanzar por primera vez 2 × neto ≥ total, evaluar recepción si corresponde y bloquear recursos por clave ascendente. Agregar demanda de todas las líneas antes de comparar. Libre = físico utilizable − comprometido. Sin receta o con capacidad insuficiente conservar el ingreso real, abrir incidencia y dejar sin ficha ni reservas parciales. Con disponibilidad incrementar comprometido y registrar reservas en la misma transacción. Dos pagos por la última base pueden ser reales, solo una asignación prospera. Reintentar asignación sin registrar otro ingreso. Consumo descuenta físico y compromiso una vez. Cancelación previa libera compromiso, después del corte requiere revisión humana.
4. **Cierre.** Validar archivo privado ya almacenado y calidad por cada ficha. Guardar versión y evento de aviso atómicamente al completar el pedido. Worker reclama eventos pendientes con exclusión temporal, comprueba saldo, permiso y destino de nuevo, envía fuera del bloqueo. Si el resultado externo es incierto, cotejar por identificador o escalar antes de repetir.
5. **Liberación y salida.** En dos transacciones distintas bloquear el mismo pedido usado por caja. Releer neto, estado, todas las fichas, fotos, autorización de destino, incidencias, disputas, revisiones y salida previa. Exigir saldo cero y controles vigentes para ambas operaciones. Una reversión revoca liberación y detiene avisos obsoletos. Si la salida ya ocurrió abrir incidente, sin alterar historia. Registrar recepción aparte.

Cada mutación comprueba permisos actuales antes de devolver una repetición. Misma clave con contenido distinto produce conflicto. Auditoría y evento del cambio comparten commit. Reintentar conflictos transitorios con la misma clave y límite acotado. Probar rollback entre cada par de escrituras y competencia desde conexiones independientes en PostgreSQL desechable.

## Trayectos de prendas propias
TrayectoPrendaPropia(id, prenda_propia FK, pedido FK, dirección recepción o devolución, origen y destino protegidos, pagador clienta, costo en unidades menores y moneda, estado de cotización del costo, guía opcional hasta asignación, estado operativo, transportista, versión). Un registro independiente por dirección. El costo pendiente no equivale a cero. No mezclar flete con saldo del producto. Registrar cambios y limitar datos de destino al rol autorizado. DEC-007.
