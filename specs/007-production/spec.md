# 007 · Taller y cierre con foto · ciclo 02

## Objetivo
Preparar y documentar cada confección con evidencia de calidad.

## Alcance y exclusiones
Ficha, inspección y cierre. Quedan fuera conciliación, envío al canal y liberación física.

## Actores e historia de usuario
Taller, caja, atención. Como costurera quiero localizar la ficha por código y confirmar el acabado sin manejar dinero.

## Requisitos funcionales y reglas de negocio
- R007-01 [CONFIRMED] Emitir ficha solo con al menos 50 % neto verificado, base aplicable, metros y cupo confirmados. Sin pago no reservar. Calcular inicio con calendario hábil y corte 10:00 inclusive según DEC-009 y DEC-010.
- R007-02 [CONFIRMED] Distinguir prendas propias y registrar etiqueta, condición, aceptación y diseño. Taller ve modelo, talla, fleco, ubicación, fecha y contacto enmascarado.
- R007-03 [CONFIRMED] Comprobar simetría, costura, acabado y empaque. Exigir vista previa de foto real completa, bien iluminada, sin rostros ni datos personales antes de confirmar Listo.
- R007-04 [CONFIRMED] Guardar cierre, autor, hora, versión y orden de aviso atómicamente. La evidencia debe quedar protegida y auditable.

## Estados y transiciones
En espera → confirmado → costura → control → listo. Si es propia, antes de confirmar pasa por recepción e inspección. Fallo de control vuelve a costura. Cancelación tras corte deriva a revisión humana.

## Alternativas y errores
- Caso 01 — un pedido con 49 % verificado y otra captura, al ocurrir «se solicita ficha», queda en espera. Con 50 % confirmado y recursos libres procede una vez.
- Caso 02 — una prenda propia inviable, al ocurrir «taller registra inspección», atención coordina devolución y no se corta la pieza.
- Caso 03 — control aprobado sin foto, al ocurrir «taller confirma», se bloquea el cierre y se ofrece reintentar la carga.
- Caso 04 — dos confirmaciones de la misma versión con foto válida, al ocurrir «ambas intentan cerrar», persisten un cierre y una orden de aviso, o ninguno ante fallo transaccional.

## Permisos y requisitos no funcionales
Taller accede a la ficha asignada y la evidencia privada. No puede conciliar. Aplicar la constitución de 000 y los controles de [contrato](contracts/README.md).

## Dependencias
000, 004, 005, 006, inventario, cupos, permisos y almacenamiento privado. 008 consume el evento.

## Decisiones OPEN
Acordar mediciones, merma, autorización de inspección y conservación de fotos. Corte confirmado por DEC-010. Proponer medición por talla antes de prometer fechas.

## Verificación
Probar umbral en unidades menores, concurrencia de cierre y fallo entre escrituras. Revisar vista previa y acceso cruzado con dos fichas de prueba. Ver [criterios Given/When/Then](acceptance.md), [plan](plan.md), [tareas](tasks.md) y [modelo](data-model.md). Fuentes 01-Negocio, 02-Plataforma y orden de 03-Plan. Los diseños técnicos y criterios para propuestas son preliminares.

- R007-05 [CONFIRMED] Producción estándar de uno a dos días hábiles de lunes a viernes excluyendo feriados. Transporte separado. DEC-009.

- R007-06 [CONFIRMED] Corte 10:00 inclusive America/Caracas sobre el instante en que se cumplen pago verificado, disponibilidad y recepción y aprobación de prenda propia si aplica. Después o en día no hábil inicia el siguiente día hábil. Sin express en MVP. DEC-010 y DEC-011.
