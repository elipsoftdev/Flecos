# Arquitectura de referencia
CONFIRMED según mandato §7 y plan 03. Una aplicación modular Next.js + React + TypeScript con tiendas y panel como superficies de la misma API. PostgreSQL exclusivo y proceso worker independiente. Infraestructura prevista, sin recursos creados.

```mermaid
flowchart TD
 U["Móvil y panel"] --> E["Cloudflare"]
 E --> W["Coolify · aplicación Next.js"]
 W --> A["API interna compartida"]
 C["Cleo futura"] --> A
 A --> D["PostgreSQL FLECOS"]
 A --> F["Archivos privados"]
 D --> T["Worker independiente"]
 T --> F
 T -.-> N["Canales futuros"]
```

## Límites PROPOSED
- Vistas → adaptador HTTP → caso de uso → dominio puro. Inyectar reloj, repositorios, sesión y almacenamiento. El adaptador de datos implementa puertos sin filtrar filas a las vistas. No importar Next en dominio. Worker comparte casos de uso y contratos, sin endpoint público de administración.
- Catálogo posee oferta versionada. Disponibilidad calcula recursos compartidos. Carrito solicita cotización. Pedidos congela líneas y destino. Caja posee movimientos y ordena reevaluar preparación. Producción posee evidencia. Despacho revalida la política en ambas acciones. Panel y Cleo usan los mismos límites de acceso que API.
- Correlacionar petición, evento y ejecución. Confirmar cambio y outbox juntos. Reclamar por lote con arrendamiento recuperable, reintentos acotados y cola de revisión en PostgreSQL. Si el canal pierde la confirmación, consultar por clave o pasar a humano antes de reenviar. No prometer entrega externa exactamente una vez.
- Guardar tiempo absoluto y representar cortes en America/Caracas. Separar fecha solicitada de fecha comprometida. Configurar tasa, ventana, canal y capacidad por versión. Sin datos suficientes mostrar pendiente.
- Separar recursos, identidades y configuración por ambiente. Desarrollo y pruebas usan dobles locales y datos sintéticos. Producción requiere autorización, restauración ensayada y revisión de políticas. Ante regresión detener consumidor, conservar eventos, volver a versión compatible y reconciliar pendientes antes de reanudar.
 
Contratos en [OpenAPI](openapi.json), [datos](data-model.md) y [seguridad](security.md). No hay selección de versiones ni proveedor externo implícita.
