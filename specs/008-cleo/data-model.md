# Modelo lógico preliminar · Cleo, atención y cobranza

PROPOSED · Conversación(canal, identificador, modo), mensaje(canal, idExterno único por canal), aviso(pedido, evento, versión, destinatario, estado), intento(aviso, instante, resultado). Unicidad compuesta de aviso por los cuatro primeros campos.

Usar claves foráneas a las entidades de origen. Guardar instantes absolutos y operar en America/Caracas. Auditar transiciones sin registrar contenido sensible.
