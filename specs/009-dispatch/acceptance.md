# Criterios y pruebas · Liberación, salida y recepción

- AC009-01 · R009-01 [CONFIRMED] — Given autorización seguida de reverso previo a salida / When se confirma el despacho / Then queda bloqueado y se abre revisión.
- AC009-02 · R009-02 [CONFIRMED] — Given pedido íntegramente pagado y listo con flete en destino / When dos operadores confirman simultáneamente / Then solo una salida queda registrada y el flete no altera el saldo.
- AC009-03 · R009-03 [CONFIRMED] — Given un envío en tránsito / When falla la entrega / Then se registra incidencia y no consta entregado.

Competir salida contra reverso y otra salida en transacciones reales de prueba. Recorrer los mismos rechazos desde panel, API, automatización y exportación.

- A009-04 · R009-04 — Given Una clienta solicita retiro presencial o destino extranjero, When Se cotiza entrega, Then Se rechaza la modalidad o destino sin crear despacho. Previsto.

- A009-05 · R009-05 — Given Una prenda propia llega desde otra ciudad, When Se coordina devolución, Then Se registran dos trayectos independientes pagados por la clienta. Previsto.

- A009-06 · R009-05 — Given una prenda propia con recepción y devolución, When se registran ambos trayectos, Then cada uno conserva dirección, pagador clienta, costo y moneda, guía y estado independientes. Previsto.
- A009-07 · R009-05 — Given un trayecto ajeno o costo pendiente, When se consulta sin permiso o se calcula costo, Then se deniega el acceso o se conserva pendiente sin asumir costo cero. Previsto.
