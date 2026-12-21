# 008 · Cleo, atención y cobranza · ciclo 02

## Objetivo
Continuar la compra y comunicar el cierre sin repetir cobros ni divulgar datos.

## Alcance y exclusiones
Consultas, reportes, avisos, derivación y seguimiento. Se excluyen aprobación de ingresos, descuentos, reintegros y movimiento de fondos.

## Actores e historia de usuario
Clienta, Cleo, atención, caja. Como clienta quiero retomar mi carrito en WhatsApp y recibir mi saldo correcto al terminar el taller.

## Requisitos funcionales y reglas de negocio
- R008-01 [CONFIRMED] Recuperar selección del carrito, consultar API vigente, preguntar solo faltantes y confirmar destinatario y permiso de avisos. No inventar disponibilidad. Atención humana lunes a viernes 08:00 a 17:00 America/Caracas según DEC-008; automatización prevista continua.
- R008-02 [CONFIRMED] Restringir acceso a pedidos identificados. Cleo solo reporta ingresos, nunca los aprueba ni pide claves, PIN u OTP. Excluir secretos y datos bancarios sensibles de memoria y trazas.
- R008-03 [CONFIRMED] Deduplicar mensajes y avisos. Releer saldo y preferencias antes de enviar foto privada, número y estado al destino del pedido. Si está liquidado coordinar entrega, si hay reporte informar revisión.
- R008-04 [CONFIRMED] Suspender cobro ante reporte, disputa, baja o intervención humana y cancelar pendientes al liquidar. Acotar reintentos, escalar fallos y registrar acción manual.

## Estados y transiciones
Conversación activa → humana → reanudada por operador. Aviso pendiente → en curso → enviado o fallido → revisión humana. Seguimiento separado del estado financiero.

## Alternativas y errores
- Caso 01 — carrito recuperado con talla y color, al ocurrir «falla disponibilidad», se conservan opciones y se ofrece seguimiento sin prometer fecha.
- Caso 02 — una solicitud de aprobar una referencia o consultar un pedido ajeno, al ocurrir «Cleo intenta operar», el servidor deniega y registra el intento sin exponer datos.
- Caso 03 — un cierre duplicado y saldo ya liquidado, al ocurrir «worker consume ambos eventos», se tramita un único aviso autorizado sin cobro.
- Caso 04 — un recordatorio pendiente, al ocurrir «entra reporte antes del envío», se suspende el recordatorio sin aplicar dinero.

## Permisos y requisitos no funcionales
Atención toma la conversación, caja valida. No permitir consultas cruzadas ni reintentos ilimitados. Aplicar la constitución de 000 y los controles de [contrato](contracts/README.md).

## Dependencias
000–007, canal autorizado, identidad de contacto, consentimiento, worker y auditoría.

## Decisiones OPEN
Validar número, permisos, plantillas, horario, proveedor, cadencia y límites. Evaluar flujo aislado y recordatorios a 24 y 48 h solo previa aprobación.

## Verificación
Simular repeticiones, desorden, caída del catálogo, timeout tras aceptación del canal y baja concurrente. Medir espera, duplicados y derivaciones. Ver [criterios Given/When/Then](acceptance.md), [plan](plan.md), [tareas](tasks.md) y [modelo](data-model.md). Fuentes 01-Negocio, 02-Plataforma y orden de 03-Plan. Los diseños técnicos y criterios para propuestas son preliminares.

- R008-05 [CONFIRMED] Atención humana lunes a viernes 08:00 a 17:00 America/Caracas. Tienda y automatización previstas continuas. Fuera de horario encolar atención humana. DEC-008.
