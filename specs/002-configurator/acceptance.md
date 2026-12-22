# Escenarios · configurator

Los escenarios de propuestas son condicionales a su aprobación.

## AC002-01 · R002-01

**Given** jean vendido **When** se envían 2 y 16 en consultas independientes válidas **Then** se admiten ambos extremos.

**Given** jean con talla 3 o top con talla 8 **When** se fuerza envío **Then** se rechaza sin crear línea.

## AC002-02 · R002-02

**Given** ocho colores activos **When** se navega con teclado y se elige oliva **Then** se anuncia oliva y solo esa opción queda seleccionada.

## AC002-03 · R002-03

**Given** base disponible sin minutos suficientes **When** se consulta dos veces **Then** se informa indisponibilidad y los saldos no cambian.

**Given** metros y tiempo suficientes con reposición confirmada a tiempo **When** se consulta la fecha **Then** se informa viabilidad sin promesa de reserva.

## AC002-04 · R002-04

**Given** evento con diseño especial **When** se solicita entrega **Then** se conserva fecha y se deriva sin imponer tarifa estándar ni garantizar plazo.

## AC002-05 · R002-05

**Given** franela propia pendiente **When** se intenta cobrar como top de tienda **Then** se impide y se solicita evaluación sin consumir top.
