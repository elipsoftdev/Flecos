const test=require("node:test");
const assert=require("node:assert/strict");
const {subtotal,deposit,transition}=require("../logic.js");
test("subtotal de prendas",()=>assert.equal(subtotal([{price:50},{price:20}]),70));
test("bolsa vacía",()=>assert.equal(subtotal([]),0));
test("anticipo y pago completo",()=>{
  assert.equal(deposit(70,"Anticipo 50%"),35);
  assert.equal(deposit(70,"Total 100%"),70);
});
test("flujo completo y orden de estados",()=>{
  let s="Abono reportado";
  for(const action of ["verify","work","ready","balance","ship","deliver"]){
    s=transition(s,action);
    assert.ok(s);
  }
  assert.equal(s,"Entregado");
});
test("despacho bloqueado sin saldo confirmado",()=>{
  assert.equal(transition("Listo","ship"),null);
  assert.equal(transition("Pendiente de revisión","work"),null);
  assert.equal(transition("Entregado","ship"),null);
});
