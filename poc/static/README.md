# FLECOS · POC estática

Demostración navegable de FLECOS SHOP para Venezuela. El sitio funciona con HTML, CSS y JavaScript sin servicios externos ni dependencias de ejecución.

## Abrir la POC

Abrir `index.html` en un navegador o ejecutar `python3 -m http.server 8080` y visitar http://localhost:8080. Para las pruebas de lógica se necesita Node.js 18 o posterior y se ejecuta `npm test`.

## Recorridos disponibles

- Colección con tres referencias de jean y dos crop tops, filtros, tallas, largos y colores.
- Personalización de prendas propias, una o dos filas de flecos y segundo color.
- Guía para medir una prenda existente y comparar con medidas reales del modelo.
- Probador visual esquemático con foto local opcional y posición ajustable. La imagen no sale del navegador y se libera al cerrar.
- Bolsa, registro y OTP simulados, cotización, anticipo o pago completo.
- Seguimiento, reclamos y panel de operación con estados de caja, taller y despacho.
- Cleo con respuestas de ejemplo y políticas en borrador.

El código OTP de demostración es 123456. Usar datos ficticios. Los pedidos y la sesión existen solo mientras la página permanezca abierta. No hay pagos, mensajería, autenticación real, persistencia ni consultas bancarias. Los importes son referencias en USD. Las tarifas de prendas propias son propuestas sujetas a revisión. Las medidas específicas de cada modelo requieren datos de la marca.

## Fotografías

No se incluyen fotografías generadas. Las zonas de fotografía muestran una composición tipográfica temporal hasta incorporar archivos reales autorizados de @flecos.ccs.

Guardar las fotos en `assets/` y asignar las rutas locales en `FLECOS_MEDIA` dentro de `catalog.js`. Registrar el enlace de origen y la autorización de uso de cada foto. Mantener texto alternativo adecuado y revisar permisos de las personas que aparezcan.

## Preparación para Coolify

Se incluyen `Dockerfile` y `nginx.conf` para una futura publicación como aplicación Dockerfile, con puerto interno 8080. También se puede servir el directorio como sitio estático. No se ha creado ningún recurso de infraestructura, DNS ni despliegue.

## Límites y próximos pasos

Esta POC permite revisar la experiencia y el diseño. El desarrollo de producción sigue el proyecto SDD y requiere autorización independiente. Quedan pendientes identidad y OTP reales, catálogo y medidas verificados, cotizaciones con tasa BCV vigente, pagos conciliados, permisos por rol y titularidad, persistencia, notificaciones de Cleo, foto de taller, logística, privacidad y políticas aprobadas. El panel de prueba carece de seguridad de producción y no debe recibir datos reales.

La producción estimada es de uno a dos días hábiles desde la elegibilidad, con corte a las 10:00 de Caracas y transporte aparte. La POC no calcula promesas de entrega ni consulta feriados. La validación de piezas propias y sus trayectos se cotiza por separado.
