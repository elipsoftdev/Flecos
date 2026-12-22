# Aceptación prevista

- A014-01 · R014-01 — Given registro por Google, When solicita activar cuenta sin WhatsApp verificado, Then queda pendiente sin pedir cédula ni dirección.
- A014-02 · R014-02 — Given pedido nacional cuyo transportista exige cédula, When se prepara el envío, Then se solicita con finalidad y acceso restringido. Si no la exige, no se solicita.
- A014-03 · R014-03 — Given un evento de analítica, When contiene teléfono o cédula, Then se excluyen y se registra solo un identificador opaco sin datos personales.
- A014-04 · R014-03 — Given una solicitud de eliminación, When hay conservación obligatoria vigente, Then se restringe acceso y se elimina al vencer la obligación documentada.
