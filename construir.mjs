import {readFileSync,writeFileSync} from 'node:fs'
const leer=p=>readFileSync(p,'utf8')
writeFileSync('demo/index.html',leer('demo/plantilla.html').replace('/*REGLAS*/',()=>leer('demo/reglas.js')).replace('/*DATOS*/',()=>leer('catalogo/semilla.json')))
writeFileSync('demo/Operacion-Flecos.html',leer('demo/operacion.tpl').replace('/*MOTOR*/',()=>leer('demo/pedidos.js')))
