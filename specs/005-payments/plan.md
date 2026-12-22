# Plan · Reporte y conciliación manual

Diseño PROPOSED. Sin implementación en 00-A. Se requiere fundación 000 con identidad, validación, transacciones, auditoría e idempotencia. Resolver las preguntas que afecten a cada ruta antes de habilitarla.

1. Recibir reporte autorizado y asociarlo al pedido. Escribir revisión y señal de pausa en una transacción. El consumidor futuro relee el estado antes de cobrar.
2. En la decisión bloquear primero pedido, luego reporte, comprobar versión, autorización, estado y unicidad del movimiento. Distinguir dos operaciones reales por igual importe. Si falta identificador fiable, mantener pendiente.
3. Persistir aplicación o contramovimiento, estado, saldo derivado, incidencia si corresponde, auditoría y evento juntos. Duplicado concurrente → abortar aplicación y registrar intento fallido por separado. Enviar reevaluación a 004 sin perder el ingreso si no hay materiales.
4. Cancelar seguimiento al liquidar. No emitir guía ni cambiar taller a listo.

## Verificación y reversión
Ensayar estados, duplicado bancario, reintentos de reverso, transacciones simultáneas y fallos antes y después del commit en base aislada. Adjuntar resultados por ID con escenario, versión y diferencias antes/después anonimizadas. Desactivar escrituras nuevas si falla una invariante, preservar el historial y comprobar compatibilidad de lectura con la versión anterior. Nunca corregir importes borrando movimientos.
