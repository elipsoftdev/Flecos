# Contrato propuesto

POST /api/availability con sesión de visitante o ventas, X-CSRF-Token e Idempotency-Key según contrato central. Validar referencia, modalidad, talla cuando corresponda, fleco, cantidad entera positiva y fecha deseada. Responder viabilidad sin divulgar existencias precisas. Combinación inválida produce error de validación. Falta de capacidad es un resultado comercial. Fallo técnico queda diferenciado. La respuesta no concede derecho de compra ni descuenta unidades. Revalidar al cotizar.
