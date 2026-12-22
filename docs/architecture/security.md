# Seguridad y privacidad por diseño

**CONFIRMED** autoridad en servidor, mínimo privilegio, caja manual, aislamiento, trazabilidad y fotos privadas. **PROPOSED** mecanismos de control a validar en 00-B. Las decisiones comerciales siguen 03-Plan. No hay credenciales ni conexiones en esta fase.

## Identidad y límites de confianza

El navegador, WhatsApp, los adjuntos y las instrucciones del bot son entradas no confiables. Cloudflare y Coolify son parte de la arquitectura prevista. La API compartida autentica actor, valida esquema, rol, objeto y transición en cada llamada incluso desde panel, worker o exportación. Denegar por defecto. Ninguna ruta directa desde el cliente a PostgreSQL ni a archivos privados.

En ciclo 01 permitir exploración invitada y cuenta de clienta con acceso verificado, recuperación e historial propio. El registro al formalizar el pedido está CONFIRMED por DEC-012. La sesión invitada permite explorar, configurar y usar el carrito, sin formalizar ni reportar pagos. Sesión opaca aleatoria en cookie __Host-flecos Secure, HttpOnly, SameSite=Lax, Path=/, sin Domain. Persistir solo huella del secreto. Rotar al autenticar y revocar al salir o cambiar privilegios. Limitar por inactividad y duración absoluta. Mutaciones con cookie exigen origen autorizado y X-CSRF-Token vinculado a sesión. Aplicar Idempotency-Key y precondición If-Match según contrato. Revalidar acceso incluso al repetir una respuesta. Nunca usar número de pedido, referencia o teléfono como prueba de titularidad.

WhatsApp asistido en 01. Enlace temporal opaco de alcance limitado al carrito y versión, sin contacto ni importes en URL. Excluir secreto de logs, historial compartido, analítica y cabecera Referer. Una vista previa automática no consume el enlace. Canjear explícitamente por operador autenticado una vez, cotejar contacto autorizado antes de revelar datos y recuperar solo selección y contexto permitidos. Ante vencimiento o cambio regenerar desde sesión original, sin duplicar pedido. El ingreso directo de WhatsApp lo registra atención con origen y referencia única. Sin bot activo en 01.

El arranque propuesto GET /api/session/bootstrap emite cookie invitada y token CSRF vinculado. Responder con no-store, restringir contexto de origen y aplicar límites de frecuencia. Nunca incluir el secreto de sesión en el cuerpo. Probar primera visita, origen ajeno y rotación antes de aprobar el contrato.

DEC-012 a DEC-015 exigen cuenta activa para formalizar y OTP WhatsApp en cada registro, incluso Google y Apple. Validar pruebas del proveedor y evitar vincular por correo declarado o privado. La unión de identidades exige control de ambas y unicidad transaccional. El correo puede permanecer sin verificar hasta decisión expresa. No pedir cédula ni dirección en registro. Aplicar la matriz de datos a todos los canales.

Personal con identidad individual, sin cuentas genéricas. Proponer segundo factor para personal antes de acceso operativo. **OPEN** mecanismo de alta, recuperación, revocación y duración de sesiones. En desarrollo probar con identidades aisladas. La cuenta de clienta pertenece al ciclo 01 y la carga personal al 06. WhatsApp OTP es obligatorio en registro. Su proveedor y parámetros siguen pendientes. Verificar titularidad por canal y propósito, limitar intentos y reenvíos por origen y destino, invalidar códigos anteriores, no registrar secretos. Cambiar contacto revoca verificación y exige nueva validación previa a comunicaciones sensibles.

## Matriz de permisos de servidor

| Actor | Autorizar solo | Denegar explícitamente |
|---|---|---|
| Público | Catálogo publicado | Costos, existencias internas, borradores |
| Invitado | Explorar, configurar, consultar disponibilidad, carrito y cotización de su sesión | Formalizar, reportar pagos, consultar pedidos o datos ajenos, confirmar ingresos |
| Clienta verificada | Perfil, pedidos vinculados con prueba de titularidad, pagos propios y reclamos | Pedidos ajenos, atribución por teléfono declarado, confirmación de ingreso |
| Ventas y atención | Tramitar carrito asistido, consultar pedidos necesarios, registrar reporte y casos | Confirmar, cambiar tarifas, aprobar salida |
| Caja | Revisar evidencia, registrar efectivo, aplicar o rechazar y documentar reversos autorizados | Editar pedido para cuadrar, aprobar salida, borrar historia |
| Administración | Catálogo, disponibilidad, tasa, tarifas y permisos con auditoría | Facultades implícitas de caja, autoasignación privilegiada, excepción a deuda |
| Taller | Ficha asignada, contacto enmascarado, consumo, calidad y foto | Direcciones, banca, conciliación, salida |
| Despacho | Datos mínimos de entrega, liberación y salida condicionadas, recepción e incidentes | Saltar bloqueos, consultar comprobantes |
| Cleo futura | Catálogo en vivo, reporte, seguimiento identificado, avisos autorizados y derivación | Aprobar ingreso, descuentos, devoluciones, salida, solicitar OTP o claves |
| Worker | Reclamar eventos asignados y registrar resultado por servicio | Acceso general al panel, cambios arbitrarios de saldo |

Los permisos futuros permanecen inactivos hasta su ciclo. Separar cuentas de servicio, operador, migración y lectura de auditoría. Registrar alta y revocación con actor y motivo. **OPEN** quién autoriza privilegios y reversos. Proponer segundo operador distinto del solicitante para cambios críticos.

## Amenazas y pruebas negativas previstas

| Escenario | Control y evidencia exigida |
|---|---|
| Acceso cruzado | Intercambiar identificadores entre dos sesiones incluso en enlaces, descargas, búsquedas y reintentos. Rechazo sin datos ni cambio. Comprobar proyecciones por rol. |
| Suplantación, CSRF y datos manipulados | Probar sesión vencida, origen externo, campo inesperado, precio, rol y saldo inyectados. Rechazar y verificar persistencia intacta. Parametrizar consultas, escapar texto al renderizar y limitar tamaño y frecuencia. |
| Duplicación o carrera | Repetir reporte y confirmación en paralelo con misma y distinta clave, aplicar referencia corta coincidente e ID estable repetido. Un movimiento aplicado como máximo, intentos auditados. Carrera de última base y de reverso frente a salida bajo bloqueo. |
| Fuga de fotos | Verificar tipo real, dimensiones y tamaño, recodificar y retirar metadatos. Aislar hasta validación. Exigir revisión de prenda y ausencia de rostros o direcciones. Probar URL caducada, acceso ajeno y archivo inválido. Ningún acceso público permanente. |
| Aviso equivocado | Simular baja, cambio de número, pago reciente, caída posterior a envío y evento repetido. Verificar destinatario del pedido y consentimiento justo antes, retener ante duda y auditar gestión humana. |
| Mensaje malicioso | En integración futura verificar autenticidad según canal, vigencia y unicidad antes de encolar. Probar evento falso, repetido o fuera de orden e instrucción de aprobar pago. Limitar herramientas por acción, pausar ante intervención humana. |
| Exposición operativa | Revisar logs, telemetría, copias y errores con marcadores sintéticos. Verificar que no aparezcan datos bancarios, tokens, teléfonos, fotos, enlaces privados ni contenido de mensajes. Probar restauración aislada antes de publicar. |

## Operación y privacidad

Auditar actor, rol, instante, objeto opaco, transición, resultado, motivo clasificado y correlación. Separar evidencia restringida de registros técnicos. Mantener historial sin edición por roles de negocio. Alertar ante denegaciones repetidas, pagos envejecidos, archivos fallidos, cola bloqueada y cualquier salida con deuda. Ante incidente suspender el canal afectado, revocar sesiones o secretos comprometidos, preservar evidencia mínima y conciliar antes de reanudar.

Separar red, credenciales, claves, bases, almacenamiento, copias y canales por ambiente. Cifrar tránsito, almacenamiento y respaldos. Inyectar secretos de FLECOS en ejecución, excluirlos de repositorio, artefactos y variables públicas. Rotar y probar revocación sin reutilizar material de otros proyectos. Probar con datos sintéticos identificados.

**OPEN antes de publicación** responsable y finalidad de datos, política de conservación por clase, borrado en copias y proveedores, baja de avisos, gestión de solicitudes y revisión de condiciones del negocio. Separar consentimiento operativo, comercial y del futuro probador. No enviar imágenes personales a analítica, entrenamiento, conversaciones ni memoria de IA. Prohibir carga personal en demo. El piloto real requiere además política de edad, proveedor aprobado y evidencia de borrado, incluso ante resultados tardíos.

## Titularidad y acceso por objeto
Los roles habilitan operaciones y la relación con el recurso limita el alcance. Resolver identidad desde la sesión validada, nunca desde customerId enviado por el cliente. La cuenta activa con WhatsApp verificado es obligatoria al formalizar. Las consultas de pedido, pago y reclamo heredan la titularidad del pedido. El carrito y su cotización pertenecen a la sesión o cuenta vinculada. Disponibilidad devuelve solo información comercial permitida.

Ventas y caja requieren asignación o ámbito operativo explícito para cada pedido. Solo caja puede confirmar, rechazar o reversar ingresos. Revalidar titularidad y rol antes de leer, escribir o devolver un resultado idempotente. Para recursos inexistentes o ajenos responder 404 sin revelar existencia; para función prohibida responder 403 sin cambios. Filtrar listados en servidor antes de paginar. Evidencias privadas y archivos heredan el alcance del pedido. Estos controles son requisitos de contrato propuestos y necesitan pruebas reales de servidor.
