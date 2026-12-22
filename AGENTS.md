# FLECOS · guía de trabajo
Construir de forma incremental una tienda de moda personalizada online para Venezuela. Conservar instrucciones del propietario y del entorno COD-Flecos. Leer instrucciones anidadas antes de intervenir. El alcance de cada encargo lo define la autorización vigente. 00-B prepara y verifica la fundación local. Sin despliegue ni conexiones productivas. El primer push requiere autorización vigente y validación completa. Ciclo 01 requiere autorización.

## Autoridad
1. Mandato vigente y decisiones explícitas fechadas del propietario en docs/decisions/product-owner-decisions.md. Respetar los límites de seguridad y alcance.
2. docs/03-Plan.md manda en secuencia y controles de salida. docs/01-Negocio.md rige oferta. docs/02-Plataforma.md orienta diseño, sus propuestas requieren aprobación.
3. docs/constitution.md, ADR aprobados, specs y contratos aceptados. Ante conflicto registrar fuente, riesgo y pregunta en docs/open-questions.md. Bloquear solo la parte afectada.
4. Semilla, demos, pruebas y código son evidencia a contrastar. Nunca ascender un ejemplo a regla.

## Método obligatorio
Constitution → Specify → Clarify → Plan → Tasks → Implement → Verify → Audit. Antes de programar, Producto registra historia y RNNN-NN único, estado, ejemplos Given/When/Then (incluido rechazo) y fuente. Arquitectura delimita dominio, contrato y datos. Líder asigna tarea, predecesoras, archivos exclusivos y punto de integración. QA asocia casos al ID. Actualizar docs/traceability.md en cada cambio con ruta, revisión y resultado. No reciclar identificadores.
 
CONFIRMED exige fuente o acta de aprobación. PROPOSED espera decisión. OPEN identifica información faltante. BLOCKED impide ejecutar la tarea afectada. El responsable presenta opciones con impacto, recomendación y criterio de cierre. El propietario resuelve alcance, dinero y publicación. Registrar fecha y evidencia en ADR, actualizar preguntas, contratos y pruebas antes de desbloquear.

## Trabajo y revisión
- Verificar raíz, estado y base Git. En repositorio autorizado usar ramas cortas loop/NN-modulo-tarea desde la base acordada, sin sobrescribir cambios ajenos. Una tarea por cambio revisable. Coordinar cambios comunes antes de integrar. No crear remoto, fusionar, publicar ni desplegar sin autorización.
- TypeScript estricto, nombres de dominio consistentes, validación en límites, sin dependencias nuevas sin ADR. Frontend posee vistas, backend casos de uso, datos restricciones y migraciones, backoffice panel, automatización worker, seguridad matriz y amenazas, DevOps entornos y recuperación. Ningún cliente recalcula autoridad financiera.
- **Ready** requiere fuente contrastada, alcance y exclusiones, R aprobados, escenarios y contrato acordados, dependencias resueltas, responsable, plan de prueba y vuelta atrás, sin bloqueo aplicable.
- **Done** requiere revisión de diferencias, aceptación positiva y negativa reproducible, tipado, build y pruebas aplicables verdes, controles de privacidad y accesibilidad, documentación y trazabilidad al día, reversión probada donde aplique. Una maqueta no acredita el servidor.
- Evidencia en docs/audits/ con fecha, versión o huellas, entorno, comando, resultado real, omisiones, riesgos y responsable. Sin secretos ni personas identificables. Auditor ajeno a la autoría repite muestras, comprueba permisos, fallos y concurrencia y emite veredicto por alcance. Si falta independencia declararlo. No cerrar discrepancias sin repetición verificable.
