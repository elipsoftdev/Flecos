# Escenarios de negocio T01 a T12

Fuente [001-comercio](../specs/001-comercio/spec.md). Todos son previstos. Los controles de ciclos posteriores se prueban al habilitar su alcance.

|ID|Given|When|Then|Casos relacionados|
|---|---|---|---|---|
|T01|Última base libre|Dos personas reportan pago|Sigue libre hasta verificar ingreso|AC004-05, AC004-06|
|T02|Jean USD 50 y recursos libres|Caja verifica USD 25|Una asignación, saldo USD 25, salida bloqueada|AC007-01, AC005-04|
|T03|Pedido parcialmente pagado|Caja verifica otros USD 25|Saldo cero y una sola asignación|AC005-04|
|T04|Pago completo sin foto o control|Se intenta salida|Se bloquea|AC007-03, AC009-02|
|T05|Una unidad y dos ingresos reales|Se concilian en paralelo|Una asignación y un caso humano con ambos ingresos conservados|AC004-06|
|T06|Dos cuentas|Una solicita pedido o foto ajenos|Acceso denegado sin datos|A013-01, AC012-03|
|T07|Compra con términos anteriores|Se publica otra versión|La compra conserva la aceptada|A013-02, A013-05|
|T08|Marketing rechazado|Se aceptan términos|La compra continúa sin suscripción|A013-02|
|T09|Ingreso aplicado|Se repite confirmación|Sin segundo ingreso ni asignación|AC005-03, AC005-08|
|T10|Carrito configurado|La clienta se registra y recupera acceso|Conserva selección y solo ve sus pedidos|A013-04, A013-06|
|T11|Jean USD 50|Caja verifica USD 20|Registra diferencia sin reservar ni coser|AC007-01|
|T12|Visitante sin cuenta|Abre políticas y revisión|Lee versiones vigentes sin sesión|A013-05|
