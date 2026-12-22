# Plan · Recepción unificada de pedidos

Diseño PROPOSED. Sin implementación en 00-A. Se requiere fundación 000 con identidad, validación, transacciones, auditoría e idempotencia. Resolver las preguntas que afecten a cada ruta antes de habilitarla.

1. Leer 003 con sesión invitada o vínculo canjeado por ventas. Confirmar destinatario y condiciones. Validar cotización en el servidor bajo bloqueo, incluida aceptación de versión vigente.
2. En una transacción consumir la oferta una vez, insertar cabecera, líneas y grupos, auditoría y evento. Entregar resumen después del commit. Reintentar tras caída sin repetir creación.
3. Al cambiar neto, bloquear pedido y leer la última versión. Si se aprueba R004-06, ordenar recursos por identificador, bloquear, verificar todas las cantidades y descontar disponibilidad una vez. Si falta algún recurso, registrar incidencia sin asignación parcial. Liberar solo conforme a política aprobada, con revisión humana si hubo corte.
4. Exponer elegibilidad interna para 007, sin acciones de salida.

## Verificación y reversión
Probar vencimiento con reloj controlado, concurrencia en PostgreSQL aislado y recorrido móvil web → ventas → caja. Adjuntar resultados por ID con escenario, versión y diferencias antes/después anonimizadas. Desactivar escrituras nuevas si falla una invariante, preservar el historial y comprobar compatibilidad de lectura con la versión anterior. Nunca corregir importes borrando movimientos.
