# Plan preliminar · Cleo, atención y cobranza

1. Validar dependencias del ciclo 02. 000–007, canal autorizado, identidad de contacto, consentimiento, worker y auditoría.
2. Resolver antes de implementar la parte afectada. Validar número, permisos, plantillas, horario, proveedor, cadencia y límites. Evaluar flujo aislado y recordatorios a 24 y 48 h solo previa aprobación.
3. Contrastar [modelo](data-model.md) y [contrato](contracts/README.md) con las transiciones de [spec](spec.md). Conversación activa → humana → reanudada por operador. Aviso pendiente → en curso → enviado o fallido → revisión humana. Seguimiento separado del estado financiero.
4. Preparar primero casos negativos y luego flujo principal por requisito. Simular repeticiones, desorden, caída del catálogo, timeout tras aceptación del canal y baja concurrente. Medir espera, duplicados y derivaciones.
5. Adjuntar resultados anonimizados y revisar permisos. Ante regresión suspender nuevas operaciones del módulo y revisar pendientes sin borrar historial. Pausar worker de avisos y pasar bandeja a atención.
