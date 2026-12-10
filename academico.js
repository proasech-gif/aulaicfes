/* AULA360 — Seguimiento académico
   Docente: alertas de riesgo, plan de mejoramiento con IA, comentarios de boletín con IA, rúbricas, comparativo.
   Rector/coordinador: alertas, comparativo, planes de mejora y boletín consolidado (solo lectura).
   Estudiante: mi plan de estudio (qué reforzar, pendientes, comentarios, ruta Saber 11). */
window.ACAD=(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fF=d=>d?new Date(d).toLocaleDateString('es-CO',{day:'2-digit',month:'short',year:'numeric'}):'';
const N1=v=>(Math.round(v*10)/10).toFixed(1).replace('.',',');
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const isDir=()=>M&&(M.role==='rector'||M.role==='coordinador');
const R=()=>render();
const inp='style="border:1px solid #d3dbe7;border-radius:10px;padding:9px 11px;width:100%;font-size:13px;background:#fff;font-family:inherit;color:#1e293b"';
const BV={'#7c3aed':'ia','#1e63e9':'pri','#16a34a':'ok','#0f766e':'sec','#475569':'neu','#64748b':'neu'};
const bt=(c,x='')=>`class="ac-btn ac-${BV[c]||'pri'}"${x?` style="${x}"`:''}`;
const chip=(t,c)=>`<span style="background:${c}1a;color:${c};border:1px solid ${c}55;border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:800;white-space:nowrap;display:inline-block">${e(t)}</span>`;
const RUB_BASE=[
 {nombre:'Taller escrito',criterios:[{nombre:'Procedimiento',max:3,desc:'Pasos ordenados y correctos; crédito parcial por pasos bien hechos'},{nombre:'Resultado',max:1.5,desc:'Respuesta final correcta y con unidades'},{nombre:'Claridad y orden',max:.5,desc:'Letra legible y trabajo ordenado'}]},
 {nombre:'Exposición oral',criterios:[{nombre:'Dominio del tema',max:2,desc:'Explica con seguridad y exactitud'},{nombre:'Organización',max:1,desc:'Inicio, desarrollo y cierre claros'},{nombre:'Expresión oral',max:1,desc:'Volumen, ritmo y vocabulario'},{nombre:'Material de apoyo',max:1,desc:'Apoyos visuales claros y pertinentes'}]},
 {nombre:'Informe de laboratorio',criterios:[{nombre:'Hipótesis y objetivo',max:1,desc:'Claros y coherentes con la práctica'},{nombre:'Procedimiento y datos',max:1.5,desc:'Registro completo y ordenado'},{nombre:'Análisis y conclusiones',max:1.5,desc:'Interpreta los datos y concluye con evidencia'},{nombre:'Presentación',max:1,desc:'Formato, ortografía y limpieza'}]},
 {nombre:'Ensayo o redacción',criterios:[{nombre:'Tesis y argumentos',max:2,desc:'Postura clara con argumentos sólidos'},{nombre:'Coherencia y cohesión',max:1.5,desc:'Ideas conectadas y párrafos bien construidos'},{nombre:'Ortografía y gramática',max:1,desc:'Uso correcto de la lengua'},{nombre:'Uso de fuentes',max:.5,desc:'Cita o menciona sus fuentes'}]}];
let Z={ed:{q:'',busy:false,h:null,resumen:'',base:''},ad:{estId:'',guard:[],texto:'',aj:[],nota:'',grado:'',asig:'',est:'',res:null,busy:false},chat:{msgs:[],q:'',busy:false},tab:'alertas',notas:[],asis:[],sin:[],rubs:[],planes:[],coms:[],ok:false,fa:'',fg:'',fp:'',busy:{},bol:{asig:'',per:1,txt:{}},plan:null,est:{planes:[],pend:[],coms:[],retro:[],saber:null,notas:[],ok:false}};

async function load(t){
  if(t==='miplan'){await loadEst();return}
  const q=await Promise.all([sb.rpc('acad_notas'),sb.rpc('acad_asistencia'),sb.rpc('acad_sin_entregar'),
    sb.from('rubricas').select('*').order('created_at',{ascending:false}),
    sb.from('planes_mejora').select('*').order('created_at',{ascending:false}).limit(300),
    sb.from('boletin_comentarios').select('*').order('updated_at',{ascending:false}).limit(1000)]);
  Z.notas=q[0].data||[];Z.asis=q[1].data||[];Z.sin=q[2].data||[];Z.rubs=q[3].data||[];Z.planes=q[4].data||[];Z.coms=q[5].data||[];Z.ok=true;
  if(!isDir())await adCargar();
  if(isDir()){const u=await sb.rpc('ia_uso_colegio',{p_dias:30});Z.uso=u.data||null}
  if(!isDir()&&!['alertas','plan','boletin','rubricas','comparativo','chat','adapt'].includes(Z.tab))Z.tab='alertas';
}

/* ---------- análisis ---------- */
function resumen(){ // por estudiante y asignatura
  const m={};
  Z.notas.forEach(x=>{const k=x.est_id+'|'+x.asignatura;const o=m[k]||(m[k]={est:x.est_id,nombre:x.est_nombre,grado:x.grado,grupo:x.grupo,asig:x.asignatura,n:[],faltas:0,ses:0,sin:[]});o.n.push({nota:+x.nota,fecha:x.fecha,titulo:x.titulo,tipo:x.tipo})});
  Z.asis.forEach(x=>{const k=x.est_id+'|'+x.asignatura;const o=m[k]||(m[k]={est:x.est_id,nombre:x.est_nombre,grado:x.grado,grupo:x.grupo,asig:x.asignatura,n:[],faltas:0,ses:0,sin:[]});o.faltas+=+x.faltas;o.ses+=+x.sesiones});
  Z.sin.forEach(x=>{const k=x.est_id+'|*';(m[k]||(m[k]={est:x.est_id,nombre:x.est_nombre,grado:x.grado,grupo:x.grupo,asig:'(varias)',n:[],faltas:0,ses:0,sin:[]})).sin.push(x.trabajo)});
  return Object.values(m).map(o=>{o.n.sort((a,b)=>new Date(a.fecha)-new Date(b.fecha));o.prom=avg(o.n.map(x=>x.nota));return o});
}
function alertas(){
  const out=[];
  resumen().forEach(o=>{
    const s=[];
    if(o.prom!=null&&o.prom<3)s.push({t:'Promedio bajo ('+N1(o.prom)+')',p:o.prom<2.5?2:1});
    if(o.n.length>=4){const m=Math.floor(o.n.length/2),a=avg(o.n.slice(0,m).map(x=>x.nota)),b=avg(o.n.slice(m).map(x=>x.nota));if(a-b>=0.8)s.push({t:'Notas en caída ('+N1(a)+' → '+N1(b)+')',p:1})}
    if(o.ses>=4&&o.faltas/o.ses>=0.2)s.push({t:'Inasistencia alta ('+o.faltas+' de '+o.ses+' clases)',p:o.faltas/o.ses>=0.35?2:1});
    if(o.sin.length)s.push({t:o.sin.length+' trabajo(s) sin entregar',p:o.sin.length>=3?2:1});
    if(!s.length)return;
    const pts=s.reduce((a,x)=>a+x.p,0);
    out.push({...o,senales:s,nivel:pts>=3||s.length>=3?3:pts>=2?2:1});
  });
  return out.sort((a,b)=>b.nivel-a.nivel||(a.prom??5)-(b.prom??5));
}
const NIV={3:['Alto','#dc2626'],2:['Medio','#ea580c'],1:['Bajo','#ca8a04']};
const optsUn=(arr,v,l)=>`<option value="">${l}</option>`+[...new Set(arr.filter(x=>x!=null&&x!==''))].sort().map(x=>`<option value="${e(x)}" ${String(v)===String(x)?'selected':''}>${e(x)}</option>`).join('');
const filtra=r=>r.filter(x=>(!Z.fa||x.asig===Z.fa)&&(!Z.fg||String(x.grado)===String(Z.fg)));
function barraFiltros(rs){
  return`<div class="ac-bar"><select onchange="ACAD.f('fa',this.value)" ${inp.replace('width:100%','min-width:180px')}>${optsUn(rs.map(x=>x.asig),Z.fa,'Todas las asignaturas')}</select><select onchange="ACAD.f('fg',this.value)" ${inp.replace('width:100%','min-width:140px')}>${optsUn(rs.map(x=>x.grado),Z.fg,'Todos los grados')}</select></div>`;
}

/* ---------- pantalla principal ---------- */
function tabsList(){
  const l=[['alertas','🚨 Alertas de riesgo']];
  if(!isDir())l.push(['plan','🛟 Plan de mejora'],['boletin','🧾 Comentarios de boletín'],['rubricas','📐 Rúbricas']);
  l.push(['comparativo','📊 Comparativo']);
  if(!isDir())l.push(['adapt','♿ Versión adaptada'],['chat','💬 Pregúntale a la IA']);
  if(isDir())l.push(['planes','🛟 Planes de mejora'],['boletin','🧾 Boletín']);
  return l;
}
function view(){
  const tabs=tabsList().map(x=>`<button onclick="ACAD.tab('${x[0]}')" class="ac-tab${Z.tab===x[0]?' on':''}">${x[1]}</button>`).join('');
  const sub=!Z.ok?'<p>⏳ Cargando…</p>':({alertas:vAlertas,plan:vPlan,boletin:vBoletin,rubricas:vRubricas,comparativo:vComparativo,planes:vPlanesDir,chat:vChat,adapt:vAdapt,uso:vUso}[Z.tab]||vAlertas)();
  return`<div class="aic-card ac" style="padding:20px"><h2 class="ac-h">🎯 Seguimiento académico</h2><p class="ac-p">Detecta a tiempo quién necesita apoyo, crea planes de mejora y comentarios con IA (tú revisas y apruebas), y compara resultados.</p><div class="ac-tabs">${tabs}</div><div class="ac-body">${sub}</div></div>`;
}


/* ---------- versión adaptada por estudiante (inclusión / PIAR) ---------- */
const AJ=[['lectura','Lectura más simple'],['pasos','Dividir en pasos'],['menos','Menos ejercicios'],['ejemplos','Con ejemplos resueltos'],['visual','Apoyos visuales'],['opciones','Opción múltiple / completar'],['pistas','Con pistas']];
function vAdapt(){
  const A=Z.ad,r=A.res;
  const ests=[...new Map(resumen().map(o=>[o.est,o.nombre])).entries()].sort((a,b)=>String(a[1]).localeCompare(String(b[1])));
  return`<p style="font-size:13px;color:#64748b;margin-bottom:10px">Pega un taller, guía o examen y la IA crea una versión adaptada para un estudiante que necesita ajustes razonables (Decreto 1421 / PIAR). <b>El objetivo de aprendizaje no cambia: cambia la forma de acceder a él.</b> Tú revisas y editas antes de imprimir.</p>
  <label style="font-size:13px;font-weight:700">Material original</label>
  <textarea oninput="ACAD.adSet('texto',this.value)" rows="8" placeholder="Pega aquí el texto del taller, guía o examen…" ${inp}>${e(A.texto)}</textarea>
  <div style="font-size:13px;font-weight:700;margin:10px 0 4px">¿Qué ajustes necesita?</div>
  <div style="display:flex;flex-wrap:wrap;gap:6px">${AJ.map(([k,l])=>`<label style="border:1px solid ${A.aj.includes(k)?'#7c3aed':'#d3dbe7'};background:${A.aj.includes(k)?'#f3e8ff':'#fff'};border-radius:999px;padding:5px 11px;font-size:12.5px;cursor:pointer"><input type="checkbox" ${A.aj.includes(k)?'checked':''} onchange="ACAD.adAj('${k}')" style="margin-right:5px">${l}</label>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:10px">
   <div><label style="font-size:12px;font-weight:700">Estudiante (solo para el encabezado)</label><select onchange="ACAD.adEst(this.value)" ${inp}><option value="">— Sin nombre —</option>${ests.map(([id,n])=>`<option value="${e(id)}" ${A.estId===id?'selected':''}>${e(n)}</option>`).join('')}</select></div>
   <div><label style="font-size:12px;font-weight:700">Grado</label><input value="${e(A.grado)}" oninput="ACAD.adSet('grado',this.value)" placeholder="Ej: 9" ${inp}></div>
   <div><label style="font-size:12px;font-weight:700">Asignatura</label><input value="${e(A.asig)}" oninput="ACAD.adSet('asig',this.value)" placeholder="Ej: Matemáticas" ${inp}></div></div>
  <label style="font-size:12px;font-weight:700;display:block;margin-top:10px">Otra necesidad (opcional, sin escribir nombres)</label>
  <input value="${e(A.nota)}" oninput="ACAD.adSet('nota',this.value)" placeholder="Ej: le cuesta mantener la atención en textos largos" ${inp}>
  <p style="font-size:11.5px;color:#64748b;margin:6px 0">🔒 La IA solo recibe el material y los ajustes. El nombre del estudiante no se envía.</p>
  <button onclick="ACAD.adGen()" ${A.busy?'disabled':''} ${bt('#7c3aed')}>${A.busy?'⏳ Adaptando…':'✨ Crear versión adaptada'}</button>
  ${r?`<div class="ac-sub" style="margin-top:18px"><b>${e(r.titulo||'Versión adaptada')}</b></div>
   <textarea id="acad-ad-res" rows="14" ${inp}>${e(r.adaptado)}</textarea>
   ${(r.cambios||[]).length?`<div style="font-size:13px;margin-top:8px"><b>Qué se cambió:</b><ul style="margin:4px 0 0 18px;list-style:disc">${r.cambios.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`:''}
   ${(r.apoyos_docente||[]).length?`<div style="font-size:13px;margin-top:8px"><b>Sugerencias para ti (no salen en la impresión):</b><ul style="margin:4px 0 0 18px;list-style:disc">${r.apoyos_docente.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`:''}
   ${vEdit()}
   <div class="ac-actions" style="margin-top:10px"><button onclick="ACAD.adImp()" ${bt('#16a34a')}>🖨️ Imprimir</button><button onclick="ACAD.adGuardar()" ${bt('#1e63e9')}>💾 Guardar para este estudiante</button></div>`:''}
  ${A.guard.length?`<div class="ac-sub" style="margin-top:20px"><b>Versiones guardadas</b> <small>(${A.guard.length})</small></div><div class="aic-table-wrap ac-tw"><table style="min-width:560px"><thead><tr><th>FECHA</th><th>ESTUDIANTE</th><th>MATERIAL</th><th></th></tr></thead><tbody>${A.guard.map(g=>`<tr><td>${fF(g.created_at)}</td><td>${e(g.estudiante_nombre||'—')}</td><td>${e(g.titulo)}${g.asignatura?' · '+e(g.asignatura):''}</td><td style="white-space:nowrap"><button onclick="ACAD.adVer('${g.id}')" ${bt('#475569')}>Abrir</button> <button onclick="ACAD.adImpG('${g.id}')" ${bt('#16a34a')}>🖨️</button> <button onclick="ACAD.adBorrar('${g.id}')" ${bt('#475569')}>🗑</button></td></tr>`).join('')}</tbody></table></div>`:''}`;
}
function adSet(k,v){Z.ad[k]=v}
function adAj(k){const a=Z.ad.aj,i=a.indexOf(k);i<0?a.push(k):a.splice(i,1);R()}
async function adGen(){
  const A=Z.ad;if((A.texto||'').trim().length<20){toast('⚠️','Falta el material','Pega el texto que quieres adaptar');return}
  if(!A.aj.length&&!(A.nota||'').trim()){toast('⚠️','Faltan ajustes','Elige al menos un ajuste');return}
  A.busy=true;R();
  let d=null;
  if(window.MODO&&MODO.sin())d={titulo:'Versión adaptada (prueba)',adaptado:A.texto,cambios:['(Modo de prueba) sin cambios reales'],apoyos_docente:[]};
  else d=await ia({modo:'x'},'adaptar-ia',{texto:A.texto,ajustes:A.aj,nota:A.nota,grado:A.grado,asignatura:A.asig});
  A.busy=false;if(d)A.res=d;R();
}
function adImp(){
  const A=Z.ad,t=(document.getElementById('acad-ad-res')||{}).value||(A.res&&A.res.adaptado)||'';
  if(A.res)A.res.adaptado=t;
  doPrint(`<div style="font-family:Arial;font-size:13pt;line-height:1.6"><h2>${e(A.res.titulo||'Versión adaptada')}</h2><p style="font-size:11pt">${A.est?'Estudiante: <b>'+e(A.est)+'</b> · ':''}${A.asig?e(A.asig)+' · ':''}${A.grado?'Grado '+e(A.grado)+' · ':''}${fF(new Date())}</p><div style="white-space:pre-wrap">${e(t)}</div></div>`,{tipo:'ADA',titulo:'Versión adaptada'+(A.est?' · '+A.est:''),sinCodigo:true});
}

/* ---------- rector: uso de la IA y tiempo ahorrado ---------- */
const USO_T={calificar:['Calificación / planes / boletín',12],adaptar:['Versiones adaptadas',25],'curso-chat':['Chat sobre los cursos',5],taller:['Talleres con IA',20],recursos:['Recursos con IA',20],guia:['Guías con IA',30]};
function vUso(){
  const u=Z.uso;
  if(!u||!u.total)return'<p style="font-size:14px;color:#64748b">Aún no hay uso de la IA en los últimos 30 días. Cuando los docentes usen la IA (planes de mejora, comentarios de boletín, versiones adaptadas, chat), aquí verás cuánto la usan y cuánto tiempo ahorran.</p>';
  const min=u.por_tipo.reduce((a,x)=>a+x.n*((USO_T[x.tipo]||[0,15])[1]),0),h=Math.round(min/6)/10;
  const mx=Math.max(...u.por_dia.map(x=>x.n),1);
  return`<p style="font-size:13px;color:#64748b;margin-bottom:10px">Últimos 30 días en tu colegio.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px">
   <div class="aic-card" style="padding:12px;text-align:center"><b style="font-size:24px">${u.total}</b><div style="font-size:12px;color:#64748b">usos de la IA</div></div>
   <div class="aic-card" style="padding:12px;text-align:center"><b style="font-size:24px">${u.docentes}</b><div style="font-size:12px;color:#64748b">docentes la usaron</div></div>
   <div class="aic-card" style="padding:12px;text-align:center"><b style="font-size:24px">~${h} h</b><div style="font-size:12px;color:#64748b">tiempo ahorrado (estimado)</div></div></div>
  <div style="display:flex;align-items:flex-end;gap:3px;height:70px;margin:14px 0 4px">${u.por_dia.map(x=>`<div title="${e(x.d)}: ${x.n}" style="flex:1;max-width:22px;background:#7c3aed;border-radius:3px 3px 0 0;height:${Math.max(6,Math.round(x.n/mx*70))}px"></div>`).join('')}</div>
  <div class="ac-sub"><b>Para qué la usan</b></div>
  <div class="aic-table-wrap ac-tw"><table><thead><tr><th>USO</th><th>VECES</th></tr></thead><tbody>${u.por_tipo.map(x=>`<tr><td>${e((USO_T[x.tipo]||[x.tipo])[0])}</td><td>${x.n}</td></tr>`).join('')}</tbody></table></div>
  <div class="ac-sub" style="margin-top:12px"><b>Por docente</b></div>
  <div class="aic-table-wrap ac-tw"><table><thead><tr><th>DOCENTE</th><th>VECES</th></tr></thead><tbody>${u.por_docente.map(x=>`<tr><td>${e(x.nombre)}</td><td>${x.n}</td></tr>`).join('')}</tbody></table></div>
  <p style="font-size:11.5px;color:#64748b;margin-top:8px">El tiempo ahorrado es una <b>estimación</b>: se calcula con minutos promedio por tipo de uso (por ejemplo, 25 min por versión adaptada). No es una medición exacta.</p>`;
}

function adEst(id){const A=Z.ad;A.estId=id;const o=resumen().find(x=>x.est===id);A.est=o?o.nombre:''}
async function adCargar(){const r=await sb.from('versiones_adaptadas').select('*').order('created_at',{ascending:false}).limit(100);Z.ad.guard=r.data||[]}
async function adGuardar(){
  const A=Z.ad;if(!A.res)return;
  const t=(document.getElementById('acad-ad-res')||{}).value||A.res.adaptado;A.res.adaptado=t;
  const r=await sb.from('versiones_adaptadas').insert({estudiante_id:A.estId||null,estudiante_nombre:A.est||null,titulo:A.res.titulo||'Versión adaptada',contenido:t,ajustes:A.aj,asignatura:A.asig||null,grado:A.grado||null});
  if(r.error){toast('⚠️','No se pudo guardar',r.error.message);return}
  toast('✅','Guardada','La versión quedó guardada'+(A.est?' para '+A.est:''));await adCargar();R();
}
function adVer(id){const g=Z.ad.guard.find(x=>x.id===id);if(!g)return;const A=Z.ad;A.res={titulo:g.titulo,adaptado:g.contenido,cambios:[],apoyos_docente:[]};A.est=g.estudiante_nombre||'';A.estId=g.estudiante_id||'';A.asig=g.asignatura||'';A.grado=g.grado||'';A.aj=g.ajustes||[];R();window.scrollTo({top:0,behavior:'smooth'})}
function adImpG(id){const g=Z.ad.guard.find(x=>x.id===id);if(!g)return;
  doPrint(`<div style="font-family:Arial;font-size:13pt;line-height:1.6"><h2>${e(g.titulo)}</h2><p style="font-size:11pt">${g.estudiante_nombre?'Estudiante: <b>'+e(g.estudiante_nombre)+'</b> · ':''}${g.asignatura?e(g.asignatura)+' · ':''}${g.grado?'Grado '+e(g.grado)+' · ':''}${fF(g.created_at)}</p><div style="white-space:pre-wrap">${e(g.contenido)}</div></div>`,{tipo:'ADA',titulo:'Versión adaptada'+(g.estudiante_nombre?' · '+g.estudiante_nombre:''),sinCodigo:true})}
async function adBorrar(id){if(!confirm('¿Borrar esta versión guardada?'))return;const r=await sb.from('versiones_adaptadas').delete().eq('id',id);if(r.error){toast('⚠️','No se pudo borrar',r.error.message);return}Z.ad.guard=Z.ad.guard.filter(x=>x.id!==id);R()}

/* ---------- editar con la IA: cambios con Aceptar / Rechazar ---------- */
function difLineas(a,b){ // LCS por líneas -> lista de bloques {t:'=',l:[..]} | {t:'x',del:[..],add:[..]}
  const n=a.length,m=b.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const out=[];let i=0,j=0,cur=null;
  const push=(t,x)=>{if(t==='='){if(cur){out.push(cur);cur=null}const l=out[out.length-1];if(l&&l.t==='=')l.l.push(x);else out.push({t:'=',l:[x]})}else{if(!cur)cur={t:'x',del:[],add:[],ok:null};(t==='-'?cur.del:cur.add).push(x)}};
  while(i<n&&j<m){if(a[i]===b[j]){push('=',a[i]);i++;j++}else if(L[i+1][j]>=L[i][j+1]){push('-',a[i]);i++}else{push('+',b[j]);j++}}
  while(i<n)push('-',a[i++]);while(j<m)push('+',b[j++]);
  if(cur)out.push(cur);return out;
}
function edTexto(){ // texto resultante: acepta=nuevo, rechaza/pendiente=original
  return Z.ed.h.map(b=>b.t==='='?b.l.join('\n'):(b.ok===true?b.add:b.del).join('\n')).filter((x,i)=>x!==''||true).join('\n');
}
function vEdit(){
  const E=Z.ed;
  let h=`<div style="margin-top:14px;padding:12px;border:1px dashed #c4b5fd;border-radius:12px;background:#faf5ff"><b style="font-size:13px">✏️ Pídele un cambio a la IA</b>
  <div style="display:flex;gap:8px;margin-top:6px"><input value="${e_(E.q)}" oninput="ACAD.edQ(this.value)" onkeydown="if(event.key==='Enter')ACAD.edPedir()" placeholder="Ej: hazlo más corto · agrega un ejemplo · usa un contexto de fútbol" ${inp}><button onclick="ACAD.edPedir()" ${E.busy?'disabled':''} ${bt('#7c3aed')}>${E.busy?'⏳':'Pedir cambio'}</button></div>`;
  if(E.h){
    const cambios=E.h.filter(b=>b.t==='x');
    h+=`<div style="font-size:12.5px;margin:10px 0 6px"><b>${cambios.length?cambios.length+' cambio(s) propuesto(s)':'La IA no cambió nada'}</b>${E.resumen?' · '+e_(E.resumen):''}</div>`;
    h+=E.h.map((b,i)=>b.t==='='?'':`<div style="border:1px solid #e2e8f0;border-radius:10px;background:#fff;margin-bottom:8px;overflow:hidden">${b.del.length?`<div style="background:#fee2e2;padding:6px 10px;font-size:12.5px;white-space:pre-wrap;${b.ok===true?'text-decoration:line-through;opacity:.6':''}">− ${e_(b.del.join('\n'))}</div>`:''}${b.add.length?`<div style="background:#dcfce7;padding:6px 10px;font-size:12.5px;white-space:pre-wrap;${b.ok===false?'text-decoration:line-through;opacity:.6':''}">+ ${e_(b.add.join('\n'))}</div>`:''}<div style="padding:5px 8px;display:flex;gap:6px;align-items:center"><button onclick="ACAD.edDec(${i},true)" ${bt('#16a34a')}>✔ Aceptar</button><button onclick="ACAD.edDec(${i},false)" ${bt('#475569')}>✖ Rechazar</button><small style="color:#64748b">${b.ok===true?'Aceptado':b.ok===false?'Rechazado':'Pendiente'}</small></div></div>`).join('');
    h+=`<div class="ac-actions"><button onclick="ACAD.edTodo(true)" ${bt('#16a34a')}>✔ Aceptar todos</button><button onclick="ACAD.edTodo(false)" ${bt('#475569')}>✖ Rechazar todos</button><button onclick="ACAD.edAplicar()" ${bt('#1e63e9')}>Aplicar al texto</button></div>`;
  }
  return h+'</div>';
}
function e_(x){return e(x)}
function edQ(v){Z.ed.q=v}
async function edPedir(){
  const E=Z.ed,A=Z.ad;if(E.busy)return;
  const q=(E.q||'').trim();if(!q){toast('⚠️','Escribe el cambio','Dile a la IA qué quieres cambiar');return}
  const base=(document.getElementById('acad-ad-res')||{}).value||A.res.adaptado;A.res.adaptado=base;
  E.busy=true;R();
  let d;
  if(window.MODO&&MODO.sin())d={texto:base+'\n(Cambio de prueba)',resumen:'Prueba'};
  else d=await ia({modo:'x'},'editar-ia',{texto:base,instruccion:q});
  E.busy=false;
  if(d&&d.texto!=null){E.base=base;E.resumen=d.resumen||'';E.h=difLineas(base.split('\n'),String(d.texto).split('\n'))}
  R();
}
function edDec(i,v){const b=Z.ed.h[i];b.ok=b.ok===v?null:v;R()}
function edTodo(v){Z.ed.h.forEach(b=>{if(b.t==='x')b.ok=v});R()}
function edAplicar(){
  const E=Z.ed;if(!E.h)return;
  Z.ad.res.adaptado=edTexto();E.h=null;E.q='';E.resumen='';R();toast('✅','Cambios aplicados','El texto quedó actualizado');
}

/* ---------- chat: pregúntale a la IA sobre tus cursos ---------- */
function chatCtx(){ // datos anónimos: E1, E2… (los nombres no salen de la plataforma)
  const cod={},inv={};let n=0;
  const rows=resumen().map(o=>{if(!cod[o.est]){cod[o.est]='E'+(++n);inv['E'+n]=o.nombre}
    return{e:cod[o.est],g:(o.grado||'')+(o.grupo?'-'+o.grupo:''),a:o.asig,prom:o.prom,faltas:o.faltas,ses:o.ses,sin:o.sin}});
  return{rows,inv};
}
function chatNombres(t,inv){return e(t).replace(/\bE(\d{1,4})\b/g,(m)=>inv[m]?'<b>'+e(inv[m])+'</b>':m).replace(/\n/g,'<br>')}
function vChat(){
  const C=Z.chat,{inv}=chatCtx();
  const sug=['¿Quiénes están en mayor riesgo de perder la materia?','¿Qué estudiantes tienen muchas faltas y notas bajas a la vez?','¿Quién tiene trabajos sin entregar?'];
  const hist=C.msgs.map(m=>m.r==='u'?`<div style="text-align:right;margin:8px 0"><span style="display:inline-block;background:#e0e7ff;border-radius:12px;padding:8px 12px;max-width:85%;text-align:left;font-size:13.5px">${e(m.t)}</span></div>`:`<div style="margin:8px 0"><span style="display:inline-block;background:#f1f5f9;border-radius:12px;padding:8px 12px;max-width:92%;font-size:13.5px;line-height:1.5">${chatNombres(m.t,inv)}</span></div>`).join('');
  return`<p style="font-size:13px;color:#64748b;margin-bottom:8px">Hazle preguntas a la IA sobre tus cursos. Ella ve las notas, faltas y trabajos pendientes, <b>sin los nombres</b> de los estudiantes (los nombres se ponen aquí, en tu pantalla).</p>
  ${!Z.notas.length&&!Z.asis.length&&!Z.sin.length?'<p style="font-size:13px;color:#b45309">Aún no hay notas ni asistencia registradas para consultar.</p>':''}
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${sug.map((x,i)=>`<button onclick="ACAD.chatSug(${i})" ${bt('#475569')}>${e(x)}</button>`).join('')}<button onclick="ACAD.chatSug(3)" ${bt('#7c3aed')}>⚡ Generar plan de acción</button></div>
  <div style="min-height:80px;max-height:420px;overflow:auto;border:1px solid #e2e8f0;border-radius:12px;padding:8px 12px;background:#fff">${hist||'<p style="color:#94a3b8;font-size:13px">Aquí aparecerá la conversación.</p>'}${C.busy?'<p style="font-size:13px;color:#64748b">⏳ Pensando…</p>':''}</div>
  <div style="display:flex;gap:8px;margin-top:10px"><input id="acad-chatq" value="${e(C.q)}" oninput="ACAD.chatQ(this.value)" onkeydown="if(event.key==='Enter')ACAD.chatEnviar()" placeholder="Escribe tu pregunta…" ${inp}><button onclick="ACAD.chatEnviar()" ${C.busy?'disabled':''} ${bt('#7c3aed')}>Enviar</button></div>
  ${C.msgs.length?`<button onclick="ACAD.chatLimpiar()" style="font-size:12px;color:#64748b;text-decoration:underline;margin-top:8px">Borrar conversación</button>`:''}`;
}
const CHAT_SUG=['¿Quiénes están en mayor riesgo de perder la materia? Ordénalos del más al menos urgente y di por qué.','¿Qué estudiantes tienen muchas faltas y notas bajas a la vez?','¿Quién tiene trabajos sin entregar? Dime cuáles.','Genera un plan de acción para esta semana con prioridades: a quién atender primero, qué reforzar y qué hablar con las familias.'];
function chatSug(i){Z.chat.q=CHAT_SUG[i];chatEnviar()}
function chatQ(v){Z.chat.q=v}
function chatLimpiar(){Z.chat={msgs:[],q:'',busy:false};R()}
async function chatEnviar(){
  const C=Z.chat,q=(C.q||'').trim();if(!q||C.busy)return;
  const {rows}=chatCtx();
  const hist=C.msgs.slice();C.msgs.push({r:'u',t:q});C.q='';C.busy=true;R();
  let d=null;
  if(window.MODO&&MODO.sin()){d={texto:'(Modo de prueba) Con los datos de tus cursos te diría aquí quién está en riesgo y qué hacer. Cuando la IA esté activa responderá de verdad.'}}
  else{const r=await sb.functions.invoke('curso-chat',{body:{pregunta:q,historial:hist.slice(-6),contexto:rows}});d=r.data;
    if(r.error&&!d){try{d=await r.error.context.json()}catch(_){}}}
  C.busy=false;
  if(!d||d.error||d.sin_clave){C.msgs.pop();C.q=q;toast('⚠️','No se pudo usar la IA',d&&d.sin_clave?'La IA aún no está activada en la plataforma.':(d&&d.error)||'Intenta de nuevo');R();return}
  C.msgs.push({r:'ia',t:d.texto});R();
  setTimeout(()=>{const x=document.getElementById('acad-chatq');if(x)x.focus()},30);
}

/* ---------- 1. alertas ---------- */
function vAlertas(){
  const all=alertas(),rs=filtra(all);
  if(!Z.notas.length&&!Z.asis.length&&!Z.sin.length)return'<p style="font-size:14px;color:#b45309">Aún no hay notas ni asistencia registradas. Cuando los estudiantes presenten exámenes, entreguen talleres y se tome asistencia, aquí aparecerán las alertas.</p>';
  if(!all.length)return'<p style="font-size:14px;color:#15803d;font-weight:700">✅ No hay estudiantes en riesgo con los datos actuales.</p>';
  const k=n=>rs.filter(x=>x.nivel===n).length;
  return`<div class="ac-kpis">${[3,2,1].map(n=>`<div class="ac-kpi" style="--kc:${NIV[n][1]}"><b>${k(n)}</b><span>Riesgo ${NIV[n][0].toLowerCase()}</span></div>`).join('')}</div>
  ${barraFiltros(all)}
  <div class="aic-table-wrap ac-tw"><table style="min-width:720px"><thead><tr><th>RIESGO</th><th>ESTUDIANTE</th><th>GRADO</th><th>ASIGNATURA</th><th>SEÑALES</th><th></th></tr></thead><tbody>${rs.map((x,i)=>`<tr><td>${chip(NIV[x.nivel][0],NIV[x.nivel][1])}</td><td>${e(x.nombre)}</td><td>${x.grado}° ${e(x.grupo||'')}</td><td>${e(x.asig)}</td><td style="font-size:12.5px">${x.senales.map(s=>'• '+e(s.t)).join('<br>')}</td><td>${!isDir()&&x.prom!=null&&x.prom<3?`<button onclick="ACAD.planPara('${x.est}','${e(x.asig).replace(/'/g,'&#39;')}')" ${bt('#7c3aed')}>🛟 Crear plan</button>`:''}${!isDir()&&x.asig!=='(varias)'?` <button onclick="ACAD.avisoFam('${x.est}','${e(x.asig).replace(/'/g,'&#39;')}')" ${bt('#16a34a')}>💬 Avisar a la familia</button>`:''}</td></tr>`).join('')}</tbody></table></div>
  <div class="ac-foot"><button onclick="ACAD.imprimirAlertas()" ${bt('#16a34a')}>🖨️ Imprimir lista</button></div>`;
}
function imprimirAlertas(){
  const rs=filtra(alertas());
  doPrint(`<div style="font-family:Arial;font-size:12pt"><h2>Alertas de riesgo académico</h2><p>${fF(new Date())}</p><table style="border-collapse:collapse;width:100%">${rs.map(x=>`<tr><td style="border:1px solid #000;padding:4px">${NIV[x.nivel][0]}</td><td style="border:1px solid #000;padding:4px">${e(x.nombre)}</td><td style="border:1px solid #000;padding:4px">${x.grado}° ${e(x.grupo||'')}</td><td style="border:1px solid #000;padding:4px">${e(x.asig)}</td><td style="border:1px solid #000;padding:4px">${x.senales.map(s=>e(s.t)).join('; ')}</td></tr>`).join('')}</table></div>`,{tipo:'ASI',titulo:'Alertas de riesgo académico',sinCodigo:true});
}

/* ---------- 2. plan de mejora ---------- */
/* Modelos de la plataforma (se usan en el entorno manual): plan de mejora y comentarios de boletín */
function modelo(b){
  const f1=n=>String(Math.round(n*10)/10).replace('.',',');
  if(b.modo==='plan'){
    const t=(b.temas&&b.temas.length)?b.temas:['los temas de menor desempeño'];
    return{titulo:'Plan de mejoramiento · '+b.asignatura,
      diagnostico:'El estudiante presenta un promedio de '+f1(b.promedio)+' en '+b.asignatura+(b.sesiones?' y registra '+b.faltas+' inasistencia(s) en '+b.sesiones+' sesiones':'')+'. Los temas con menor desempeño son: '+t.join('; ')+'.',
      metas:['Alcanzar una nota mínima de 3,0 en cada uno de los temas por reforzar.','Entregar completas y a tiempo las actividades del plan.','Asistir a las asesorías y clases de refuerzo programadas.'],
      ejercicios:t.slice(0,4).map(x=>({tema:x,enunciado:'Repasa «'+x+'»: (1) escribe con tus palabras los conceptos principales; (2) resuelve 5 ejercicios o preguntas del cuaderno o del libro sobre el tema; (3) crea un ejemplo propio y explícalo.',solucion:'Revisión del docente con base en los ejercicios y apuntes del estudiante.'})),
      recomendaciones:['Estudiar 30 minutos diarios, en un lugar sin distracciones.','Repasar primero los apuntes y luego resolver los ejercicios.','Preguntar al docente las dudas antes de la evaluación de recuperación.','Pedir apoyo a un compañero o a un familiar para repasar.'],
      cronograma:[{semana:'Semana 1',actividad:'Repaso de conceptos y apuntes de los temas por reforzar.'},{semana:'Semana 2',actividad:'Desarrollo de los ejercicios de refuerzo.'},{semana:'Semana 3',actividad:'Asesoría con el docente y corrección de dudas.'},{semana:'Semana 4',actividad:'Evaluación o actividad de recuperación.'}],
      criterio_recuperacion:'Se considera superado el plan al obtener 3,0 o más en la actividad de recuperación y entregar los ejercicios completos.'};
  }
  if(b.modo==='boletin')return{comentarios:(b.items||[]).map(x=>{
    const n=+x.nota,niv=n>=4.5?'Desempeño superior. Demuestra dominio de los temas del periodo y mantiene un excelente compromiso.':n>=4?'Desempeño alto. Cumple con las actividades y alcanza los logros esperados.':n>=3?'Desempeño básico. Alcanza los logros mínimos; puede mejorar con más constancia y repaso.':'Desempeño bajo. Aún no alcanza los logros del periodo y requiere plan de mejoramiento y acompañamiento.';
    let t=niv;if(x.fuerte)t+=' Fortaleza: '+x.fuerte+'.';if(x.debil)t+=' Por reforzar: '+x.debil+'.';
    if(x.sesiones>=4&&x.faltas/x.sesiones>=0.2)t+=' Se recomienda mejorar la asistencia a clase.';
    return{k:x.k,texto:t.slice(0,600)}})};
  return null;
}
async function ia(body,fn,fb){
  if(!fn&&window.MODO&&MODO.sin()){const m=modelo(body);if(m)return m}
  const r=await sb.functions.invoke(fn||'calificar-ia',{body:fb||body});let d=r.data;
  if(r.error&&!d){try{d=await r.error.context.json()}catch(_){}}
  if(!d||d.error||d.sin_clave){toast('⚠️','No se pudo usar la IA',d&&d.sin_clave?'La IA aún no está activada en la plataforma.':(d&&d.error)||(r.error&&r.error.message)||'Intenta de nuevo');return null}
  return d;
}
function planPara(est,asig){Z.tab='plan';Z.pick=est+'|'+asig;R();setTimeout(()=>{const x=document.getElementById('acad-pick');if(x)x.scrollIntoView({behavior:'smooth'})},50)}
function vPlan(){
  const cand=resumen().filter(x=>x.prom!=null&&x.prom<3).sort((a,b)=>a.prom-b.prom);
  const enviados=Z.planes.filter(p=>p.estado==='enviado').length;
  const yr=new Date().getFullYear(),sinPlan=cand.filter(x=>!Z.planes.some(p=>p.estudiante_id===x.est&&p.asignatura===x.asig&&p.anio===yr)),borr=Z.planes.filter(p=>p.estado!=='enviado').length;
  const lote=`<div class="ac-actions" style="margin:8px 0"><button onclick="ACAD.genTodos()" ${Z.busy.lote||!sinPlan.length?'disabled':''} ${bt('#7c3aed')}>${Z.busy.lote?'⏳ Creando planes… '+Z.busy.lote:'⚡ Crear planes para todos ('+sinPlan.length+')'}</button><button onclick="ACAD.enviarTodos()" ${!borr?'disabled':''} ${bt('#16a34a')}>📤 Enviar todos los borradores (${borr})</button></div><p class="ac-note">Crea de una vez un plan de refuerzo para cada estudiante con promedio bajo que aún no lo tiene. Quedan como borrador: tú los revisas y los envías.</p>`;
  return`${lote}<div id="acad-pick" class="ac-sub"><b>Estudiantes con promedio menor a 3,0</b> <small>(${cand.length})</small></div>
  ${cand.length?`<div class="aic-table-wrap ac-tw" style="margin-top:6px"><table style="min-width:640px"><thead><tr><th>ESTUDIANTE</th><th>GRADO</th><th>ASIGNATURA</th><th>PROMEDIO</th><th></th></tr></thead><tbody>${cand.map(x=>{const k=x.est+'|'+x.asig,ya=Z.planes.some(p=>p.estudiante_id===x.est&&p.asignatura===x.asig&&p.anio===new Date().getFullYear());return`<tr style="${Z.pick===k?'background:#eef2ff':''}"><td>${e(x.nombre)}</td><td>${x.grado}° ${e(x.grupo||'')}</td><td>${e(x.asig)}</td><td><b>${N1(x.prom)}</b></td><td><button ${Z.busy[k]?'disabled':''} onclick="ACAD.genPlan('${x.est}','${e(x.asig).replace(/'/g,'&#39;')}')" ${bt('#7c3aed')}>${Z.busy[k]?'⏳ Creando…':ya?'🤖 Crear otro':'🤖 Crear plan con IA'}</button></td></tr>`}).join('')}</tbody></table></div>`:'<p style="font-size:14px;color:#15803d;margin-top:8px">✅ Nadie tiene promedio menor a 3,0 con los datos actuales.</p>'}
  <div class="ac-sub" style="margin-top:22px"><b>Planes creados</b> <small>(${Z.planes.length} · ${enviados} enviados)</small></div>${listaPlanes(false)}`;
}
function listaPlanes(ro){
  if(!Z.planes.length)return'<p style="font-size:13.5px;color:#64748b;margin-top:6px">Todavía no hay planes.</p>';
  const nom=id=>(Z.notas.find(x=>x.est_id===id)||{}).est_nombre||'Estudiante';
  return`<div class="aic-table-wrap ac-tw" style="margin-top:6px"><table style="min-width:640px"><thead><tr><th>FECHA</th><th>ESTUDIANTE</th><th>ASIGNATURA</th><th>ESTADO</th><th></th></tr></thead><tbody>${Z.planes.map(p=>`<tr><td>${fF(p.created_at)}</td><td>${e(nom(p.estudiante_id))}</td><td>${e(p.asignatura)}</td><td>${p.estado==='enviado'?'📤 Enviado':'📝 Borrador'}</td><td class="ac-acts"><button onclick="ACAD.verPlan('${p.id}')" ${bt('#1e63e9')}>👁 Ver</button> <button onclick="ACAD.impPlan('${p.id}')" ${bt('#16a34a')}>🖨️</button>${ro?'':` ${p.estado==='borrador'?`<button onclick="ACAD.editPlan('${p.id}')" ${bt('#0f766e')}>✏️ Editar</button> <button onclick="ACAD.enviarPlan('${p.id}')" ${bt('#7c3aed')}>📤 Enviar</button> `:''}<button onclick="ACAD.borrarPlan('${p.id}')" ${bt('#64748b')}>🗑</button>`}</td></tr>`).join('')}</tbody></table></div>`;
}
function vPlanesDir(){return`<p style="font-size:13px;color:#64748b">Planes de mejora creados por los docentes de tu colegio (solo lectura).</p>${listaPlanes(true)}`}
async function genPlan(est,asig){
  const k=est+'|'+asig,o=resumen().find(x=>x.est===est&&x.asig===asig);if(!o)return;
  Z.busy[k]=true;R();
  try{
    const bajas=o.n.filter(x=>x.nota<3).sort((a,b)=>a.nota-b.nota).slice(0,6);
    const d=await ia({modo:'plan',asignatura:asig,grado:o.grado+'°',promedio:o.prom,notas:o.n.slice(-12).map(x=>({titulo:x.titulo,tipo:x.tipo,nota:x.nota})),temas:bajas.map(x=>x.titulo),faltas:o.faltas,sesiones:o.ses});
    if(!d)return;
    const row={estudiante_id:est,colegio_id:M.colegio_id||null,asignatura:asig,anio:new Date().getFullYear(),temas:bajas.map(x=>x.titulo),contenido:{titulo:d.titulo,diagnostico:d.diagnostico,metas:d.metas,ejercicios:d.ejercicios,recomendaciones:d.recomendaciones,cronograma:d.cronograma,criterio_recuperacion:d.criterio_recuperacion,promedio:+N1(o.prom).replace(',','.'),grado:o.grado}};
    const r=await sb.from('planes_mejora').insert(row).select().single();if(r.error)return err(r.error);
    Z.planes.unshift(r.data);toast('🛟','Plan creado como borrador','Revísalo, edítalo y envíalo al estudiante');verPlan(r.data.id);
  }finally{Z.busy[k]=false;R()}
}
async function genTodos(){
  if(Z.busy.lote)return;
  const yr=new Date().getFullYear(),cand=resumen().filter(x=>x.prom!=null&&x.prom<3&&x.asig!=='(varias)'&&!Z.planes.some(p=>p.estudiante_id===x.est&&p.asignatura===x.asig&&p.anio===yr));
  if(!cand.length)return;if(!confirm('Se crearán '+cand.length+' planes como borrador. ¿Continuar?'))return;
  let ok=0,mal=0;
  try{for(let i=0;i<cand.length;i++){
    Z.busy.lote=(i+1)+'/'+cand.length;R();
    const o=cand[i];
    try{
      const bajas=o.n.filter(x=>x.nota<3).sort((a,b)=>a.nota-b.nota).slice(0,6);
      const d=await ia({modo:'plan',asignatura:o.asig,grado:o.grado+'°',promedio:o.prom,notas:o.n.slice(-12).map(x=>({titulo:x.titulo,tipo:x.tipo,nota:x.nota})),temas:bajas.map(x=>x.titulo),faltas:o.faltas,sesiones:o.ses});
      if(!d){mal++;if(!(window.MODO&&MODO.sin()))break;continue}
      const row={estudiante_id:o.est,colegio_id:M.colegio_id||null,asignatura:o.asig,anio:yr,temas:bajas.map(x=>x.titulo),contenido:{titulo:d.titulo,diagnostico:d.diagnostico,metas:d.metas,ejercicios:d.ejercicios,recomendaciones:d.recomendaciones,cronograma:d.cronograma,criterio_recuperacion:d.criterio_recuperacion,promedio:+N1(o.prom).replace(',','.'),grado:o.grado}};
      const r=await sb.from('planes_mejora').insert(row).select().single();
      if(r.error){mal++;continue}
      Z.planes.unshift(r.data);ok++;
    }catch(_){mal++}
  }}finally{Z.busy.lote=false;R()}
  toast(mal?'⚠️':'🛟',ok+' plan(es) creados como borrador',mal?mal+' no se pudieron crear. Pulsa de nuevo para reintentar.':'Revísalos y envíalos');
}
async function enviarTodos(){
  const b=Z.planes.filter(p=>p.estado!=='enviado');if(!b.length)return;
  if(!confirm('¿Enviar '+b.length+' plan(es) a sus estudiantes?'))return;
  let ok=0;
  for(const p of b){
    const r=await sb.from('planes_mejora').update({estado:'enviado',enviado_at:new Date().toISOString()}).eq('id',p.id);if(r.error)continue;
    p.estado='enviado';ok++;
    try{await sb.rpc('mensaje_enviar',{p_para:p.estudiante_id,p_tipo:'nota',p_asunto:'Tu plan de mejoramiento de '+p.asignatura,p_texto:'Tu docente preparó un plan de mejoramiento para ti. Lo encuentras en «Mi plan de estudio».'})}catch(_){}
  }
  toast('📤',ok+' plan(es) enviados','Los estudiantes ya los pueden ver');R();
}
function avisoFam(est,asig){
  const x=alertas().find(y=>y.est===est&&y.asig===asig);if(!x)return;
  const t='Buen día. Le escribe '+(M.full_name||'el docente')+' de '+asig+'. Quiero contarle sobre '+x.nombre+' ('+x.grado+'° '+(x.grupo||'')+'): '+x.senales.map(s=>s.t.toLowerCase()).join('; ')+'. Estoy atento para apoyarle con actividades de refuerzo; le agradezco acompañarle en casa. Quedo atento a sus comentarios.';
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
}
const nomEst=id=>(Z.notas.find(x=>x.est_id===id)||{}).est_nombre||'Estudiante';
function planHtml(p,nombre){
  const c=p.contenido||{},L=a=>(a||[]).map(x=>`<li>${e(x)}</li>`).join('');
  return`<div style="font-family:Arial,sans-serif;font-size:12pt;text-align:justify"><h2 style="margin:0 0 4px;font-size:15pt">${e(c.titulo||'Plan de mejoramiento')}</h2><p style="margin:0 0 10px;color:#475569">${e(nombre)} · ${e(p.asignatura)}${c.grado?' · '+c.grado+'°':''} · ${fF(p.created_at)}</p>
  <h3 style="font-size:12.5pt;margin:10px 0 4px">Diagnóstico</h3><p>${e(c.diagnostico)}</p>
  <h3 style="font-size:12.5pt;margin:10px 0 4px">Metas</h3><ul>${L(c.metas)}</ul>
  <h3 style="font-size:12.5pt;margin:10px 0 4px">Ejercicios de refuerzo</h3>${(c.ejercicios||[]).map((x,i)=>`<p><b>${i+1}. ${e(x.tema)}</b><br>${e(x.enunciado).replace(/\n/g,'<br>')}</p>${p.__sol===false?'':`<p style="margin-left:14px;color:#334155"><i>Solución:</i> ${e(x.solucion).replace(/\n/g,'<br>')}</p>`}`).join('')}
  <h3 style="font-size:12.5pt;margin:10px 0 4px">Recomendaciones de estudio</h3><ul>${L(c.recomendaciones)}</ul>
  <h3 style="font-size:12.5pt;margin:10px 0 4px">Cronograma</h3><table style="border-collapse:collapse;width:100%">${(c.cronograma||[]).map(x=>`<tr><td style="border:1px solid #000;padding:4px;width:110px"><b>${e(x.semana)}</b></td><td style="border:1px solid #000;padding:4px">${e(x.actividad)}</td></tr>`).join('')}</table>
  <h3 style="font-size:12.5pt;margin:10px 0 4px">Criterio de recuperación</h3><p>${e(c.criterio_recuperacion)}</p></div>`;
}
function modal(h){document.getElementById('acad-m')?.remove();const m=document.createElement('div');m.id='acad-m';m.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:9999;display:flex;align-items:center;justify-content:center;padding:12px';m.innerHTML=`<div style="background:#fff;border-radius:14px;max-width:820px;width:100%;max-height:92vh;overflow:auto;padding:16px"><div style="text-align:right;margin-bottom:6px"><button onclick="ACAD.cerrar()" ${bt('#475569')}>Cerrar</button></div>${h}</div>`;document.body.appendChild(m)}
const cerrar=()=>document.getElementById('acad-m')?.remove();
const planDe=id=>Z.planes.find(p=>p.id===id);
function verPlan(id){const p=planDe(id);if(p)modal(planHtml(p,nomEst(p.estudiante_id)))}
function impPlan(id){const p=planDe(id);if(p)doPrint(planHtml(p,nomEst(p.estudiante_id)),{tipo:'PLA',titulo:'Plan de mejoramiento · '+nomEst(p.estudiante_id),sinCodigo:true})}
function editPlan(id){
  const p=planDe(id);if(!p)return;const c=p.contenido||{},ta=(k,l,v,r=3)=>`<label style="font-size:12px;font-weight:700">${l}</label><textarea id="pe_${k}" rows="${r}" ${inp}>${e(v)}</textarea>`;
  modal(`<b>Editar plan</b><div style="display:grid;gap:8px;margin-top:8px">${ta('dx','Diagnóstico',c.diagnostico||'',4)}${ta('mt','Metas (una por línea)',(c.metas||[]).join('\n'))}${ta('rc','Recomendaciones (una por línea)',(c.recomendaciones||[]).join('\n'),4)}${ta('cr','Criterio de recuperación',c.criterio_recuperacion||'',2)}<div style="text-align:right"><button onclick="ACAD.guardarPlan('${id}')" ${bt('#0f766e')}>💾 Guardar cambios</button></div></div>`);
}
async function guardarPlan(id){
  const p=planDe(id);if(!p)return;const v=k=>(document.getElementById('pe_'+k)||{}).value||'',L=s=>s.split('\n').map(x=>x.trim()).filter(Boolean);
  const c={...p.contenido,diagnostico:v('dx'),metas:L(v('mt')),recomendaciones:L(v('rc')),criterio_recuperacion:v('cr')};
  const r=await sb.from('planes_mejora').update({contenido:c}).eq('id',id);if(r.error)return err(r.error);p.contenido=c;cerrar();toast('💾','Cambios guardados','');R();
}
async function enviarPlan(id){
  const p=planDe(id);if(!p)return;if(!confirm('¿Enviar este plan a '+nomEst(p.estudiante_id)+'? Lo verá en «Mi plan de estudio».'))return;
  const r=await sb.from('planes_mejora').update({estado:'enviado',enviado_at:new Date().toISOString()}).eq('id',id);if(r.error)return err(r.error);
  p.estado='enviado';
  try{await sb.rpc('mensaje_enviar',{p_para:p.estudiante_id,p_tipo:'nota',p_asunto:'Tu plan de mejoramiento de '+p.asignatura,p_texto:'Tu docente preparó un plan de mejoramiento para ti. Lo encuentras en «Mi plan de estudio».'})}catch(_){}
  toast('📤','Plan enviado','El estudiante ya lo puede ver');R();
}
async function borrarPlan(id){if(!confirm('¿Eliminar este plan?'))return;const r=await sb.from('planes_mejora').delete().eq('id',id);if(r.error)return err(r.error);Z.planes=Z.planes.filter(p=>p.id!==id);R()}

/* ---------- 3. boletín ---------- */
function boletinFilas(){
  const asig=Z.bol.asig,rs=resumen().filter(x=>x.asig===asig&&(!Z.fg||String(x.grado)===String(Z.fg)));
  return rs.sort((a,b)=>(a.grado-b.grado)||String(a.grupo).localeCompare(b.grupo)||a.nombre.localeCompare(b.nombre));
}
function vBoletin(){
  if(isDir())return vBoletinDir();
  const asigs=[...new Set(resumen().map(x=>x.asig).filter(a=>a&&a!=='(varias)'))].sort();
  if(!Z.bol.asig||!asigs.includes(Z.bol.asig))Z.bol.asig=asigs[0]||'';
  const rs=boletinFilas();
  const ex=(id,per)=>Z.coms.find(c=>c.estudiante_id===id&&c.asignatura===Z.bol.asig&&c.periodo===+Z.bol.per&&c.anio===new Date().getFullYear());
  const hdr=`<div class="ac-bar"><label class="ac-lbl">Asignatura<br><select onchange="ACAD.bolSet('asig',this.value)" ${inp.replace('width:100%','min-width:200px')}>${asigs.map(a=>`<option ${a===Z.bol.asig?'selected':''}>${e(a)}</option>`).join('')}</select></label><label class="ac-lbl">Periodo<br><select onchange="ACAD.bolSet('per',this.value)" ${inp.replace('width:100%','width:100px')}>${[1,2,3,4].map(n=>`<option ${n==Z.bol.per?'selected':''}>${n}</option>`).join('')}</select></label></div>
   <div class="ac-actions"><button onclick="ACAD.genBol()" ${Z.busy.bol?'disabled':''} ${bt('#7c3aed')}>${Z.busy.bol?'⏳ Creando…':'🤖 Generar comentarios con IA'}</button><button onclick="ACAD.guardarBol('aprobado')" ${bt('#16a34a')}>✅ Aprobar y publicar</button><button onclick="ACAD.guardarBol('borrador')" ${bt('#0f766e')}>💾 Guardar borrador</button><button onclick="ACAD.imprimirBol()" ${bt('#1e63e9')}>🖨️ Imprimir</button></div>`;
  if(!rs.length)return hdr+'<p style="font-size:14px;color:#b45309;margin-top:12px">No hay estudiantes con notas en esta asignatura todavía.</p>';
  return hdr+`<p class="ac-note">Escribe o genera un comentario por estudiante. Solo los comentarios <b>aprobados</b> los ve el estudiante y aparecen en el boletín.</p>
  <div class="aic-table-wrap ac-tw"><table style="min-width:760px"><thead><tr><th>ESTUDIANTE</th><th>PROM.</th><th>FALTAS</th><th style="width:48%">COMENTARIO</th><th>ESTADO</th></tr></thead><tbody>${rs.map(x=>{const c=ex(x.est),txt=Z.bol.txt[x.est]!=null?Z.bol.txt[x.est]:(c?c.texto:'');return`<tr><td>${e(x.nombre)}<br><small style="color:#64748b">${x.grado}° ${e(x.grupo||'')}</small></td><td><b style="color:${x.prom<3?'#dc2626':'#15803d'}">${N1(x.prom)}</b></td><td>${x.faltas}${x.ses?'/'+x.ses:''}</td><td><textarea rows="3" ${inp} oninput="ACAD.bolTxt('${x.est}',this.value)">${e(txt)}</textarea></td><td>${c?(c.estado==='aprobado'?'✅ Aprobado':'📝 Borrador'):'—'}</td></tr>`}).join('')}</tbody></table></div>`;
}
function bolSet(k,v){Z.bol[k]=v;if(k!=='per')Z.bol.txt={};R()}
function bolTxt(id,v){Z.bol.txt[id]=v}
async function genBol(){
  const rs=boletinFilas();if(!rs.length)return;Z.busy.bol=true;R();
  try{
    const items=rs.map(x=>{const s=[...x.n].sort((a,b)=>a.nota-b.nota);return{k:x.est,nota:x.prom,faltas:x.faltas,sesiones:x.ses,debil:s.filter(y=>y.nota<3).slice(0,2).map(y=>y.titulo).join('; '),fuerte:s.filter(y=>y.nota>=4).slice(-2).map(y=>y.titulo).join('; ')}});
    const d=await ia({modo:'boletin',asignatura:Z.bol.asig,grado:rs[0].grado+'°',periodo:Z.bol.per,items});
    if(!d)return;(d.comentarios||[]).forEach(c=>{if(rs.some(x=>x.est===c.k))Z.bol.txt[c.k]=c.texto});toast('✅','Comentarios listos','Revísalos y pulsa Aprobar y publicar');
  }finally{Z.busy.bol=false;R()}
}
async function guardarBol(estado){
  const rs=boletinFilas(),rows=[];
  rs.forEach(x=>{const t=(Z.bol.txt[x.est]!=null?Z.bol.txt[x.est]:((Z.coms.find(c=>c.estudiante_id===x.est&&c.asignatura===Z.bol.asig&&c.periodo===+Z.bol.per)||{}).texto||'')).trim();if(t)rows.push({docente_id:M.id,colegio_id:M.colegio_id||null,estudiante_id:x.est,asignatura:Z.bol.asig,periodo:+Z.bol.per,anio:new Date().getFullYear(),nota:+(x.prom).toFixed(1),texto:t.slice(0,600),estado,updated_at:new Date().toISOString()})});
  if(!rows.length)return toast('⚠️','No hay comentarios','Escribe o genera al menos uno');
  if(estado==='aprobado'&&!confirm('¿Aprobar y publicar '+rows.length+' comentario(s)? Los estudiantes los verán.'))return;
  const r=await sb.from('boletin_comentarios').upsert(rows,{onConflict:'docente_id,estudiante_id,asignatura,periodo,anio'}).select();if(r.error)return err(r.error);
  const q=await sb.from('boletin_comentarios').select('*').order('updated_at',{ascending:false}).limit(1000);Z.coms=q.data||Z.coms;Z.bol.txt={};
  toast('✅',estado==='aprobado'?'Comentarios publicados':'Borrador guardado',rows.length+' estudiante(s)');R();
}
function boletinHoja(est,filas){ // filas: [{asig,prom,faltas,ses,texto}]
  const n=filas[0];return`<div style="font-family:Arial,sans-serif;font-size:12pt;text-align:justify;page-break-after:always"><h2 style="margin:0">Informe de desempeño</h2><p style="margin:2px 0 10px;color:#475569">${e(est.nombre)} · ${est.grado}° ${e(est.grupo||'')} · Periodo ${Z.bol.per||''} · ${new Date().getFullYear()}</p>
  <table style="border-collapse:collapse;width:100%"><tr style="background:#e8eefc"><th style="border:1px solid #000;padding:4px;text-align:left">Asignatura</th><th style="border:1px solid #000;padding:4px">Nota</th><th style="border:1px solid #000;padding:4px">Faltas</th><th style="border:1px solid #000;padding:4px;text-align:left">Comentario del docente</th></tr>
  ${filas.map(f=>`<tr><td style="border:1px solid #000;padding:4px;vertical-align:top">${e(f.asig)}</td><td style="border:1px solid #000;padding:4px;text-align:center;vertical-align:top">${f.prom!=null?N1(f.prom):'—'}</td><td style="border:1px solid #000;padding:4px;text-align:center;vertical-align:top">${f.ses?f.faltas+'/'+f.ses:'—'}</td><td style="border:1px solid #000;padding:4px;font-size:11pt">${e(f.texto||'')}</td></tr>`).join('')}</table></div>`;
}
function imprimirBol(){
  const rs=boletinFilas();if(!rs.length)return;
  const html=rs.map(x=>{const t=Z.bol.txt[x.est]!=null?Z.bol.txt[x.est]:((Z.coms.find(c=>c.estudiante_id===x.est&&c.asignatura===Z.bol.asig&&c.periodo===+Z.bol.per)||{}).texto||'');return boletinHoja(x,[{asig:x.asig,prom:x.prom,faltas:x.faltas,ses:x.ses,texto:t}])}).join('');
  doPrint(html,{tipo:'BOL',titulo:'Boletín · '+Z.bol.asig+' · periodo '+Z.bol.per,sinCodigo:true});
}
function vBoletinDir(){
  const rs=resumen().filter(x=>x.asig!=='(varias)'),est={};
  rs.forEach(x=>{(est[x.est]||(est[x.est]={nombre:x.nombre,grado:x.grado,grupo:x.grupo,filas:[]})).filas.push(x)});
  const per=Z.bol.per||1,coms=Z.coms.filter(c=>c.estado==='aprobado'&&c.periodo===+per);
  const list=Object.entries(est).filter(([id,o])=>!Z.fg||String(o.grado)===String(Z.fg)).sort((a,b)=>(a[1].grado-b[1].grado)||a[1].nombre.localeCompare(b[1].nombre));
  return`<div class="ac-bar"><label class="ac-lbl">Periodo<br><select onchange="ACAD.bolSet('per',this.value)" ${inp.replace('width:100%','width:100px')}>${[1,2,3,4].map(n=>`<option ${n==per?'selected':''}>${n}</option>`).join('')}</select></label><select onchange="ACAD.f('fg',this.value)" ${inp.replace('width:100%','min-width:140px')}>${optsUn(rs.map(x=>x.grado),Z.fg,'Todos los grados')}</select></div>
  <p class="ac-note">Boletín consolidado con las notas y los comentarios <b>aprobados</b> por los docentes.</p>
  ${list.length?`<div class="aic-table-wrap ac-tw"><table style="min-width:600px"><thead><tr><th>ESTUDIANTE</th><th>GRADO</th><th>ASIGNATURAS</th><th>COMENTARIOS APROBADOS</th><th></th></tr></thead><tbody>${list.map(([id,o])=>`<tr><td>${e(o.nombre)}</td><td>${o.grado}° ${e(o.grupo||'')}</td><td>${o.filas.length}</td><td>${coms.filter(c=>c.estudiante_id===id).length}</td><td><button onclick="ACAD.boletinEst('${id}')" ${bt('#16a34a')}>🖨️ Boletín</button></td></tr>`).join('')}</tbody></table></div>`:'<p style="color:#b45309;font-size:14px">Aún no hay notas.</p>'}`;
}
function boletinEst(id){
  const per=Z.bol.per||1,rs=resumen().filter(x=>x.est===id&&x.asig!=='(varias)');if(!rs.length)return;
  const filas=rs.map(x=>({asig:x.asig,prom:x.prom,faltas:x.faltas,ses:x.ses,texto:(Z.coms.find(c=>c.estudiante_id===id&&c.asignatura===x.asig&&c.periodo===+per&&c.estado==='aprobado')||{}).texto||''}));
  Z.bol.per=per;doPrint(boletinHoja(rs[0],filas),{tipo:'BOL',titulo:'Boletín · '+rs[0].nombre,sinCodigo:true});
}

/* ---------- 4. rúbricas ---------- */
const rubTxt=c=>c.map(r=>`${r.nombre} | ${r.max} | ${r.desc||''}`).join('\n');
function vRubricas(){
  return`<div class="ac-form"><b class="ac-ft">Nueva rúbrica</b>
   <div style="display:flex;gap:8px;flex-wrap:wrap"><select id="rb_base" onchange="ACAD.rubBase(this.value)" ${inp.replace('width:100%','flex:1;min-width:200px')}><option value="">Empezar desde una plantilla…</option>${RUB_BASE.map((r,i)=>`<option value="${i}">${e(r.nombre)}</option>`).join('')}</select></div>
   <input id="rb_n" placeholder="Nombre (ej. Taller de álgebra)" ${inp}><div style="display:flex;gap:8px"><input id="rb_a" placeholder="Asignatura (opcional)" ${inp}><input id="rb_g" placeholder="Grado (opcional)" type="number" min="0" max="11" ${inp.replace('width:100%','width:130px')}></div>
   <label class="ac-lbl">Criterios (una línea por criterio: Nombre | máximo | qué se evalúa)</label><textarea id="rb_c" rows="5" ${inp}></textarea>
   <label style="font-size:13px"><input type="checkbox" id="rb_s"> Compartir con los docentes de mi colegio</label>
   <div class="ac-actions" style="margin:4px 0 0"><button onclick="ACAD.rubGuardar()" ${bt('#0f766e')}>💾 Guardar rúbrica</button></div></div>
  <div class="ac-sub" style="margin-top:22px"><b>Mis rúbricas y las compartidas</b></div>
  ${Z.rubs.length?`<div class="aic-table-wrap ac-tw" style="margin-top:6px"><table style="min-width:560px"><thead><tr><th>NOMBRE</th><th>ASIGNATURA</th><th>CRITERIOS</th><th>DE</th><th></th></tr></thead><tbody>${Z.rubs.map(r=>`<tr><td>${e(r.nombre)}${r.compartida?' '+chip('compartida','#0891b2'):''}</td><td>${e(r.asignatura||'—')}${r.grado!=null?' · '+r.grado+'°':''}</td><td style="font-size:12px">${(r.criterios||[]).map(c=>e(c.nombre)+' ('+c.max+')').join(', ')}</td><td>${r.docente_id===M.id?'Yo':'Colegio'}</td><td>${r.docente_id===M.id?`<button onclick="ACAD.rubBorrar('${r.id}')" ${bt('#64748b')}>🗑</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p style="font-size:13.5px;color:#64748b;margin-top:6px">Aún no tienes rúbricas. Crea una arriba y úsala al calificar con IA en «Trabajos, talleres y entregas».</p>'}`;
}
function rubBase(i){if(i==='')return;const r=RUB_BASE[+i];document.getElementById('rb_n').value=r.nombre;document.getElementById('rb_c').value=rubTxt(r.criterios)}
async function rubGuardar(){
  const v=k=>(document.getElementById(k)||{}).value||'';
  const cr=v('rb_c').split('\n').map(l=>l.split('|').map(z=>z.trim())).filter(a=>a[0]).slice(0,8).map(a=>({nombre:a[0].slice(0,100),max:Math.max(.5,Math.min(10,parseFloat(String(a[1]).replace(',','.'))||1)),desc:(a[2]||'').slice(0,300)}));
  if(v('rb_n').trim().length<2||!cr.length)return toast('⚠️','Falta el nombre o los criterios','Formato: Nombre | máximo | qué se evalúa');
  const r=await sb.from('rubricas').insert({colegio_id:M.colegio_id||null,nombre:v('rb_n').trim().slice(0,120),asignatura:v('rb_a').trim().slice(0,80)||null,grado:v('rb_g')===''?null:+v('rb_g'),criterios:cr,compartida:!!document.getElementById('rb_s').checked}).select().single();
  if(r.error)return err(r.error);Z.rubs.unshift(r.data);toast('✅','Rúbrica guardada','Ya puedes usarla al calificar con IA');R();
}
async function rubBorrar(id){if(!confirm('¿Eliminar esta rúbrica?'))return;const r=await sb.from('rubricas').delete().eq('id',id);if(r.error)return err(r.error);Z.rubs=Z.rubs.filter(x=>x.id!==id);R()}

/* ---------- 5. comparativo ---------- */
function barras(items,max,fmt){
  return items.map(([l,v,c])=>`<div style="display:grid;grid-template-columns:minmax(120px,200px) 1fr 52px;gap:8px;align-items:center;margin:4px 0;font-size:12.5px"><span title="${e(l)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${e(l)}</span><div style="background:#e5e7eb;border-radius:6px;height:14px"><div style="width:${Math.max(2,Math.min(100,v/max*100))}%;height:14px;border-radius:6px;background:${c||(v<3?'#dc2626':v<4?'#ca8a04':'#16a34a')}"></div></div><b>${fmt?fmt(v):N1(v)}</b></div>`).join('');
}
function vComparativo(){
  if(!Z.notas.length)return'<p style="font-size:14px;color:#b45309">Aún no hay notas para comparar.</p>';
  const grp={},asg={},mes={},tit={};
  Z.notas.forEach(x=>{const v=+x.nota;
    (grp[x.grado+'° '+(x.grupo||'')+' · '+x.asignatura]=grp[x.grado+'° '+(x.grupo||'')+' · '+x.asignatura]||[]).push(v);
    (asg[x.asignatura]=asg[x.asignatura]||[]).push(v);
    const m=String(x.fecha).slice(0,7);(mes[m]=mes[m]||[]).push(v);
    (tit[x.titulo+' ('+x.asignatura+')']=tit[x.titulo+' ('+x.asignatura+')']||[]).push(v)});
  const MS=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const arr=o=>Object.entries(o).map(([k,a])=>[k,avg(a)]);
  const aprob=Z.notas.filter(x=>+x.nota>=3).length/Z.notas.length*100;
  return`<div class="ac-kpis"><div class="ac-kpi" style="--kc:#1e63e9"><b>${N1(avg(Z.notas.map(x=>+x.nota)))}</b><span>Promedio general</span></div><div class="ac-kpi" style="--kc:#1e63e9"><b>${Math.round(aprob)}%</b><span>Notas aprobadas (≥ 3,0)</span></div><div class="ac-kpi" style="--kc:#1e63e9"><b>${Z.notas.length}</b><span>Notas registradas</span></div></div>
  <h3 class="ac-h3">Promedio por asignatura</h3>${barras(arr(asg).sort((a,b)=>b[1]-a[1]),5)}
  <h3 class="ac-h3">Promedio por grupo y asignatura</h3>${barras(arr(grp).sort((a,b)=>a[1]-b[1]).slice(0,14),5)}
  <h3 class="ac-h3">Evolución mensual del promedio</h3>${barras(arr(mes).sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>[MS[+k.slice(5)-1]+' '+k.slice(0,4),v]),5)}
  <h3 class="ac-h3">Actividades con menor promedio (temas que más cuestan)</h3>${barras(arr(tit).sort((a,b)=>a[1]-b[1]).slice(0,8),5)}`;
}

/* ---------- 6. estudiante: mi plan de estudio ---------- */
async function loadEst(){
  const E=Z.est;
  const q=await Promise.all([sb.from('planes_mejora').select('*').eq('estudiante_id',M.id).eq('estado','enviado').order('created_at',{ascending:false}),
    sb.rpc('mis_pendientes'),sb.from('boletin_comentarios').select('asignatura,periodo,anio,nota,texto,updated_at').eq('estudiante_id',M.id).eq('estado','aprobado').order('updated_at',{ascending:false}).limit(40),
    sb.from('virtual_entregas').select('nota,retroalimentacion,created_at,virtual_trabajos(titulo)').eq('user_id',M.id).not('retroalimentacion','is',null).order('created_at',{ascending:false}).limit(10),
    sb.from('saber_attempts').select('por_area,created_at').eq('user_id',M.id).order('created_at',{ascending:false}).limit(30),
    sb.rpc('mis_notas'),sb.rpc('mi_ruta_semanal')]);
  E.sem=(q[6]&&q[6].data)||{meta:300,semanas:[]};
  E.planes=q[0].data||[];E.pend=q[1].data||[];E.coms=q[2].data||[];E.retro=q[3].data||[];E.notas=q[5].data||[];
  const ar={};(q[4].data||[]).forEach(a=>Object.entries(a.por_area||{}).forEach(([k,v])=>{if(v&&v.t){const o=ar[k]||(ar[k]={c:0,t:0});o.c+=v.c;o.t+=v.t}}));
  E.saber=Object.keys(ar).length?ar:null;E.ok=true;
}
const RUTA={
 'Matemáticas':'Resuelve 10 problemas de práctica y repasa los errores con tu docente.','Lectura Crítica':'Lee un texto corto (noticia o columna) y escribe en 3 líneas la idea principal y la intención del autor.',
 'Ciencias Naturales':'Repasa un tema con un esquema y haz 8 preguntas tipo Saber.','Sociales y Ciudadanas':'Lee un caso y explica qué derechos, deberes o posiciones aparecen.','Inglés':'Escucha o lee 15 minutos en inglés y anota 5 palabras nuevas.'};
function viewEst(){
  const E=Z.est;if(!E.ok)return'<p>⏳ Cargando…</p>';
  const prom={};E.notas.forEach(n=>{const v=parseFloat(String(n.nota).replace(',','.'));if(!isNaN(v)&&n.asignatura){(prom[n.asignatura]=prom[n.asignatura]||[]).push(v)}});
  const pr=Object.entries(prom).map(([k,a])=>[k,avg(a)]).sort((a,b)=>a[1]-b[1]);
  const sec=(t,b)=>`<div class="aic-card" style="padding:16px;margin-top:12px"><h3 style="font-weight:800;font-size:16px;margin-bottom:6px">${t}</h3>${b}</div>`;
  let h=`<div class="aic-card" style="padding:18px"><h2 style="font-weight:800;font-size:19px">🎯 Mi plan de estudio</h2><p style="font-size:13px;color:#64748b;margin-top:4px">Aquí ves qué reforzar, qué te falta entregar y lo que dicen tus docentes.</p></div>`;
  h+=sec('🛟 Lo que debo reforzar',E.planes.length?E.planes.map(p=>`<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;border:1px solid #e2e8f0;border-radius:10px;padding:8px 12px;margin:6px 0;flex-wrap:wrap"><span><b>${e(p.asignatura)}</b> · ${fF(p.created_at)}<br><small style="color:#64748b">${e((p.contenido||{}).titulo||'Plan de mejoramiento')}</small></span><span><button onclick="ACAD.verPlanEst('${p.id}')" ${bt('#1e63e9')}>👁 Abrir</button> <button onclick="ACAD.impPlanEst('${p.id}')" ${bt('#16a34a')}>🖨️</button></span></div>`).join(''):'<p style="font-size:14px;color:#64748b">Por ahora tus docentes no te han enviado planes de mejoramiento. ¡Sigue así!</p>');
  h+=sec('📌 Pendientes por entregar',E.pend.length?E.pend.map(p=>`<div style="padding:6px 0;border-bottom:1px solid #f1f5f9">📎 <b>${e(p.titulo)}</b> ${p.fecha_limite?`<small style="color:${new Date(p.fecha_limite)<new Date()?'#dc2626':'#64748b'}">· ${new Date(p.fecha_limite)<new Date()?'venció el ':'hasta el '}${fF(p.fecha_limite)}</small>`:''}</div>`).join('')+`<div style="margin-top:8px"><button onclick="go('virtual')" ${bt('#1e63e9')}>Ir a talleres y entregas</button></div>`:'<p style="font-size:14px;color:#15803d;font-weight:700">✅ No tienes trabajos pendientes.</p>');
  if(pr.length)h+=sec('📊 Mi promedio por asignatura',barras(pr,5));
  h+=sec('💬 Comentarios de mis docentes',(E.coms.length?E.coms.map(c=>`<div style="padding:8px 0;border-bottom:1px solid #f1f5f9"><b>${e(c.asignatura)}</b> · periodo ${c.periodo}${c.nota!=null?' · nota '+N1(+c.nota):''}<br><span style="font-size:13.5px">${e(c.texto)}</span></div>`).join(''):'')+(E.retro.length?E.retro.map(r=>`<div style="padding:8px 0;border-bottom:1px solid #f1f5f9"><b>${e((r.virtual_trabajos||{}).titulo||'Trabajo')}</b>${r.nota!=null?' · '+N1(+r.nota)+' / 5':''}<br><span style="font-size:13.5px">${e(r.retroalimentacion)}</span></div>`).join(''):'')||'<p style="font-size:14px;color:#64748b">Aún no tienes comentarios.</p>');
  // ruta Saber 11
  let ruta;
  if(!E.saber)ruta=`<p style="font-size:14px;color:#64748b">Presenta un simulacro Saber 11 para recibir tu ruta personalizada.</p><button onclick="go('sim')" ${bt('#1e63e9')}>Ir a mis simulacros</button>`;
  else{
    const ar=Object.entries(E.saber).map(([k,v])=>[k,v.c/v.t*100]).sort((a,b)=>a[1]-b[1]),deb=ar.slice(0,2);
    ruta=`<p style="font-size:13px;color:#64748b;margin-bottom:6px">Porcentaje de aciertos por área en tus simulacros:</p>${barras(ar.map(([k,v])=>[k,v/20]),5,v=>Math.round(v*20)+'%')}
     <div style="margin-top:10px;background:#eef2ff;border-radius:10px;padding:10px 12px"><b>Tu ruta de esta semana</b> <small style="color:#64748b">(30 minutos al día)</small>${[['Lunes',deb[0]],['Martes',deb[1]||deb[0]],['Miércoles',deb[0]],['Jueves',deb[1]||deb[0]],['Viernes',null]].map(([d,a])=>`<div style="font-size:13.5px;margin-top:4px"><b>${d}:</b> ${a?e(a[0])+' — '+e(RUTA[a[0]]||'Practica 10 preguntas del banco y revisa los errores.'):'Repite 10 preguntas que fallaste esta semana y celebra tu avance 🎉'}</div>`).join('')}</div>`;
  }
  h+=sec('🚀 Mi ruta de preparación Saber 11',ruta);
  h+=sec('🗓️ Mi meta y mi avance semanal',metaHtml());
  return h;
}
const PES={'Lectura Crítica':3,'Matemáticas':3,'Sociales y Ciudadanas':3,'Ciencias Naturales':3,'Inglés':1};
function globalDe(pa){ // puntaje global estimado (0-500) con la ponderación del ICFES
  let s=0,w=0;Object.entries(PES).forEach(([a,p])=>{const v=pa&&pa[a];if(v&&v.t){s+=p*(100*v.c/v.t);w+=p}});return w?Math.round(s/w*5):null;
}
function metaHtml(){
  const E=Z.est,S=E.sem||{meta:300,semanas:[]},meta=+S.meta||300;
  const ic=(S.semanas||[]).filter(x=>x.kind==='semanal'),no=(S.semanas||[]).filter(x=>x.kind==='semanal_no');
  const ed=`<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px"><label style="font-size:14px"><b>Mi puntaje meta en el Saber 11</b> (0 a 500)</label><input id="acad-meta" type="number" min="0" max="500" value="${meta}" style="border:1px solid #d3dbe7;border-radius:10px;padding:8px 10px;width:90px;font-size:14px"><button onclick="ACAD.guardarMeta()" ${bt('#16a34a')}>💾 Guardar meta</button></div>`;
  if(!ic.length&&!no.length)return ed+'<p style="font-size:14px;color:#64748b">Cuando tu docente califique tus simulacros semanales, aquí verás cómo vas frente a tu meta y qué área reforzar primero.</p>';
  let h=ed;
  if(ic.length){
    const rows=ic.map(x=>({t:x.titulo,f:x.fecha,g:globalDe(x.por_area)})).filter(x=>x.g!=null);
    const ult=ic[ic.length-1],g=globalDe(ult.por_area);
    if(rows.length){
      const falta=Math.max(0,meta-(g||0));
      h+=`<div style="background:${falta?'#fffbeb':'#ecfdf5'};border-radius:10px;padding:10px 12px;margin-bottom:10px"><b>Mi último simulacro ICFES: ${g}/500</b> · Meta: ${meta}/500 · ${falta?'Me faltan <b>'+falta+' puntos</b>.':'<b>¡Ya llegué a mi meta! 🎉</b> Súbela y sigue practicando.'}</div>
      <h4 style="font-weight:800;font-size:14px;margin:8px 0 4px">Mi avance semana a semana (puntaje estimado)</h4>${barras(rows.map(x=>[fF(x.f)||x.t,x.g/100]),5,v=>Math.round(v*100)+'')}`;
    }
    const obj=meta/5; // porcentaje de aciertos que pide la meta, por área
    const ar=Object.entries(PES).map(([a])=>{const v=ult.por_area&&ult.por_area[a];const p=v&&v.t?Math.round(100*v.c/v.t):null;return[a,p,p==null?0:Math.round(obj-p)]}).filter(x=>x[1]!=null).sort((a,b)=>b[2]-a[2]);
    if(ar.length){
      h+=`<h4 style="font-weight:800;font-size:14px;margin:12px 0 4px">Mis áreas frente a mi meta</h4><div class="aic-table-wrap ac-tw"><table style="min-width:520px"><thead><tr><th>ÁREA</th><th>MIS ACIERTOS</th><th>ACIERTOS QUE PIDE MI META</th><th>ESTADO</th></tr></thead><tbody>${ar.map(([a,p,d])=>`<tr><td>${e(a)}</td><td><b>${p}%</b></td><td>${Math.round(obj)}%</td><td>${d>0?`<span style="color:#dc2626;font-weight:700">Subir ${d} puntos</span>`:'<span style="color:#15803d;font-weight:700">✔ En la meta</span>'}</td></tr>`).join('')}</tbody></table></div>`;
      const pri=ar.filter(x=>x[2]>0).slice(0,2);
      h+=`<div style="margin-top:10px;background:#eef2ff;border-radius:10px;padding:10px 12px"><b>Qué hago esta semana</b>${pri.length?pri.map(x=>`<div style="font-size:13.5px;margin-top:4px">• <b>${e(x[0])}:</b> ${e(RUTA[x[0]]||'Practica 10 preguntas y revisa tus errores.')}</div>`).join(''):'<div style="font-size:13.5px;margin-top:4px">• Repite las preguntas que fallaste y practica un poco de cada área.</div>'}</div>`;
    }
  }
  if(no.length){
    const rows=no.map(x=>({f:x.fecha,p:x.total?Math.round(100*x.correct/x.total):0}));
    h+=`<h4 style="font-weight:800;font-size:14px;margin:14px 0 4px">Mis simulacros NO ICFES (porcentaje de aciertos)</h4>${barras(rows.map(x=>[fF(x.f),x.p/20]),5,v=>Math.round(v*20)+'%')}`;
  }
  return h;
}
async function guardarMeta(){
  const v=parseInt((document.getElementById('acad-meta')||{}).value,10);
  if(!(v>=0&&v<=500))return toast('⚠️','Meta no válida','Escribe un número entre 0 y 500.');
  const r=await sb.from('metas_estudiante').upsert({user_id:M.id,meta:v,updated_at:new Date().toISOString()});
  if(r.error)return err(r.error);
  Z.est.sem=Z.est.sem||{semanas:[]};Z.est.sem.meta=v;toast('🎯','Meta guardada','Tu ruta se ajustó a '+v+' puntos');R();
}
function verPlanEst(id){const p=Z.est.planes.find(x=>x.id===id);if(p)modal(planHtml(p,M.full_name||'Estudiante'))}
function impPlanEst(id){const p=Z.est.planes.find(x=>x.id===id);if(p)doPrint(planHtml(p,M.full_name||'Estudiante'),{tipo:'PLA',titulo:'Plan de mejoramiento · '+p.asignatura,sinCodigo:true})}

return{edQ,edPedir,edDec,edTodo,edAplicar,adEst,adGuardar,adVer,adImpG,adBorrar,adSet,adAj,adGen,adImp,chatSug,chatQ,chatEnviar,chatLimpiar,load,view,viewEst,guardarMeta,cerrar,planPara,genPlan,genTodos,enviarTodos,avisoFam,verPlan,impPlan,editPlan,guardarPlan,enviarPlan,borrarPlan,genBol,guardarBol,imprimirBol,boletinEst,bolSet,bolTxt,rubBase,rubGuardar,rubBorrar,imprimirAlertas,verPlanEst,impPlanEst,
  f(k,v){Z[k]=v;R()},
  tab(t){Z.tab=t;R()}};
})();
