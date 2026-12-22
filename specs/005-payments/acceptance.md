# Aceptación · Reporte y conciliación manual

Datos sintéticos. Escenarios pendientes de ejecución. Las propuestas son pruebas de diseño condicionales.

### AC005-01 · R005-01 · CONFIRMED

- Given un pedido de USD 50
- When se reportan USD 25 con comprobante
- Then saldo USD 50 y seguimiento de cobro suspendido durante revisión.

### AC005-02 · R005-02 · CONFIRMED

- Given una captura en revisión
- When Cleo, ventas o administración sin rol de caja intentan aplicar
- Then se deniega cada solicitud y el neto permanece intacto.

### AC005-03 · R005-03 · CONFIRMED

- Given dos reportes de pedidos diferentes del mismo ingreso
- When dos cajeros los confirman a la vez
- Then solo una aplicación prospera y queda constancia del otro intento.

### AC005-04 · R005-04 · CONFIRMED

- Given un jean por USD 50
- When caja aplica USD 25 y luego USD 25 distintos
- Then el saldo pasa por USD 25 y cero. Se cancelan cobros pendientes, sin liberar la prenda por el solo pago.

### AC005-05 · R005-05 · CONFIRMED

- Given un producto pagado de USD 50 autorizado sin salida
- When caja reversa el último abono de USD 25
- Then se adeudan USD 25 y la autorización queda revocada.

### AC005-06 · R005-06 · CONFIRMED

- Given una tasa BCV vencida
- When se intenta aplicar un cobro en bolívares sin tasa válida
- Then queda pendiente de resolución, sin conversión improvisada ni datos bancarios en trazas.

**AC005-07 · R005-04** — Given deuda de USD 25, When llega un reporte por USD 30, Then hay incidencia visible sin compensación silenciosa.

**AC005-08 · R005-03** — Given dos ingresos acreditados con la misma referencia corta y distintos identificadores estables, When caja verifica ambos dentro del saldo, Then ambos pueden aplicarse.

- A005-07 · R005-07 — Given Caja registra un ingreso en la cuenta receptora, When Se consulta la identidad legal del vendedor, Then No se infiere del titular de la cuenta. Previsto.

- A005-08 · R005-08 — Given El adaptador bancario no responde, When Caja verifica por procedimiento manual autorizado, Then Solo se aplica con ingreso comprobado y queda evidencia sin duplicación. Previsto.
