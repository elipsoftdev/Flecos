# 010 · Recorrido demostrativo · ciclo 04

## Objetivo
Explicar el futuro probador mediante ejemplos preparados e identificados.

## Alcance y exclusiones
Recorrido interactivo del MVP. Sin fotos personales, cámara, cuenta, generación individual ni recomendaciones de talla.

## Actores e historia de usuario
Visitante, administración. Como visitante quiero explorar una referencia visual y entender sus límites antes de comprar.

## Requisitos funcionales y reglas de negocio
- R010-01 [CONFIRMED] Identificar la demostración antes de interactuar y durante el recorrido, sin capturar fotos personales ni simular un resultado individual real.
- R010-02 [PROPOSED] Permitir explorar ejemplos preparados y volver a la selección.

## Estados y transiciones
Galería → demostración identificada → selección de ejemplo → regreso. Sin ejemplo autorizado se mantiene la galería.

## Alternativas y errores
- Caso 01 — una visitante en móvil, al ocurrir «abre el recorrido», ve el rótulo de demostración y no encuentra carga ni permiso de cámara.
- Caso 02 — una variante sin ejemplo aprobado, al ocurrir «se consulta el recorrido», se conserva la galería sin fabricar imágenes.

## Permisos y requisitos no funcionales
Acceso público de lectura, edición restringida a administración. Etiquetas legibles y navegación sin depender del color. Aplicar la constitución de 000 y los controles de [contrato](contracts/README.md).

## Dependencias
001–003 y ejemplos autorizados. Publicación supeditada a restauración probada y recorrido extremo a extremo.

## Decisiones OPEN
Elegir ejemplos y textos. Proponer mostrar solo referencias reales validadas por la marca.

## Verificación
Revisar en móvil, teclado y lector de pantalla. Inspeccionar permisos y red para descartar captura, transferencia y endpoints del probador real. Ver [criterios Given/When/Then](acceptance.md), [plan](plan.md), [tareas](tasks.md) y [modelo](data-model.md). Fuentes 01-Negocio, 02-Plataforma y orden de 03-Plan. Los diseños técnicos y criterios para propuestas son preliminares.
