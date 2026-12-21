# 006 · Panel, permisos y auditoría · Ciclo 01

## Objetivo y alcance
Ofrecer bandejas de ventas y caja, configuración y visibilidad de operación por rol. Separar funciones en cada consulta y comando.

**Exclusiones.** Ejecución de taller, mensajes de Cleo, despacho, cuentas de clientas y administración de infraestructura.

## Actores, historias y permisos
Como ventas quiero continuar el pedido asistido. Como caja quiero ver primero las revisiones antiguas. Como administración quiero controlar tarifas y permisos. Taller y despacho solo reciben funciones en sus ciclos.

## Requisitos funcionales y no funcionales
El último requisito cubre calidad transversal. Fuentes de negocio en docs/01-Negocio.md, diseño preliminar en docs/02-Plataforma.md, secuencia y controles en docs/03-Plan.md y precisiones de LOOP 00-A.

- R006-01 [CONFIRMED] Restringir acciones y campos por rol y objeto en servidor. Solo administración cambia tarifas y permisos. Solo caja concilia.
- R006-02 [CONFIRMED] Mantener catálogo, precios, tasa, vigencia y disponibilidad desde el panel con historial. No modificar cotizaciones aceptadas.
- R006-03 [CONFIRMED] Mostrar anticipo pendiente, revisiones y antigüedad, saldo abierto e incidencias según permisos y día de Caracas.
- R006-04 [CONFIRMED] Conservar configuración, contacto autorizado, importe y método al recibir ventas desde web o WhatsApp.
- R006-05 [CONFIRMED] Auditar operaciones y rechazos sin publicar datos privados. Impedir sobrescrituras concurrentes.

## Reglas, estados y transiciones
Sesión válida → evaluación de rol y objeto → vista limitada o denegación. Cambio de permisos → reevaluar accesos antes de la acción siguiente. Edición local → validación → versión nueva o conflicto. Las bandejas reflejan estados de 004 y 005 sin edición libre de saldo.

## Alternativas y errores
Sesión vencida → pedir autenticación. Permiso retirado → cerrar vista privada y denegar acción. Conflicto → recargar versión y revisar diferencias. Distinguir lista vacía, carga, error recuperable y módulo futuro no disponible. No mostrar cero para métricas sin fuente.

## Dependencias y decisiones pendientes
000, contratos 001–005. OPEN mecanismo de acceso interno, asignación inicial, acumulación de roles, lectura de auditoría, umbral de alerta y retención. PROPOSED reservar también cambios de catálogo, tasa e inventario a administración hasta delegación explícita.

## Aceptación y estrategia de pruebas
Casos detallados en [acceptance.md](acceptance.md). Probar cada rol con API directa y navegación móvil por teclado, revocación con sesión abierta, doble guardado y cambio de fecha local.
