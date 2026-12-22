# Modelo lógico propuesto · Panel, permisos y auditoría

- Operador N:M rol mediante asignación con vigencia y autor. Unicidad de asignación activa por par. Sesión vinculada al operador, revocable.
- Configuración versionada por entidad y ámbito, vigencia y autor. Ajustes de inventario con recurso, motivo y cantidad. Unicidad de versión por recurso.
- Auditoría de solo anexado con actor, acción, resultado, objeto, instante y correlación. Índices por objeto e instante y por actor e instante. Vistas derivadas de pedido y libro. Agregar pagos antes de unir líneas para evitar multiplicación de deuda.
