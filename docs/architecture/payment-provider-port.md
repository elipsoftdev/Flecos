# Puerto bancario · diseño propuesto

El dominio de caja recibe evidencia de ingreso mediante un contrato independiente del banco. El adaptador no mueve fondos. Conciliación manual es el mecanismo inicial y la alternativa ante indisponibilidad. Ningún banco está seleccionado.

|Operación lógica|Entrada|Resultado|
|---|---|---|
|Consultar movimiento|Cuenta receptora interna, intervalo y referencia protegida|Movimientos autorizados con ID estable, importe, moneda, fecha y estado, o indisponibilidad|
|Registrar revisión manual|Pedido, evidencia mínima, operador y resultado|Intento auditable y aplicación única si se verifica|
|Normalizar reverso|Origen, ID estable, cuantía y fecha|Contramovimiento ligado al ingreso o revisión humana|

La interfaz es una propuesta lógica. En 01 solo se habilita caja manual. En 05 comparar en sombra contra caja con convenio y permisos verificados. Probar cambio de adaptador sin alterar históricos, duplicados, caída y reversos. La cuenta receptora a nombre de Carlos Prosperi no identifica al titular legal. Nunca guardar credenciales bancarias en el dominio, registros o exportaciones.
