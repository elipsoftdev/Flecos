# Plan preliminar · Liberación, salida y recepción

1. Validar dependencias del ciclo 03. 004–008, destino autorizado, permisos y auditoría.
2. Resolver antes de implementar la parte afectada. Confirmar zonas, transportistas, datos mínimos del receptor y costos de trayectos de prendas propias. Proponer confirmar cada trayecto antes de aceptar.
3. Contrastar [modelo](data-model.md) y [contrato](contracts/README.md) con las transiciones de [spec](spec.md). Pendiente → autorizado → salido → entregado. Autorizado → bloqueado ante reverso o revisión. Salido → incidencia ante daño, devolución o intento fallido.
4. Preparar primero casos negativos y luego flujo principal por requisito. Competir salida contra reverso y otra salida en transacciones reales de prueba. Recorrer los mismos rechazos desde panel, API, automatización y exportación.
5. Adjuntar resultados anonimizados y revisar permisos. Ante regresión suspender nuevas operaciones del módulo y revisar pendientes sin borrar historial. Bloquear salidas y cotejar custodia física.
