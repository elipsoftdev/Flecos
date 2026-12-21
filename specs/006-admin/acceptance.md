# Aceptación · Panel, permisos y auditoría

Datos sintéticos. Escenarios pendientes de ejecución. Las propuestas son pruebas de diseño condicionales.

### AC006-01 · R006-01 · CONFIRMED

- Given una sesión de ventas
- When intenta cambiar permisos o confirmar dinero directamente por API
- Then ambos accesos se deniegan sin alterar recursos.

### AC006-02 · R006-02 · CONFIRMED

- Given una base comprometida
- When se intenta reducir existencia por debajo del compromiso
- Then se rechaza el ajuste y se conserva la versión.

### AC006-03 · R006-03 · CONFIRMED

- Given un pedido con dos reportes en revisión
- When caja consulta la bandeja diaria
- Then hay dos revisiones con antigüedad y la deuda de producto suma una sola vez.

### AC006-04 · R006-04 · CONFIRMED

- Given un vínculo válido de carrito
- When ventas recupera y crea pedido asistido
- Then solo completa faltantes y ve el mismo número al reintentar.

### AC006-05 · R006-05 · CONFIRMED

- Given dos administradores editan la misma tarifa
- When guardan a partir de la misma versión
- Then solo persiste la primera edición y se puede reconstruir el conflicto sin revelar secretos.

**AC006-06 · R006-01** — Given un cajero con la vista abierta, When pierde el rol antes de confirmar, Then la API deniega la escritura aunque el botón siga visible.
