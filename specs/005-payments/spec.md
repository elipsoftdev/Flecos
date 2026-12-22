# 005 · Reporte y conciliación manual · Ciclo 01

## Objetivo y alcance
Recibir reportes y reconocer solo ingresos comprobados por caja. Ofrecer anticipo del 50 % o pago completo. Mantener saldo, incidencias y reversos.

**Exclusiones.** Conciliación automática, órdenes de transferencia, lectura bancaria, envíos efectivos de Cleo o autorización de salida.

## Actores, historias y permisos
Como compradora quiero conocer el saldo tras cada abono. Como caja quiero cotejar el ingreso y explicar cada decisión. Atención puede reportar en un pedido autorizado. Cleo podrá reportar y consultar con alcance restringido en 02. Solo caja aplica o reversa en el sistema.

## Requisitos funcionales y no funcionales
El último requisito cubre calidad transversal. Fuentes de negocio en docs/01-Negocio.md, diseño preliminar en docs/02-Plataforma.md, secuencia y controles en docs/03-Plan.md y precisiones de LOOP 00-A.

- R005-01 [CONFIRMED] Registrar canal habilitado, monto positivo, moneda, fecha, referencia y mínimos del canal. Efectivo exige recibo y custodia. El reporte solo pausa recordatorios.
- R005-02 [CONFIRMED] Exigir cotejo manual de destino, identificador estable, monto, moneda, fecha y acreditación. Solo caja decide con operador, hora y motivo. Usar conciliación manual inicial con cuenta receptora independiente de titular legal según DEC-017 y DEC-018.
- R005-03 [CONFIRMED] Un ingreso no puede reutilizarse en otro pedido. La referencia corta no identifica por sí sola.
- R005-04 [CONFIRMED] Calcular saldo de producto con aplicaciones netas verificadas. Separar flete y detener excepciones por exceso o diferencia.
- R005-05 [CONFIRMED] Reversar con historial, revocar liberación previa a salida y generar revisión.
- R005-06 [CONFIRMED] Preservar precisión monetaria y trazabilidad sin exponer secretos bancarios ni comprobantes en registros. No almacenar credenciales bancarias; desacoplar banco mediante puerto según DEC-018.

## Reglas, estados y transiciones
Reportado → en revisión → aplicado o rechazado. Aplicado → reversado mediante contramovimiento. Revisión es independiente del neto parcial previo. Saldo = total de producto − (aplicaciones verificadas − reversos efectivos), en unidades menores de la misma moneda de cuenta. Comparar 2 × neto con total para umbral de costura. Nunca truncar el exceso a cero.

## Alternativas y errores
Diferencia, sobrepago, identificación insuficiente o acreditación dudosa → incidencia y revisión sin aplicación automática. Rechazo explicado permite corregir mediante nuevo reporte vinculado. En caso de reverso posterior a salida, escalar sin borrar la salida histórica. No pedir PIN, OTP ni contraseñas.

## Dependencias y decisiones pendientes
000, 004 y permisos de 006. OPEN política de tasa del saldo, redondeo, monedas por canal, ID de recibos, reparto mixto y procedimiento de diferencias. Métodos configurables sujetos a habilitación. Banco receptor sin seleccionar según DEC-018. Cuenta inicial a nombre de Carlos Prosperi según DEC-017.

## Aceptación y estrategia de pruebas
Casos detallados en [acceptance.md](acceptance.md). Ensayar estados, duplicado bancario, reintentos de reverso, transacciones simultáneas y fallos antes y después del commit en base aislada.

- R005-07 [CONFIRMED] Usar cuenta receptora inicial a nombre de Carlos Prosperi, separada del titular legal del negocio. No almacenar credenciales bancarias. DEC-017.

- R005-08 [CONFIRMED] Aislar proveedor bancario mediante puerto independiente. Banco pendiente entre Banesco, Banco de Venezuela, Mercantil y BNC. Conciliación manual inicial y ante caída. Sin integración real en esta fase. DEC-018.
