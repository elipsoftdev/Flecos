# 001 · Catálogo móvil

## Objetivo, alcance y exclusiones

Desde el anuncio o la portada, descubrir una oferta y abrir su ficha. Abarca galería, referencias, atributos y precios de referencia. Excluye configurar, comprometer existencias, cobrar o generar imágenes. Fuentes [Negocio](../../docs/01-Negocio.md), [Plataforma](../../docs/02-Plataforma.md) y [Plan](../../docs/03-Plan.md), ciclo 01.

## Actores, historias y permisos

Como visitante quiero comprobar el estilo y el precio sin registrarme. Como clienta con prenda propia quiero distinguir el servicio de una prenda nueva. Como administradora quiero retirar una ficha sin revelar borradores. Lectura pública limitada a ofertas visibles. Edición solo mediante 006 con permisos de catálogo, tarifas exclusivamente por administración.

## Requisitos funcionales y no funcionales

- R001-01 [CONFIRMED] Mostrar jean stretch USD 50 y crop top USD 20 como referencias configurables, separando compra y personalización.
- R001-02 [PROPOSED] Ofrecer intervención de jean propio USD 35 y franela propia USD 15 tras aprobación comercial.
- R001-03 [CONFIRMED] Mostrar tres referencias iniciales de jean y tops blanco y negro según datos reales publicados, sin inventar tonos o medidas.
- R001-04 [CONFIRMED] Mantener identidad editorial móvil con cabecera FLECOS centrada, serif borgoña, crema, fotos reales de frente, costado, detalle y video caminando. Ofrecer alternativas textuales y controles accesibles. Identidad gráfica FLECOS y nombre comercial FLECOS SHOP según DEC-002.
- R001-05 [PROPOSED] Limitar lista y detalle públicos a referencias publicadas y conservar origen de campaña separado del canal de cierre.

## Reglas y transiciones

Una oferta vendida aporta base. Un servicio interviene una pieza de la clienta. Las tarifas referenciales no son una cotización congelada. PROPOSED borrador → publicada → retirada, con republicación tras revisión. El estado comercial y la disponibilidad son independientes. Una referencia agotada puede seguir visible con consulta de disponibilidad.

## Alternativas, errores y dependencias

Desde campaña abrir la ficha o volver al listado si se retiró. Si falla la API, distinguir indisponibilidad técnica de colección vacía y permitir reintento. Si falla una imagen, mostrar descripción y acceso a atención. Depende de 000 para API y permisos, de datos validados por 006 o carga de prueba aislada. Alimenta 002.

## Clarificación y verificación

OPEN referencias, tonos por modelo, medidas reales, permisos de uso de medios y tarifas de servicio. PROPOSED mantener sin publicación la oferta incompleta para evitar promesas falsas. Criterios Given/When/Then en [acceptance.md](acceptance.md), estrategia en [plan.md](plan.md).

- R001-06 [CONFIRMED] Mostrar nombre comercial FLECOS SHOP e identidad FLECOS. Dominio seleccionado flecos.store pendiente de verificar adquisición y configuración. DEC-002 y DEC-003.
