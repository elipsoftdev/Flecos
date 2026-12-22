# Modelo lógico preliminar · Taller y cierre con foto

PROPOSED · Ficha(pedido, línea, diseño congelado, responsable, fecha, metros previstos y reales), recepción(etiqueta única, condición, permiso, aceptación), cierre(pedido, versión, autor, instante, control, foto_privada), evento. Clave única de cierre por pedido y versión.

Usar claves foráneas a las entidades de origen. Guardar instantes absolutos y operar en America/Caracas. Auditar transiciones sin registrar contenido sensible.
