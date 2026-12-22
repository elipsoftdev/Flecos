# Plan preliminar · Taller y cierre con foto

1. Validar dependencias del ciclo 02. 000, 004, 005, 006, inventario, cupos, permisos y almacenamiento privado. 008 consume el evento.
2. Resolver antes de implementar la parte afectada. Acordar mediciones, merma, cortes de horario, autorización de inspección y conservación de fotos. Proponer medición por talla antes de prometer fechas.
3. Contrastar [modelo](data-model.md) y [contrato](contracts/README.md) con las transiciones de [spec](spec.md). En espera → confirmado → costura → control → listo. Si es propia, antes de confirmar pasa por recepción e inspección. Fallo de control vuelve a costura. Cancelación tras corte deriva a revisión humana.
4. Preparar primero casos negativos y luego flujo principal por requisito. Probar umbral en unidades menores, concurrencia de cierre y fallo entre escrituras. Revisar vista previa y acceso cruzado con dos fichas de prueba.
5. Adjuntar resultados anonimizados y revisar permisos. Ante regresión suspender nuevas operaciones del módulo y revisar pendientes sin borrar historial. Conservar fichas abiertas y bloquear salida sin cierre.
