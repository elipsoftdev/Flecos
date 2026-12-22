# Modelo lógico preliminar · Conciliación asistida

PROPOSED · MovimientoExterno(proveedor, cuenta, idEstable, montoMenor, moneda, fecha, estado), intento(reporte, movimiento opcional, resultado, hora, operador, decisiónManual). Índice único por proveedor, cuenta e idEstable. Sin escritura desde el comparador al libro.

Usar claves foráneas a las entidades de origen. Guardar instantes absolutos y operar en America/Caracas. Auditar transiciones sin registrar contenido sensible.
