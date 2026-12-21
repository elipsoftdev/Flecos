<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FLECOS · Simulador de pedidos</title>
<style>
*{box-sizing:border-box}body{max-width:970px;margin:auto;padding:22px;background:#faf5ec;color:#591729;font:16px/1.45 system-ui}header{text-align:center;margin:12px}h1,h2{font:normal 30px Georgia;margin:0 0 14px}h1{font-size:clamp(48px,9vw,80px)}main{display:grid;grid-template-columns:1fr 1fr;gap:18px}section,aside,article{padding:19px;border:1px solid #ddc6bc;border-radius:9px;margin-bottom:14px}aside{background:#f4e5e1}button,input,select{display:block;width:100%;padding:11px;border:1px solid #ac8a90;border-radius:5px;background:#fffcf8;color:inherit;font:inherit;margin:6px 0 12px}button{background:#63162f;color:white;cursor:pointer}button:disabled{background:#ded5cf;color:#665957;border-color:transparent;cursor:default}small{letter-spacing:.07em}article{background:white}summary{cursor:pointer;margin:12px 0}img{max-width:100%;max-height:230px}#aviso{color:#a33215}#estado{font-weight:bold} @media(max-width:675px){main{display:block}body{padding:13px}}
</style>
<header><small>SIMULADOR · FL-000125</small><h1>FLECOS</h1>Jean J2 · Talla 8 · Fleco rojo · $50</header>
<article id="estado" aria-live="polite"></article>
<main><div><section><h2>Clienta y caja</h2>
<label>Método<select id="metodo"><option>Pago Móvil</option><option>Binance</option><option>Zelle</option><option>Divisas en efectivo</option></select></label>
<label>Monto equivalente en USD<input id="monto" type="number" min="0.01" step=".01" value="25"></label>
<label>Referencia de prueba<input id="ref" value="PRUEBA-01"></label>
<button id="reportar">Reportar pago</button><p id="revision"></p>
<button id="aprobar">Caja · Verifiqué el ingreso y apruebo</button>
<button id="rechazar">Caja · Ingreso sin identificar</button>
<button id="resolver">Cerrar incidencia y reanudar</button></section>
<section><h2>Taller</h2><label>Número de pedido<input id="numero" value="FL-000125"></label>
<label>Foto de prueba de la prenda<input type="file" id="foto" accept="image/jpeg,image/png,image/webp" capture="environment"></label>
<img id="vista" alt="Foto del pedido" hidden>
<button id="terminar">Marcar listo y avisar con Cleo</button>
<button id="recordar">Simular siguiente recordatorio</button></section></div>
<div><aside><h2>Cleo · WhatsApp</h2><small>MENSAJES SIMULADOS · RECIENTES PRIMERO</small><div id="chat"></div></aside>
<section><h2>Despacho</h2><div id="bloqueo"></div><button id="despachar">Registrar salida simulada</button><div id="aviso" role="alert"></div></section>
<details><summary>Probador virtual · Vista previa</summary>Elige tu modelo y flecos → verifica tu correo y celular → sube tu foto → visualiza el diseño → agrégalo al carrito. Esta demostración del recorrido no procesa fotos personales.</details>
<button onclick="location.reload()">Reiniciar simulación</button></div></main>
<footer>Todo ocurre en este navegador. Usa datos ficticios y una foto de producto. No se realizan cobros ni envíos. Al recargar se borra la sesión.</footer>
<script>
/*MOTOR*/
const p=pedido(), el=id=>document.getElementById(id), usd=n=>'$'+(n/100).toFixed(2).replace('.',',')
function mostrar(){
 el('estado').textContent=p.etapa+' · Validado '+usd(p.pagado)+' · Saldo '+usd(saldo(p))
 el('revision').textContent=p.pendiente?'En revisión · '+p.pendiente.metodo+' · '+p.pendiente.ref+' · '+usd(p.pendiente.monto):'Sin reportes pendientes'
 el('reportar').disabled=!!p.pendiente||!saldo(p)
 el('aprobar').disabled=el('rechazar').disabled=!p.pendiente
 el('resolver').hidden=!p.pausa
 el('terminar').disabled=p.etapa!=='En confección'||!el('foto').files.length||el('numero').value!=='FL-000125'
 el('foto').disabled=el('numero').disabled=p.foto
 el('recordar').disabled=p.etapa!=='Lista'||!saldo(p)||!!p.pendiente||p.pausa
 el('despachar').disabled=!habilitado(p)
 el('bloqueo').textContent=p.etapa==='Despachada'?'Salida registrada':habilitado(p)?'Autorizado · pago completo y prenda lista':'Bloqueado · '+[!p.foto?'falta cierre con foto':'',saldo(p)?'saldo pendiente':'',p.pendiente?'revisión en curso':'',p.pausa?'incidencia abierta':''].filter(Boolean).join(' · ')
 el('chat').replaceChildren()
 for(const msg of p.avisos){const nodo=document.createElement('p');nodo.textContent='FL-000125 · '+msg;if(msg.startsWith('📷')){const copia=el('vista').cloneNode(false);copia.removeAttribute('id');nodo.append(copia)};el('chat').append(nodo)}
}
el('foto').onchange=()=>{const f=el('foto').files[0];el('vista').hidden=!f;if(f)el('vista').src=URL.createObjectURL(f);mostrar()}
el('numero').oninput=mostrar
for(const a of ['reportar','aprobar','rechazar','resolver','terminar','recordar','despachar']) el(a).onclick=()=>{
 try{aplicar(p,a,{monto:Math.round(Number(el('monto').value)*100),ref:el('ref').value,metodo:el('metodo').value,verificado:a==='aprobar',numero:el('numero').value,foto:el('foto').files.length})
 if(a==='aprobar'){el('ref').value='PRUEBA-0'+(p.usadas.length+1);el('monto').value=saldo(p)/100}
 el('aviso').textContent='';mostrar()
 }catch{el('aviso').textContent='Revisa el monto, la referencia y el número de pedido.';alert(el('aviso').textContent)}
}
mostrar()
</script></html>
