function resumen(items,porcentaje){
 const total=items.reduce((s,p)=>s+p.precio,0)
 const revision=items.reduce((s,p)=>s+(p.propia?p.precio:0),0)
 const abono=(total-revision)*porcentaje/100
 return {total,revision,abono,saldo:total-revision-abono}
}
if(typeof module!=='undefined')module.exports=resumen
