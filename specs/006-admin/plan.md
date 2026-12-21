# Plan · Panel, permisos y auditoría

Diseño PROPOSED. Sin implementación en 00-A. Se requiere fundación 000 con identidad, validación, transacciones, auditoría e idempotencia. Resolver las preguntas que afecten a cada ruta antes de habilitarla.

1. Definir permisos denegados por defecto en 000. Ventas busca y registra pedidos, caja revisa y decide, administración mantiene tarifas y roles. Ningún perfil obtiene excepción al saldo.
2. Diseñar bandejas contra contratos antes de conectar datos. Orden estable por fecha e ID. Medir antigüedad desde recepción real, incluir pendientes de días anteriores y separar monedas sin tasa común.
3. Bloquear recursos afectados y validar versión dentro de la escritura. Insertar ajuste, auditoría y salida transaccional. Ante cambio de rol invalidar decisiones en caché.
4. Incorporar después métricas de taller, listas por cobrar, tiempos de Cleo y cobro desde foto en 02. Añadir autorizadas, tránsito, entregas puntuales y salidas con deuda (objetivo cero) en 03.

## Verificación y reversión
Probar cada rol con API directa y navegación móvil por teclado, revocación con sesión abierta, doble guardado y cambio de fecha local. Adjuntar resultados por ID con escenario, versión y diferencias antes/después anonimizadas. Desactivar escrituras nuevas si falla una invariante, preservar el historial y comprobar compatibilidad de lectura con la versión anterior. Nunca corregir importes borrando movimientos.
