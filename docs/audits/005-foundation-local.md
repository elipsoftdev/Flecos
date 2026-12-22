# 005 · Avance de fundación 00-B

Fecha 21 de diciembre de 2026. Alcance local, sin despliegue.

## Base

Se verificó el SHA-256 91aa32e7f1c8a5e088d439a727f8d4d22d54d03f45a5f59edf63832cf752d797 del ZIP corregido. Se creó un repositorio local en C:\workspace\Flecos-00B-Foundation, con main en el commit 1cb064d y rama loop/00-fundacion-base. El proyecto original quedó intacto. No se configuró remoto.

El Product Owner indicó avanzar después de la recomendación de preparar Git local. La fundación se desarrolla en la nueva rama. El manifiesto de exportación 00-A.1 corresponde a la base histórica y no describe los cambios posteriores de 00-B.

## Implementación parcial

- Estructura Next.js, React y TypeScript estricto.
- Configuración local cerrada por defecto, endpoint sintético deshabilitado.
- PostgreSQL, migración ascendente y reversión restringida a base de prueba.
- Servicio transaccional de ensayo con autorización por objeto, idempotencia, auditoría y outbox.
- Worker independiente con destino local, reintentos y revisión.
- Dockerfile, Compose y flujo CI sin publicación.
- Ensayos de integración para concurrencia, rollback, permisos y outbox preparados.

## Evidencia ejecutada

- npm test: 7/7 pruebas de dominio y configuración aprobadas.
- node --test: 21/21 pruebas locales aprobadas, incluidas 14 históricas.
- tsc sobre src/foundation/domain.ts en modo estricto aprobó.
- node --check sobre archivos TypeScript sin JSX aprobó.
- docker compose config --quiet aprobó con contraseña sintética de validación.
- npm view falló con ENOTFOUND al resolver registry.npmjs.org. npm install --offline falló con ENOTCACHED.
- El build Next y el tipado completo fallaron por dependencias ausentes. No existe package-lock.json verificado.
- Docker no pudo conectar con su daemon local por permiso denegado. initdb de PostgreSQL 18.1 agotó 20 segundos durante la inicialización aislada. Se detuvo ese proceso.
- SSH LAN devolvió Permission denied al conectar. El alias remoto no resolvió el nombre de destino.

## Pendientes

No se ejecutaron pruebas de integración PostgreSQL, build Next, contenedores, restauración ni CI remoto. Los ensayos preparados necesitan dependencias instaladas y una base de prueba aislada. Tampoco se verificó el servidor Coolify en vivo.

Para continuar, resolver acceso al registro npm y Docker o una instancia PostgreSQL local autorizada. Generar y revisar el lockfile, ejecutar typecheck, build, migración, pruebas de integración y reversión. Validar la evaluación de Drizzle antes de cerrar ADR 002. Completar pruebas de accesibilidad y recuperación de respaldos.

**00-B EN CURSO / NO-GO para cierre.** Ciclo 01 y publicación permanecen NO-GO. No se conectaron servicios externos ni se desplegó.

## Adaptación a Coolify

Se añadió compose.coolify.yaml para staging, sin puertos publicados en el host. La web expone 3000 dentro de Compose. PostgreSQL y worker permanecen privados. La contraseña se referencia mediante SERVICE_PASSWORD_64_DB de Coolify. La configuración Compose pasó docker compose config --quiet con un valor sintético. Staging mantiene deshabilitado el endpoint de ensayo. No se creó ni desplegó ningún recurso en Coolify. Ver docs/operations/coolify.md.
