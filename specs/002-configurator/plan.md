# Plan técnico · selección

1. T002-01 y T002-02 en paralelo tras contrato de 001. Resolver combinaciones por IDs publicados. Limpiar atributos incompatibles tras cambio de modelo y anunciarlo.
2. T002-03 después de validar unidades. Para cada recurso sumar cantidad × consumo según receta aprobada. Comparar con libre descontando compromisos una sola vez y considerando fecha de reposición. Si falta información, mantener pendiente. No escribir reservas.
3. T002-04 y T002-05 integran excepciones antes de pasar a 003. Descartar resultados de versiones previas de la selección.

## Estrategia de pruebas

Matriz parametrizada de ocho tallas, dos extremos fuera de rango, top único y ocho colores. Cubrir fecha de Caracas, metros y minutos justo suficientes y por debajo, base sin reposición, doble consulta y cambio rápido de color con respuestas en orden inverso. E2E con teclado y ampliación. Comparar saldos antes y después y conservar resultados por AC.
