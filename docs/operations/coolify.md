# Coolify · Fundación de staging

La definición compose.coolify.yaml prepara una aplicación Git basada en Docker Compose. No se ha creado ningún recurso remoto.

## Topología

- web escucha en 3000 dentro de la red de Compose. Es el único servicio al que se puede asignar dominio mediante el proxy de Coolify.
- db tiene volumen exclusivo y carece de puertos publicados. Solo la red interna accede a PostgreSQL.
- migrate aplica la migración al iniciar tras la salud de db.
- worker consume el outbox sintético dentro de la red. No envía mensajes externos.

## Configuración cuando se autorice

1. Crear una aplicación Docker Compose desde el repositorio Git autorizado y seleccionar compose.coolify.yaml. El repositorio actual es exclusivamente local y aún no tiene remoto.
2. Seleccionar servidor y ambiente de staging de FLECOS. Revisar el espacio libre, recursos y política de copias del servidor antes de desplegar.
3. Revisar SERVICE_PASSWORD_64_DB en las variables de Coolify. Coolify puede generar esta contraseña. Mantenerla como secreto de ejecución, sin incluirla en Git ni en el build.
4. Asignar dominio únicamente a web cuando se autorice. El puerto interno es 3000. No publicar db, migrate ni worker.
5. Comprobar que migrate termina correctamente, web responde en /api/ready y worker está saludable operativamente. Revisar logs saneados.
6. Configurar y ensayar copias y restauración de PostgreSQL antes de habilitar tráfico real. Un volumen persistente no sustituye el respaldo.

## Límites

La plantilla solo admite staging y mantiene deshabilitado el endpoint sintético. La tienda comercial, autenticación real, almacenamiento privado, integraciones y controles de producción siguen pendientes. La publicación en flecos.store y su DNS requieren autorización y verificación de titularidad. No se modificó Cloudflare ni Coolify.

Referencias de Coolify

- https://coolify.io/docs/applications/builds/docker-compose
- https://coolify.io/docs/applications/configuration/environment-variables
