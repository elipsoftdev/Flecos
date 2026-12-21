# Auditoría documental · LOOP 00-A.1

Fecha 20 dic 2026. Responsable de consolidación técnica. Fuente DEC-001 a DEC-018 del [Product Owner](../decisions/product-owner-decisions.md). Alcance documental y validación local. El paquete se prepara para revisión independiente. Esta revisión es de autoría propia y no certifica independencia.

## Requisitos

|Medida|Resultado|
|---|---:|
|Originales conservados|65|
|Nuevos|15|
|Total|80|
|Originales con texto revisado|14|
|CONFIRMED|68|
|PROPOSED|12|
|Sin tarea o aceptación literal|0|

IDs revisados R000-03, R000-07, R001-04, R003-01, R004-01, R004-02, R005-02, R005-06, R007-01, R008-01, R009-03, R013-01, R013-03 y R013-04. Nuevos R001-06, R005-07 a 08, R007-05 a 06, R008-05, R009-04 a 05, R013-05 a 08 y R014-01 a 03. La matriz conserva IDs y huellas de especificación. Los escenarios son previstos.

## Contradicciones corregidas

|Fuente anterior|Resolución|
|---|---|
|Cuenta obligatoria abierta|DEC-012 a 015 exigen cuenta y WhatsApp verificado al formalizar|
|Dos códigos propuestos y SMS|WhatsApp OTP obligatorio para todos. Correo abierto|
|Retiro y operación local|Solo online nacional. Delivery y Zoom/MRW sin retiro presencial|
|Traslados de prendas propias por acordar|Dos trayectos coordinados por FLECOS y pagados por la clienta|
|24–48 horas y corte pendiente|Uno a dos días hábiles, corte 10:00 inclusive en Caracas, sin express|
|Banco y persona de consulta como referencia|Cuatro candidatos, puerto independiente y caja manual|
|Titular receptor confundible con vendedor|Identidades separadas. Titular legal pendiente|
|Datos de cliente en etapas indistintas|Solicitud progresiva y matriz por categoría y canal|

## Evidencia local

- Node v24.16.0. En copia temporal aislada, node construir.mjs salió 0 y ambos HTML coincidieron con sus huellas previas.
- node --test en copia aislada, 14 aprobadas, 0 fallos, 0 omitidas. Solo simuladores históricos.
- Validación Node del JSON, 466 referencias locales resueltas, 39 operationId únicos. Mutaciones con Key y Csrf. Patrones de WhatsApp y tasa probados con muestras válidas e inválidas.
- 167 enlaces Markdown locales verificados, 0 rotos. Búsqueda de patrones de claves privadas y tokens conocidos en documentos, semilla, demos y pruebas sin coincidencias.
- No se ejecutó el servidor, proveedor de identidad, PostgreSQL, banco, logística ni pruebas nuevas de aceptación. No se validó OpenAPI íntegramente con validador de norma.

## Riesgos y dependencias

P0 bloquea base Git local. P1 incluye identidad, vinculación, correo, calendario, requisitos de transportista y control de recursos. P2 incluye titular legal y revisión fiscal, dominio, catálogo y operación de lanzamiento. P3 incluye evaluación bancaria futura y probador. Ver preguntas y responsables en [open-questions](../open-questions.md).

Git no existe en raíz ni en superiores. git init -b main falló con permiso denegado para .git. La identidad de Git está configurada. No se añadieron archivos ni se realizaron commits. No se crearon remotos ni se hizo push. El entorno restringe escritura de .git.

## Revisión independiente pendiente

El auditor externo debe repetir muestras de identidad, privacidad, calendario, concurrencia futura y contrato. La exportación excluye Git, ZIP previos, entornos y dependencias. El inventario de exportación registra huellas de archivos.
