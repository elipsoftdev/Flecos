function pedido(total=5000){
 if(!Number.isSafeInteger(total)||total<=0)throw Error('Importe inválido')
 return {total,pagado:0,pendiente:null,etapa:'Anticipo',foto:false,avisos:[],usadas:[],pausa:false}
}
function saldo(p){return p.total-p.pagado}
function habilitado(p){return p.etapa==='Lista' && p.foto && !p.pendiente && saldo(p)===0 && !p.pausa}
function aplicar(p,accion,d={}){
 const exigir=(ok)=>{if(!ok)throw Error('Operación bloqueada')}
 const informar=texto=>p.avisos.unshift(texto)
 const monto=n=>'$'+(n/100).toFixed(2).replace('.',',')
 const cobrar=()=> 'Quedan '+monto(saldo(p))+'. Elige tu método y reporta la referencia en tu pedido. Si necesitas ayuda, escríbeme.'
 exigir(!['Entregada','Despachada'].includes(p.etapa))
 switch(accion){
 case 'reportar':{
  const ref=String(d.ref||'').trim().toUpperCase()
  exigir(!p.pendiente && ref && !p.usadas.includes(ref) && d.metodo && Number.isSafeInteger(d.monto) && d.monto>0 && d.monto<=saldo(p))
  p.pendiente={ref,monto:d.monto,metodo:d.metodo}
  informar('Recibimos tu reporte. Caja está verificando el ingreso. No vuelvas a pagar.')
  break}
 case 'aprobar':
  exigir(p.pendiente && d.verificado===true)
  p.pagado+=p.pendiente.monto;p.usadas.push(p.pendiente.ref);p.pendiente=null
  if(p.etapa==='Anticipo' && p.pagado>=Math.ceil(p.total/2))p.etapa='En confección'
  informar('Pago confirmado. '+(saldo(p)===0?'Tu pedido está pagado completo.':p.etapa==='Lista'?cobrar():p.etapa==='Anticipo'?'Faltan '+monto(Math.ceil(p.total/2)-p.pagado)+' para iniciar.':'Tu prenda está en confección.'))
  break
 case 'rechazar':
  exigir(p.pendiente);p.pendiente=null;p.pausa=true
  informar('No pudimos identificar el ingreso. Revisemos la referencia antes de hacer otro pago.')
  break
 case 'resolver':exigir(p.pausa);p.pausa=false;break
 case 'terminar':
  exigir(p.etapa==='En confección' && d.foto && d.numero==='FL-000125')
  p.foto=true;p.etapa='Lista'
  informar('📷 ¡Tu jean ya está listo! Te comparto la foto. '+(saldo(p)===0?'El pago está completo. Coordinemos la entrega.':p.pendiente||p.pausa?'Estamos revisando tu pago.':cobrar()))
  break
 case 'recordar':
  exigir(p.etapa==='Lista' && saldo(p)>0 && !p.pendiente && !p.pausa)
  informar('Tu pedido está listo para el despacho. '+cobrar());break
 case 'despachar':exigir(habilitado(p));p.etapa='Despachada';informar('Tu pedido salió del taller.');break
 default:throw Error('Acción desconocida')
 }
}
if(typeof module!=='undefined')module.exports={pedido,saldo,habilitado,aplicar}
