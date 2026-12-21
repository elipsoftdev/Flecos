# Contrato propuesto

Consultar OpenAPI central para el límite HTTP. Registro, verificación, acceso, recuperación y cierre revocan o crean sesión según el resultado. Perfil, pedidos y reclamos requieren propiedad comprobada. El vínculo exige prueba independiente de contacto y pedido. Las respuestas públicas de recuperación son uniformes. Políticas públicas devuelven solo versiones aprobadas y vigentes. La confirmación de pedido referencia la versión aceptada, con evidencia de canal. Los métodos previstos están confirmados en DEC-013 y DEC-014. Los proveedores concretos y parámetros siguen abiertos.

El contrato propuesto inicia con /api/session/bootstrap y usa /api/identity/start, /check y /logout bajo ese prefijo. Las rutas de reclamos se proponen a continuación. El mecanismo de prueba de vínculo requiere definición antes de Ready. La aceptación de compra se expresa en /api/orders mediante termsVersion y accepted. La gestión de reclamos debe acordarse con atención.

## Reclamos · PROPOSED
POST /api/claims recibe orderId y description. GET /api/claims lista solo los de pedidos propios. GET /api/claims/{id} consulta detalle propio. El servidor deriva la identidad de sesión y comprueba titularidad del pedido en alta, listado y detalle. No aceptar un titular declarado como prueba. Aplicar Key y CSRF al alta, validar tamaño y filtrar antes de paginar.
Un recurso ajeno o inexistente responde 404 sin datos. Rol no permitido responde 403. Las respuestas idempotentes se reautorizan. Los estados son una proyección propuesta, sin operaciones de resolución por clienta. Q16 sigue OPEN para responsables, plazos, estados definitivos y gestión de atención. No habilitar producción con este contrato sin aprobación.
