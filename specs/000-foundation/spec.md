# 000 · Fundación técnica
## Objetivo y alcance
Preparar límites verificables para tienda, panel y worker locales. Actores de desarrollo, QA, operador interno y visitante. Como responsable de operaciones quiero que reintentar una acción no duplique efectos. Como visitante quiero que mi sesión y mis datos queden aislados. Excluye ventas, datos reales, integraciones, publicación e infraestructura externa.

## Requisitos funcionales y no funcionales
- R000-01 [CONFIRMED] Módulos Next.js, React y TS estricto con dominio independiente y API compartida.
- R000-02 [CONFIRMED] Entornos aislados, PostgreSQL exclusivo, migraciones reversibles y secretos propios.
- R000-03 [CONFIRMED] Autorizar en servidor por rol y objeto. Admitir sesión invitada y cuenta de cliente desde ciclo 01 según ACC-01. Aplicar DEC-012 a DEC-016 en identidad y autorización.
- R000-04 [CONFIRMED] Un efecto por comando, con auditoría y eventos atómicos.
- R000-05 [CONFIRMED] Worker independiente recuperable y avisos sin duplicados.
- R000-06 [CONFIRMED] Importes exactos, tasa decimal versionada, instantes operados en America/Caracas.
- R000-07 [CONFIRMED] Proteger archivos privados y observar operaciones sin exponer datos. Aplicar minimización y matriz DEC-016 también a trazas y almacenamiento.
- R000-08 [CONFIRMED] Validación automatizada y experiencia accesible móvil.
- R000-09 [CONFIRMED] Control transaccional de recursos sin reservas impagas.

## Reglas, estados y permisos
Recepción → validación y autorización → transacción → confirmado o revertido. Repetición autorizada recupera resultado. Worker pasa de pendiente a en proceso, luego entregado, reintentable o revisión. Si la base no responde, no confirmar éxito. Si expira la sesión, revalidar antes del reintento. Sin política explícita denegar. Consultar [matriz](../../docs/architecture/security.md).
 
## Dependencias y decisiones
Fuentes mandato §§5–10 y plan 03. Requiere reconciliar repositorio y línea base. OPEN versiones y mecanismo de sesión. Drizzle y detalles de contratos PROPOSED. Criterios en acceptance.md y pruebas en plan.md.
