# Aceptación prevista

- A013-01 · R013-01 — Given dos cuentas activas, When una consulta el pedido o reclamo ajeno, Then recibe respuesta sin datos y no se altera el pedido.
- A013-02 · R013-02 — Given términos publicados y marketing rechazado, When la clienta acepta términos, Then se guarda versión y canal y puede continuar sin publicidad.
- A013-03 · R013-03 — Given un número de pedido y un teléfono declarado, When otra cuenta intenta vincularlo sin prueba, Then se deniega sin revelar titular ni existencia.
- A013-04 · R013-04 — Given un carrito invitado y un desafío vencido, When se intenta recuperar acceso con él, Then se rechaza y el carrito conserva su selección sin exponer datos.
- A013-05 · R013-02 — Given una política retirada o borrador, When se confirma un pedido con esa versión, Then se solicita revisar la vigente y no se crea el pedido.
- A013-06 · R013-04 — Given una recuperación completada, When se reutiliza el desafío o una sesión revocada, Then se deniega el acceso.

- A013-07 · R013-05 — Given Un carrito invitado válido, When Se formaliza sin sesión de cliente, Then Se solicita registro o acceso y se conserva el carrito. Previsto.

- A013-08 · R013-06 — Given Una identidad Google sin WhatsApp verificado, When Intenta activar la cuenta, Then La cuenta permanece pendiente hasta verificar WhatsApp. Previsto.

- A013-09 · R013-07 — Given Una persona se registra con correo y contraseña, When Completa nombre, apellido y OTP WhatsApp, Then Se activa si cumple controles; no se exige cédula ni dirección. Previsto.

- A013-10 · R013-08 — Given Una cuenta existente recibe registro Apple con correo privado, When Se intenta vincular sin prueba de ambas identidades, Then No se fusiona ni se revela la cuenta existente. Previsto.

- A013-11 · R013-01 — Given una cuenta activa y pedido propio, When crea un reclamo y consulta su detalle, Then recibe el reclamo vinculado y el listado solo contiene sus reclamos. Previsto.
- A013-12 · R013-01 — Given dos cuentas distintas, When una crea sobre el pedido ajeno o consulta su reclamo, Then recibe 404 sin datos ni cambios. Previsto.
- A013-13 · R013-01 — Given un invitado o un cursor de otra cuenta, When intenta consultar reclamos, Then se deniega el rol o el cursor y no se revelan datos. Previsto.
