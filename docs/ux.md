# FLECOS · recorrido móvil propuesto

Fondo crema, cabecera FLECOS centrada en serif borgoña. Maquetación editorial de una columna, controles con texto legible, acción principal accesible sin cubrir el contenido. En pantallas grandes, galería y selección pueden compartir fila. Las zonas de imagen son espacios para material real autorizado. No completar con imágenes generadas, medidas inferidas ni promesas de entrega.

## Mapa del ciclo 01

```mermaid
flowchart TD
  Anuncio --> Ficha
  Inicio --> Ficha
  Ficha --> Selección
  Selección --> Carrito
  Selección -->|Especial| Atención
  Carrito -->|Editar| Selección
  Carrito --> Cotización
  Cotización -->|Web| Pedido
  Cotización -->|Referencia temporal| Atención
  WhatsApp -->|Entrada directa| Atención
  Atención -->|Recuperar o completar| Ventas
  Ventas -->|Aceptar cotización vigente| Pedido
  Pedido --> Reporte
  Reporte --> Caja
  Caja -->|Decisión| Saldo
```

## Wireframes de baja fidelidad

Cada columna es una pantalla independiente. Leer verticalmente en orden de foco. Los corchetes identifican controles. El enlace a WhatsApp conserva la selección. La exploración admite invitadas y la cuenta está disponible desde el ciclo 01. El registro es obligatorio al formalizar el pedido.

| Inicio | Ficha | Carrito | Revisión |
|---|---|---|---|
| FLECOS | FLECOS | FLECOS | FLECOS |
| [Comprar] [Traer mi prenda] | [Volver] [Carrito] | [Volver] | [Editar] |
| Foto editorial autorizada | Frente · costado · detalle · [Video] | Grupo de venta y grupo de intervención | Contacto y WhatsApp de destino |
| Colección o campaña | Modelo y precio de referencia | Modelo · talla · color · cantidad | Ciudad · entrega · fecha deseada |
| Referencia · precio | [Guía] [Talla] [Tono] | [Editar] [Quitar] | Método disponible y permiso de avisos |
| [Ver prenda] | [Muestra con nombre] | Producto y flete por separado | Cotización · tasa · vigencia · condiciones |
| [WhatsApp] | Fecha solicitada y disponibilidad | [50 %] [Total] y saldo previsto | [Confirmar pedido] |
| | [Agregar] o [Consultar] | [Revisar] | [Continuar en WhatsApp] |

| Pedido | Ventas | Caja | Administración |
|---|---|---|---|
| Número y resumen | Bandeja por estado | Reportes por antigüedad | Catálogo y disponibilidad |
| Producto, flete, deuda | [Recuperar carrito] | Pedido · método · importe · moneda | [Editar tarifa o tasa] |
| Método y datos mínimos | Resumen y campos faltantes | Cotejo con ingreso real o recibo | Vigencia y vista previa |
| [Reportar ingreso] | [Cotizar] · confirmar destino | [Aplicar] [Rechazar] | [Guardar] |
| En revisión o saldo verificado | [Crear pedido] | Decisión registrada · saldo | Historial y permisos |

## Estados y recuperación

- Inicio y ficha muestran carga textual, colección vacía, retirada o fallo con reintento. No confundir falta de datos con agotamiento. En talla única mostrar guía solo con medidas reales.
- Selección anuncia estado por texto además de la muestra de color. Si no hay receta o fecha segura, derivar a ventas. Mantener selección al volver.
- Carrito vacío ofrece regreso. Ante versión desactualizada mostrar diferencias y pedir revisión. Una cotización vencida requiere recalcular. Sin tasa válida desactivar el cobro en bolívares y explicar por qué.
- Revisar destino y consentimiento por separado. El mensaje lleva una referencia opaca. Si caduca, regenerar desde la sesión autorizada. Si WhatsApp no abre, continuar en web. En ciclo 01 atiende una persona.
- Pedido y caja distinguen reporte, revisión, rechazo, parcial, pago completo y reverso. Un fallo ambiguo exige consultar resultado antes de repetir. Bloquear salida incluso con saldo cero mientras falte cierre de taller.
- Panel muestra solo acciones del rol. Ante sesión caducada, ocultar datos y solicitar nuevo acceso. Nunca colocar secretos bancarios en mensajes de error.

## Extensión por ciclos

Ciclo 02 · Taller busca número → ficha con contacto enmascarado → control → foto y vista previa → Listo → estado de aviso. Si falla la carga conservar pendiente. Cleo verifica preferencias y saldo antes de enviar.

Ciclo 03 · Despacho comprueba requisitos → libera → vuelve a comprobar → registra salida → confirma recepción o abre incidencia. Mostrar motivo del bloqueo sin opción de forzar.

Ciclo 04 · Ficha → demostración rotulada con ejemplos preparados → regreso al diseño. Sin subida de fotos. Ciclo 05 · caja compara coincidencias sin aplicar fondos automáticamente. Ciclo 06 · cuenta verificada y consentimiento antes de subir foto, consultar resultado o pedir borrado.

## Cuenta y políticas · ciclo 01

Acceso y registro → verificar contacto → perfil y pedidos → detalle, abonos y reclamos. Recuperación con respuesta uniforme y desafío de un uso. Vincular pedido invitado o de WhatsApp exige prueba de control del pedido y del contacto. Conservar carrito al entrar o salir. Mostrar términos y privacidad en pie y revisión. Solicitar aceptación afirmativa antes de confirmar, con marketing separado. Las pantallas y rutas de identidad propuestas requieren cerrar Q06 y Q09.

Ofrecer WhatsApp OTP, Google, Apple y correo con contraseña. Solicitar WhatsApp verificado por OTP en todo registro. Pedir nombre, apellido y correo. La dirección y la cédula se solicitan después, solo si el trayecto las necesita. La revisión muestra fecha de inicio según corte y costos separados de recepción y devolución. No ofrecer retiro ni express.

## Verificación propuesta

Recorrer con teclado, lector de pantalla, zoom y ancho móvil estrecho. Validar contraste, foco visible y restaurado al cerrar la guía, etiquetas persistentes, mensajes de error junto al campo y anuncio de cambios de saldo. Comprobar que no sea obligatorio deslizar, reproducir video ni distinguir colores. Vincular resultados a AC de 001–006.
