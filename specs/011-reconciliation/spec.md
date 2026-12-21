# 011 · Conciliación asistida · ciclo 05

## Objetivo
Comparar Pago Móvil con la decisión manual sin aplicar dinero automáticamente.

## Alcance y exclusiones
Consulta autorizada o importación para comparación paralela. Sin credenciales para Cleo, transferencias, aprobación automática ni cruce de canales.

## Actores e historia de usuario
Caja, responsable bancario, auditoría. Como cajera quiero ver coincidencias explicables y resolver discrepancias sin acreditar dos veces.

## Requisitos funcionales y reglas de negocio
- R011-01 [CONFIRMED] Contrastar cuenta destino, monto, moneda, fecha, estado acreditado e identificador estable. Una referencia corta no identifica por sí sola un ingreso.
- R011-02 [CONFIRMED] Auditar intentos y diferencias con caja sin aplicar fondos. No reutilizar movimientos. La automatización futura requiere autorización expresa.

## Estados y transiciones
Pendiente → candidata única o ambigua o sin coincidencia → revisión de caja. Reverso reabre revisión. Estados comparativos independientes del libro.

## Alternativas y errores
- Caso 01 — dos movimientos elegibles con referencia corta igual, al ocurrir «no se distingue uno de forma inequívoca», se conserva pendiente y se deriva a caja.
- Caso 02 — una coincidencia única ya utilizada, al ocurrir «se repite la comparación», consta el intento y no se produce otro abono.

## Permisos y requisitos no funcionales
Solo caja revisa movimientos. Auditoría consulta diferencias sin secretos. Aislar cuenta y canal. Aplicar la constitución de 000 y los controles de [contrato](contracts/README.md).

## Dependencias
005–006, muestra anonimizada, convenio y fuente autorizada. Mantener caja manual.

## Decisiones OPEN
Evaluar los cuatro bancos de DEC-018 por convenio, permisos, exportación o API, ID estable, moneda, estados y reversos. Recomendar muestras antes de elegir vía.

## Verificación
Comparar con caja usando pagos iguales, divididos, duplicados, retrasos, reversos y caídas. Registrar falsos positivos y negativos antes de plantear otra fase. Ver [criterios Given/When/Then](acceptance.md), [plan](plan.md), [tareas](tasks.md) y [modelo](data-model.md). Fuentes 01-Negocio, 02-Plataforma y orden de 03-Plan. Los diseños técnicos y criterios para propuestas son preliminares.
