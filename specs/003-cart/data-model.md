# Entidades propuestas

Carrito(id PK, propietario de sesión, versión, estado, origen), Línea(id PK, carrito FK, modalidad, configuración, cantidad positiva, grupo). Índice por carrito. Editar líneas e incrementar versión de forma atómica.

Cotización(id PK, carrito FK, versión de carrito, vigencia, moneda, tasa decimal, fuente, instante, regla de redondeo, total de producto, flete separado). Detalle con copia inmutable por línea, importe y anticipo. Vincular cotización aceptada a un único pedido en 004. Importes enteros en unidad menor, nunca flotantes.

Traspaso(id PK, huella única de secreto, carrito FK, versión, expira, fecha de canje, operador). Canje condicional atómico y evento de auditoría. Índice de vencimientos. Contacto y autorizaciones protegidos por finalidad, fuera de URL y analítica. Origen de campaña separado de canal final.
