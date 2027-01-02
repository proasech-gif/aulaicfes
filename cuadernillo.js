/* AulaICFES — Cuadernillo tipo ICFES: portada, instrucciones, preguntas a dos columnas,
   contexto compartido una sola vez ("Responda las preguntas N a M..."), vista previa antes de imprimir o publicar. */
window.CUAD=(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L='ABCDEFG';
function css(){
  if(document.getElementById('cuad-css'))return;
  const s=document.createElement('style');s.id='cuad-css';
  s.textContent=`
.cq{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:9.5pt;line-height:1.3;background:#fff}
.cq .cq-page{page-break-after:always;position:relative}
.cq .cq-page:last-child{page-break-after:auto}
.cq .cq-cover{min-height:255mm;display:flex;flex-direction:column;border:2px solid #000;padding:10mm 12mm;box-sizing:border-box}
.cq .cq-brand{display:flex;align-items:center;gap:10px;border-bottom:3px solid #000;padding-bottom:6px}
.cq .cq-brand img{height:18mm;width:auto}
.cq .cq-brand .t{flex:1;text-align:center;font-weight:bold;font-size:13pt;line-height:1.25}
.cq .cq-big{font-size:30pt;font-weight:900;text-align:center;margin:14mm 0 2mm;letter-spacing:1px}
.cq .cq-sub{font-size:14pt;text-align:center;font-weight:bold;margin-bottom:8mm}
.cq table.cq-id{width:100%;border-collapse:collapse;margin:4mm 0 6mm;font-size:10pt}
.cq table.cq-id td{border:1px solid #000;padding:5px 8px}
.cq table.cq-id td.k{background:#e5e5e5;font-weight:bold;width:32%;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cq .cq-ins{border:1.5px solid #000;padding:6mm;font-size:10pt}
.cq .cq-ins h4{margin:0 0 3mm;font-size:11pt;text-align:center;text-transform:uppercase}
.cq .cq-ins ol{margin:0;padding-left:6mm}.cq .cq-ins li{margin-bottom:2.2mm}
.cq .cq-foot{margin-top:auto;text-align:center;font-size:8.5pt;padding-top:6mm}
.cq .cq-run{display:flex;justify-content:space-between;border-bottom:1.5px solid #000;padding-bottom:2px;margin-bottom:4mm;font-size:8.5pt;font-weight:bold}
.cq .cq-cols{column-count:2;column-gap:9mm;column-rule:1px solid #999}
.cq .cq-q{break-inside:avoid;margin:0 0 4.5mm;display:flex;gap:2mm;orphans:3;widows:3}
.cq .cq-q>div{flex:1;min-width:0}
.cq .cq-keep{break-inside:avoid}
.cq .cq-keep .cq-q:last-child{margin-bottom:4.5mm}
.cq .cq-n{font-weight:bold;min-width:6mm}
.cq .cq-q .op{margin:1.2mm 0 0;display:flex;gap:2mm}.cq .cq-q .op b{min-width:4mm}
.cq .cq-q img{max-width:100%;height:auto;max-height:125mm;object-fit:contain;display:block}
.cq .cq-q.im{border:1px solid #bbb;padding:2mm;border-radius:1mm}
.cq .cq-ctx{box-sizing:border-box;max-width:calc(100% - 1mm);border:1.5px solid #000;padding:2.5mm 3mm;margin:0 0 3mm;break-inside:avoid;display:block}
.cq .cq-ctx.cq-wide{column-span:all}
.cq .cq-ctx.cq-split{break-inside:auto}
.cq .cq-ctx .h,.cq .cq-ctx .tt{break-after:avoid}
.cq .cq-ctx.cq-wide .tx{column-count:2;column-gap:8mm;column-rule:1px solid #ccc}
.cq .cq-ctx p.pp{margin:0 0 2mm;text-align:justify;white-space:pre-wrap}
.cq table.tb{border-collapse:collapse;width:100%;margin:1.5mm 0 2.5mm;font-size:8.5pt;break-inside:avoid}
.cq table.tb th,.cq table.tb td{border:1px solid #000;padding:1mm 2mm;text-align:center}
.cq table.tb th{background:#e5e5e5;font-weight:bold;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cq table.tb td:first-child,.cq table.tb th:first-child{text-align:left}
.cq table.tb caption{caption-side:top;text-align:left;font-weight:bold;padding-bottom:1mm}
.cq .cq-ctx .h{font-weight:bold;text-transform:uppercase;font-size:8.5pt;margin-bottom:1.5mm;border-bottom:1px solid #000;padding-bottom:1mm}
.cq .cq-ctx .tt{font-weight:bold;margin-bottom:1mm}
.cq .cq-ctx .tx{text-align:justify}
.cq .cq-notice .tx{white-space:pre-line}
.cq .cq-area{column-span:all;background:#111;color:#fff;font-weight:bold;text-transform:uppercase;letter-spacing:1px;text-align:center;padding:2mm;margin:2mm 0 4mm;break-after:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cq .cq-area:not(:first-child){break-before:page}
/* Inglés estilo ICFES: partes con ejemplo */
.cq .cq-parte{column-span:all;margin:3mm 0 3mm;break-inside:avoid;break-after:avoid}
.cq .cq-parte .pn{text-align:center;font-weight:bold;font-size:10.5pt;margin-bottom:1.5mm}
.cq .cq-parte .pi{font-weight:bold;text-transform:uppercase;font-size:8.5pt}
.cq .cq-parte .pm{font-size:8.5pt;margin:.5mm 0 1.5mm}
.cq .cq-parte .ej{border:1px solid #000;padding:2mm 3mm;font-size:9pt;white-space:pre-line}
.cq .cq-parte .ej .rs{margin-top:1.5mm;font-weight:bold}
.cq .cq-p1{column-span:all;display:grid;grid-template-columns:1fr 36%;gap:6mm;margin:0 0 3mm;break-inside:avoid}
.cq .cq-p1 .cq-ctx{margin:0;align-self:start}
.cq .cq-notice .tx{text-align:center;font-weight:bold;white-space:pre-line;text-transform:uppercase}
.cq .cq-q .bd{white-space:pre-line}
.cq .cq-blank{min-height:200mm;display:flex;align-items:center;justify-content:center;font-size:10pt;color:#444;border:1px dashed #888}
.cq-prev{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.72);display:flex;flex-direction:column}
.cq-prev .bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px;background:#fff;border-bottom:1px solid #cbd5e1}
.cq-prev .bar b{margin-right:auto;font-size:15px}
.cq-prev .bar button{padding:8px 14px;border-radius:10px;border:0;font-weight:700;cursor:pointer}
.cq-prev .body{flex:1;overflow:auto;padding:16px}
.cq-prev .paper{background:#fff;width:210mm;max-width:100%;margin:0 auto 14px;padding:12mm;box-shadow:0 4px 18px rgba(0,0,0,.35);box-sizing:border-box}
@media print{.cq .cq-page{page-break-after:always}}`;
  document.head.appendChild(s);
}
/* items: preguntas ordenadas (ya con grupo_key). Devuelve bloques con numeración continua. */
function prepararPreguntas(items){
  const out=[];let n=0,i=0,lastArea=null,lastParte=null;
  while(i<items.length){
    const q=items[i];
    if(q.area&&q.area!==lastArea){out.push({tipo:'area',titulo:q.area});lastArea=q.area}
    const mp=/^Parte (\d)/.exec(q.component||'');if(mp&&mp[1]!==lastParte){out.push({tipo:'parte',n:+mp[1],opts:(q.options||[]).length});lastParte=mp[1]}
    const key=q.grupo_key&&q.stimulus_content?q.grupo_key:null;
    if(key){
      let j=i;const grp=[];
      while(j<items.length&&items[j].grupo_key===key){grp.push(items[j]);j++}
      const desde=n+1;grp.forEach(g=>{n++;g._num=n});
      out.push({tipo:'grupo',desde,hasta:n,titulo:q.stimulus_title,texto:q.stimulus_content,preguntas:grp});
      i=j;
    }else{n++;q._num=n;out.push({tipo:'sola',desde:n,hasta:n,preguntas:[q]});i++}
  }
  // rango de preguntas de cada parte (para el encabezado estilo ICFES)
  for(let k=0;k<out.length;k++){if(out[k].tipo!=='parte')continue;let a=null,z=null;
    for(let m=k+1;m<out.length&&out[m].tipo!=='parte'&&out[m].tipo!=='area';m++){if(a==null)a=out[m].desde;z=out[m].hasta}
    out[k].desde=a;out[k].hasta=z}
  return{bloques:out,total:n};
}
const PARTES={
 1:{t:'DE ACUERDO CON EL SIGUIENTE EJEMPLO',m:'Lee las descripciones y escoge la palabra de la lista que corresponde a cada una. Cada palabra se usa una sola vez.',ej:'0. This person studies at school and has homework every day.\nA. nurse   B. farmer   C. pilot   D. librarian   E. mechanic   F. baker   G. teacher   H. student',rs:'Respuesta: 0. H (la H solo es del ejemplo)'},
 2:{t:'DE ACUERDO CON LOS SIGUIENTES AVISOS',m:'Lee cada aviso y escoge el lugar donde puedes verlo.',ej:'FREE WI-FI\nAsk for the password at the desk.\nWhere can you see this notice?\nA. In a hotel   B. In a swimming pool   C. On a mountain',rs:'Respuesta: 0. A'},
 3:{t:'COMPLETANDO LAS CONVERSACIONES',m:'Lee cada conversación y escoge la respuesta que la completa.',ej:'A: Hello, how are you?\nB: ______\nA. I am fine, thank you.   B. It is on Monday.   C. He is my brother.',rs:'Respuesta: 0. A'},
 4:{t:'DE ACUERDO CON EL SIGUIENTE TEXTO',m:'Lee el texto y escoge la palabra correcta para cada espacio.',ej:'My brother (0) ______ a doctor.\nA. is   B. are   C. am',rs:'Respuesta: 0. A'},
 5:{t:'DE ACUERDO CON EL SIGUIENTE ARTÍCULO',m:'Lee el artículo y responde las preguntas.'},
 6:{t:'DE ACUERDO CON EL SIGUIENTE TEXTO',m:'Lee el texto y responde las preguntas.'},
 7:{t:'DE ACUERDO CON EL SIGUIENTE TEXTO',m:'Lee el texto y escoge la palabra correcta para cada espacio.',ej:'Last week I (0) ______ to the park.\nA. go   B. went   C. goes   D. going',rs:'Respuesta: 0. B'}};
function parteHtml(b){
  const P=PARTES[b.n]||{t:'',m:''},ult=L[(b.opts||4)-1]||'D',a=b.desde,z=b.hasta;
  const rng=a===z?`la pregunta ${a}`:`las preguntas ${a} a ${z}`;
  return`<div class="cq-parte"><div class="pn">· Parte ${b.n} ·</div><div class="pi">Responde ${rng} ${e(P.t)}</div><div class="pm">En ${a===z?'la pregunta '+a:'las preguntas '+a+' - '+z}, marque la letra correcta A - ${ult} en su hoja de respuestas. ${e(P.m)}</div>${P.ej?`<div class="ej">Ejemplo\n${e(P.ej)}<div class="rs">${e(P.rs)}</div></div>`:''}</div>`;
}
const FG=(s,b)=>window.FIGH?window.FIGH(s,b):s;
/* Texto de contexto: las líneas "a | b | c" seguidas se dibujan como tabla; el resto, como párrafos. */
function fmt(t,img){
  const lines=String(t==null?'':t).split('\n'),out=[];let buf=[],tab=[];
  const flushP=()=>{if(buf.length){const x=buf.join('\n').trim();if(x)out.push('<p class="pp">'+FG(e(x),img)+'</p>');buf=[]}};
  const flushT=()=>{if(tab.length>=2){const w=Math.max(...tab.map(r=>r.length));
      out.push('<table class="tb">'+tab.map((r,i)=>{const c=r.concat(Array(w-r.length).fill(''));return'<tr>'+c.map(x=>i===0?'<th>'+e(x)+'</th>':'<td>'+e(x)+'</td>').join('')+'</tr>'}).join('')+'</table>')}
    else if(tab.length){buf.push(tab[0].join(' | '))}tab=[]};
  lines.forEach(l=>{if(/\S\s\|\s\S/.test(l)){flushP();tab.push(l.split('|').map(x=>x.trim()))}else{if(tab.length)flushT();if(l.trim()===''){flushP()}else buf.push(l)}});
  flushT();flushP();return out.join('')}
function qHtml(q,img){
  if(q.image_path)return`<div class="cq-q im"><span class="cq-n">${q._num}.</span><div><img src="${img}${encodeURI(q.image_path)}" alt=""></div></div>`;
  const ctx=(!q.__enGrupo&&q.stimulus_content)?`<div class="cq-ctx${q.component==='Parte 2'?' cq-notice':''}${String(q.stimulus_content).length>1600?' cq-wide':''}"><div class="tx">${q.component==='Parte 2'?FG(e(q.stimulus_content),img):fmt(q.stimulus_content,img)}</div></div>`:'';
  return`<div class="cq-q"><span class="cq-n">${q._num}.</span><div>${ctx}<div class="bd">${e(q.body)}</div>${q.component==='Parte 1'?'':(q.options||[]).map((o,k)=>`<div class="op"><b>${L[k]}.</b><span>${e(o)}</span></div>`).join('')}</div></div>`;
}
function bloqueHtml(b,img){
  if(b.tipo==='parte')return parteHtml(b);
  if(b.tipo==='area')return`<div class="cq-area">${e(b.titulo)}</div>`;
  if(b.tipo==='sola')return qHtml(b.preguntas[0],img);
  b.preguntas.forEach(p=>p.__enGrupo=true);
  const enc=b.desde===b.hasta?`Responda la pregunta ${b.desde}`:`Responda las preguntas ${b.desde} a ${b.hasta}`;
  if((b.preguntas[0].component||'')==='Parte 1'){b.preguntas.forEach(p=>p.__enGrupo=true);return`<div class="cq-p1"><div>${b.preguntas.map(p=>qHtml(p,img)).join('')}</div><div class="cq-ctx">${b.titulo?`<div class="tt">${e(b.titulo)}</div>`:''}<div class="tx">${e(b.texto)}</div></div></div>`}
  const ing=/^Parte \d/.test(b.preguntas[0].component||'');
  const largo=!ing&&String(b.texto||'').length>1600;
  const medio=!ing&&!largo&&String(b.texto||'').length>800&&!/\S\s\|\s\S/.test(String(b.texto||''));
  const ctx=`<div class="cq-ctx${largo?' cq-wide':''}${medio?' cq-split':''}">${medio?'<div class="cq-keep">':''}${ing?'':`<div class="h">${enc} de acuerdo con la siguiente información</div>`}${b.titulo?`<div class="tt">${e(b.titulo)}</div>`:''}${medio?(()=>{const f=fmt(b.texto,img),i=f.indexOf('</p>');return'<div class="tx">'+(i<0?f:f.slice(0,i+4))+'</div></div><div class="tx">'+(i<0?'':f.slice(i+4))+'</div>'})():`<div class="tx">${ing?FG(e(b.texto),img):fmt(b.texto,img)}</div>`}</div>`;
  const qs=b.preguntas.map(p=>qHtml(p,img));
  return (largo||medio)?ctx+`<div class="cq-keep">${qs[0]}</div>`+qs.slice(1).join(''):`<div class="cq-keep">${ctx}${qs[0]}</div>`+qs.slice(1).join('');
}
/* spec: {titulo, tipo('Prueba de periodo'|'Simulacro'|'Examen'), colegio, logo, asignatura, curso, fecha, estudiante, documento, codigo, version, minutos, preguntas:[...], img(base URL de imágenes)} */
function html(spec){
  css();
  const img=spec.img||(typeof IMG!=='undefined'?IMG:'');
  const P=prepararPreguntas(spec.preguntas.map(q=>({...q})));
  P.nOps=Math.max(...(spec.preguntas||[]).map(q=>(q.options||[]).length),0);
  const run=`<div class="cq-run"><span>${e(spec.colegio||'')}</span><span>${e(spec.asignatura||'')}${spec.version?' · Cuadernillo '+e(spec.version):''}</span></div>`;
  const filas=[['Prueba',spec.titulo],['Asignatura / área',spec.asignatura],['Curso',spec.curso],['Fecha',spec.fecha],['Estudiante',spec.estudiante],['Documento',spec.documento],['Código',spec.codigo]].filter(r=>r[1]!=null&&r[1]!=='');
  const cover=`<div class="cq-page"><div class="cq-cover">
    <div class="cq-brand">${spec.logo?`<img src="${e(spec.logo)}" alt="">`:'<span class="nologo">Subir membrete</span>'}<div class="t">${e(spec.colegio||'')}</div></div>
    <div class="cq-big">${e((spec.tipo||'Prueba').toUpperCase())}</div>
    <div class="cq-sub">${e(spec.asignatura||'')}</div>
    <table class="cq-id">${filas.map(r=>`<tr><td class="k">${e(r[0])}</td><td>${e(r[1])}</td></tr>`).join('')}</table>
    <div class="cq-ins"><h4>Instrucciones</h4><ol>
      <li>Este cuadernillo contiene <b>${P.total}</b> preguntas${spec.duracion?`. ${e(String(spec.duracion).replace(/\.+$/,''))}`:spec.minutos?` y tiene una duración de <b>${spec.minutos} minutos</b>`:''}.</li>
      <li>Cada pregunta tiene ${P.nOps===3?'tres':'cuatro'} opciones de respuesta (${P.nOps===3?'A, B, C':'A, B, C, D'}) y <b>solo una</b> es correcta.</li>
      <li>Lea con atención. Algunas preguntas comparten una misma información: está al comienzo del grupo ("Responda las preguntas … de acuerdo con la siguiente información").</li>
      <li>Marque sus respuestas <b>únicamente en la hoja de respuestas</b>, rellenando por completo un solo óvalo por pregunta, con lápiz o bolígrafo negro.</li>
      <li>No marque con X ni con chulo, no haga dos marcas y no doble ni arrugue la hoja.</li>
      <li>Puede usar este cuadernillo para hacer sus anotaciones, pero solo se califica la hoja de respuestas.</li>
      <li>No se permite el uso de celulares ni de material de consulta, salvo que su docente lo indique.</li>
    </ol></div>
    <div class="cq-foot">No abra este cuadernillo hasta que se lo indiquen.</div></div></div>`;
  const cuerpo=`<div class="cq-page">${run}<div class="cq-cols">${P.bloques.map(b=>bloqueHtml(b,img)).join('')}</div></div>`;
  const fin=`<div class="cq-page">${run}<div class="cq-blank">Espacio para anotaciones</div></div>`;
  return`<div class="cq">${cover}${cuerpo}${fin}</div>`;
}
function hojaRespuestas(spec){
  if(typeof HOJA==='undefined')throw new Error('Falta hoja.js');
  const P=prepararPreguntas(spec.preguntas.map(q=>({...q})));
  return HOJA.html(HOJA.layout(P.total,(spec.preguntas||[]).map(q=>(q.options||[]).length)),{titulo:(spec.titulo||'')+' · '+(spec.asignatura||''),colegio:spec.colegio,nombre:spec.estudiante,documento:spec.documento||'',curso:spec.curso,fecha:spec.fecha,version:spec.vIdx|0,codigo:spec.codigo,logo:spec.logo});
}
async function imprimir(spec,conHoja){
  css();
  if(conHoja&&typeof HOJA==='undefined')await loadScript('hoja.js?v=8');
  const h=html(spec)+(conHoja?'<div class="pg">'+hojaRespuestas(spec)+'</div>':'');
  if(typeof doPrint==='function')return doPrint(h);
  const w=window.open('','_blank');w.document.write(h);w.document.close();w.print();
}
/* Vista previa antes de imprimir o publicar. opciones: {onPublicar:fn, textoPublicar} */
async function vistaPrevia(spec,op){
  css();op=op||{};
  if(typeof HOJA==='undefined'){try{await loadScript('hoja.js?v=8')}catch(_){}}
  const d=document.createElement('div');d.className='cq-prev';d.id='cq-prev';
  const hoja=(()=>{try{return typeof HOJA!=='undefined'?hojaRespuestas(spec):''}catch(_){return''}})();
  d.innerHTML=`<div class="bar"><b>👁️ Vista previa · ${e(spec.titulo||'')}</b>
    <button style="background:#e2e8f0" onclick="CUAD.cerrar()">← Volver y editar</button>
    <button style="background:#4f46e5;color:#fff" onclick="CUAD._imp(false)">🖨️ Imprimir cuadernillo</button>
    ${hoja?`<button style="background:#0ea5e9;color:#fff" onclick="CUAD._imp(true)">🖨️ Cuadernillo + hoja de respuestas</button>`:''}
    ${op.onPublicar?`<button style="background:#059669;color:#fff" onclick="CUAD._pub()">${e(op.textoPublicar||'✅ Publicar')}</button>`:''}</div>
    <div class="body"><div class="paper">${html(spec)}</div>${hoja?`<div class="paper" style="padding:0;overflow:auto">${hoja}</div>`:''}</div>`;
  document.body.appendChild(d);
  CUAD._spec=spec;CUAD._op=op;
}
function cerrar(){const d=document.getElementById('cq-prev');if(d)d.remove()}
return{prepararPreguntas,html,hojaRespuestas,imprimir,vistaPrevia,cerrar,
  _imp(h){imprimir(CUAD._spec,h)},_pub(){const f=CUAD._op&&CUAD._op.onPublicar;cerrar();if(f)f()}};
})();
