# 014 · Datos personales y solicitud progresiva

## Historia y alcance

Como clienta quiero aportar solo los datos necesarios para cada operación. Aplica a web, API, panel, WhatsApp, Cleo, logística, pagos y analítica desde 01. El probador conserva controles adicionales en 06.

- R014-01 [CONFIRMED] Registrar inicialmente nombre, apellido, WhatsApp verificado y correo. No pedir cédula ni dirección en registro. DEC-015 y DEC-016.
- R014-02 [CONFIRMED] Solicitar datos adicionales solo cuando una operación concreta los requiera. Cédula para envío nacional únicamente si el transportista la exige y se informa su finalidad. No capturarla por defecto. DEC-016.
- R014-03 [CONFIRMED] Documentar finalidad, acceso, conservación y eliminación por categoría y canal. Minimizar trazas, analítica y transferencias a terceros. DEC-016.

## Estados y límites

Dato no solicitado → solicitado con finalidad → validado → usado → eliminado o retenido por obligación documentada. La retención y los plazos requieren aprobación antes de producción. Aplicar validación de necesidad en servidor incluso ante campos enviados por clientes antiguos.

## Dependencias

013 para identidad, 004 para pedido, 009 para logística, 005 para pagos. Revisión de privacidad y fiscal local en Q09.
