# Auditoría independiente · 20 de diciembre de 2026

Revisor delegado auditor, sin participación en la autoría de los elementos revisados. Corte documental de 00-A en C:\dev\Flecos. Contraste del mandato, plan 03, línea base, 13 especificaciones, modelo, seguridad y contrato HTTP. Se excluyen índice, preguntas, roadmap, matriz central de trazabilidad y cierre, todavía en redacción durante la revisión. Las correcciones posteriores necesitan una comprobación separada.

## Evidencia reproducida

- git status -sb devuelve fatal: not a git repository. node construir.mjs con Node v24.16.0 devuelve MODULE_NOT_FOUND. node --test tests/ indica que falta tests/. Cero casos originales ejecutados en este corte.
- Python 3, pathlib y re sobre specs/0*/spec.md. Conté definiciones con la expresión de inicio de línea «- R», tres dígitos, guion, dos dígitos y estado entre corchetes. Comprobé unicidad global y presencia literal de cada ID en tasks.md y acceptance.md de su módulo. Resultado de 61 sobre 61, 51 CONFIRMED y 10 PROPOSED. Seis archivos Markdown por carpeta. La presencia de un ID no acredita exhaustividad semántica.
- Python json y recorrido de las referencias locales de docs/architecture/openapi.json, SHA-256 00c6c0624fc22422ba2e1d1a5f3f71ad2715cc75257f2e41ab99bde07d5e960e. Referencias resueltas y 29 operationId distintos. Con Node enumeré POST y PUT. Las 16 operaciones declaran Key y Csrf. Revisión, confirmación, rechazo y reversión exigen cashier y Match. El canje exige sales. No se validó íntegramente la norma OpenAPI.
- Muestreo estático frente a 03. R004-05 y R004-06 distinguen no reservar sin pago y la propuesta del umbral de reserva. AC005-03 plantea competencia por un movimiento y AC005-05 revocación previa a salida. R007-03, R008-02 y R009-01 exigen foto, limitan a Cleo y repiten el control financiero. El modelo exige bloqueos y unicidad. Ninguna garantía se ha verificado en servidor ni contra una base de datos.

## Hallazgos al corte y criterios de cierre

|ID|Prioridad|Evidencia y acción|
|---|---|---|
|IA-01|P0|Faltan árbol canónico verificable, README, semilla, constructor, demo y pruebas originales. Recuperar sin superponer archivos, comparar con copias documentales y repetir construcción y pruebas registrando versión y resultado.|
|IA-02|P1|security.md pide referencia única para WhatsApp directo. CartInput y el diccionario inicial de carrito no expresan esa identidad. Probar dos vendedores con distintas claves y el mismo mensaje entrante. Proponer identidad única por canal, cuenta receptora y mensaje, sin exponer datos del otro vendedor.|
|IA-03|P1|El contrato 003 pide medios disponibles y Quote solo contiene el elegido. El 005 pide saldo actualizado y Payment solo indica importe aplicado. Alinear esquemas y textos o especificar lectura autorizada posterior. Comprobar saldo tras dos abonos y reverso.|
|IA-04|P1|Reverse identifica el reverso sin cuantía. El modelo contempla reparto y suma acumulada de reversos. Acordar si se permiten parciales y definir qué hacer ante reverso incompleto sin habilitar salida por error.|

## Veredictos independientes al corte

**NO-GO para iniciar 00-B en el árbol observado.** IA-01 impide preservar y contrastar la base previa. Puede continuar la recuperación documental. La decisión sobre proveedores futuros no bloquea este paso.

**NO-GO para 01.** Además de IA-01, falta fundación verificada, resolver IA-02 a IA-04, acordar tasas y reservas y demostrar permisos, reintentos y carreras en entorno aislado. La prueba de la interfaz simulada no acredita esos controles.
