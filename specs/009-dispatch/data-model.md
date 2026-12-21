# Modelo lógico preliminar · Liberación, salida y recepción

PROPOSED · Autorización(pedido, versión, operador, instante, revocación), salida(pedido único, modalidad, transportista, guía opcional, hora, operador), recepción(salida, receptor, fecha), incidencia(salida, motivo, estado). Flete separado.

Usar claves foráneas a las entidades de origen. Guardar instantes absolutos y operar en America/Caracas. Auditar transiciones sin registrar contenido sensible.

TrayectoPrendaPropia(id, prenda_propia FK, pedido FK, dirección recepción o devolución, origen y destino protegidos, pagador clienta, costo en unidades menores y moneda, estado de cotización del costo, guía opcional hasta asignación, estado operativo, transportista, versión). Un registro independiente por dirección. El costo pendiente no equivale a cero. No mezclar flete con saldo del producto. Registrar cambios y limitar datos de destino al rol autorizado. DEC-007.
