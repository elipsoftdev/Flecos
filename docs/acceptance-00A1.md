# Escenarios de reconciliación · previstos

Todos los escenarios requieren implementación y ejecución futura. Los IDs de requisitos enlazan la trazabilidad SDD.

|Caso|Requisito|Given|When|Then|
|---|---|---|---|---|
|A1-01|R013-06|Google autenticado sin WhatsApp verificado|Intenta activar cuenta|Queda pendiente hasta OTP WhatsApp|
|A1-02|R013-08|Apple entrega correo privado|Se registra y verifica WhatsApp|Se activa sin exigir correo público ni fusionar por correo|
|A1-03|R013-07|Registro correo y contraseña|Completa perfil y OTP WhatsApp|Cuenta activa; verificación de correo sigue según decisión pendiente|
|A1-04|R013-06|Registro WhatsApp OTP|Valida código y completa nombre, apellido y correo|Cuenta activa una vez; código usado se rechaza|
|A1-05|R013-08|Dos registros concurrentes con WhatsApp verificado igual|Ambos intentan activar|Una identidad activa, vinculación o revisión segura sin revelar datos|
|A1-06|R013-05|Carrito invitado con selección|Se registra o accede|Conserva selección y exige cuenta activa al formalizar|
|A1-07|R014-01|Visitante abre registro|Envía datos mínimos|No se solicita dirección ni cédula|
|A1-08|R014-02|Envío nacional con requisito de cédula verificado|Se prepara el trayecto|Se solicita para ese fin con acceso restringido|
|A1-09|R014-02|Transportista no exige cédula|Se prepara envío|No se solicita ni se acepta innecesariamente|
|A1-10|R007-06|Viernes hábil 09:59 y requisitos completos|Se calcula inicio|Cuenta desde viernes|
|A1-11|R007-06|Viernes hábil 10:00:01 y requisitos completos|Se calcula inicio|Cuenta desde el siguiente día hábil|
|A1-12|R007-06|Día feriado sin requisitos completos|Se intenta prometer inicio|No inicia hasta cumplir requisitos; usar siguiente día hábil aplicable|
|A1-13|R007-06|Día hábil exactamente 10:00 y requisitos completos|Se calcula inicio|Cuenta desde el mismo día|
|A1-14|R007-06|Pago verificado antes del corte y prenda propia aprobada después|Se calcula elegibilidad|Usar instante posterior y siguiente día hábil|
|A1-15|R009-05|Prenda propia de otra ciudad|FLECOS coordina recepción y devolución|Dos trayectos independientes a cargo de la clienta|
|A1-16|R009-04|Clienta solicita retiro presencial o envío internacional|Se cotiza entrega|Se rechaza modalidad o destino|
|A1-17|R005-08|Se cambia proveedor bancario habilitado|Se consulta el puerto de pagos|El dominio conserva el contrato y los movimientos históricos|
|A1-18|R005-08|Proveedor indisponible|Caja verifica ingreso por vía manual autorizada|Aplica una vez solo con evidencia; sin prueba queda en revisión|
|A1-19|R008-05|Consulta fuera de 08:00 a 17:00 hábil de atención|Se pide una persona|Se encola para el horario siguiente; la tienda continúa|
|A1-20|R007-06|Se solicita express|Se intenta cotizar|No se ofrece ni se promete en MVP|
