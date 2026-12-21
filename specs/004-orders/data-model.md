# Modelo lógico propuesto · Recepción unificada de pedidos

- Pedido (PK id interno, número único, FK cotización única, versión, estado, contacto protegido, prueba de aceptación, preferencias y canales). Índice por estado y creación. La cotización aceptada conserva moneda e importe originales, equivalente, tasa decimal, fuente, instante, vigencia y redondeo.
- Grupo (PK id, FK pedido, propiedad, entrega, anticipo previsto, flete independiente) 1:N líneas con cantidad positiva, referencia, diseño y precio inmutables. Suma de líneas = total de producto. Una pieza propia se identifica individualmente por etiqueta única, condición consentida y decisión.
- Asignación por pedido y recurso con cantidad positiva y unicidad activa. Disponibilidad = físico utilizable + reposición confirmada aplicable − comprometido para la fecha. Una prenda propia no requiere base. No permitir cantidades libres negativas. Historial de liberación y consumo sin borrar la asignación original.
