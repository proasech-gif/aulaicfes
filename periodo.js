/* AulaICFES — Pruebas y exámenes (pruebas de periodo): el docente escoge preguntas del banco,
   ve la vista previa (cuadernillo tipo ICFES), publica como examen virtual o imprime. El estudiante la presenta aquí. */
window.PER=(function(){
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const IM=()=>typeof IMG!=='undefined'?IMG:'';
const isEst=()=>!(M&&(M.role==='prof'||M.role==='rector'||M.role==='coordinador'));
let Z={tipo:'periodo',rec:{asig:'',periodo:1,umbral:60,busy:false},lista:[],subs:[],res:null,f:null,banco:[],sel:new Set(),q:'',R:null,timer:null,det:null};
const fmtF=d=>d?new Date(d).toLocaleString('es-CO',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'—';
const nuevoF=()=>({titulo:'',asig:'',grado:11,periodo:1,min:60,intentos:1,abre:'',cierra:'',cursos:[]});
async function load(t){
  Z.tipo=t==='examc'?'clase':t==='recup'?'recuperacion':'periodo';
  if(M&&M.role==='prof'&&typeof loadCourses==='function')await loadCourses();
  if(!isEst()&&!window.CUAD)await loadScript('cuadernillo.js?v=9');
  if(isEst()){
    const r=await sb.from('periodo_pruebas').select('id,titulo,asignatura,periodo,minutos,max_intentos,abre,cierra').eq('estado','publicada').order('created_at',{ascending:false});
    if(r.error)throw r.error;Z.lista=r.data||[];
    const a=await sb.from('periodo_intentos').select('prueba_id,score,correct,total,created_at').eq('user_id',M.id);
    Z.mios=a.data||[];return;
  }
  const r=await sb.from('periodo_pruebas').select('*,periodo_targets(course_id),periodo_items(count)').order('created_at',{ascending:false});
  if(r.error)throw r.error;Z.lista=r.data||[];
  const s=await sb.from('asignaturas').select('nombre,banco_subject').order('nombre');
  Z.subs=(s.data||[]).filter(x=>x.banco_subject&&(M.is_admin||!(M.asignaturas&&M.asignaturas.length)||M.asignaturas.includes(x.nombre)||(M.banco_subjects||[]).includes(x.banco_subject)));
  try{const pl=await sb.from('planes_area').select('asignatura,grado,malla').eq('docente_id',M.id);Z.plan=pl.data||[]}catch(x){Z.plan=[]}
  try{const c=await sb.from('cobertura_temas').select('grado,asignatura,periodo,tema,estado').eq('docente_id',M.id);Z.cob=c.data||[]}catch(x){Z.cob=[]}
  try{const c=await sb.from('planeaciones').select('asignatura,tema,estado').eq('docente_id',M.id).eq('estado','dictada');Z.dict=c.data||[]}catch(x){Z.dict=[]}
  if(!Z.f){Z.f=nuevoF();const first=(D.courses||[])[0];if(first)Z.f.grado=+first.grade||11;}
}
function rerender(){render()}
/* ---------- helpers de docente ---------- */
async function cargarBanco(){
  const sub=Z.subs.find(x=>x.nombre===Z.f.asig);if(!sub){Z.banco=[];Z.bancoTodos=[];return rerender()}
  toast('⏳','Cargando preguntas…',sub.nombre);
  const r=await sb.rpc('periodo_banco',{p_subject:sub.banco_subject,p_grade:+Z.f.grado||11});
  if(r.error)return err(r.error);
  Z.bancoTodos=r.data||[];Z.sel=new Set();refiltrar();rerender();
}


/* ---------- temas del Plan de Área habilitados hasta la fecha ---------- */
const STOP=new Set('para como sobre entre desde hasta donde cada este esta estos estas otros otras tipos tipo uso usos con sin por los las del una uno unos unas que sus sus y'.split(' '));
const stems=s=>[...new Set(norm(s).replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>=4&&!STOP.has(w)).map(w=>w.slice(0,5)))];
const simTema=(a,b)=>{const x=stems(a),y=stems(b);if(!x.length||!y.length)return false;const k=x.filter(t=>y.includes(t)).length;return k>=Math.min(2,x.length,y.length)};
function planInfo(f){
  const pl=(Z.plan||[]).filter(p=>p.asignatura===f.asig&&+p.grado===+f.grado&&p.malla&&(p.malla.periodos||[]).length);
  if(!pl.length)return{hasPlan:false,temas:[]};
  const per=+f.periodo,out=[];
  pl.forEach(p=>p.malla.periodos.forEach(x=>{const n=+x.n;(x.filas||[]).forEach(r=>{if(!r.tema||out.some(o=>o.tema===r.tema))return;
    if(n<per)out.push({tema:r.tema,periodo:n,por:'periodo anterior'});
    else if(n===per){
      const vis=(Z.cob||[]).some(c=>c.asignatura===f.asig&&+c.grado===+f.grado&&+c.periodo===n&&['visto','en_curso'].includes(c.estado)&&simTema(c.tema,r.tema));
      const dic=(Z.dict||[]).some(c=>c.asignatura===f.asig&&simTema(c.tema,r.tema));
      if(vis||dic)out.push({tema:r.tema,periodo:n,por:vis?'marcado como visto':'clase dictada'})}})}));
  return{hasPlan:true,temas:out}}
function tieneContexto(q){return !!(String(q.stimulus_content||'').trim()||q.image_path)&&q.context_kind!=='sin_contexto'}
function coincideTemas(q,temas){const tq=stems((q.topic||'')+' '+(q.subtopic||''));if(tq.length)return temas.some(t=>{const st=stems(t);return st.some(x=>tq.includes(x))});
  const tb=stems((q.body||'')+' '+(q.stimulus_title||''));return temas.some(t=>{const st=stems(t);return st.filter(x=>tb.includes(x)).length>=2})}
function refiltrar(){const pi=planInfo(Z.f||{});Z.pi=pi;const b=(Z.bancoTodos||[]).filter(q=>(q.options||[]).length>=2&&tieneContexto(q)&&pi.hasPlan&&pi.temas.length&&coincideTemas(q,pi.temas.map(t=>t.tema)));Z.banco=b;Z.sel=new Set([...Z.sel].filter(id=>b.some(q=>q.id===id)))}
function avisoPlan(){return`<div class="aic-card" style="padding:18px;border:2px solid #f59e0b;background:#fffbeb"><h3 style="font-weight:800;color:#92400e">📄 Primero sube tu Plan de Área</h3><p style="font-size:14px;margin:6px 0">La plataforma solo crea exámenes con los temas de tu Plan de Área de <b>${e(Z.f.asig)}</b> · grado ${e(Z.f.grado)}°. Aún no encuentro ese plan.</p><button onclick="go('docped')" style="margin-top:6px;background:#168675;color:#fff;border:0;border-radius:8px;padding:9px 16px;font-weight:700;cursor:pointer">Ir a subir mi Plan de Área</button></div>`}
function panelTemas(){const pi=Z.pi||planInfo(Z.f);if(!pi.temas.length)return`<div style="margin-top:8px;padding:9px 12px;border-radius:10px;background:#fef3c7;font-size:13px">Aún no hay temas habilitados para el periodo ${e(Z.f.periodo)}: marca como vistos los temas que ya diste (Biblioteca → cobertura de temas) o registra tus clases dictadas. Los temas de periodos anteriores se habilitan solos.</div>`;
  return`<div style="margin-top:8px;font-size:12.5px;color:#334155"><b>Temas habilitados hasta hoy (${pi.temas.length}):</b> ${pi.temas.map(t=>`<span style="display:inline-block;background:#e0f2f1;border-radius:999px;padding:2px 9px;margin:2px">${e(t.tema)} <i style="color:#64748b">· P${t.periodo}</i></span>`).join('')}<div style="margin-top:4px;color:#64748b">Solo aparecen preguntas con contexto (texto, tabla, gráfica o mixto) de estos temas. ${Z.bancoTodos&&Z.bancoTodos.length?Z.banco.length+' de '+Z.bancoTodos.length+' preguntas del banco coinciden.':''}</div></div>`}
const OFF={'Interpretación y representación':34,'Formulación y ejecución':43,'Argumentación':23,'Identificar y ubicar información local':25,'Relacionar e interpretar información':42,'Evaluar y reflexionar sobre el contenido y la forma':33,'Pensamiento social':30,'Interpretación y análisis de perspectivas':40,'Pensamiento reflexivo y sistémico':30,'Explicación de fenómenos':30,'Uso comprensivo del conocimiento científico':30,'Indagación':40};
function armarAuto(n){
  const b=Z.banco.filter(q=>(q.options||[]).length>=2);if(!b.length)return[];
  const hay=b.some(q=>OFF[q.competency]);
  const tier=q=>q.context_kind==='mixto'?'m':(q.image_path||q.context_kind==='tabla'||q.context_kind==='imagen')?'d':'t';
  const cw={t:.4,d:.35,m:.25};
  const cnt={};
  const sc=b.map(q=>{const c=q.competency||'—',k=c+'|'+tier(q);cnt[k]=(cnt[k]||0)+1;const w=(OFF[q.competency]||(hay?4:10))/100*cw[tier(q)];return{q,s:cnt[k]/w+Math.random()*.5}});
  sc.sort((a,b)=>a.s-b.s);return sc.slice(0,n).map(x=>x.q)}
function resumenComp(){const m={},k={continuo:0,discontinuo:0,mixto:0};seleccionadas().forEach(q=>{const c=q.competency||'Sin clasificar';m[c]=(m[c]||0)+1;k[q.context_kind==='mixto'?'mixto':(q.image_path||q.context_kind==='tabla'||q.context_kind==='imagen')?'discontinuo':'continuo']++});return Object.entries(m).map(([a,v])=>a+': '+v).join(' · ')+' | Contexto → continuo: '+k.continuo+' · discontinuo: '+k.discontinuo+' · mixto: '+k.mixto}
function seleccionadas(){return Z.banco.filter(q=>Z.sel.has(q.id))}
function specDe(p,preguntas){
  const L=typeof LH==='function'?LH():{l1:'',logo:''};
  const cs=(D.courses||[]).filter(c=>(p.cursos||[]).includes(c.id)).map(c=>c.grade+'° '+c.name).join(', ');
  return{titulo:p.titulo,tipo:'Prueba de periodo '+p.periodo,colegio:L.l1,logo:LGU(L.logo),asignatura:p.asig,curso:cs,fecha:p.cierra?new Date(p.cierra).toLocaleDateString('es-CO'):'',minutos:p.min,preguntas,codigo:'P'+p.periodo};
}
function validar(){
  const f=Z.f;
  if(!f.titulo.trim())return'Escribe el nombre de la prueba.';
  if(!f.asig)return'Elige la asignatura.';
  if(!planInfo(Z.f).hasPlan)return'Primero sube tu Plan de Área de esta asignatura y grado. Sin plan no se crean exámenes.';
  if(!Z.sel.size)return'Marca al menos una pregunta del banco.';
  return null;
}
async function guardar(publicar){
  const v=validar();if(v)return toast('⚠️','Falta algo',v);
  if(publicar&&!Z.f.cursos.length)return toast('⚠️','Elige los cursos','Marca los cursos que la presentarán.');
  const f=Z.f,qs=seleccionadas(),cursosSel=(D.courses||[]).filter(c=>f.cursos.includes(c.id));
  if(cursosSel.some(c=>+c.grade!==+f.grado))return toast('⚠️','Grados incompatibles','Todos los cursos deben corresponder al grado seleccionado.');
  const r=await sb.from('periodo_pruebas').insert({titulo:f.titulo.trim(),asignatura:f.asig,grado:+f.grado||11,periodo:+f.periodo,minutos:+f.min,max_intentos:+f.intentos,abre:f.abre?new Date(f.abre).toISOString():null,cierra:f.cierra?new Date(f.cierra).toISOString():null,estado:publicar?'publicada':'borrador',tipo:Z.tipo==='recuperacion'?'periodo':Z.tipo}).select('id').single();
  if(r.error)return err(r.error);
  const id=r.data.id;
  const it=await sb.from('periodo_items').insert(qs.map((q,i)=>({prueba_id:id,pos:i+1,question_id:q.id})));
  if(it.error){await sb.from('periodo_pruebas').delete().eq('id',id);return err(it.error)}
  if(f.cursos.length){const t=await sb.from('periodo_targets').insert(f.cursos.map(c=>({prueba_id:id,course_id:c})));if(t.error)return err(t.error)}
  toast('✅',publicar?'Prueba publicada':'Borrador guardado',f.titulo);
  Z.f=nuevoF();Z.banco=[];Z.bancoTodos=[];Z.sel=new Set();await load();rerender();
}
function previa(){
  const v=validar();if(v)return toast('⚠️','Falta algo',v);
  const vm=!!(Z.virt&&window.VMODE&&VMODE.on());
  CUAD.vistaPrevia(specDe(Z.f,seleccionadas()),vm?{onPublicar:()=>guardar(true),textoPublicar:'✅ Publicar como examen virtual'}:{onPublicar:()=>CUAD.imprimir(specDe(Z.f,seleccionadas()),false),textoPublicar:'🖨️ Imprimir'});
}
async function cargarCuad(id){
  const p=Z.lista.find(x=>x.id===id);
  const it=await sb.from('periodo_items').select('pos,question_id').eq('prueba_id',id).order('pos');
  if(it.error)throw it.error;
  const ids=it.data.map(x=>x.question_id),m={};
  for(let i=0;i<ids.length;i+=60){const r=await sb.from('questions').select('id,body,options,image_path,stimulus_title,stimulus_content,grupo_key').in('id',ids.slice(i,i+60));if(r.error)throw r.error;r.data.forEach(q=>m[q.id]=q)}
  return specDe({titulo:p.titulo,asig:p.asignatura,periodo:p.periodo,min:p.minutos,cierra:p.cierra,cursos:(p.periodo_targets||[]).map(t=>t.course_id)},ids.map(i=>m[i]).filter(Boolean));
}
/* ---------- vista docente ---------- */
function viewDoc(){
  const virt=!!(Z.virt&&window.VMODE&&VMODE.on());
  const f=Z.f||nuevoF(),q=(Z.q||'').toLowerCase();
  const ws=q.split(/\s+/).filter(w=>w.length>=4);
  const banco=Z.banco.filter(x=>{if(!q)return true;const t=(x.body+' '+(x.stimulus_title||'')+' '+(x.topic||'')).toLowerCase();return t.includes(q)||(ws.length>0&&ws.some(w=>t.includes(w)))});
  const temas=(()=>{if(!Z.plan||!f.asig)return[];const out=[];Z.plan.filter(p=>p.asignatura===f.asig&&+p.grado===+f.grado).forEach(p=>{((p.malla&&p.malla.periodos)||[]).filter(x=>String(x.n)===String(f.periodo)).forEach(x=>(x.filas||[]).forEach(r=>{if(r.tema&&!out.includes(r.tema))out.push(r.tema)}))});return out})();
  const temaInfo=temas.map(t=>({tema:t,exact:Z.banco.filter(q=>norm(q.topic)===norm(t)).length,texto:Z.banco.filter(q=>norm(q.body).includes(norm(t))).length}));
  const grupos=[];let last=null;
  banco.forEach(x=>{const k=x.grupo_key&&x.stimulus_content?x.grupo_key:null;if(k&&last&&last.k===k)last.items.push(x);else{last={k,items:[x]};grupos.push(last)}});
  const lista=Z.lista.filter(p=>(p.tipo||'periodo')===(Z.tipo==='recuperacion'?'periodo':Z.tipo)).map(p=>`<div class="aic-card" style="padding:14px;margin-bottom:10px"><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between">
    <div><b>${e(p.titulo)}</b> <span style="font-size:12px;padding:2px 8px;border-radius:99px;background:${p.estado==='publicada'?'#dcfce7':p.estado==='cerrada'?'#fee2e2':'#e2e8f0'}">${p.estado}</span><div style="font-size:12px;color:#64748b">${e(p.asignatura)} · Periodo ${p.periodo} · ${p.periodo_items?.[0]?.count||0} preguntas · ${p.minutos} min · ${p.max_intentos} intento(s) · cierra ${fmtF(p.cierra)}</div></div>
    <div style="display:flex;flex-wrap:wrap;gap:6px">
      <button class="aic-link" onclick="PER.ver('${p.id}')">👁 Vista previa</button>
      <button class="aic-link" onclick="PER.imp('${p.id}')">🖨️ Imprimir</button>
      <button class="aic-link" onclick="PER.resultados('${p.id}')">📊 Resultados</button>
      ${p.estado==='publicada'?`<button class="aic-link" onclick="PER.estado('${p.id}','cerrada')">⛔ Cerrar</button>`:`<button class="aic-link" onclick="PER.estado('${p.id}','publicada')">✅ Publicar</button>`}
      <button class="aic-link" style="color:#b91c1c" onclick="PER.borrar('${p.id}')">🗑</button></div></div>
    ${Z.det&&Z.det.id===p.id?detHtml():''}</div>`).join('')||'<p style="color:#64748b">Aún no has creado pruebas.</p>';
  const cursosGrado=(D.courses||[]).filter(c=>+c.grade===+f.grado);
  const cursos=cursosGrado.length?cursosGrado.map(c=>`<label style="display:inline-flex;gap:4px;align-items:center;margin-right:10px;font-size:13px"><input type="checkbox" ${f.cursos.includes(c.id)?'checked':''} onchange="PER.curso('${c.id}',this.checked)">${c.grade}° ${e(c.name)}</label>`).join(''):(D.courses||[]).length?'<span style="font-size:13px;color:#C47A45">No tienes cursos de este grado. Elige otro grado o crea el curso.</span>':'<span style="font-size:13px;color:#64748b">Primero crea un curso.</span>';
  const inp='style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px"';
  return`<div style="display:grid;gap:16px">
  <div class="aic-card" style="padding:18px"><h2 style="font-weight:800;font-size:18px">${Z.tipo==='clase'?'📝 Nuevo examen de clase':'🧾 Nuevo examen de periodo'}</h2>
   <p style="font-size:13px;color:#64748b;margin:4px 0 12px">${Z.tipo==='clase'?'Escribe el tema o los temas del examen en el buscador y marca las preguntas del banco (incluye las creadas con IA) que quieras.':''} 1) Llena los datos. 2) Marca las preguntas del banco. 3) Mira la vista previa. 4) Imprímela desde la vista previa.${virt?' Como estás en el Aula virtual, también puedes publicarla como examen virtual y programar cuándo empieza y cuándo termina.':''}</p>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">
    <label style="font-size:13px">Nombre<input ${inp} value="${e(f.titulo)}" oninput="PER.set('titulo',this.value)" placeholder="Ej. Prueba del 2.º periodo"></label>
    <label style="font-size:13px">Asignatura<select ${inp} onchange="PER.set('asig',this.value);PER.banco()"><option value="">— Elegir —</option>${Z.subs.map(s=>`<option ${s.nombre===f.asig?'selected':''}>${e(s.nombre)}</option>`).join('')}</select></label>
    <label style="font-size:13px">Grado<select ${inp} onchange="PER.grado(this.value)">${Array.from({length:11},(_,i)=>i+1).map(g=>`<option value="${g}" ${+f.grado===g?'selected':''}>${g}°</option>`).join('')}</select></label>
    <label style="font-size:13px">Periodo<select ${inp} onchange="PER.set('periodo',this.value)">${[1,2,3,4].map(n=>`<option ${+f.periodo===n?'selected':''}>${n}</option>`).join('')}</select></label>
    ${virt?`<label style="font-size:13px">Minutos<input type="number" min="5" max="300" ${inp} value="${f.min}" oninput="PER.set('min',this.value)"></label>`:''}
    ${virt?`<label style="font-size:13px">Intentos<input type="number" min="1" max="5" ${inp} value="${f.intentos}" oninput="PER.set('intentos',this.value)"></label>`:''}
    ${virt?`<label style="font-size:13px">Abre<input type="datetime-local" ${inp} value="${f.abre}" onchange="PER.set('abre',this.value)"></label>`:''}
    ${virt?`<label style="font-size:13px">Cierra<input type="datetime-local" ${inp} value="${f.cierra}" onchange="PER.set('cierra',this.value)"></label>`:''}</div>
   <div style="margin-top:10px;font-size:13px"><b>Cursos que la presentan:</b> ${cursos}</div></div>
  ${f.asig&&!planInfo(f).hasPlan?avisoPlan():''}${f.asig&&planInfo(f).hasPlan?`<div class="aic-card" style="padding:18px"><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between"><h3 style="font-weight:800">📚 Preguntas del banco · ${e(f.asig)} <span style="color:#168675">(${Z.sel.size} marcadas)</span></h3>
    <input placeholder="Buscar…" value="${e(Z.q)}" oninput="PER.buscar(this.value)" style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 10px"></div>
    ${panelTemas()}<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:#ecfdf5;border:1px solid #a7f3d0;font-size:13px"><b>⚡ Armar por competencias</b> <span style="color:#475569">(como el ICFES: reparte por competencia y mezcla texto, tablas e imágenes)</span><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px">Preguntas: <input id="per_n" type="number" min="5" max="60" value="${Z.tipo==='clase'?15:30}" style="width:70px;border:1px solid #cbd5e1;border-radius:8px;padding:5px"><button onclick="PER.auto()" style="background:#168675;color:#fff;border-radius:8px;padding:7px 14px;font-weight:700;border:0;cursor:pointer">Armar examen</button><span style="color:#64748b">Después puedes quitar o agregar cualquiera a mano.</span></div>${Z.sel.size?`<div style="margin-top:6px;color:#334155">${e(resumenComp())}</div>`:''}</div>${temas.length?`<div style="margin-top:8px;font-size:13px"><b>Temas del Plan de Área · ${f.grado}° · periodo ${f.periodo}:</b> <select onchange="PER.buscar(this.value)" style="border:1px solid #cbd5e1;border-radius:8px;padding:6px"><option value="">Ver todas las preguntas</option>${temaInfo.map(x=>`<option value="${e(x.tema)}">${e(x.tema)} · ${x.exact} etiquetadas · ${x.texto} en texto</option>`).join('')}</select><p style="font-size:11px;color:#64748b;margin-top:4px">Las cifras separan preguntas etiquetadas con el tema y coincidencias en el texto. Revisa cada pregunta antes de agregarla.</p></div>`:`<div style="margin-top:8px;font-size:12px;color:#C47A45">Sube tu plan de área (menú “Plan de área”) y aquí podrás filtrar las preguntas por los temas de tu plan.</div>`}
    <div style="max-height:460px;overflow:auto;margin-top:10px;display:grid;gap:8px">
    ${grupos.map(g=>`<div style="border:1px solid #e2e8f0;border-radius:12px;padding:8px">${g.k?`<div style="background:#f8fafc;border-radius:8px;padding:8px;font-size:13px;margin-bottom:6px"><b>${e(g.items[0].stimulus_title||'Contexto compartido')}</b> <button class="aic-link" onclick="PER.grupo('${g.k}')">☑ Marcar todo el grupo (${g.items.length})</button><div style="white-space:pre-wrap;color:#475569;margin-top:4px">${FIGH(e(g.items[0].stimulus_content))}</div></div>`:''}
      ${g.items.map(x=>`<label style="display:flex;gap:8px;align-items:flex-start;padding:4px 2px;font-size:13px;cursor:pointer"><input type="checkbox" ${Z.sel.has(x.id)?'checked':''} onchange="PER.marca('${x.id}',this.checked)"><span>${x.image_path?`<img src="${IM()}${encodeURI(x.image_path)}" style="max-width:340px;max-height:140px;object-fit:contain;display:block">`:e(x.body)}${x.difficulty?` <small style="color:#64748b">(${x.difficulty})</small>`:''}</span></label>`).join('')}</div>`).join('')||'<p style="color:#64748b;font-size:13px">No hay preguntas para esta asignatura.</p>'}</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">
     <button onclick="PER.previa()" style="padding:10px 16px;border-radius:10px;background:#168675;color:#fff;font-weight:700;border:0">👁 Vista previa</button>
     <button onclick="PER.guardar(false)" style="padding:10px 16px;border-radius:10px;background:#e2e8f0;font-weight:700;border:0">💾 Guardar borrador</button>
     ${virt?`<button onclick="PER.guardar(true)" style="padding:10px 16px;border-radius:10px;background:#168675;color:#fff;font-weight:700;border:0">✅ Guardar y publicar</button>`:`<button onclick="PER.previa()" style="padding:10px 16px;border-radius:10px;background:#168675;color:#fff;font-weight:700;border:0">🖨️ Imprimir esta prueba</button>`}</div></div>`:''}
  <div class="aic-card" style="padding:18px"><h3 style="font-weight:800;margin-bottom:10px">Mis pruebas</h3>${lista}</div></div>`;
}
async function cargarAnalisisTemas(id){
  const it=await sb.from('periodo_items').select('question_id').eq('prueba_id',id);
  if(it.error)throw it.error;
  const ids=[...new Set((it.data||[]).map(x=>x.question_id))];
  if(!ids.length)return{intentos:0,tema:[],subtema:[],competencia:[],componente:[]};
  const [ar,qr,kr]=await Promise.all([
    sb.from('periodo_intentos').select('answers').eq('prueba_id',id),
    (async()=>{let out=[];for(let i=0;i<ids.length;i+=200){const r=await sb.from('questions').select('id,topic,subtopic,competency,component,evidence').in('id',ids.slice(i,i+200));if(r.error)throw r.error;out.push(...(r.data||[]))}return{data:out}})(),
    (async()=>{let out=[];for(let i=0;i<ids.length;i+=200){const r=await sb.from('question_keys').select('question_id,correct').in('question_id',ids.slice(i,i+200));if(r.error)throw r.error;out.push(...(r.data||[]))}return{data:out}})()
  ]);
  if(ar.error)throw ar.error;
  const qmap=Object.fromEntries((qr.data||[]).map(x=>[x.id,x]));
  const kmap=Object.fromEntries((kr.data||[]).map(x=>[x.question_id,x.correct]));
  const intentos=ar.data||[];
  const maps={tema:new Map(),subtema:new Map(),competencia:new Map(),componente:new Map()};
  for(const idq of ids){
    const q=qmap[idq]||{},labels={tema:q.topic||'Sin tema clasificado',subtema:q.subtopic||'Sin subtema clasificado',competencia:q.competency||'Sin clasificar',componente:q.component||'Sin clasificar'};
    for(const dim of Object.keys(maps)){
      const label=labels[dim];let a=maps[dim].get(label);
      if(!a){a={label,preguntas:0,correctas:0,incorrectas:0,blancas:0,sinClave:0,evidencias:new Set()};maps[dim].set(label,a)}
      a.preguntas++;
      if(dim==='tema'&&q.evidence)a.evidencias.add(q.evidence);
      const key=kmap[idq];
      for(const attempt of intentos){
        const ans=attempt.answers&&attempt.answers[idq];
        if(key==null){a.sinClave++;continue}
        if(ans==null)a.blancas++;
        else if(Number(ans)===Number(key))a.correctas++;
        else a.incorrectas++;
      }
    }
  }
  const finish=m=>[...m.values()].map(x=>{
    const respuestas=x.correctas+x.incorrectas+x.blancas;
    return{...x,evidencias:[...x.evidencias],respuestas,porcentaje:respuestas?Math.round(x.correctas/respuestas*100):null};
  }).sort((a,b)=>(a.porcentaje??101)-(b.porcentaje??101));
  const result={intentos:intentos.length,tema:finish(maps.tema),subtema:finish(maps.subtema),competencia:finish(maps.competencia),componente:finish(maps.componente)};
  if(M&&M.role==='prof'){
    const t=await sb.from('periodo_pruebas').select('asignatura,grado,periodo').eq('id',id).maybeSingle();
    if(!t.error&&t.data){
      const p=await sb.from('planes_area').select('malla').eq('docente_id',M.id).eq('asignatura',t.data.asignatura).eq('grado',t.data.grado).order('anio',{ascending:false}).limit(1).maybeSingle();
      if(!p.error&&p.data){
        const periodos=Array.isArray(p.data.malla?.periodos)?p.data.malla.periodos:[],per=periodos.find(x=>Number(x.n)===Number(t.data.periodo))||periodos[Number(t.data.periodo)-1];
        for(const row of result.tema){
          const f=(per?.filas||[]).find(x=>norm(x.tema)===norm(row.label)),base=f&&f.mejoramiento_base;
          if(base&&base.prueba_id!==id&&base.porcentaje!=null&&row.porcentaje!=null){
            row.basePorcentaje=Number(base.porcentaje);row.variacion=Math.round(row.porcentaje-row.basePorcentaje);row.baseFecha=base.fecha||'';
          }
        }
      }
    }
  }
  return result;
}
function tablaAnalisis(titulo,rows,tema,id){
  const puedeMejorar=!!(tema&&M&&M.role==='prof');
  return`<div class="mt-3"><h4 class="font-semibold text-sm mb-1">${titulo}</h4><div class="aic-table-wrap"><table><thead><tr><th>CLASIFICACIÓN</th><th>PREGUNTAS</th><th>ACIERTOS</th><th>ERRORES</th><th>BLANCAS</th><th>SIN CLAVE</th><th>%</th>${tema?'<th>EVIDENCIAS</th><th>BASE</th><th>CAMBIO</th>':''}${puedeMejorar?'<th>PLAN DE MEJORA</th>':''}</tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${e(r.label)}</td><td>${r.preguntas}</td><td>${r.correctas}</td><td>${r.incorrectas}</td><td>${r.blancas}</td><td>${r.sinClave}</td><td>${r.porcentaje==null?'—':r.porcentaje+'%'}</td>${tema?`<td>${e(r.evidencias.join(' · ')||'—')}</td><td>${r.basePorcentaje==null?'—':r.basePorcentaje+'%'}</td><td>${r.variacion==null?'—':(r.variacion>0?'+':'')+r.variacion+' pp'}</td>`:''}${puedeMejorar?`<td>${r.label==='Sin tema clasificado'?'—':`<button class="aic-link" onclick="PER.enviarMejora('${id}',${i})">Registrar acción</button>`}</td>`:''}</tr>`).join('')||'<tr><td colspan="'+(tema?(puedeMejorar?11:10):7)+'">Sin datos.</td></tr>'}</tbody></table></div></div>`;
}
function detHtml(){
  const d=Z.det;if(!d.rows)return'<p style="font-size:13px">Cargando…</p>';
  const grupos=[...d.rows.reduce((m,r)=>{const p=r.profiles||{},curso=p.courses||{},grado=p.grade||curso.grade||'—',nombre=curso.name||'Sin grupo',key=grado+'|'+nombre;let a=m.get(key);if(!a){a={grado,nombre,intentos:0,alumnos:new Map()};m.set(key,a)}a.intentos++;if(r.user_id){const old=a.alumnos.get(r.user_id);a.alumnos.set(r.user_id,old==null?(Number(r.score)||0):Math.max(old,Number(r.score)||0))}return m},new Map()).values()];
  const anal=d.analisis,puedeAnalizar=!!(M&&(M.role==='prof'||M.is_admin));
  const analHtml=anal?`<div class="mt-3 p-3 rounded-xl" style="background:#f3f6f2;border:1px solid #dce7e2"><div class="text-xs text-slate-600">Análisis agregado de ${anal.intentos} intento(s). Los porcentajes se calculan sobre respuestas con clave disponible; los ítems sin clave se cuentan aparte. BASE y CAMBIO comparan con la última línea base guardada en el Plan de Área.</div>${tablaAnalisis('Desempeño por tema',anal.tema,true,d.id)}${tablaAnalisis('Desempeño por subtema',anal.subtema,false)}${tablaAnalisis('Desempeño por competencia',anal.competencia,false)}${tablaAnalisis('Desempeño por componente',anal.componente,false)}</div>`:d.cargandoAnalisis?'<p class="text-sm text-slate-500 mt-3">Calculando análisis por tema, competencia y componente…</p>':d.errorAnalisis?`<p class="text-sm text-amber-700 mt-3">${e(d.errorAnalisis)}</p>`:'';
  return`<div class="mt-3"><h4 class="font-semibold text-sm mb-1">Resumen por grupo</h4><div class="aic-table-wrap"><table><thead><tr><th>GRADO</th><th>GRUPO</th><th>ESTUDIANTES</th><th>INTENTOS</th><th>PROMEDIO MEJOR INTENTO /100</th></tr></thead><tbody>${grupos.map(g=>`<tr><td>${e(g.grado)}</td><td>${e(g.nombre)}</td><td>${g.alumnos.size}</td><td>${g.intentos}</td><td><b>${g.alumnos.size?(Array.from(g.alumnos.values()).reduce((a,b)=>a+b,0)/g.alumnos.size).toFixed(1):'—'}</b></td></tr>`).join('')||'<tr><td colspan="5">Sin grupos con resultados.</td></tr>'}</tbody></table></div></div>
  <div class="aic-table-wrap" style="margin-top:10px"><table><thead><tr><th>ESTUDIANTE</th><th>GRUPO</th><th>GRADO</th><th>ACIERTOS</th><th>NOTA /100</th><th>FECHA</th></tr></thead><tbody>${d.rows.map(r=>`<tr><td>${e(r.profiles?.full_name||'')}</td><td>${e(r.profiles?.courses?.name||'Sin grupo')}</td><td>${e(r.profiles?.grade||r.profiles?.courses?.grade||'—')}</td><td>${r.correct}/${r.total}</td><td><b>${r.score}</b></td><td>${fmtF(r.created_at)}</td></tr>`).join('')||'<tr><td colspan="6">Nadie la ha presentado.</td></tr>'}</tbody></table></div>
  <div class="mt-3">${puedeAnalizar?`<button class="aic-link" onclick="PER.analizar('${d.id}')">${anal?'Ocultar análisis por tema':'📊 Analizar por tema, competencia y componente'}</button>`:''}${puedeAnalizar?analHtml:''}</div>`;
}
/* ---------- vista estudiante ---------- */
function viewEst(){
  if(Z.res){const r=Z.res;return`<div class="aic-card" style="padding:20px"><h2 style="font-weight:800;font-size:20px">Resultado: ${e(r.titulo)}</h2><p style="font-size:34px;font-weight:900;color:#168675">${r.score} <small style="font-size:14px;color:#64748b">/ 100 · ${r.correct} de ${r.total}</small></p>
   ${r.qs.map((q,i)=>{const c=r.key[q.id],ok=r.ans[q.id]===c;return`<div style="padding:10px;border-radius:10px;margin:8px 0;background:${ok?'#ecfdf5':'#fff1f2'};font-size:13px"><b>${i+1}.</b> ${q.image_path?`<img src="${IM()}${encodeURI(q.image_path)}" style="max-width:100%">`:e(q.body)}<div>Correcta: <b>${'ABCD'[c]??'—'}</b> · Tu respuesta: <b>${r.ans[q.id]==null?'—':'ABCD'[r.ans[q.id]]}</b></div>${r.exp[q.id]?`<div style="color:#475569">💡 ${e(r.exp[q.id])}</div>`:''}</div>`}).join('')}
   <button onclick="PER.volver()" style="padding:10px 16px;border-radius:10px;background:#168675;color:#fff;border:0;font-weight:700">Volver</button></div>`}
  const R=Z.R;
  if(R){
    const q=R.qs[R.i],prev=R.qs[R.i-1],nuevoCtx=q.stimulus_content&&!(prev&&prev.grupo_key&&prev.grupo_key===q.grupo_key);
    const mm=Math.floor(R.left/60),ss=String(R.left%60).padStart(2,'0');
    const ctx=q.stimulus_content&&!q.image_path?`<div style="border:1px solid #cbd5e1;background:#f8fafc;border-radius:12px;padding:12px;margin-bottom:10px;font-size:14px;white-space:pre-wrap">${q.stimulus_title?`<b>${e(q.stimulus_title)}</b><br>`:''}${FIGH(e(q.stimulus_content))}</div>`:'';
    return`<div class="aic-card" style="padding:18px"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><b>${e(R.p.titulo)} · Pregunta ${R.i+1} de ${R.qs.length}</b><span id="perclk" style="font-family:monospace;font-size:22px;font-weight:800;color:${R.left<60?'#dc2626':'#123C35'}">${mm}:${ss}</span></div>
    <div style="display:flex;flex-wrap:wrap;gap:4px;margin:10px 0">${R.qs.map((x,k)=>`<button onclick="PER.ir(${k})" style="width:32px;height:32px;border-radius:8px;border:2px solid ${k===R.i?'#123C35':'transparent'};background:${R.ans[x.id]!=null?'#168675':'#e2e8f0'};color:${R.ans[x.id]!=null?'#fff':'#334155'};font-weight:700;font-size:12px">${k+1}</button>`).join('')}</div>
    ${ctx}${q.image_path?`<img src="${IM()}${encodeURI(q.image_path)}" style="max-width:100%;display:block;margin:0 auto 10px">`:`<p style="font-weight:600;margin-bottom:10px">${e(q.body)}</p>`}
    <div style="display:grid;gap:8px">${(q.options||[]).map((o,k)=>`<button onclick="PER.resp('${q.id}',${k})" style="text-align:left;padding:12px;border-radius:12px;border:2px solid ${R.ans[q.id]===k?'#168675':'#e2e8f0'};background:${R.ans[q.id]===k?'#edf7f3':'#fff'}"><b>${'ABCD'[k]}.</b> ${q.image_path&&/^[A-D]$/.test(o)?'':e(o)}</button>`).join('')}</div>
    <div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px"><button ${R.i?'':'disabled'} onclick="PER.ir(${R.i-1})" style="padding:8px 14px;border-radius:10px;background:#e2e8f0;border:0">← Anterior</button><button onclick="PER.fin()" style="padding:8px 14px;border-radius:10px;background:#168675;color:#fff;border:0;font-weight:700">Entregar</button><button ${R.i<R.qs.length-1?'':'disabled'} onclick="PER.ir(${R.i+1})" style="padding:8px 14px;border-radius:10px;background:#168675;color:#fff;border:0">Siguiente →</button></div></div>`;
  }
  const rows=Z.lista.map(p=>{const m=(Z.mios||[]).filter(x=>x.prueba_id===p.id),usados=m.length;
    return`<div class="aic-card" style="padding:14px;margin-bottom:10px;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center"><div><b>${e(p.titulo)}</b><div style="font-size:12px;color:#64748b">${e(p.asignatura)} · Periodo ${p.periodo} · ${p.minutos} min · cierra ${fmtF(p.cierra)}${m.length?` · mejor nota ${Math.max(...m.map(x=>+x.score))}`:''}</div></div>
    <button ${usados>=p.max_intentos?'disabled':''} onclick="PER.empezar('${p.id}')" style="padding:9px 16px;border-radius:10px;background:#168675;color:#fff;border:0;font-weight:700;opacity:${usados>=p.max_intentos?.4:1}">${usados>=p.max_intentos?'Intentos agotados':'▶ Presentar'}</button></div>`}).join('')||'<p style="color:#64748b">Tu docente aún no ha publicado exámenes.</p>';
  return`<div><h2 style="font-weight:800;font-size:20px;margin-bottom:10px">🧾 Mis exámenes virtuales</h2>${rows}</div>`;
}
function viewRec(){
  const r=Z.rec,inp='style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px"';
  const lista=Z.lista.filter(p=>p.tipo==='recuperacion').map(p=>`<div class="aic-card" style="padding:12px;margin-bottom:8px"><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center"><div><b>${e(p.titulo)}</b> <span style="font-size:12px;padding:2px 8px;border-radius:99px;background:${p.estado==='publicada'?'#dcfce7':'#e2e8f0'}">${p.estado==='publicada'?'publicada':'borrador'}</span><div style="font-size:12px;color:#64748b">${p.periodo_items?.[0]?.count||0} preguntas</div></div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="aic-link" onclick="PER.ver('${p.id}')">👁 Ver</button><button class="aic-link" onclick="PER.imp('${p.id}')">🖨️ Imprimir</button><button class="aic-link" onclick="PER.resultados('${p.id}')">📊 Resultado</button>${p.estado==='publicada'?`<button class="aic-link" onclick="PER.estado('${p.id}','cerrada')">⛔ Cerrar</button>`:`<button class="aic-link" onclick="PER.estado('${p.id}','publicada')">✅ Aplicar ahora</button>`}<button class="aic-link" style="color:#b91c1c" onclick="PER.borrar('${p.id}')">🗑</button></div></div>${Z.det&&Z.det.id===p.id?detHtml():''}</div>`).join('')||'<p style="color:#64748b;font-size:13px">Aún no has armado recuperaciones.</p>';
  return`<div style="display:grid;gap:16px"><div class="aic-card" style="padding:18px"><h2 style="font-weight:800;font-size:18px">🔁 Recuperación</h2>
  <p style="font-size:13px;color:#64748b;margin:4px 0 12px">La plataforma revisa los exámenes que hiciste de esa asignatura y periodo y, a cada estudiante que los perdió, le arma su propia recuperación con las preguntas que falló. Tú la aplicas cuando quieras.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px">
   <label style="font-size:13px">Asignatura<select ${inp} onchange="PER.recSet('asig',this.value)"><option value="">— Elegir —</option>${Z.subs.map(x=>`<option ${x.nombre===r.asig?'selected':''}>${e(x.nombre)}</option>`).join('')}</select></label>
   <label style="font-size:13px">Periodo<select ${inp} onchange="PER.recSet('periodo',this.value)">${[1,2,3,4].map(n=>`<option ${+r.periodo===n?'selected':''}>${n}</option>`).join('')}</select></label>
   <label style="font-size:13px">Pierde con menos de (%)<input type="number" min="10" max="100" ${inp} value="${r.umbral}" oninput="PER.recSet('umbral',this.value)"></label></div>
  <button onclick="PER.recArmar()" ${r.busy?'disabled':''} style="margin-top:12px;background:#168675;color:#fff;padding:11px 16px;border-radius:10px;font-weight:800">${r.busy?'⏳ Armando…':'🔁 Armar recuperaciones'}</button></div>
  <div class="aic-card" style="padding:18px"><h3 style="font-weight:800;margin-bottom:10px">Recuperaciones armadas</h3>${lista}</div></div>`}
function view(v){Z.virt=!!v;if(!isEst()&&Z.tipo==='recuperacion')return viewRec();return isEst()?viewEst():viewDoc()}
/* ---------- acciones ---------- */
const api={
  load,view,
  recSet(k,v){Z.rec[k]=v},
  async recArmar(){const r=Z.rec;if(!r.asig)return toast('⚠️','Elige la asignatura','');r.busy=true;rerender();
    const x=await sb.rpc('recuperacion_armar',{p_asignatura:r.asig,p_periodo:+r.periodo,p_umbral:+r.umbral});r.busy=false;
    if(x.error){rerender();return err(x.error)}
    const d=x.data||{};await load('recup');rerender();
    toast(d.creadas?'✅':'ℹ️',d.creadas?d.creadas+' recuperación(es) armada(s)':'No hay estudiantes por recuperar',d.creadas?'Revísalas y pulsa «Aplicar ahora» cuando quieras.':'Nadie perdió exámenes de esa asignatura y periodo con ese porcentaje.')},
  set(k,v){Z.f[k]=v;if(k==='asig'){Z.q='';Z.sel=new Set()}if(k==='periodo')refiltrar();if(['asig','periodo'].includes(k))rerender()},
  async grado(v){Z.f.grado=+v;Z.f.cursos=[];Z.q='';Z.sel=new Set();Z.banco=[];Z.bancoTodos=[];rerender();if(Z.f.asig)await cargarBanco()},
  curso(id,on){const s=new Set(Z.f.cursos);on?s.add(id):s.delete(id);Z.f.cursos=[...s]},
  banco:cargarBanco,
  buscar(v){Z.q=v;rerender();setTimeout(()=>{const i=document.querySelector('input[placeholder="Buscar…"]');if(i){i.focus();i.setSelectionRange(v.length,v.length)}},0)},
  auto(){const n=Math.max(5,Math.min(60,+document.getElementById('per_n')?.value||15));if(!Z.banco.length)return toast('⚠️','Elige asignatura y grado','Primero carga el banco de preguntas.');const p=armarAuto(n);Z.sel=new Set(p.map(x=>x.id));rerender();toast('✅','Examen armado',p.length+' preguntas repartidas por competencias.')},
  marca(id,on){on?Z.sel.add(id):Z.sel.delete(id);rerender()},
  grupo(k){Z.banco.filter(x=>x.grupo_key===k).forEach(x=>Z.sel.add(x.id));rerender()},
  previa,guardar,
  async ver(id){try{CUAD.vistaPrevia(await cargarCuad(id))}catch(x){err(x)}},
  async imp(id){try{await CUAD.imprimir(await cargarCuad(id),true)}catch(x){err(x)}},
  async estado(id,s){const r=await sb.from('periodo_pruebas').update({estado:s}).eq('id',id);if(r.error)return err(r.error);await load();rerender()},
  async borrar(id){if(!confirm('¿Borrar esta prueba y sus resultados?'))return;const r=await sb.from('periodo_pruebas').delete().eq('id',id);if(r.error)return err(r.error);await load();rerender()},
  async resultados(id){
    if(Z.det&&Z.det.id===id){Z.det=null;return rerender()}
    Z.det={id};rerender();
    const r=await sb.from('periodo_intentos').select('user_id,correct,total,score,created_at,profiles(full_name,grade,courses!profiles_course_id_fkey(name,grade))').eq('prueba_id',id).order('created_at',{ascending:false});
    if(r.error){Z.det=null;rerender();return err(r.error)}
    Z.det={id,rows:r.data||[]};rerender();
  },
  async enviarMejora(id,index){
    if(!M||M.role!=='prof'||!Z.det||Z.det.id!==id||!Z.det.analisis)return;
    if(!navigator.onLine||(window.OFFL&&window.OFFL.forzado()))return toast('⚠️','Se requiere conexión','Para evitar sobrescribir cambios recientes de la malla, registra la acción de mejoramiento cuando estés conectado a internet.');
    const row=Z.det.analisis.tema[index];if(!row||row.label==='Sin tema clasificado')return toast('⚠️','Tema sin clasificar','No se puede asociar automáticamente a una fila del Plan de Área.');
    const t=await sb.from('periodo_pruebas').select('titulo,asignatura,grado,periodo').eq('id',id).maybeSingle();if(t.error)return err(t.error);if(!t.data)return toast('⚠️','Prueba no disponible','No se encontró la evaluación.');
    const p=await sb.from('planes_area').select('id,anio,malla').eq('docente_id',M.id).eq('asignatura',t.data.asignatura).eq('grado',t.data.grado).order('anio',{ascending:false}).limit(1).maybeSingle();
    if(p.error)return err(p.error);if(!p.data)return toast('⚠️','Plan de Área no encontrado','Crea o importa el plan de esta asignatura y grado antes de registrar la acción.');
    const m=p.data.malla||{},periodos=Array.isArray(m.periodos)?m.periodos:[],per=periodos.find(x=>Number(x.n)===Number(t.data.periodo))||periodos[Number(t.data.periodo)-1];
    if(!per||!Array.isArray(per.filas))return toast('⚠️','Periodo no encontrado','El Plan de Área no tiene filas en el periodo de esta evaluación.');
    const fila=per.filas.find(x=>norm(x.tema)===norm(row.label));
    if(!fila)return toast('⚠️','Tema no coincide','No encontré una fila con ese tema exacto en el Plan de Área. No se modificó la malla.');
    const accion=prompt('Escribe la acción de mejoramiento que vas a aplicar para «'+row.label+'». Se guardará en el Plan de Área del periodo '+t.data.periodo+'.');
    if(!accion||!accion.trim())return;
    if(!confirm('¿Guardar esta acción en el Plan de Área de '+t.data.asignatura+', grado '+t.data.grado+', año '+p.data.anio+', periodo '+t.data.periodo+'?'))return;
    const fecha=new Date().toLocaleDateString('es-CO');
    const resumen='Resultado de «'+t.data.titulo+'»: '+row.correctas+'/'+row.respuestas+' respuestas correctas ('+(row.porcentaje==null?'sin porcentaje':row.porcentaje+'%')+'), '+row.preguntas+' pregunta(s).';
    const nota=fecha+' · '+resumen+'\nAcción docente: '+accion.trim();
    fila.mejoramiento=[String(fila.mejoramiento||'').trim(),nota].filter(Boolean).join('\n\n');fila.mejoramiento_estado='pendiente';fila.fecha_seguimiento='';fila.mejoramiento_base={prueba_id:id,titulo:t.data.titulo,fecha:new Date().toISOString(),porcentaje:row.porcentaje,correctas:row.correctas,respuestas:row.respuestas};
    const upd=await sb.from('planes_area').update({malla:m,updated_at:new Date().toISOString()}).eq('id',p.data.id);
    if(upd.error)return err(upd.error);
    if(upd.queued)return toast('⚠️','Acción pendiente de verificar','La conexión falló durante el guardado. Revisa la cola local antes de reenviar para evitar duplicados.');
    toast('✅','Acción registrada','Se guardó en el tema correspondiente del Plan de Área.'); 
  },
  async analizar(id){
    if(!M||!(M.role==='prof'||M.is_admin)||!Z.det||Z.det.id!==id||Z.det.cargandoAnalisis)return;
    if(Z.det.analisis){Z.det.analisis=null;Z.det.errorAnalisis=null;return rerender()}
    Z.det.cargandoAnalisis=true;Z.det.errorAnalisis=null;rerender();
    try{Z.det.analisis=await cargarAnalisisTemas(id)}
    catch(x){Z.det.errorAnalisis=x.message||'No se pudo calcular el análisis.'}
    Z.det.cargandoAnalisis=false;rerender();
  },
  async empezar(id){
    const r=await sb.rpc('periodo_preguntas',{p_prueba:id});if(r.error)return err(r.error);
    const p=r.data.prueba,qs=r.data.preguntas;
    Z.R={p:{id:p.id,titulo:p.titulo},qs,ans:{},i:0,total:p.minutos*60,left:p.minutos*60,sending:false};
    clearInterval(Z.timer);
    Z.timer=setInterval(()=>{if(!Z.R)return clearInterval(Z.timer);Z.R.left--;const c=document.getElementById('perclk');if(c){c.textContent=Math.floor(Z.R.left/60)+':'+String(Z.R.left%60).padStart(2,'0')}if(Z.R.left<=0)api.fin(true)},1000);
    rerender();
  },
  ir(k){Z.R.i=k;rerender()},
  resp(id,k){Z.R.ans[id]=k;rerender()},
  async fin(auto){
    const R=Z.R;if(!R||R.sending)return;
    if(!auto){const sin=R.qs.filter(q=>R.ans[q.id]==null).length;if(!confirm(sin?`Te faltan ${sin} pregunta(s) sin responder. ¿Entregar de todas formas?`:'¿Entregar el examen?'))return}
    R.sending=true;clearInterval(Z.timer);
    const a=Object.fromEntries(R.qs.map(q=>[q.id,R.ans[q.id]??null]));
    const r=await sb.rpc('periodo_enviar',{p_prueba:R.p.id,p_answers:a,p_seconds:R.total-Math.max(0,R.left)});
    if(r.error){R.sending=false;return err(r.error)}
    Z.res={...r.data,titulo:R.p.titulo,qs:R.qs,ans:R.ans};Z.R=null;await load();rerender();
  },
  volver(){Z.res=null;rerender()}
};
return api;
})();
