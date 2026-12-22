# Plan preliminar · Conciliación asistida

1. Validar dependencias del ciclo 05. 005–006, muestra anonimizada, convenio y fuente autorizada. Mantener caja manual.
2. Resolver antes de implementar la parte afectada. Evaluar los cuatro bancos de DEC-018 por convenio, permisos, exportación o API, ID estable, moneda, estados y reversos. Recomendar muestras antes de elegir vía.
3. Contrastar [modelo](data-model.md) y [contrato](contracts/README.md) con las transiciones de [spec](spec.md). Pendiente → candidata única o ambigua o sin coincidencia → revisión de caja. Reverso reabre revisión. Estados comparativos independientes del libro.
4. Preparar primero casos negativos y luego flujo principal por requisito. Comparar con caja usando pagos iguales, divididos, duplicados, retrasos, reversos y caídas. Registrar falsos positivos y negativos antes de plantear otra fase.
5. Adjuntar resultados anonimizados y revisar permisos. Ante regresión suspender nuevas operaciones del módulo y revisar pendientes sin borrar historial. Continuar con caja manual.
