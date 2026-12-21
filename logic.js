(function(root,factory){
  const api=factory();
  if(typeof module==="object" && module.exports) module.exports=api;
  else root.FlecosLogic=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  const steps={
    verify:["Abono reportado","Pago verificado"],
    work:["Pago verificado","En taller"],
    ready:["En taller","Listo"],
    balance:["Listo","Saldo confirmado"],
    ship:["Saldo confirmado","Despachado"],
    deliver:["Despachado","Entregado"]
  };
  function subtotal(items){return items.reduce((sum,item)=>sum+item.price,0);}
  function deposit(total,portion){return portion==="Anticipo 50%"?total/2:total;}
  function transition(status,action){
    const step=steps[action];
    return step&&step[0]===status?step[1]:null;
  }
  return {subtotal,deposit,transition};
});
