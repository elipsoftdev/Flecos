# Contrato de lectura · PROPOSED

GET /api/catalog lista paginada y GET /api/products/{slug} según 02-Plataforma. Aplicar filtros de visibilidad en servidor. Proyectar identidad, modalidad, referencia, medios públicos aprobados, precio con moneda y atributos de selección. Nunca exponer costes, fotos de taller o saldo interno. Orden estable con desempate único. Página vacía es éxito. Ficha invisible o desconocida produce 404 indistinguible. Parámetros inválidos producen error de validación. Reintentar lectura sin mutaciones. Parámetros y esquemas exactos según OpenAPI central del ciclo 01.
