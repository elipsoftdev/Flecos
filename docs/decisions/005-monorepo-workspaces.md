# ADR 005 · Espacios de trabajo del monorepo

Estado PROPOSED · Fundación 00-B.

## Contexto

La fundación reúne una aplicación web Next.js, un consumidor independiente y código de dominio e infraestructura compartido. Se requiere una raíz reproducible para instalar, verificar y construir.

## Decisión propuesta

Usar npm workspaces bajo apps y packages. La web y el worker declaran dependencia del paquete privado @flecos/foundation. El paquete expone dominio, configuración, comandos e infraestructura PostgreSQL. Los procesos usan la misma raíz para migraciones y pruebas. El prototipo histórico y las especificaciones permanecen separados.

Los imports relativos dentro del monorepo permiten ejecutar las pruebas con Node 24. Los manifiestos declaran las dependencias de cada aplicación. El lockfile debe generarse con el registro autorizado y versionarse antes de construir la imagen.

## Consecuencias

La web se construye desde su workspace. Docker instala desde la raíz y conserva los enlaces de workspaces. La validación completa requiere npm ci y build Next.js. No se habilitan funciones comerciales ni despliegue.