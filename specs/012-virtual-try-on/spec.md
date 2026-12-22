# 012 · Cuenta, OTP y probador privado · ciclo 06

## Objetivo
Evaluar una prueba visual privada conservando el diseño elegido.

## Alcance y exclusiones
Evaluación posterior de verificación adicional y prueba real sobre la cuenta del ciclo 01. Excluye activación en MVP, reconocimiento facial, desnudos y promesas de ajuste.

## Actores e historia de usuario
Titular, atención, responsable de privacidad. Como titular quiero elegir si envío mi foto y poder solicitar su eliminación sin perder mi carrito.

## Requisitos funcionales y reglas de negocio
- R012-01 [CONFIRMED] Evaluar privacidad, fidelidad de flecos y costos antes de habilitar el probador real.
- R012-02 [PROPOSED] Separar verificación OTP de consentimiento, invalidar verificación al cambiar contacto, limitar intentos y no almacenar códigos en claro.
- R012-03 [PROPOSED] Exigir titularidad y consentimiento explícito, validar formato y dimensiones, recodificar sin metadatos y excluir fotos de trazas, analítica, entrenamiento y chat.
- R012-04 [PROPOSED] Mantener carrito, restituir cupo ante fallo y verificar borrado local y externo bajo solicitud.

## Estados y transiciones
Cuenta pendiente → verificada. Trabajo pendiente → procesando → disponible o fallido. Solicitud de borrado → cancelado → eliminación comprobada. Descartar respuestas tardías.

## Alternativas y errores
- Caso 01 — falta evaluación de privacidad, al ocurrir «se considera lanzamiento», la función sigue inactiva.
- Caso 02 — un desafío consumido, al ocurrir «se reenvía el código», se deniega sin revelar el código.
- Caso 03 — otra cuenta intenta leer una foto, al ocurrir «consulta el activo», no obtiene acceso ni enlace.
- Caso 04 — una solicitud de eliminación en proceso, al ocurrir «llega resultado tardío», se descarta y se verifica eliminación sin perder diseño.

## Permisos y requisitos no funcionales
Solo la titular accede a su foto. Denegar por defecto, incluso ante enlaces caducados. Aplicar la constitución de 000 y los controles de [contrato](contracts/README.md).

## Dependencias
000–003, 010, almacenamiento privado y evaluación de privacidad, costo y fidelidad. Ningún proveedor seleccionado.

## Decisiones OPEN
Decidir política de edad, canal, límites OTP, proveedor, presupuesto, cupos, retención y copias. Evaluar doble código independiente y borrado a 24 h solo si es verificable.

## Verificación
Simular código usado o caducado, archivo inválido, acceso cruzado y borrado durante proceso. Piloto propuesto de 30 casos autorizados, 27 aprobados y cero accesos cruzados. Medir caída, color, costura, anatomía, latencia y coste por resultado útil. Ver [criterios Given/When/Then](acceptance.md), [plan](plan.md), [tareas](tasks.md) y [modelo](data-model.md). Fuentes 01-Negocio, 02-Plataforma y orden de 03-Plan. Los diseños técnicos y criterios para propuestas son preliminares.
