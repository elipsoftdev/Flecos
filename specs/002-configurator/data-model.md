# Modelo lógico propuesto

Variante(id PK, referencia FK, talla, tono), única por referencia, talla y tono normalizado. Color(id PK, nombre único, activo, muestra autorizada). Receta(variante FK, versión, consumo en metros decimales, minutos, vigencia), PK variante y versión. Registrar si el consumo ya incluye merma. Para servicios, usar estimación validada tras inspección sin variante física de venta.

Disponibilidad es lectura derivada de bases, reposiciones confirmadas, saldos de material por color, cupos por día de Caracas y reservas vigentes. Índices por recurso y fecha. No convertir las 208 combinaciones teóricas en unidades físicas. Transferir selección a línea de carrito mediante identificadores y cantidad positiva. No aceptar inventario ni precio aportados por navegador.
