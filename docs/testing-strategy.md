# Estrategia de verificación · QA y DevOps
Ejecutar en cada rama aislada. Guardar versión, comandos, reloj, semilla sintética, esperado, observado y evidencia saneada enlazada por R en traceability.md. Ninguna prueba de aceptación futura figura como ejecutada.
 
|Nivel|Preparación y estímulo|Oráculo|
|---|---|---|
|Documental|Validar IDs, enlaces, JSON y referencias, comparar con 03|Cero referencias rotas y propuestas identificadas|
|Unidad|Tabla de tallas, 49 %, 50 %, 100 %, reverso, tasa vencida, cambio de día Caracas|Saldo solo por neto, ni flete ni reporte pagan producto|
|Contratos|Esquemas positivos y negativos por operación, cursores y versión obsoleta|Rechazo sin mutación y sin propiedades privadas|
|Integración|PostgreSQL desechable, dos conexiones sincronizadas antes del bloqueo, último recurso e ID bancario repetido entre pedidos|Una asignación, una aplicación, sin pérdidas ni bloqueo indefinido|
|Recuperación|Cortar entre escritura y evento, tras envío y antes del acuse, restaurar copia|Rollback íntegro, revisión de incertidumbre y sin duplicar|
|Panel|Cruzar roles y objetos, sesiones vencidas, token de traspaso usado|Denegaciones trazables, vista mínima|
|E2E móvil|Anuncio → configuración → carrito → WhatsApp asistido → caja, atrás, red caída, reintento|Misma selección, contacto, método e importe, un pedido, teclado y lector funcionales|
|Ciclos 02–03|Foto ajena, baja, reporte tardío, reverso entre autorización y salida, dos despachadores|Ningún aviso indebido ni salida con deuda incluso por exportación|
|Ciclos 04–06|Demo sin cámara, restauración, conciliación sombra y borrado tardío|Sin fotos personales en demo, sin aplicar fondos en sombra, eliminación verificable|

Bloquear integración ante fallo aplicable o evidencia ausente. Medir antigüedad de cola y revisión, fallos de archivo, conflictos, tiempo de conciliación y salidas con deuda (cero). Límites de rendimiento OPEN, medir primero sin inventar demanda.

## Comprobación complementaria del 20 dic
Se leyeron íntegramente Operacion-Flecos.html (libfile_eefc6a79594081918c0683fc5acf6e14) y Carrito-Flecos.html (libfile_bf0b12b7b94481919011ea472a350d70) de Library, fuera del árbol inicial. Ejecutado con Node 24.16.0 en copias temporales, tras revisar el script. Resultado Carrito OK y Operacion OK. Solo funciones puras, sin DOM, seguridad ni persistencia. No sustituye tests/ ni acredita identidad con demo/.
 
```js
const fs=require('node:fs'),assert=require('node:assert/strict');
for (const [name,end,tests] of [
['Carrito','const datos=',"assert.deepEqual(resumen([{precio:50},{precio:35,propia:true}],50),{total:85,revision:35,abono:25,saldo:25}); assert.equal(resumen([{precio:20}],100).saldo,0)"],
['Operacion','const p=pedido(),',`for(const monto of [2500,5000]){
const p=pedido(),run=(a,d)=>aplicar(p,a,d);
run('reportar',{monto,metodo:'test',ref:'a'});assert.equal(saldo(p),5000);
run('aprobar',{verificado:true});assert.throws(()=>run('despachar'));
run('terminar',{foto:true,numero:'FL-000125'});
if(monto===2500){assert.throws(()=>run('despachar'));run('reportar',{monto,metodo:'test',ref:'b'});assert.throws(()=>run('recordar'));run('aprobar',{verificado:true})}
run('despachar');assert.throws(()=>run('despachar'))}`]]){
const src=fs.readFileSync(name+'-Flecos.html','utf8').split('<script>')[1].split(end)[0];
new Function('assert',src+'\n'+tests)(assert); console.log(name,'OK')
}
```
