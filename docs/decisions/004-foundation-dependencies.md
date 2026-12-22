# ADR 004 · Dependencias de fundación local

Estado PROPOSED para verificación en 00-B. La arquitectura aprobada usa Next.js, React, TypeScript y PostgreSQL. Se propone el controlador pg para transacciones SQL explícitas, con Node 24 y npm. Las versiones efectivas se fijarán en package-lock.json después de una instalación verificable. No se incorpora Drizzle hasta evaluar ADR 002 con migraciones y concurrencia reales.

La fundación usa SQL parametrizado, un puerto de sesión sintética y un consumidor local sin conexiones externas. No habilita autenticación comercial ni acceso productivo. Revisar versiones y avisos de seguridad al resolver dependencias.
