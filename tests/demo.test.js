const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm')
const script=require('node:fs').readFileSync('demo/index.html','utf8').split('<script>')[1].split('</script>')[0]
test('interacciones del carrito con DOM simulado',()=>{
 const campos={producto:{selectedIndex:0},base:{value:'J2'},color:{value:'Rojo'},talla:{value:'8'},pago:{value:'50'}}
 vm.runInNewContext(script,{document:{getElementById:id=>campos[id]??={}}})
 campos.agregar.onclick()
 assert.match(campos.lineas.innerHTML,/J2 · Talla 8 · Fleco Rojo/)
 campos.base.value='Negro';campos.color.value='Crema'
 for(const i of [1,3]){campos.producto.selectedIndex=i;campos.producto.onchange();campos.agregar.onclick()}
 assert.match(campos.cuenta.innerHTML,/85,00.*15,00.*35,00/)
 campos.pago.value='100';campos.pago.onchange()
 assert.match(campos.cuenta.innerHTML,/70,00/)
 campos.lineas.onclick({target:{matches:()=>true,dataset:{i:0}}})
 assert.match(campos.cuenta.innerHTML,/20,00/)
})
