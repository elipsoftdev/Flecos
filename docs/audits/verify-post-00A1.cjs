
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const hash = p => crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex');
const j = JSON.parse(read('docs/architecture/openapi.json'));
const ids = new Set(), refs = [], errors = [], checks = [];
function check(name,fn){try{fn();checks.push('PASS '+name)}catch(e){errors.push(name+': '+e.message);checks.push('FAIL '+name)}}
function walk(x){if(!x||typeof x!=='object')return;if(x.$ref){refs.push(x.$ref);let v=j;for(const k of x.$ref.slice(2).split('/'))v=v?.[k];assert(v,'Referencia '+x.$ref)}for(const v of Object.values(x))walk(v)}
check('Referencias locales OpenAPI',()=>walk(j));
check('operationId únicos y parámetros de mutación',()=>{
 for(const [p,methods] of Object.entries(j.paths))for(const [m,o] of Object.entries(methods)){
  assert(o.operationId&&!ids.has(o.operationId),'operationId duplicado '+p);ids.add(o.operationId);
  if(['post','put','patch','delete'].includes(m)){
   const s=JSON.stringify(o.parameters||[]);assert(s.includes('/Key')&&s.includes('/Csrf'),'Key/Csrf '+p)
  }
 }
});
const rows=read('docs/traceability.md').split(/\r?\n/).filter(l=>/^\|R\d{3}-\d{2}\|/.test(l));
const requirements=new Set();
check('80 requisitos únicos, huellas y vínculos de tareas y aceptación',()=>{
 assert.equal(rows.length,80);
 for(const row of rows){
  const [,r,status,source,tasks,cases]=row.split('|');assert(!requirements.has(r),'ID repetido '+r);requirements.add(r);
  const m=source.match(/\]\(([^)]+)\).*?([a-f0-9]{12})$/);assert(m,'Fuente '+r);
  const spec=path.normalize(path.join('docs',m[1]));assert.equal(hash(spec).slice(0,12),m[2],'Huella '+r);
  const dir=path.dirname(spec);assert(read(spec).includes('- '+r+' ['),'Definición '+r);
  const taskText=read(path.join(dir,'tasks.md')),caseText=read(path.join(dir,'acceptance.md'));
  for(const t of tasks.match(/T\d{3}-\d{2}/g)||[]){assert(taskText.split(/\r?\n/).some(l=>l.includes(t)&&l.includes(r)),'Tarea '+t+' para '+r)}
  for(const c of cases.match(/A(?:C)?\d{3}-\d{2}/g)||[]){assert(caseText.includes(c),'Caso '+c)}
  assert(/T\d{3}-\d{2}/.test(tasks)&&/A(?:C)?\d{3}-\d{2}/.test(cases),'Vínculo vacío '+r);
 }
});
check('R013-03 vincula solo T013-02',()=>assert.equal(rows.find(r=>r.startsWith('|R013-03|')).split('|')[4],'T013-02'));
check('18 decisiones únicas',()=>{const d=[...read('docs/decisions/product-owner-decisions.md').matchAll(/^\|DEC-(\d{3})\|/gm)].map(m=>m[1]);assert.equal(new Set(d).size,18);for(let n=1;n<=18;n++)assert(d.includes(String(n).padStart(3,'0')))});
// Evaluación de la política declarada con identidades sintéticas. No ejecuta servidor.
const cases=[
 ['disponibilidad invitada','/api/availability','post','guest',true,200],
 ['disponibilidad clienta','/api/availability','post','customer',true,200],
 ['cotización propia','/api/quotes','post','customer',true,200],
 ['cotización ajena','/api/quotes','post','customer',false,404],
 ['reporte propio','/api/payments','post','customer',true,200],
 ['reporte ajeno','/api/payments','post','customer',false,404],
 ['listado propio','/api/payments','get','customer',true,200],
 ['lectura ajena','/api/payments/{id}','get','customer',false,404],
 ['confirmación clienta','/api/payments/{id}/confirm','post','customer',true,403],
 ['confirmación caja asignada','/api/payments/{id}/confirm','post','cashier',true,200],
 ['caja sin ámbito','/api/payments/{id}/confirm','post','cashier',false,404],
 ['alta reclamo propio','/api/claims','post','customer',true,200],
 ['alta reclamo ajeno','/api/claims','post','customer',false,404],
 ['detalle reclamo ajeno','/api/claims/{id}','get','customer',false,404],
 ['invitado sin reclamos','/api/claims','get','guest',true,403]
];
for(const [name,p,m,role,scope,expected] of cases)check('Contrato '+name,()=>{
 const o=j.paths[p][m],a=o['x-authorization'];assert(a,'Sin política');
 const result=!o['x-roles'].includes(role)?a.denyRole:!scope?a.denyForeign:200;assert.equal(result,expected)
});
check('Q16 permanece OPEN',()=>assert(/\|Q16 P1\|OPEN/.test(read('docs/open-questions.md'))));
const secretPatterns=[/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,/\bAKIA[0-9A-Z]{16}\b/,/\bgh[pousr]_[A-Za-z0-9]{30,}\b/,/\bsk-[A-Za-z0-9_-]{32,}\b/];
check('Patrones de secretos en archivos de texto',()=>{
 function scan(dir){for(const e of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){
  const f=path.join(dir,e.name);if(e.isDirectory())scan(f);else if(/\.(md|json|js|mjs|cjs|html|tpl)$/.test(f)){
   const s=read(f);assert(!secretPatterns.some(r=>r.test(s)),'Coincidencia en '+f)
  }
 }}for(const d of ['docs','specs','catalogo','demo','tests'])scan(d)
});
console.log(checks.join('\n'));console.log(JSON.stringify({checks:checks.length,failures:errors.length,requirements:rows.length,refs:refs.length,operations:ids.size,decisions:18,contractScenarios:cases.length,openapiSha256:hash('docs/architecture/openapi.json')}));
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}
