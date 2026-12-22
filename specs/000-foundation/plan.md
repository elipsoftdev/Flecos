# Diseño de 00-B · PROPOSED
1. Confirmar autoridad Git, versiones compatibles, gestor y lockfile. Delimitar app, dominio, adaptadores, contratos y worker. Comprobar grafo y build desde instalación limpia.
2. Definir puertos para reloj, sesión, unidad de trabajo, recursos, objetos y publicación. Sustituir dependencias externas por dobles. Rechazar configuración cruzada antes de abrir sockets.
3. Probar con comando sintético sin valor comercial. Autenticar, validar, deduplicar, persistir y ejecutar consumidor por separado. Inyectar caída antes y después de confirmar, comparar filas y alarmas.
4. Ejecutar casos de aceptación en entorno aislado con reloj fijo y dos conexiones reales a PostgreSQL efímero. Guardar SQL revisado, resultados y huellas. Para revertir detener worker, restaurar copia de ensayo y revisión anterior, comprobar lectura y reproceso. No activar tráfico.
