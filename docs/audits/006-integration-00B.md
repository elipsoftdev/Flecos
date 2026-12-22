# 006 · Integración local 00-B

21 de diciembre de 2026 · America/Caracas

**Estado 00-B EN CURSO / NO-GO para cierre.** Se integró el árbol de trabajo en C:\dev\Flecos. La raíz aún no tiene Git por un bloqueo de permisos. No se inició ciclo 01.

## Preservación

Se compararon los 137 archivos del ZIP base con el original y coincidieron. Los archivos compartidos diferentes de la fundación se contrastaron con la base corregida. Se conservaron los paquetes históricos y el trabajo original en los respaldos siguientes. Los hashes se verificaron entrada por entrada antes de integrar.

|Respaldo|Archivos|SHA-256|
|---|---:|---|
|C:\workspace\Flecos-pre-00B-original-3a1038cbc66f467ba90c3f5d051bb55a.zip|141|ec660d04d82e715cfb114e0e026e509732cd0c61865a38cef1c986758ca9b2543|
|C:\workspace\Flecos-pre-00B-foundation-d6cdb1353d6a43acb21d5f8fab9f31d4.zip|384|984a646f34155eac7bb71ae1d33b15657bebf40b32df57b4bf29bbb7fa766906|

El segundo respaldo incluye el historial Git y cambios sin confirmar de la fundación. La lista de archivos incorporados o modificados está en 006-integrated-files.txt. Se excluyeron .git y artefactos al copiar. La fundación fuente permanece disponible.

## Git

- Original antes y después de copiar sin repositorio aplicable. git init -b main C:\dev\Flecos devolvió Permission denied al crear .git.
- Fundación C:\workspace\Flecos-00B-Foundation en loop/00-fundacion-base, commit base 1cb064d. Tenía modificaciones y archivos sin seguimiento. No se alteró su historial.
- No se realizaron commits, push ni merge. No se configuró remoto.
- Q00 sigue bloqueada. Se requiere habilitar la escritura autorizada de .git en la raíz canónica y trasladar el historial desde la fundación local, conservando los cambios ya integrados. La inicialización fallida no creó .git.

## Resultados reales

|Comando o comprobación|Resultado|
|---|---|
|node construir.mjs|PASS, salida 0|
|node --test|21/21 PASS, 14 históricas y 7 de fundación|
|node docs/audits/verify-post-00A1.cjs|22/22 PASS, 80 requisitos, 18 decisiones, 42 operaciones, 500 referencias y 15 escenarios de contrato simulados|
|npm run typecheck|Salida 0 con TypeScript disponible y dependencias parciales. Repetir tras instalación completa|
|npm run build|FAIL, next no está disponible|
|docker compose -f compose.coolify.yaml config --quiet|PASS con valor sintético de contraseña|
|docker version|Cliente 29.6.2. Acceso al daemon Linux denegado|
|SSH a srv-coolify-01, hostname en modo no interactivo|Permiso denegado al conectar al puerto 22|
|Funciones de rutas importadas directamente|health 200, ready 503 sin configuración, endpoint sintético deshabilitado 404, worker importable. Sin servidor HTTP ni base|

La instalación npm en línea fue rechazada por la revisión automática debido a un destino de telemetría inesperado con posible exposición de metadatos. La alternativa sin red y sin scripts falló con ENOTCACHED para next. No se generó package-lock.json. La revisión automática también rechazó la inicialización PostgreSQL aislada por una conexión de telemetría inesperada. No se intentó eludir estos bloqueos. No se ejecutaron migraciones, reversión, pruebas SQL de permisos, concurrencia, idempotencia y outbox, ni un worker conectado.

## Coolify

compose.coolify.yaml define web en 3000 interno, PostgreSQL privado con volumen, migraciones y worker separados. Los secretos se referencian mediante SERVICE_PASSWORD_64_DB. La validación sintáctica pasó. El servidor destino previsto es srv-coolify-01. No se verificó su estado remoto por el rechazo SSH. No se crearon servicios ni se modificaron DNS, Cloudflare o infraestructura.

## Pendientes para cerrar

1. Resolver los permisos Git de la raíz y preservar el historial de la fundación con commits locales revisables.
2. Disponer de instalación autorizada sin telemetría inesperada, generar y revisar el lockfile, repetir tipado y build.
3. Habilitar Docker o PostgreSQL aislado autorizado. Ejecutar migración y reversión, pruebas SQL y worker, y comprobar salud en ejecución.
4. Verificar SSH en modo lectura cuando el acceso esté habilitado. Revisar la evidencia de forma independiente.

**Ciclo 01 y despliegue NO-GO.** La trazabilidad SDD registra los resultados parciales. No se conectaron bancos ni WhatsApp reales.