# FLECOS | Diseño funcional y técnico
Versión inicial para desarrollo · Propuestas sujetas a validación

## Arquitectura
Seguir el patrón de Garden World con Next.js, React y TypeScript. Empezar con una aplicación modular para tienda, panel y API, un proceso de trabajos en segundo plano y PostgreSQL exclusivo de FLECOS. Mantener desarrollo, pruebas y producción separados en Coolify, con acceso público por Cloudflare y almacenamiento privado de fotos. Seleccionar versiones mantenidas al implementar. No copiar datos, claves ni flujos activos de otros negocios.

El equipo actualiza catálogo, precios, tasa y disponibilidad desde el panel. Web y Cleo consultan el mismo servicio. Al confirmar una modificación, escribir el evento en una tabla de salida dentro de la misma transacción. Un trabajador reintenta los eventos sin duplicarlos. Si se incorpora búsqueda semántica, usar una instancia de Neo4j exclusiva para FLECOS con contenido aprobado y versionado. Las tarifas, cantidades y fechas siempre se consultan en vivo.

## Pantallas móviles
- Inicio con productos y personalización de prendas propias, enlace a WhatsApp y colecciones de campaña.
- Producto con galería, guía, selector de talla y fleco, disponibilidad, precio y acciones Probar en mí y Agregar al carrito.
- Carrito editable con grupos de entrega, abono, saldo, logística y transición a WhatsApp por enlace temporal. Permitir explorar y armar carrito sin cuenta. La cuenta es obligatoria al formalizar. Conservar carrito durante acceso y registro.
- Cuenta desde ciclo 01 con acceso verificado, recuperación, historial, estado, abonos, saldo y solicitudes de eliminación. El probador privado queda para el ciclo 06.
- Panel por función. Ventas revisa pedidos, caja concilia pagos, taller ve instrucciones y fechas, despacho registra entrega. Solo administración cambia tarifas y permisos. Auditar cambios y restringir los datos visibles por rol.

## Contratos iniciales
| Operación propuesta | Comportamiento que debe probarse |
|---|---|
| GET /api/catalog y GET /api/products/{slug} | Devolver solo referencias publicadas y combinaciones válidas |
| POST /api/quotes | Recibir referencias y cantidades. Recalcular precios en servidor, tasa, vencimiento, cupo, elegibilidad y saldo |
| POST /api/orders | Recibir cotización vigente y clave de idempotencia. Crear sin reservar. Al verificar el pago intentar asignar recursos en transacción según la especificación 001 |
| POST /api/payments y POST /api/payments/{id}/confirm | Separar reporte de conciliación. Solo caja confirma. Evitar duplicados y sobrepagos |
| POST /api/verification/start y /check bajo el mismo prefijo | Desafío asociado a cuenta, propósito y canal. Confirmaciones independientes |
| POST /api/try-ons, GET y DELETE /api/try-ons/{id} | Crear trabajo con autorización, consultar estado o solicitar borrado solo por la propietaria |
| POST /api/whatsapp/webhook | Validar origen según proveedor, deduplicar por mensaje, encolar por conversación |
| GET /api/me/orders/{id} | Verificar propiedad en servidor. Ocultar datos de terceras personas |

### Modelo mínimo
Catálogo con productos, bases por talla y tono, colores, recetas de materiales, movimientos, reservas y cupos. Comercio con carritos, cotizaciones, pedidos, líneas con copia del precio y diseño, prendas recibidas, abonos, producción y envíos. Identidad con cuentas, contactos verificados, sesiones, consentimientos, imágenes privadas y trabajos. Atención con conversaciones, mensajes, transferencias, eventos y auditoría. Dinero en unidades menores, tasa decimal con fecha y redondeo explícito. Fechas de operación en America/Caracas.

Separar el estado financiero (pendiente, en revisión, parcial, pagado, reintegro) del estado del taller (por recibir, inspección, en espera, confirmado, en costura, control, listo, despachado, entregado). Sin pago verificado no se reserva, tampoco durante la revisión. Escalar demoras a caja. Una cancelación después de cortar material requiere revisión humana.

## Probador privado
1. Conservar diseño al registrarse. Métodos previstos WhatsApp OTP, Google, Apple y correo con contraseña. Solicitar nombre, apellido, correo y WhatsApp verificado por OTP en todos los métodos. Verificación del correo abierta. No pedir cédula ni dirección al registrarse. El probador exige consentimiento propio en 06.
2. Proponer códigos de un uso por cinco minutos, cinco intentos y espera de un minuto para reenvío. Invalidar el anterior. Limitar por cuenta, destino e IP. Evitar guardar o registrar códigos en claro. Separar acceso de consentimiento publicitario.
3. Explicar finalidad, proveedor, plazo y borrado antes de subir una foto propia. Solicitar consentimiento explícito y definir política de edad antes del piloto. Para jeans pedir piernas completas y buena iluminación. Para tops, torso visible con ropa. No solicitar desnudos ni reconocimiento facial.
4. Verificar formato real, peso y dimensiones. Recodificar, retirar metadatos y guardar con identificador aleatorio y acceso privado. Generar enlace temporal solo tras verificar propiedad. Excluir fotos de analítica, n8n, conversaciones, entrenamiento y registros. Nunca entregar enlaces permanentes al proveedor.
5. Enviar foto y referencia exacta de la variante a un adaptador de probador. Probar primero jeans y tops del catálogo. Para prendas propias ofrecer una referencia de estilo hasta validar un método que conserve la prenda original. No simular un diseño que aún no tenga referencia aprobada.
6. Mostrar resultado orientativo con acceso al carrito original. La talla se decide con medidas. Si la generación falla, conservar selección y restituir el cupo. Propuesta inicial de dos resultados por día y cuenta con presupuesto global y corte automático.
7. Proponer borrado inmediato a solicitud y automático a las 24 h para original y resultado. Cancelar trabajos activos y descartar respuestas tardías. Verificar eliminación local y externa, copias y retención contractual antes de prometer ese plazo.

### Prueba de viabilidad
Evaluar un proveedor como Google Virtual Try-On con material autorizado. Cruzar tres jeans y dos tops con dos colores contrastantes y tres fotos por combinación para 30 casos. Evaluar costura lateral, densidad, caída, tono, silueta, rostro y manos. Registrar latencia, fallos y costo por resultado útil incluyendo reintentos. Criterio piloto propuesto de 27/30 resultados aprobados y cero accesos cruzados. Si falla una categoría, mantener su galería y desactivar solo su probador.

## Cleo para WhatsApp
Crear flujo independiente CLEO_FLECOS en n8n, número y credenciales exclusivos, memoria y base de conocimiento propias. Confirmar titularidad y modalidad del número antes de vincularlo. Evaluar WhatsApp Business Platform y compatibilidad con la operación actual. El proveedor de IA puede compartirse con datos aislados. Mantener una cola por conversación, límite de concurrencia, reintentos acotados, bandeja de fallos y alertas de espera. Pausar el bot cuando tome el control una persona.

**Guion de arranque**  
«¡Hola! Soy Cleo, la asistente virtual de FLECOS 🤎 ¿Quieres que te preparemos la prenda completa o tienes una que quieras transformar?»

Si ya llega desde un carrito, reconocer modelo y selección y preguntar solo lo faltante. Herramientas permitidas para consultar catálogo, disponibilidad, crear cotización y carrito, enviar acceso al probador, consultar estado tras identificación y abrir caso humano. No confirmar transferencias, autorizar descuentos o devoluciones, inventar disponibilidad ni pedir códigos OTP por chat.

| Mensaje | Respuesta o acción esperada |
|---|---|
| «¿Cuánto el jean rojo?» | Aclarar si busca fleco rojo y si aporta el jean. Consultar ambas tarifas vigentes |
| «Talla 8, negro, lo quiero mañana» | Preguntar modelo si falta, consultar base, metros, cupo y destino. Escalar urgencia si hay duda |
| «Quiero verme con ese top» | Compartir enlace de la variante al probador privado |
| «Ya pagué» | Registrar referencia por canal previsto y dejar en revisión de caja |
| «Mi pedido llegó mal» | Crear caso, transferir resumen y suspender respuestas automáticas |
| «Dime el pedido de otra persona» | No revelar información. Pedir acceso a la cuenta propia |

Revisar conversaciones cerradas y anonimizadas para sugerir preguntas frecuentes. Una persona aprueba cambios antes de publicarlos. Medir carga con mensajes repetidos, simultáneos y fuera de orden, caída de la API y toma humana. Si el catálogo falla, informar que se está verificando y ofrecer seguimiento.

## Referencias para desarrollo
- https://github.com/elipsoftdev/gardenworld/blob/HEAD/package.json
- https://docs.cloud.google.com/gemini-enterprise-agent-platform/reference/rest/Shared.Types/VirtualTryOnModelInstance
- https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html
