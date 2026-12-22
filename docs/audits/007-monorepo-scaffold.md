# 007 · Fundación del monorepo

21 de diciembre de 2026 · America/Caracas

**Estado parcial. No se realizó el primer push.** La estructura local está preparada y sus pruebas sin base de datos pasan. Faltan Git en la raíz, dependencias completas, lockfile y build Next.js.

## Estructura

- apps/web · aplicación Next.js y rutas de salud.
- apps/worker · consumidor local de outbox.
- packages/foundation · dominio, configuración, servicio transaccional y PostgreSQL.
- migrations y scripts · migración y reversión de prueba.
- tests · estructura, dominio, integración preparada y pruebas históricas.
- docs, specs, catalogo y demo · documentación y simulación histórica.

Se configuraron npm workspaces, TypeScript y Dockerfile para la estructura. Se preservó una copia verificable previa en C:\workspace\Flecos-pre-monorepo-3db1788234f5429a99265941508c7d91.zip con SHA-256 edbe5e5f5e3b44be2cd86e7f79117e09214927a02b6cd9f51136ba5914a3a972. Se verificaron 183 archivos contra el origen, excluyendo dependencias y artefactos generados. Los respaldos históricos permanecen fuera del control de versiones previsto.

## Verificaciones

|Comando|Resultado|
|---|---|
|node construir.mjs|PASS|
|npm test|7/7 PASS|
|npm run test:legacy|17/17 PASS, incluye 3 pruebas de estructura|
|node --test|24/24 PASS|
|npm run typecheck|PASS con dependencias parciales disponibles. Repetir tras npm ci|
|npm run build|FAIL. Next no está disponible|
|node docs/audits/verify-post-00A1.cjs|22/22 PASS, 80 requisitos y 18 decisiones|
|Importación directa de rutas y worker|PASS, health 200, ready 503 sin configuración, comando deshabilitado 404. Worker importable sin conexión|
|git check-ignore con árbol de trabajo local|Excluye .env, dependencias, artefactos, respaldos y claves. .env.example permitido|
|Búsqueda heurística de patrones de secretos|178 archivos de texto revisados, sin coincidencias. No garantiza ausencia de secretos|
|npm install --package-lock-only --offline --ignore-scripts --no-audit --no-fund|FAIL ENOTCACHED para next. No se generó lockfile|

## Git y GitHub

C:\dev\Flecos sigue sin .git. git init -b main devolvió Permission denied al crear .git. La historia permanece en C:\workspace\Flecos-00B-Foundation, rama loop/00-fundacion-base, SHA 1cb064de6b3543c127f91a0cd5af825552a777e9. No se crearon commits nuevos.

GitHub consultado por nombre exacto el 21 de diciembre de 2026 devolvió 404 para elipsoftdev/Flecos. La sesión gh indica token inválido. El conector disponible permite consultar el repositorio, pero no crearlo. No se creó ni vinculó el remoto. URL prevista https://github.com/elipsoftdev/Flecos.

## Bloqueos y cierre

La revisión automática rechazó anteriormente la instalación en línea por telemetría inesperada con posible exposición de metadatos. La instalación y el lockfile sin red no disponen de Next en caché. Se requiere acceso autorizado al registro y resolver la telemetría antes de repetir. No se intentó eludir la revisión.

Para cerrar, habilitar permisos de escritura Git en la raíz, recuperar el historial de la fundación sin sobrescribir el árbol, completar instalación y lockfile, repetir npm ci, tipado y build, y revisar las diferencias antes del commit local. Restaurar la autenticación de GitHub para crear el repositorio privado y verificar su visibilidad. Solo tras validar el scaffolding corresponde el primer push y comparar los SHA local y remoto.

No se conectó SSH ni se modificaron Coolify, DNS o infraestructura. No hubo despliegue ni inicio de ciclo 01.