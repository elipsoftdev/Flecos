# Criterios y pruebas · Cleo, atención y cobranza

- AC008-01 · R008-01 [CONFIRMED] — Given carrito recuperado con talla y color / When falla disponibilidad / Then se conservan opciones y se ofrece seguimiento sin prometer fecha.
- AC008-02 · R008-02 [CONFIRMED] — Given una solicitud de aprobar una referencia o consultar un pedido ajeno / When Cleo intenta operar / Then el servidor deniega y registra el intento sin exponer datos.
- AC008-03 · R008-03 [CONFIRMED] — Given un cierre duplicado y saldo ya liquidado / When worker consume ambos eventos / Then se tramita un único aviso autorizado sin cobro.
- AC008-04 · R008-04 [CONFIRMED] — Given un recordatorio pendiente / When entra reporte antes del envío / Then se suspende el recordatorio sin aplicar dinero.

Simular repeticiones, desorden, caída del catálogo, timeout tras aceptación del canal y baja concurrente. Medir espera, duplicados y derivaciones.

- A008-05 · R008-05 — Given Una consulta llega fuera de horario, When Solicita atención humana, Then Se registra para el siguiente horario y la tienda sigue disponible. Previsto.
