# FLECOS • Proyecto tecnológico
Caracas · @flecos.ccs · Inicio del proyecto · 20 de diciembre de 2026

## Estructura del monorepo · 00-B

- apps/web · Next.js, rutas de salud y entrada web.
- apps/worker · consumidor local de outbox.
- packages/foundation · dominio, configuración y acceso PostgreSQL compartidos.
- migrations y scripts · migraciones y utilidades locales restringidas.
- tests · pruebas de estructura, dominio, integración y simuladores históricos.
- docs y specs · decisiones, contratos, trazabilidad y auditorías.

## Verificación local

Usar Node 24 y npm. Una vez disponible el lockfile verificado, ejecutar npm ci, npm run typecheck, node --test y npm run build. Para pruebas SQL usar exclusivamente una base flecos_test aislada y las instrucciones de scripts/rollback-local.mjs. Consultar el estado real en docs/audits/007-monorepo-scaffold.md.

00-B sigue pendiente de validación completa. No iniciar ciclo 01 ni desplegar.
## Objetivo
Que una clienta pueda pasar de un reel a un pedido listo para coser, sin repetir por WhatsApp lo que ya eligió. El equipo debe saber qué producir, con qué materiales, para cuándo y cuánto queda por cobrar.

## Cómo trabajar aquí
1. Empezar por docs/03-Plan.md, que define las prioridades y controles vigentes. Leer docs/01-Negocio.md y completar las decisiones comerciales abiertas.
2. Revisar docs/02-Plataforma.md para los flujos y las pruebas de aceptación.
3. Abrir demo/index.html en un navegador. El carrito de prueba funciona localmente. Los códigos J1 a J3 son referencias provisionales. No captura datos, persiste pedidos ni cobra.
4. La semilla está en catalogo/semilla.json. En desarrollo, ejecutar node construir.mjs y después node --test. El HTML se genera desde demo/plantilla.html y demo/reglas.js.
5. Registrar cada iteración en docs/03-Plan.md con alcance, cambios, pruebas, pendientes y decisión de publicación.

## Estado
Análisis y prototipo local. La tienda conectada, la verificación de identidad, las imágenes y WhatsApp requieren implementación. No hay credenciales, despliegue ni datos reales de clientas. La carpeta es independiente de Garden World. Usar el ZIP como base para abrir el proyecto en el editor.

## Simulación del flujo de cobranza
Abrir demo/Operacion-Flecos.html. Reportar $25, aprobar en caja, seleccionar una foto de producto y cerrar taller. Reportar el saldo y comprobar el bloqueo hasta aprobar. Para probar prepago, reiniciar y reportar $50. Los pasos se simulan localmente.

## Revisión del 20 de diciembre de 2026
Para Codex abrir PROMPT-00A.md. La especificación 001 y el documento 04 distinguen decisiones y borradores. Los simuladores históricos no implementan cuentas, inventario transaccional ni políticas.

El cierre documental y sus límites están en [auditoría 001](docs/audits/001-close-00A.md). Consultar [trazabilidad](docs/traceability.md) y [prompt 00-B](docs/prompt-00-B.md). La cuenta pertenece al ciclo 01. El probador real queda en 06. Git y la autorización de inicio de 00-B siguen pendientes.

## Reconciliación 00-A.1

Consultar [decisiones](docs/decisions/product-owner-decisions.md), [reconciliación](docs/audits/002-reconciliation-00A1.md) y [preparación 00-B](docs/audits/003-readiness-00B.md). Las demos y pruebas originales son simulaciones históricas. Sus opciones de retiro y acceso invitado no definen el contrato vigente. La operación aprobada es online, nacional y sin retiro presencial.
