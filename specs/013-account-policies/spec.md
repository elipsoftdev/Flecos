# 013 · Cuenta y políticas · ciclo 01

## Alcance

Como clienta quiero acceder a mis pedidos y recuperar mi cuenta. Como compradora quiero conocer y aceptar las condiciones vigentes antes de confirmar. La exploración y el carrito admiten invitadas. El registro es obligatorio al formalizar según DEC-012. Se excluyen el probador privado y la verificación adicional de fotos del ciclo 06.

## Requisitos

- R013-01 [CONFIRMED] Ofrecer registro, acceso, cierre, recuperación, perfil, pedidos propios, pagos, saldo y reclamos. Fuente ACC-01 y docs/03-Plan.md. Cuenta activa obligatoria al formalizar y WhatsApp verificado por OTP para todos los métodos según DEC-012 a DEC-015.
- R013-02 [CONFIRMED] Publicar políticas aprobadas y accesibles sin sesión. Registrar versión, pedido, canal y aceptación afirmativa antes de confirmar. Separar marketing. Fuente LEG-01 y docs/04-Politicas.md.
- R013-03 [PROPOSED] Vincular pedidos invitados o de WhatsApp mediante prueba de control del contacto y del pedido, con vínculo auditable. Rechazar teléfono declarado o número de pedido aislado. Fuente ACC-01, Q06. No fusionar cuentas solo por correo, incluido Apple privado, según DEC-014.
- R013-04 [PROPOSED] Conservar carrito al cambiar de sesión, revocar sesiones al salir o recuperar acceso y limitar desafíos. Fuente ACC-01, Q01 y Q06. Mantener selección al autenticar y exigir OTP WhatsApp en registro según DEC-012 y DEC-014.

## Estados y límites

Cuenta pendiente → contacto verificado → activa. Recuperación solicitada → desafío consumido o vencido. El mecanismo y proveedor requieren decisión. Política borrador → aprobada → publicada → retirada. La versión aceptada queda inmutable. Nunca publicar campos pendientes. La identidad no permite aprobar pagos.

## Dependencias y decisiones

000, 003, 004, 005 y permisos 006. Resolver Q01, Q06 y Q09 para las partes correspondientes. DEC-012 exige cuenta al formalizar. Revisión legal y fiscal local antes de publicar.

## Verificación

Ver [aceptación](acceptance.md), [contrato](contracts/README.md), [datos](data-model.md), [plan](plan.md) y [tareas](tasks.md). Todos los casos son previstos.

- R013-05 [CONFIRMED] Registro obligatorio al formalizar pedido. Navegar, configurar y usar carrito sin cuenta. Conservar selección durante autenticación. DEC-012.

- R013-06 [CONFIRMED] Ofrecer WhatsApp OTP, Google, Apple y correo con contraseña. Todas las cuentas requieren WhatsApp verificado mediante OTP en registro. DEC-013 y DEC-014.

- R013-07 [CONFIRMED] Solicitar nombre, apellido, WhatsApp verificado y correo como datos mínimos. Verificar correo sigue abierto. DEC-015.

- R013-08 [CONFIRMED] Evitar cuentas duplicadas y vincular proveedores solo con prueba segura de control. Tratar correo privado de Apple sin fusionar por coincidencia. DEC-014.
