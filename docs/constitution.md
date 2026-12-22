# Constitución técnica · LOOP 00-A
Mandato CONFIRMED de gobernanza. Cada principio se verifica en la revisión de la tarea que lo aplica. El detalle no aprobado de implementación permanece PROPOSED.

|ID|Obligación|Evidencia de aceptación|
|---|---|---|
|C01|SDD en ocho pasos según AGENTS.md|Cada cambio enlaza requisito, criterio, tarea, diferencia y prueba|
|C02|Aplicación modular, presentación separada del dominio|Grafo sin acceso de vistas a persistencia ni ciclos entre dominios|
|C03|TypeScript estricto en web, API y worker|Tipado sin errores ni escapes sin justificar|
|C04|Servidor decide precio, saldo, recursos y permisos|Manipular cliente no altera totales ni autoriza salida|
|C05|Seguridad y privacidad por diseño|Minimización, aislamiento por objeto, prueba de acceso cruzado y borrado|
|C06|Roles con denegación predeterminada|Matriz probada para cada operación sensible|
|C07|Integridad transaccional|Fallo inyectado no deja escrituras huérfanas|
|C08|Idempotencia y deduplicación|Reintento y carrera generan un efecto lógico|
|C09|Auditoría de operaciones|Reconstrucción por actor, acción, objeto, instante y resultado|
|C10|Secretos propios por entorno fuera de código y registros|Inspección de diferencias y prueba de configuración ausente|
|C11|Pruebas automatizadas|Repetición local y resultados por ID|
|C12|Accesibilidad y móvil primero|Teclado, foco, etiquetas, contraste, lector y ancho reducido|
|C13|Observabilidad sin datos privados|Correlación entre petición y evento, alarma de fallo comprobable|
|C14|Migraciones versionadas y reversibilidad|Ensayo aislado desde vacío y versión anterior, restauración verificada|
|C15|Desarrollo, pruebas y producción separados|Sin credenciales, almacenamiento ni bases compartidas|
|C16|Veracidad|Ejemplos rotulados y segregados, sin fotos, medidas, ventas ni pruebas inventadas|

DEC-001 a DEC-018 rigen el alcance confirmado. Aplicar minimización progresiva en cada límite. Registro obligatorio al formalizar, WhatsApp verificado en todos los métodos, corte hábil a las 10:00 inclusive y sin retiro presencial. Los proveedores y detalles abiertos requieren decisión documentada.

Una excepción requiere ADR con responsable, motivo, riesgo, compensación, vencimiento y aceptación expresa antes del cambio. No cabe excepción administrativa para despachar con deuda.
