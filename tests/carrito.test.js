const test=require('node:test'),assert=require('node:assert/strict'),resumen=require('../demo/reglas.js')
const {productos:[j,t,a,b]}=require('../catalogo/semilla.json')
for(const [nombre,items,pago,valores] of [
 ['vacío',[],50,[0,0,0,0]],['conjunto',[j,t],50,[70,0,35,35]],['mixto',[j,t,b],50,[85,15,35,35]],['propias',[a,b],100,[50,50,0,0]],['completo',[j,t],100,[70,0,70,0]]]){
 test(nombre,()=>assert.deepEqual(Object.values(resumen(items,pago)),valores))
}
