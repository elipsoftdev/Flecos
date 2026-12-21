"use strict";
const $ = s => document.querySelector(s);
const modal = $("#modal"), content = $("#dialog-content");
const catalog = FLECOS_CATALOG;
const esc = value => String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n => "$" + Number(n).toFixed(2);
const options = (arr,selected) => arr.map(v=>'<option value="'+esc(v)+'" '+(String(v)===String(selected)?"selected":"")+'>'+esc(v)+'</option>').join("");
const field = (label,inner) => '<label class="field">'+label+inner+'</label>';
const button = (label,action,cls="primary",extra="") => '<button type="button" class="'+cls+'" data-action="'+action+'" '+extra+'>'+label+'</button>';
const title = (k,t) => '<p class="eyebrow">'+k+'</p><h2 id="dialog-title">'+t+'</h2>';
let cart=[], orders=[], account=false, filter="all", chosenColor="Negro", photoUrl=null, previousFocus=null;
let currentProduct=null, activeOrder=null, pendingCheckout=false;
function media(src,label,number){
  if(src) return '<img src="'+esc(src)+'" alt="'+esc(label)+'" loading="lazy">';
  return '<div class="media-placeholder"><span class="monogram" aria-hidden="true">F</span><div class="media-caption"><strong>'+esc(label)+'</strong><small>FOTO FLECOS<br>POR INCORPORAR</small></div></div>';
}
$("#hero-media").innerHTML=media(FLECOS_MEDIA.hero,"Colección FLECOS","01");
$("#custom-media").innerHTML=media(FLECOS_MEDIA.custom,"Detalle de personalización","02");
function renderProducts(){
  $("#products").innerHTML=catalog.products.filter(p=>filter==="all"||p.type===filter).map(p=>
    '<article><div class="product-media">'+media(FLECOS_MEDIA[p.id],p.name,p.id)+'</div><div class="product-info"><div class="product-title"><h3>'+p.name+'</h3><span class="price">$'+p.price+'</span></div><p>'+(p.type==="jean"?"Stretch · Tallas 2 a 16":"Talla única")+' · Referencia USD</p><button class="text-action" data-action="product" data-id="'+p.id+'">Configurar prenda ↗</button></div></article>').join("");
}
function swatches(){
  $("#swatches").innerHTML=catalog.colors.map(([name,color])=>'<button class="swatch" style="background:'+color+'" title="'+name+'" aria-label="'+name+'" aria-pressed="'+(name===chosenColor)+'" data-action="swatch" data-color="'+name+'"></button>').join("")+'<span class="tag">'+chosenColor+'</span>';
}
function show(html){
  if(!modal.open){previousFocus=document.activeElement;modal.showModal();}
  content.innerHTML=html;
  content.querySelector("h2")?.focus();
}
function close(){modal.close();}
modal.addEventListener("close",()=>{if(photoUrl){URL.revokeObjectURL(photoUrl);photoUrl=null;}previousFocus?.focus();});
function toast(msg){$("#toast").textContent=msg;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("#toast").textContent="",3000);}
function product(id){
  const p=catalog.products.find(x=>x.id===id);if(!p)return;
  currentProduct=p;
  show(title("CONFIGURAR",p.name)+'<p>Precio de referencia '+money(p.price)+' USD. Elige tus opciones.</p><form id="product-form">'+
  (p.type==="jean"?field("Talla",'<select name="size">'+options(catalog.sizes,8)+'</select>')+
  field("Largo",'<select name="length">'+options(["Estándar","Long"],"Estándar")+'</select>'):'<input type="hidden" name="size" value="Única"><input type="hidden" name="length" value="—">')+
  field("Color de fleco",'<select name="color">'+options(catalog.colors.map(c=>c[0]),chosenColor)+'</select>')+
  '<div class="dialog-actions"><button class="primary">Agregar a bolsa</button>'+button("Guía de medidas","guide","secondary")+'</div></form>');
}
function custom(){
  show(title("PERSONALIZACIÓN","Trae tu prenda")+'<p>Tarifas propuestas para la POC. El taller debe revisar la prenda y confirmar el presupuesto.</p><form id="custom-form">'+
  field("Prenda propia",'<select name="kind">'+options(["Jean propio","Franela propia"])+'</select>')+
  field("Color principal",'<select name="color">'+options(catalog.colors.map(c=>c[0]),chosenColor)+'</select>')+
  field("Filas por costura",'<select name="rows">'+options(["Una","Dos"])+'</select>')+
  field("Segundo color",'<select name="second">'+options(["Sin combinar",...catalog.colors.map(c=>c[0])])+'</select>')+
  field("Ubicación o idea",'<textarea name="notes" maxlength="200" placeholder="Ej. costura lateral"></textarea>')+
  '<div class="notice">La recepción y devolución se cotizan por separado. Diseños especiales requieren revisión.</div><button class="primary">Agregar a bolsa</button></form>');
}
function add(item){cart.push(item);$("#count").textContent=cart.length;close();toast("Prenda agregada a la bolsa");}
function cartView(){
  const sum=FlecosLogic.subtotal(cart);
  show(title("TU SELECCIÓN","Bolsa")+(cart.length?cart.map((p,i)=>'<div class="item"><div><strong>'+esc(p.name)+'</strong><p>'+esc(p.detail)+'</p></div><div><strong>'+money(p.price)+'</strong> <button data-action="remove" data-index="'+i+'">Quitar</button></div></div>').join("")+
  '<div class="total"><span>Subtotal de referencia</span><span>'+money(sum)+'</span></div><p>Envíos y servicios especiales por confirmar.</p>'+button("Revisar pedido","checkout"):'<p>Tu bolsa está vacía.</p>'+button("Seguir explorando","close")));
}
function guide(){
  show(title("GUÍA DE TALLAS","Mide tu pantalón")+
  '<ol><li>Coloca un pantalón que te quede bien sobre una superficie plana.</li><li>Mide la cintura de extremo a extremo. Multiplica por dos para obtener el contorno.</li><li>Mide la cadera a la altura más ancha y el largo desde la cintura hasta el ruedo.</li><li>Compara con las medidas reales del modelo antes de elegir estándar o long.</li></ol>'+
  '<form id="measure-form"><div class="row">'+field("Cintura en plano (cm)",'<input required type="number" min="1" max="150" step=".1" name="waist">')+
  field("Cadera en plano (cm)",'<input required type="number" min="1" max="200" step=".1" name="hip">')+'</div>'+
  field("Largo total (cm)",'<input required type="number" min="1" max="200" step=".1" name="length">')+
  field("Medidas del modelo para comparar (opcional)",'<input type="text" name="reference" maxlength="100" placeholder="Anota las medidas publicadas por FLECOS">')+
  '<button class="primary">Ver comparación</button></form><div id="measure-result" aria-live="polite"></div>');
}
function tryOn(){
  if(photoUrl){URL.revokeObjectURL(photoUrl);photoUrl=null;}
  show(title("PROBADOR · POC","Visualiza los flecos")+
  '<p>Vista orientativa con una superposición ajustable. Tu foto permanece en este navegador y se descarta al cerrar.</p>'+
  field("Foto de referencia (opcional)",'<input id="try-file" type="file" accept="image/*">')+
  field("Color",'<select id="try-color">'+options(catalog.colors.map(c=>c[0]),chosenColor)+'</select>')+
  field("Posición vertical",'<input id="try-pos" type="range" min="10" max="85" value="58">')+
  '<div id="preview" class="preview"></div><p>La simulación es esquemática y no predice el ajuste real.</p>');
}
function accountView(){
  show(title("CUENTA DE PRUEBA","Mi cuenta")+(account?'<p>Sesión de demostración activa.</p>'+button("Cerrar sesión","logout","secondary"):
  '<p>Prueba el recorrido de registro. Usa datos ficticios. No se enviarán mensajes ni se crearán cuentas reales.</p><form id="account-form">'+
  field("Nombre de prueba",'<input required name="name" maxlength="40">')+
  field("Método previsto",'<select name="method">'+options(["WhatsApp OTP","Google","Apple","Correo y contraseña"])+'</select>')+
  field("WhatsApp de prueba",'<input required name="phone" type="tel" minlength="7" placeholder="Número ficticio">')+
  field("Correo de prueba",'<input required name="email" type="email" placeholder="demo@example.com">')+
  '<button class="primary">Continuar a verificación</button></form>'));
}
function otp(){
  show(title("VERIFICACIÓN SIMULADA","Código de prueba")+'<p>En la tienda real se enviará un código al WhatsApp registrado. Para esta demostración usa 123456.</p><form id="otp-form">'+
  field("Código",'<input name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required>')+
  '<button class="primary">Verificar</button></form><div id="otp-error" role="alert"></div>');
}
function checkout(){
  if(!cart.length){cartView();return;}
  if(!account){pendingCheckout=true;show(title("REVISIÓN","Formalizar pedido")+'<p>Tu bolsa se conserva. Completa el registro de prueba para continuar.</p>'+button("Registro de prueba","account")+button("Volver a bolsa","cart","secondary"));return;}
  const sum=FlecosLogic.subtotal(cart);
  show(title("REVISIÓN","Cotización de prueba")+'<p>Subtotal de referencia '+money(sum)+' USD. No hay tasa BCV activa ni cobros reales.</p><form id="checkout-form">'+
  field("Ciudad de entrega",'<input name="city" required maxlength="60" placeholder="Ciudad de prueba">')+
  field("Entrega",'<select name="delivery">'+options(["Delivery local","Zoom","MRW"])+'</select>')+
  field("Método previsto",'<select name="payment">'+options(["Pago móvil","Divisas","Zelle","Binance"])+'</select>')+
  field("Pago",'<select name="portion">'+options(["Anticipo 50%","Total 100%"])+'</select>')+
  '<div class="notice">Producción estimada de 1 a 2 días hábiles desde la elegibilidad. Transporte aparte. Sin reserva hasta verificar el pago.</div>'+
  '<label><input required type="checkbox"> Acepto las condiciones de demostración.</label><div class="dialog-actions"><button class="primary">Crear pedido de prueba</button></div></form>');
}
function track(){
  show(title("SEGUIMIENTO","Consultar pedido")+'<p>Consulta los pedidos creados durante esta sesión.</p>'+
  (orders.length?orders.map(o=>'<div class="item"><div><strong>'+o.id+'</strong><p>'+esc(o.status)+' · '+money(o.total)+'</p></div>'+button("Ver","order","secondary",'data-id="'+o.id+'"')+'</div>').join(""):'<p>Aún no hay pedidos de prueba.</p>'));
}
function orderView(id){
  const o=orders.find(x=>x.id===id);if(!o)return;activeOrder=o.id;
  show(title("PEDIDO DE PRUEBA",o.id)+'<span class="tag">'+esc(o.status)+'</span>'+
  o.items.map(p=>'<div class="item"><strong>'+esc(p.name)+'</strong><span>'+money(p.price)+'</span></div>').join("")+
  '<div class="total"><span>Subtotal</span><span>'+money(o.total)+'</span></div><p>Abono previsto '+money(o.deposit)+' · Saldo previsto '+money(o.total-o.deposit)+'</p>'+
  (o.status==="Pendiente de revisión"?button("Reportar abono de prueba","report"): "")+
  button("Registrar reclamo de prueba","claim","secondary")+
  (["Listo","Saldo confirmado","Despachado","Entregado"].includes(o.status)?'<div class="notice">Foto de taller pendiente de integración. Aviso de Cleo simulado.</div>':"")+
  (o.claim?'<p>Reclamo registrado en esta sesión.</p>':"")+
  '<div class="notice">Los estados son simulados y no representan movimientos bancarios.</div>');
}
function ops(){
  show(title("OPERACIÓN · POC","Panel de prueba")+'<p>Simula la revisión de caja, el taller y el despacho. Esta vista no tiene autenticación de producción.</p>'+
  (orders.length?orders.map(o=>'<div class="item"><div><strong>'+o.id+'</strong><p>'+esc(o.status)+'</p></div>'+
  ({"Abono reportado":button("Validar abono simulado","verify","secondary",'data-id="'+o.id+'"'),
  "Pago verificado":button("Iniciar taller","work","secondary",'data-id="'+o.id+'"'),
  "En taller":button("Registrar listo","ready","secondary",'data-id="'+o.id+'"'),
  "Listo":button("Confirmar saldo","balance","secondary",'data-id="'+o.id+'"'),
  "Saldo confirmado":button("Despachar","ship","secondary",'data-id="'+o.id+'"'),
  "Despachado":button("Confirmar entrega","deliver","secondary",'data-id="'+o.id+'"')}[o.status]||"")+'</div>').join(""):'<p>Crea un pedido para recorrer los estados.</p>'));
}
const answers={
  "Precios":"Los jeans tienen referencia de $50 y los crop tops de $20. Personalizar una prenda propia requiere confirmar la cotización.",
  "Envíos":"FLECOS coordina delivery local y envíos nacionales por Zoom o MRW. Los trayectos de prendas propias se calculan por separado.",
  "Tallas":"Puedes comparar cintura, cadera y largo de un pantalón que ya te quede bien. Abre la guía de medidas.",
  "Pedidos":"Configura tu prenda, agrégala a la bolsa y revisa la cotización. Los pedidos de esta POC son simulados.",
  "Personalización":"Puedes elegir color y una o dos filas por costura para tu prenda propia. El taller revisará su estado."
};
function cleo(){
  show(title("ASISTENTE DE PRUEBA","Cleo")+'<p>Consulta respuestas de ejemplo sobre FLECOS.</p><div class="chat-log" id="chat"><div class="bubble">¡Hola! ¿En qué te ayudo?</div></div>'+
  '<div class="dialog-actions">'+Object.keys(answers).map(k=>button(k,"answer","secondary",'data-value="'+k+'"')).join("")+'</div>');
}
function policies(){
  show(title("BORRADOR","Políticas de la tienda")+'<p>Estas condiciones son una propuesta para revisión antes del lanzamiento.</p>'+
  '<h3>Pedidos y pagos</h3><p>La producción comienza tras verificar el pago y la disponibilidad. Se prevé anticipo del 50% o pago total.</p>'+
  '<h3>Privacidad</h3><p>La tienda solicitará los datos mínimos necesarios para gestionar pedidos. En esta POC los datos de prueba se mantienen en memoria.</p>'+
  '<h3>Devoluciones y reclamos</h3><p>Las condiciones definitivas de devolución y los plazos están pendientes de aprobación. Se prevé un canal de reclamos con consulta por titularidad.</p>');
}
function accountAfter(){accountView();}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-action],[data-filter]");if(!b)return;
  if(b.dataset.filter){filter=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("selected",x===b));renderProducts();return;}
  const a=b.dataset.action, id=b.dataset.id;
  if(a==="close"){pendingCheckout=false;close();}
  else if(a==="product")product(id);
  else if(a==="custom")custom();
  else if(a==="cart")cartView();
  else if(a==="remove"){cart.splice(Number(b.dataset.index),1);$("#count").textContent=cart.length;cartView();}
  else if(a==="guide")guide();
  else if(a==="try")tryOn();
  else if(a==="account")accountView();
  else if(a==="logout"){account=false;accountView();}
  else if(a==="checkout")checkout();
  else if(a==="track")track();
  else if(a==="order")orderView(id);
  else if(a==="ops")ops();
  else if(a==="cleo")cleo();
  else if(a==="policies")policies();
  else if(a==="swatch"){chosenColor=b.dataset.color;swatches();}
  else if(a==="answer"){const chat=$("#chat");const user=document.createElement("div"),reply=document.createElement("div");user.className="bubble user";user.textContent=b.dataset.value;reply.className="bubble";reply.textContent=answers[b.dataset.value];chat.append(user,reply);chat.scrollTop=chat.scrollHeight;}
  else if(a==="claim"){show(title("RECLAMO DE PRUEBA","Registrar reclamo")+'<form id="claim-form">'+field("Motivo",'<textarea required name="reason" maxlength="300"></textarea>')+'<button class="primary">Registrar</button></form>');}
  else if(a==="report"){const o=orders.find(x=>x.id===activeOrder);if(o&&o.status==="Pendiente de revisión"){o.status="Abono reportado";orderView(o.id);}}
  else if(["verify","work","ready","balance","ship","deliver"].includes(a)){
    const o=orders.find(x=>x.id===id);
    const next=o&&FlecosLogic.transition(o.status,a);
    if(next){o.status=next;ops();}
  }
});
document.addEventListener("submit",e=>{
  const form=e.target; if(!form.id)return;e.preventDefault();
  const d=Object.fromEntries(new FormData(form));
  if(form.id==="product-form"&&currentProduct){
    add({name:currentProduct.name,price:currentProduct.price,detail:"Talla "+d.size+" · "+d.length+" · "+d.color});
  } else if(form.id==="custom-form"){
    add({name:d.kind,price:d.kind==="Jean propio"?35:15,detail:d.color+" · "+d.rows+" filas"+(d.second!=="Sin combinar"?" · "+d.second:"")+" · Revisión requerida"});
  } else if(form.id==="measure-form"){
    $("#measure-result").innerHTML='<div class="notice">Tu referencia tiene cintura de '+(Number(d.waist)*2).toFixed(1)+' cm de contorno, cadera de '+(Number(d.hip)*2).toFixed(1)+' cm y largo de '+esc(d.length)+' cm. '+(d.reference?"Comparación anotada: "+esc(d.reference):"Consulta la ficha real del modelo para comparar.")+'</div>';
  } else if(form.id==="account-form"){otp();}
  else if(form.id==="otp-form"){
    if(d.code!=="123456"){$("#otp-error").textContent="Código incorrecto. Usa 123456 para la prueba.";return;}
    account=true;if(pendingCheckout){pendingCheckout=false;checkout();}else close();toast("Cuenta de prueba verificada");
  } else if(form.id==="claim-form"){const o=orders.find(x=>x.id===activeOrder);if(o){o.claim=true;orderView(o.id);}}
  else if(form.id==="checkout-form"){
    const total=FlecosLogic.subtotal(cart);
    const o={id:"FC-DEMO-"+String(orders.length+1).padStart(3,"0"),items:cart.map(p=>({...p})),total,deposit:FlecosLogic.deposit(total,d.portion),status:"Pendiente de revisión",delivery:d.delivery,payment:d.payment};
    orders.push(o);cart=[];$("#count").textContent=0;orderView(o.id);
  }
});
document.addEventListener("change",e=>{
  if(e.target.id==="try-file"){
    if(photoUrl){URL.revokeObjectURL(photoUrl);photoUrl=null;}
    const file=e.target.files[0];if(!file||!file.type.startsWith("image/"))return;
    photoUrl=URL.createObjectURL(file);
    const img=document.createElement("img");img.src=photoUrl;img.alt="Foto de referencia local";
    const overlay=document.createElement("span");overlay.className="overlay";
    $("#preview").replaceChildren(img,overlay);updateOverlay();
  }
  if(e.target.id==="try-color")updateOverlay();
});
function updateOverlay(){
  const overlay=$("#preview .overlay");if(!overlay)return;
  const c=catalog.colors.find(x=>x[0]===$("#try-color").value);
  overlay.style.borderColor=c[1];overlay.style.top=$("#try-pos").value+"%";
}
document.addEventListener("input",e=>{if(e.target.id==="try-pos")updateOverlay();});
renderProducts();swatches();
