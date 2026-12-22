# Contrato preliminar · Taller y cierre con foto

PROPOSED · Consultar ficha por código con sesión de taller. Cerrar(pedido, versiónEsperada, fotoId, control, clave) devuelve versión y evento. Conflicto si cambió ficha, rechazo si evidencia ajena o ausente. Evento TallerListo lleva pedido y versión, sin enlace público.

Validar permisos en servidor y formato antes de mutar. Repetir la misma clave y carga devuelve el resultado registrado, cambiar la carga genera conflicto. Registrar correlación sin datos sensibles. Errores de autorización sin revelar datos de terceros.
