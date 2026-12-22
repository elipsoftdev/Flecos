# Criterios y pruebas · Taller y cierre con foto

- AC007-01 · R007-01 [CONFIRMED] — Given un pedido con 49 % verificado y otra captura / When se solicita ficha / Then queda en espera. Con 50 % confirmado y recursos libres procede una vez.
- AC007-02 · R007-02 [CONFIRMED] — Given una prenda propia inviable / When taller registra inspección / Then atención coordina devolución y no se corta la pieza.
- AC007-03 · R007-03 [CONFIRMED] — Given control aprobado sin foto / When taller confirma / Then se bloquea el cierre y se ofrece reintentar la carga.
- AC007-04 · R007-04 [CONFIRMED] — Given dos confirmaciones de la misma versión con foto válida / When ambas intentan cerrar / Then persisten un cierre y una orden de aviso, o ninguno ante fallo transaccional.

Probar umbral en unidades menores, concurrencia de cierre y fallo entre escrituras. Revisar vista previa y acceso cruzado con dos fichas de prueba.

- A007-05 · R007-05 — Given Un pedido elegible un viernes hábil antes del corte, When Se calcula inicio, Then Cuenta desde viernes y excluye fin de semana y feriados. Previsto.

- A007-06 · R007-06 — Given Un pedido cumple todos los requisitos exactamente a las 10:00, When Se calcula elegibilidad, Then Cuenta desde el mismo día hábil; después del corte inicia el siguiente hábil. Previsto.
