# Fundación local 00-B

Esta configuración prepara servicios aislados. No habilita una tienda comercial ni configura Coolify, Cloudflare, WhatsApp o un banco.

## Componentes

- Next.js con página de fundación, salud y disponibilidad de base.
- PostgreSQL 18 con volumen exclusivo, acceso de host limitado a 127.0.0.1:55432.
- Migración SQL versionada con verificación de checksum y bloqueo transaccional.
- Worker independiente con outbox y destino local simulado.
- Endpoint sintético deshabilitado por defecto. Requiere sesión de prueba y autorización por objeto.
- Flujo CI propuesto en .github/workflows/foundation.yml. No existe remoto configurado por este trabajo.

## Preparación

Se requiere Node 24, npm y Docker con Compose. El lockfile debe generarse mediante una instalación autorizada con acceso al registro y revisarse antes de construir la imagen. La validación de versiones y avisos de seguridad queda pendiente si el registro no responde.

1. Ejecutar npm install y conservar package-lock.json después de revisar versiones.
2. Copiar .env.example a .env y establecer una contraseña local aleatoria. Nunca versionarla.
3. Validar docker compose config --quiet.
4. Ejecutar docker compose up --build -d únicamente en una máquina local autorizada.
5. Comprobar http://127.0.0.1:3300/api/health y /api/ready. Revisar estado del servicio migrate y worker.

La función de ensayo está deshabilitada en Compose. Para pruebas locales específicas, configurar FLECOS_ENV=test, una base exclusiva flecos_test, variables PGHOST, PGPORT, PGDATABASE, PGUSER y PGPASSWORD. Habilitar FLECOS_FOUNDATION_ENABLED y aportar FLECOS_TEST_TOKEN con 32 bytes aleatorios en hexadecimal para scripts/seed-local.mjs. No reutilizar credenciales reales.

## Verificación

Ejecutar npm run typecheck, npm test y npm run build. En la base dedicada de prueba, ejecutar npm run migrate y npm run test:db. Los ensayos de integración verifican carreras, autorización, idempotencia, rollback y entrega local simulada.

Para ensayar reversión en esa misma base exclusivamente, ejecutar node scripts/rollback-local.mjs --confirm-local-rollback. El script elimina las tablas de fundación de esa base de prueba. Volver a ejecutar la migración y las pruebas. La restauración desde respaldo requiere un ensayo separado antes de cualquier publicación.

## Límites

No hay datos de clientes, conectores externos, autenticación comercial ni envío real. Los secretos se proporcionan por entorno. No exponer los puertos locales a Internet. No ejecutar la reversión sobre una base compartida. El flujo CI no despliega.
