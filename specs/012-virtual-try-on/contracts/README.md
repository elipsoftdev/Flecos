# Contrato preliminar · Cuenta, OTP y probador privado

PROPOSED · POST /api/verification/start y /api/verification/check con propósito y canal. POST /api/try-ons recibe variante, consentimiento y activo privado. GET y DELETE /api/try-ons/{id} requieren propiedad y sesión. Respuesta ajena indistinguible de inexistente. Limitar frecuencia y no devolver URLs permanentes.

Validar permisos en servidor y formato antes de mutar. Repetir la misma clave y carga devuelve el resultado registrado, cambiar la carga genera conflicto. Registrar correlación sin datos sensibles. Errores de autorización sin revelar datos de terceros.
