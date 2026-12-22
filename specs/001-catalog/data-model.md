# Proyección lógica propuesta

- Oferta(id PK, modalidad, familia, estado, versión). Modalidad venta o intervención. Permitir jean en ambas. Franela propia y crop top vendido tienen códigos distintos.
- Referencia(id PK, oferta FK, slug único, tono real opcional). Una oferta tiene varias referencias. Vincular medios aprobados por referencia con orden único por vista y texto alternativo.
- Tarifa(oferta FK, versión, moneda, importe menor, vigencia, aprobación). PK compuesta oferta y versión. Evitar dos tarifas activas simultáneas para un contexto. Sin coma flotante.
- Índice sugerido por estado e id para lista estable. Actualizar visibilidad, versión, auditoría y evento de cambio conjuntamente. Una retirada no modifica pedidos previos.
