# Plan preliminar · Cuenta, OTP y probador privado

1. Validar dependencias del ciclo 06. 000–003, 010, almacenamiento privado y evaluación de privacidad, costo y fidelidad. Ningún proveedor seleccionado.
2. Resolver antes de implementar la parte afectada. Decidir política de edad, canal, límites OTP, proveedor, presupuesto, cupos, retención y copias. Evaluar doble código independiente y borrado a 24 h solo si es verificable.
3. Contrastar [modelo](data-model.md) y [contrato](contracts/README.md) con las transiciones de [spec](spec.md). Cuenta pendiente → verificada. Trabajo pendiente → procesando → disponible o fallido. Solicitud de borrado → cancelado → eliminación comprobada. Descartar respuestas tardías.
4. Preparar primero casos negativos y luego flujo principal por requisito. Simular código usado o caducado, archivo inválido, acceso cruzado y borrado durante proceso. Piloto propuesto de 30 casos autorizados, 27 aprobados y cero accesos cruzados. Medir caída, color, costura, anatomía, latencia y coste por resultado útil.
5. Adjuntar resultados anonimizados y revisar permisos. Ante regresión suspender nuevas operaciones del módulo y revisar pendientes sin borrar historial. Desactivar cargas y mantener solicitudes de borrado.
