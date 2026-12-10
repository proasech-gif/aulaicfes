/* AulaICFES — Planeador "Día a día pedagógico" (formato institucional).
   Docente: lo diligencia (la plataforma llena lo que puede con su plan de área), lo envía al rector y/o coordinador, o lo imprime.
   Rector: aprueba el formato de la plataforma o sube el de su colegio, y recibe los planeadores. Coordinador: recibe y revisa. */
window.PLN=(function(){
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isDoc=()=>M&&M.role==='prof',isRec=()=>M&&M.role==='rector',isDir=()=>M&&(M.role==='rector'||M.role==='coordinador');
const R=()=>render();
const hoy=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Bogota'});
const fF=d=>d?new Date(d.length<=10?d+'T12:00:00':d).toLocaleDateString('es-CO',{day:'2-digit',month:'short',year:'numeric'}):'';
let Z={vista:'doc',hist:[],areasTbl:[],dia:0,cfg:null,lista:[],cur:null,cursos:[],planes:[],rec:[],ver:null,filtro:{q:'',asig:'',grado:'',estado:''},curri:[],curriPlanes:[],curriError:'',curriPeriodError:'',curriFiltro:{q:'',estado:''},evalCurri:[],evalError:'',mejoraCurri:[],mejoraError:'',tema:'',busy:false};
const MOM=[['Exploración','Activación de saberes previos'],['Estructuración','Construcción / explicación'],['Práctica y ejecución','Aplicación guiada o autónoma'],['Transferencia','Uso en contexto / resolución'],['Valoración y cierre','Síntesis / metacognición']];
const inp='style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font-size:14px"';
const colegio=()=>{try{return LH().l1||''}catch(x){return ''}};
function vacio(){return{fecha:hoy(),asignatura:'',grado:'',grupo:'',datos:{areas:[],pa:{},modoAreas:'una',tipo:'dia',inst:colegio(),docente:M.full_name||'',anio:String(new Date().getFullYear()),periodo:'1',fechaFirma:hoy()},id:null}}
async function load(t){
  if(t==='diario')Z.vista='diario';
  const c=await sb.from('planeador_config').select('*').eq('colegio_id',M.colegio_id||0).maybeSingle();Z.cfg=c.data||{modo:'plataforma'};
  if(isDoc()){
    const l=await sb.from('planeador_diario').select('id,fecha,asignatura,grado,grupo,estado,enviado_a,enviado_at,datos').eq('docente_id',M.id).order('fecha',{ascending:false}).order('created_at',{ascending:false}).limit(100);
    if(l.error)throw l.error;Z.lista=l.data||[];
    const cs=await sb.from('courses').select('id,name,grade').eq('teacher_id',M.id).order('grade').order('name');Z.cursos=cs.data||[];
    try{const ar=await sb.from('areas').select('nombre').order('nombre');Z.areasTbl=(ar.data||[]).map(x=>x.nombre)}catch(x){Z.areasTbl=[]}
    const p=await sb.from('planes_area').select('asignatura,grado,anio,malla').eq('docente_id',M.id);Z.planes=p.data||[];
  }else if(isDir()){const r=await sb.rpc('planeador_recibidos');if(r.error)throw r.error;Z.rec=r.data||[];await cargarSeguimientoCurricular()}
  if(isDoc()&&Z.vista==='diario')await cargaDiario();
}
async function cargaDiario(){if(!window.DOCP)await loadScript('docente.js?v=15');await DOCP.load('diario')}
/* ---------- plan de área ---------- */
function filasPlan(asig){
  const c=Z.cur;asig=asig||(c&&c.asignatura);if(!c||!asig||c.grado==='')return[];
  const p=Z.planes.filter(x=>x.asignatura===asig&&String(x.grado)===String(c.grado)).sort((a,b)=>b.anio-a.anio)[0];
  if(!p||!p.malla||!Array.isArray(p.malla.periodos))return[];
  const per=p.malla.periodos.find(x=>String(x.n)===String(c.datos.periodo))||{};
  return (per.filas||[]).filter(f=>f.tema);
}
/* ---------- formulario ---------- */
const T=(k,l,r)=>`<label style="font-size:13px;font-weight:700;display:block;margin-top:8px">${l}<textarea rows="${r||2}" ${inp} oninput="PLN.d('${k}',this.value)">${e(Z.cur.datos[k]||'')}</textarea></label>`;
const I=(k,l)=>`<label style="font-size:13px;font-weight:700">${l}<input ${inp} value="${e(Z.cur.datos[k]||'')}" oninput="PLN.d('${k}',this.value)"></label>`;
const sk=k=>(Z.cur.datos.tipo==='semana'&&Z.dia>0)?k+'_'+Z.dia:k;
const addD=(f,n)=>{const d=new Date((f||hoy())+'T12:00:00');d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA')};
const DN=['Lunes','Martes','Miércoles','Jueves','Viernes'];
const dayTabs=()=>Z.cur.datos.tipo!=='semana'?'':`<div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0">${[0,1,2,3,4].map(i=>`<button onclick="PLN.dia(${i})" style="padding:8px 12px;border-radius:8px;font-weight:700;font-size:13px;${Z.dia===i?'background:#168675;color:#fff':'background:#e2e8f0'}">${DN[i]} ${fF(addD(Z.cur.fecha,i))}</button>`).join('')}</div>`;
const grid=(n,cols,pref,fl)=>`<div class="aic-table-wrap"><table style="min-width:640px"><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${Array.from({length:n},(_,i)=>`<tr>${fl.map((f,j)=>j===0&&pref?`<td style="font-size:12px"><b>${e(pref[i][0])}</b><br>${e(pref[i][1])}</td>`:`<td><textarea rows="2" style="width:100%;border:1px solid #cbd5e1;border-radius:6px;padding:4px;font-size:13px" oninput="PLN.g('${sk(f[0])}',${i},'${f[1]}',this.value)">${e(((Z.cur.datos[sk(f[0])]||[])[i]||{})[f[1]]||'')}</textarea></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const H=t=>`<h3 style="font-weight:800;color:#123C35;margin:18px 0 6px;border-bottom:2px solid #123C35;padding-bottom:4px">${t}</h3>`;
const gl=g=>String(g)==='0'?'Transición':g+'°';
const esPrim=()=>Z.cur&&Z.cur.grado!==''&&+Z.cur.grado>=0&&+Z.cur.grado<=5;
const multi=()=>esPrim()&&Z.cur.datos.modoAreas==='varias';
const opcAreas=()=>[...new Set([...(Z.areasTbl||[]),...(M.asignaturas||[]),...(Z.cur.datos.areas||[])])].filter(Boolean).sort((a,b)=>a.localeCompare(b,'es'));
const PAF=[['unidad','Unidad / tema',1],['estandares','Estándar(es) / referente(s)',2],['dba','DBA relacionado(s)',2],['competencias','Competencia(s)',1],['aprendizajes','Aprendizaje(s) esperado(s)',2],['evidencias','Evidencia(s) de aprendizaje',2],['objetivo','Objetivo de aprendizaje del área',2]];
function bloqueAreas(){
  const c=Z.cur,sel=c.datos.areas||[];
  const chk=`<div style="background:#edf7f3;border:1px solid #9acbbc;border-radius:10px;padding:10px;margin-top:6px"><b style="font-size:13px">Áreas que vas a trabajar juntas</b> <span style="font-size:12px;color:#64748b">(marca una o varias)</span><div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:6px">${opcAreas().map(a=>`<label style="font-size:13px"><input type="checkbox" ${sel.includes(a)?'checked':''} onchange="PLN.area('${e(a).replace(/'/g,'&#39;')}',this.checked)"> ${e(a)}</label>`).join('')}</div></div>`;
  const blq=sel.map(a=>{const p=(c.datos.pa||{})[a]||{},filas=filasPlan(a);
    return`<div style="border:1.5px solid #cbd5e1;border-radius:12px;padding:10px;margin-top:10px;background:#fcfdff"><b style="color:#123C35">${e(a)}</b>
    ${filas.length?`<select ${inp} style="margin:6px 0" onchange="PLN.temaA('${e(a).replace(/'/g,'&#39;')}',this.value)"><option value="">— Elige el tema desde tu plan de área —</option>${filas.map((f,i)=>`<option value="${i}">${e(f.tema)}</option>`).join('')}</select>`:''}
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px">${PAF.map(f=>`<label style="font-size:12.5px;font-weight:700">${f[1]}<textarea rows="${f[2]}" ${inp} oninput="PLN.pa('${e(a).replace(/'/g,'&#39;')}','${f[0]}',this.value)">${e(p[f[0]]||'')}</textarea></label>`).join('')}</div></div>`}).join('');
  return chk+(sel.length?blq:'<p style="font-size:12.5px;color:#64748b;margin-top:6px">Marca al menos un área para empezar.</p>')}
function form(){
  const c=Z.cur,asigs=[...new Set([...(M.asignaturas||[]),c.asignatura])].filter(Boolean);
  const grados=[...new Set(Z.cursos.map(x=>x.grade))],grupos=Z.cursos.filter(x=>String(x.grade)===String(c.grado));
  const filas=filasPlan();
  return`<div class="aic-card" style="padding:16px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><h2 style="font-weight:800;font-size:20px">📓 Día a día pedagógico</h2><button class="aic-link" onclick="PLN.cerrar()" style="font-size:14px">← Volver a mis planeadores</button></div>
  ${H('1. IDENTIFICACIÓN INSTITUCIONAL')}<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">${I('inst','Institución educativa')}${I('sede','Sede / jornada')}${I('anio','Año lectivo')}${I('docente','Docente')}
   ${multi()?`<div style="font-size:13px;font-weight:700">Áreas<div style="font-weight:400;padding:9px 0">${e(c.asignatura||'Marca las áreas abajo')}</div></div>`:`<label style="font-size:13px;font-weight:700">Área / asignatura<select ${inp} onchange="PLN.top('asignatura',this.value)"><option value="">Elige…</option>${asigs.map(a=>`<option ${a===c.asignatura?'selected':''}>${e(a)}</option>`).join('')}</select></label>`}
   <label style="font-size:13px;font-weight:700">Grado<select ${inp} onchange="PLN.top('grado',this.value)"><option value="">Elige…</option>${grados.map(g=>`<option value="${g}" ${String(g)===String(c.grado)?'selected':''}>${gl(g)}</option>`).join('')}</select></label>
   ${esPrim()?`<label style="font-size:13px;font-weight:700">Se planea<select ${inp} onchange="PLN.modoAreas(this.value)"><option value="una" ${!multi()?'selected':''}>Un área o asignatura</option><option value="varias" ${multi()?'selected':''}>Varias áreas juntas (primaria)</option></select></label>`:''}
   <label style="font-size:13px;font-weight:700">Grupo<select ${inp} onchange="PLN.top('grupo',this.value)"><option value="">Elige…</option>${grupos.map(g=>`<option ${g.name===c.grupo?'selected':''}>${e(g.name)}</option>`).join('')}</select></label>
   <label style="font-size:13px;font-weight:700">Se diligencia<select ${inp} onchange="PLN.tipo(this.value)"><option value="dia" ${c.datos.tipo!=='semana'?'selected':''}>Por día</option><option value="semana" ${c.datos.tipo==='semana'?'selected':''}>Por semana</option></select></label>
   <label style="font-size:13px;font-weight:700">${c.datos.tipo==='semana'?'Semana desde (lunes)':'Fecha'}<input type="date" ${inp} value="${c.fecha}" onchange="PLN.top('fecha',this.value)"></label>${c.datos.tipo==='semana'?`<div style="font-size:13px;font-weight:700;align-self:end;padding-bottom:10px">hasta ${fF(addD(c.fecha,4))}</div>`:''}
   <label style="font-size:13px;font-weight:700">Período<select ${inp} onchange="PLN.d('periodo',this.value);PLN.rr()">${[1,2,3,4].map(n=>`<option ${String(c.datos.periodo)===String(n)?'selected':''}>${n}</option>`).join('')}</select></label>
   ${I('sesion','Clase / sesión N.º')}${I('duracion','Duración')}${I('horario','Horario')}</div>
  ${H('2. ARTICULACIÓN CURRICULAR Y REFERENTES DE APRENDIZAJE')}
  ${multi()?bloqueAreas():`${filas.length?`<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:10px;font-size:13px"><b>Desde tu plan de área</b> (período ${e(c.datos.periodo)}): elige el tema de hoy y la plataforma llena lo que pueda.<br><select ${inp} style="margin-top:6px" onchange="PLN.tema(this.value)"><option value="">— Elige el tema —</option>${filas.map((f,i)=>`<option value="${i}" ${String(Z.tema)===String(i)?'selected':''}>${e(f.tema)}</option>`).join('')}</select></div>`:`<p style="font-size:12px;color:#64748b">Si subes y llenas tu <b>Plan de área</b> para esta asignatura y grado, aquí podrás elegir el tema y se llenarán solos los estándares, los aprendizajes y las evidencias.</p>`}
  <label style="font-size:13px;font-weight:700;display:block;margin-top:8px">Unidad / tema <span style="font-weight:400;color:#168675">(escribe el tema y la plataforma llena el resto)</span><textarea rows="1" ${inp} oninput="PLN.d('unidad',this.value)" onchange="PLN.auto(this.value)">${e(c.datos.unidad||'')}</textarea></label>${T('estandares','Estándar(es) / referente(s)')}${T('dba','DBA relacionado(s)')}${T('competencias','Competencia(s)',1)}${T('componente','Componente / proceso',1)}${T('aprendizajes','Aprendizaje(s) esperado(s)')}${T('evidencias','Evidencia(s) de aprendizaje')}`}
  ${H('3. PROPÓSITO Y PREPARACIÓN DE LA CLASE')}${T('objetivo','Objetivo de aprendizaje')}${T('desempenos','Desempeño(s) esperado(s)')}${T('previos','Saberes previos',1)}${T('recursos','Recursos y materiales',1)}${T('estrategia','Estrategia metodológica',1)}
  ${H('4. SECUENCIA DIDÁCTICA '+(c.datos.tipo==='semana'?'DE LA SEMANA (por día)':'DE LA JORNADA'))}${dayTabs()}${grid(5,['Momento','Actividades / consignas','Tiempo','Recursos','Evidencia o producto'],MOM,[['s4','m'],['s4','act'],['s4','t'],['s4','rec'],['s4','ev']])}
  ${H('5. REGISTRO DEL DESARROLLO REAL DE LA CLASE')}${dayTabs()}<p style="font-size:12px;color:#64748b">Se diligencia durante o al finalizar la jornada.</p>${grid(4,['Hora / bloque','Actividad desarrollada','Estrategia aplicada','Participación del grupo','Observaciones / ajustes'],null,[['s5','h'],['s5','act'],['s5','est'],['s5','part'],['s5','obs']])}
  ${H('6. EVALUACIÓN FORMATIVA Y RESULTADOS')}${grid(3,['Criterio de evaluación','Instrumento / técnica','Resultado / nivel de avance','Evidencia observada'],null,[['s6','c'],['s6','i'],['s6','r'],['s6','e']])}${T('logros','Logros alcanzados')}${T('dificultades','Dificultades de aprendizaje')}${T('retro','Retroalimentación brindada',1)}
  ${H('7. ATENCIÓN A LA DIVERSIDAD, APOYOS Y SEGUIMIENTO')}${T('apoyo','Estudiantes que requieren apoyo',1)}${T('barreras','Barreras / necesidades identificadas',1)}${T('ajustes','Ajustes razonables / apoyos implementados')}${T('compromisos','Compromisos o remisiones (si aplica)',1)}
  ${H('8. CONVIVENCIA, PARTICIPACIÓN Y CLIMA DE AULA')}${T('situaciones','Situaciones relevantes')}${T('acuerdos','Acuerdos y compromisos',1)}${T('obsconv','Observaciones sobre participación y convivencia',1)}
  ${H('9. REFLEXIÓN PEDAGÓGICA Y ACCIONES DE MEJORAMIENTO')}${T('funciono','¿Qué funcionó y por qué?')}${T('ajustar','¿Qué debe ajustarse?')}${T('proxima','Acciones para la próxima clase')}${T('refuerzo','Actividad de refuerzo / profundización',1)}
  ${H('10. CIERRE Y VALIDACIÓN')}${T('obsgen','Observaciones generales')}<p style="font-size:13px;margin-top:8px">Firma del docente: <b>${e(c.datos.docente||M.full_name)}</b> · Fecha: ${fF(c.datos.fechaFirma||hoy())}</p>
  ${acciones(c.id)}</div>`;
}
function acciones(){
  const c=Z.cur,env=c.id&&c.estado&&c.estado!=='borrador';
  return`<div style="position:sticky;bottom:0;background:#fff;border-top:1px solid #e2e8f0;margin-top:16px;padding:10px 0;display:flex;flex-wrap:wrap;gap:8px">
   <button onclick="PLN.guardar()" style="background:#168675;color:#fff;padding:11px 16px;border-radius:10px;font-weight:800">💾 Guardar</button>
   <button onclick="PLN.vista()" style="background:#475569;color:#fff;padding:11px 16px;border-radius:10px;font-weight:800">👁 Vista previa</button> <button onclick="PLN.imprimir()" style="background:#e2e8f0;padding:11px 16px;border-radius:10px;font-weight:800">🖨️ Imprimir</button>
   <button onclick="PLN.traerDiario()" style="background:#e4f1ec;color:#123C35;padding:11px 16px;border-radius:10px;font-weight:800">⬇ Traer del diario de campo</button>
   <span style="align-self:center;font-size:13px;font-weight:700;margin-left:6px">📤 Enviar a:</span>
   <button onclick="PLN.enviar(['rector'])" style="background:#168675;color:#fff;padding:11px 14px;border-radius:10px;font-weight:700">Rector</button>
   <button onclick="PLN.enviar(['coordinador'])" style="background:#168675;color:#fff;padding:11px 14px;border-radius:10px;font-weight:700">Coordinador</button>
   <button onclick="PLN.enviar(['rector','coordinador'])" style="background:#168675;color:#fff;padding:11px 14px;border-radius:10px;font-weight:700">Ambos</button>
   ${env?`<span style="align-self:center;font-size:12px;color:#64748b">Ya enviado a ${e((c.enviado_a||[]).join(' y '))}</span>`:''}</div>`;
}
/* ---------- formato propio ---------- */
function formPropio(){
  const c=Z.cur;
  return`<div class="aic-card" style="padding:16px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap"><h2 style="font-weight:800;font-size:20px">📓 Planeador con el formato de tu colegio</h2><button class="aic-link" onclick="PLN.cerrar()" style="font-size:14px">← Volver</button></div>
   <p style="font-size:13px;margin:8px 0">Tu rector pidió usar el formato propio del colegio. 1) Descárgalo, 2) diligéncialo en tu computador, 3) súbelo aquí y 4) envíalo.</p>
   <p><button onclick="PLN.formato()" style="background:#168675;color:#fff;padding:10px 14px;border-radius:10px;font-weight:700">⬇ Descargar formato del colegio</button></p>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:10px"><label style="font-size:13px;font-weight:700">Fecha<input type="date" ${inp} value="${c.fecha}" onchange="PLN.top('fecha',this.value)"></label><label style="font-size:13px;font-weight:700">Asignatura<input ${inp} value="${e(c.asignatura)}" oninput="PLN.top('asignatura',this.value,1)"></label><label style="font-size:13px;font-weight:700">Grado<input ${inp} value="${e(c.grado)}" oninput="PLN.top('grado',this.value,1)"></label><label style="font-size:13px;font-weight:700">Grupo<input ${inp} value="${e(c.grupo)}" oninput="PLN.top('grupo',this.value,1)"></label></div>
   <label style="font-size:13px;font-weight:700;display:block;margin-top:10px">Tu planeador diligenciado (PDF o Word)<input id="pl_file" type="file" accept=".pdf,.doc,.docx" ${inp}></label>
   ${c.datos.archivo?`<p style="font-size:13px;margin-top:6px">📎 Subido: <b>${e(c.datos.archivo.nombre)}</b></p>`:''}
   ${acciones()}</div>`;
}
/* ---------- impresión ---------- */
function PLN_M(h){const o=document.getElementById('pln-m');if(o)o.remove();const d=document.createElement('div');d.id='pln-m';d.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:9999;display:flex;align-items:center;justify-content:center;padding:12px';
  d.innerHTML='<div style="background:#fff;border-radius:14px;max-width:960px;width:100%;max-height:94vh;overflow:auto;padding:14px"><div style="text-align:right;margin-bottom:6px;position:sticky;top:0"><button onclick="document.getElementById(\'pln-m\').remove()" style="background:#475569;color:#fff;padding:10px 14px;border-radius:10px;font-weight:800">Cerrar</button></div>'+h+'</div>';document.body.appendChild(d)}
function printHtml(p){
  const d=p.datos||{},v=k=>e(d[k]||''),c=`style="border:1px solid #000;padding:4px 6px;vertical-align:top;text-align:justify"`,h=`style="border:1px solid #000;padding:4px 6px;background:#f3f6f2;font-weight:700;width:30%"`,th=`style="border:1px solid #000;padding:4px;background:#123C35;color:#fff;font-size:12pt"`;
  const row=(l,k)=>`<tr><td ${h}>${l}</td><td ${c}>${v(k)||'&nbsp;'}</td></tr>`;
  const tb=(cols,key,n,pref)=>`<table style="width:100%;border-collapse:collapse;font-size:12pt"><tr>${cols.map(x=>`<th ${th}>${x}</th>`).join('')}</tr>${Array.from({length:n},(_,i)=>{const r=(d[key]||[])[i]||{};const ks=Object.keys(pref?{m:1,act:1,t:1,rec:1,ev:1}:String(key).startsWith('s5')?{h:1,act:1,est:1,part:1,obs:1}:{c:1,i:1,r:1,e:1});return`<tr>${ks.map(k=>k==='m'&&pref?`<td ${c}><b>${e(MOM[i][0])}</b><br>${e(MOM[i][1])}</td>`:`<td ${c}>${e(r[k]||'')||'&nbsp;'}<br><br></td>`).join('')}</tr>`}).join('')}</table>`;
  const sec=t=>`<div style="font-weight:700;color:#123C35;margin:12px 0 4px;font-size:12pt">${t}</div>`;
  const tab=rows=>`<table style="width:100%;border-collapse:collapse;font-size:12pt">${rows}</table>`;
  return`<div class="pg" style="font-family:Arial,Helvetica,sans-serif;font-size:12pt;text-align:justify;color:#000"><div style="text-align:center;font-weight:700;color:#123C35;font-size:12pt">FORMATO INSTITUCIONAL DE PLANEACIÓN Y SEGUIMIENTO DIARIO DE CLASE</div><div style="text-align:center;font-weight:800;color:#123C35;font-size:18pt">DÍA A DÍA PEDAGÓGICO</div><div style="text-align:center;font-style:italic;font-size:12pt;color:#555">Instrumento para planear, registrar, valorar y mejorar los procesos de enseñanza y aprendizaje</div>
  ${sec('1. IDENTIFICACIÓN INSTITUCIONAL')}${tab(row('Institución educativa','inst')+row('Sede / jornada','sede')+`<tr><td ${h}>Año lectivo</td><td ${c}>${v('anio')}</td></tr>`+row('Docente','docente')+`<tr><td ${h}>Área / asignatura</td><td ${c}>${e(p.asignatura||'')} · Grado: ${e(p.grado||'')} · Grupo: ${e(p.grupo||'')}</td></tr><tr><td ${h}>Fecha</td><td ${c}>${fF(p.fecha)}${d.tipo==='semana'?' al '+fF(addD(p.fecha,4))+' (semana)':''} · Período: ${v('periodo')} · Clase / sesión N.º: ${v('sesion')}</td></tr>`+row('Duración','duracion')+row('Horario','horario'))}
  ${sec('2. ARTICULACIÓN CURRICULAR Y REFERENTES DE APRENDIZAJE')}${(d.modoAreas==='varias'&&(d.areas||[]).length)?(d.areas||[]).map(a=>{const q=(d.pa||{})[a]||{};const r=(l,k)=>`<tr><td ${h}>${l}</td><td ${c}>${e(q[k]||'')||'&nbsp;'}</td></tr>`;return`<div style="font-weight:700;margin:6px 0 2px;font-size:12pt">Área: ${e(a)}</div>`+tab(r('Unidad / tema','unidad')+r('Estándar(es) / referente(s)','estandares')+r('DBA relacionado(s)','dba')+r('Competencia(s)','competencias')+r('Aprendizaje(s) esperado(s)','aprendizajes')+r('Evidencia(s) de aprendizaje','evidencias')+r('Objetivo del área','objetivo'))}).join(''):tab(row('Unidad / tema','unidad')+row('Estándar(es) / referente(s)','estandares')+row('DBA relacionado(s)','dba')+row('Competencia(s)','competencias')+row('Componente / proceso','componente')+row('Aprendizaje(s) esperado(s)','aprendizajes')+row('Evidencia(s) de aprendizaje','evidencias'))}
  ${sec('3. PROPÓSITO Y PREPARACIÓN DE LA CLASE')}${tab(row('Objetivo de aprendizaje','objetivo')+row('Desempeño(s) esperado(s)','desempenos')+row('Saberes previos','previos')+row('Recursos y materiales','recursos')+row('Estrategia metodológica','estrategia'))}
  ${(d.tipo==='semana'?[0,1,2,3,4]:[0]).map(i=>sec('4. SECUENCIA DIDÁCTICA '+(d.tipo==='semana'?'· '+DN[i]+' '+fF(addD(p.fecha,i)):'DE LA JORNADA'))+tb(['Momento','Actividades / consignas','Tiempo','Recursos','Evidencia o producto'],i?'s4_'+i:'s4',5,true)).join('')}</div>
  <div class="pg" style="font-family:Arial,Helvetica,sans-serif;font-size:12pt;text-align:justify;color:#000">${(d.tipo==='semana'?[0,1,2,3,4]:[0]).map(i=>sec('5. REGISTRO DEL DESARROLLO REAL DE LA CLASE'+(d.tipo==='semana'?' · '+DN[i]:''))+tb(['Hora / bloque','Actividad desarrollada','Estrategia aplicada','Participación del grupo','Observaciones / ajustes'],i?'s5_'+i:'s5',4)).join('')}
  ${sec('6. EVALUACIÓN FORMATIVA Y RESULTADOS')}${tb(['Criterio de evaluación','Instrumento / técnica','Resultado / nivel de avance','Evidencia observada'],'s6',3)}${tab(row('Logros alcanzados','logros')+row('Dificultades de aprendizaje','dificultades')+row('Retroalimentación brindada','retro'))}
  ${sec('7. ATENCIÓN A LA DIVERSIDAD, APOYOS Y SEGUIMIENTO')}${tab(row('Estudiantes que requieren apoyo','apoyo')+row('Barreras / necesidades identificadas','barreras')+row('Ajustes razonables / apoyos implementados','ajustes')+row('Compromisos o remisiones (si aplica)','compromisos'))}
  ${sec('8. CONVIVENCIA, PARTICIPACIÓN Y CLIMA DE AULA')}${tab(row('Situaciones relevantes','situaciones')+row('Acuerdos y compromisos','acuerdos')+row('Observaciones sobre participación y convivencia','obsconv'))}
  ${sec('9. REFLEXIÓN PEDAGÓGICA Y ACCIONES DE MEJORAMIENTO')}${tab(row('¿Qué funcionó y por qué?','funciono')+row('¿Qué debe ajustarse?','ajustar')+row('Acciones para la próxima clase','proxima')+row('Actividad de refuerzo / profundización','refuerzo'))}
  ${sec('10. CIERRE Y VALIDACIÓN')}${tab(row('Observaciones generales','obsgen')+`<tr><td ${h}>Firma del docente</td><td ${c}>${v('docente')} · Fecha: ${fF(d.fechaFirma||p.fecha)}</td></tr><tr><td ${h}>Revisión / firma de coordinación (si aplica)</td><td ${c}>${p.revisado_at?'Revisado el '+fF(p.revisado_at):'&nbsp;<br><br>'}</td></tr>`)}
  <div style="text-align:center;font-size:8pt;font-style:italic;color:#555;margin-top:14px">Documento de uso pedagógico institucional | Ajustar a los acuerdos del PEI, SIEE, plan de estudios y orientaciones vigentes</div></div>`;
}
/* ---------- vistas ---------- */
function fmtPrev(){
  return`<div style="margin-top:12px;border:1.5px solid #9acbbc;background:#f3f6f2;border-radius:12px;padding:12px">
  <b style="font-size:14px">📄 Así se ve el formato de la plataforma</b>
  <p style="font-size:12.5px;color:#334155;margin:4px 0 8px">Está elaborado con la normativa del Ministerio de Educación Nacional (MEN): Decreto 1075 de 2015 (Decreto Único Reglamentario del sector educación), Decreto 1290 de 2009 y el SIEE de cada institución (evaluación), Estándares Básicos de Competencias y Derechos Básicos de Aprendizaje (DBA), Decreto 1421 de 2017 (DUA y PIAR para la inclusión) y Ley 1620 de 2013 (convivencia). Los docentes lo diligencian en pantalla, lo envían al rector o coordinador y también pueden imprimirlo.</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button onclick="PLN.verFmt()" style="background:#168675;color:#fff;padding:9px 14px;border-radius:10px;font-weight:800">👁 ${Z.verFmt?'Ocultar formato':'Ver el formato'}</button><button onclick="PLN.imprimirFmt()" style="background:#168675;color:#fff;padding:9px 14px;border-radius:10px;font-weight:800">🖨️ Imprimir formato en blanco</button></div>
  ${Z.verFmt?`<div style="margin-top:10px;max-height:65vh;overflow:auto;border:1px solid #cbd5e1;background:#fff;padding:10px">${printHtml({datos:{}})}</div>`:''}</div>`;
}
function cfgPanel(){
  const c=Z.cfg||{modo:'plataforma'};
  return`${seguimiento}<div class="aic-card" style="padding:16px;margin-bottom:14px"><h3 style="font-weight:800">⚙ Formato del planeador de tu colegio</h3>
  <label style="display:flex;gap:8px;margin-top:8px;font-size:14px"><input type="radio" name="pl_m" ${c.modo!=='propio'?'checked':''} onchange="PLN.modo('plataforma')"> <span><b>Usar el formato de la plataforma</b> (Día a día pedagógico, ya diseñado y diligenciable en pantalla)</span></label>
  <label style="display:flex;gap:8px;margin-top:8px;font-size:14px"><input type="radio" name="pl_m" ${c.modo==='propio'?'checked':''} onchange="PLN.modo('propio')"> <span><b>Usar el formato de mi colegio</b> (subo mi archivo; los docentes lo descargan, lo diligencian y lo suben aquí)</span></label>
  ${c.modo!=='propio'?fmtPrev():''}
  ${c.modo==='propio'?`<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input id="pl_fmt" type="file" accept=".pdf,.doc,.docx" style="border:1px solid #cbd5e1;border-radius:8px;padding:8px"><button onclick="PLN.subirFmt()" style="background:#168675;color:#fff;padding:10px 14px;border-radius:10px;font-weight:700">⬆ Subir formato</button>${c.archivo_nombre?`<span style="font-size:13px">Actual: <b>${e(c.archivo_nombre)}</b></span>`:'<span style="font-size:13px;color:#b45309">Aún no has subido el formato.</span>'}</div>`:''}</div>`;
}

async function cargarSeguimientoCurricular(){
  Z.curri=[];Z.curriError='';
  const anio=new Date().getFullYear();
  try{
    const r=await sb.from('planeaciones').select('id,docente_id,fecha,curso,asignatura,tema,estado,cumplimiento').eq('colegio_id',M.colegio_id).gte('fecha',anio+'-01-01').lte('fecha',anio+'-12-31').order('fecha',{ascending:false}).limit(5000);
    if(r.error)throw r.error;
    const rows=r.data||[],ids=[...new Set(rows.map(x=>x.docente_id).filter(Boolean))];
    const nombres={};
    if(ids.length){const pr=await sb.from('profiles').select('id,full_name').in('id',ids);if(pr.error)throw pr.error;(pr.data||[]).forEach(x=>nombres[x.id]=x.full_name||'Docente sin nombre')}
    const pa=await sb.from('planes_area').select('docente_id,asignatura,grado,anio,malla').eq('colegio_id',M.colegio_id).eq('anio',anio).limit(3000);
    if(pa.error)throw pa.error;
    const idsPlanes=[...new Set((pa.data||[]).map(x=>x.docente_id).filter(id=>id&&!nombres[id]))];
    if(idsPlanes.length){const pr2=await sb.from('profiles').select('id,full_name').in('id',idsPlanes);if(pr2.error)throw pr2.error;(pr2.data||[]).forEach(x=>nombres[x.id]=x.full_name||'Docente sin nombre')}
    const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLocaleLowerCase('es').replace(/\s+/g,' ').trim(),temas=new Map(),planDetalle=[];
    (pa.data||[]).forEach(p=>{const key=[p.docente_id,norm(p.asignatura),String(p.grado)].join('|');const perRows=(p.malla&&Array.isArray(p.malla.periodos)?p.malla.periodos:[]);const ts=perRows.flatMap(per=>(per.filas||[]).map(x=>norm(x.tema)).filter(Boolean));temas.set(key,ts);perRows.forEach(per=>(per.filas||[]).filter(x=>String(x.tema||'').trim()).forEach(x=>planDetalle.push({docente_id:p.docente_id,docente:nombres[p.docente_id]||'Docente sin nombre',asignatura:p.asignatura,grado:p.grado,periodo:Number(per.n)||null,tema:x.tema,estandar:x.estandar||'',dba:x.dba||'',indicador:x.indicador||'',evaluacion:x.evaluacion||''}))) });
    Z.curriPlanes=planDetalle;
    Z.curriPeriodError='';
    const periodosPorDia=new Map();
    try{
      const dr=await sb.from('planeador_diario').select('docente_id,fecha,asignatura,grado,datos,estado,updated_at').eq('colegio_id',M.colegio_id).gte('fecha',anio+'-01-01').lte('fecha',anio+'-12-31').order('updated_at',{ascending:true}).limit(3000);
      if(dr.error)throw dr.error;
      (dr.data||[]).forEach(d=>{const per=Number(d.datos&&d.datos.periodo);if(!d.docente_id||!d.fecha||!Number.isInteger(per)||per<1||per>4)return;const base=[d.docente_id,norm(d.asignatura),String(d.grado)];const days=d.datos&&d.datos.tipo==='semana'?5:1;for(let i=0;i<days;i++){const dt=new Date(String(d.fecha)+'T00:00:00Z');dt.setUTCDate(dt.getUTCDate()+i);const day=dt.toISOString().slice(0,10);periodosPorDia.set([...base,day].join('|'),per)}});
    }catch(periodErr){Z.curriPeriodError=periodErr&&periodErr.message?periodErr.message:'No fue posible consultar planeadores enviados para identificar períodos'}
    Z.curri=rows.map(x=>{const g=String(parseInt(String(x.curso||''),10)),key=[x.docente_id,norm(x.asignatura),g].join('|'),ts=temas.get(key)||[],tema=norm(x.tema),periodo=periodosPorDia.get([x.docente_id,norm(x.asignatura),g,x.fecha].join('|'))||null,delPeriodo=periodo?planDetalle.filter(f=>[f.docente_id,norm(f.asignatura),String(f.grado)].join('|')===key&&String(f.periodo)===String(periodo)):[];const match=(list)=>!!tema&&list.some(f=>{const t=norm(f.tema);return t&&(t===tema||(t.length>=12&&tema.length>=12&&(t.includes(tema)||tema.includes(t))))});return {...x,docente:nombres[x.docente_id]||'Docente sin nombre',grado:g==='NaN'?'':g,tienePlan:temas.has(key),coincide:!!tema&&ts.some(t=>t===tema||(t.length>=12&&tema.length>=12&&(t.includes(tema)||tema.includes(t)))),periodo,coincidePeriodo:periodo?match(delPeriodo):false}});
    Z.evalCurri=[];Z.evalError='';
    try{
      const ev=await sb.from('periodo_pruebas').select('id,docente_id,titulo,asignatura,grado,periodo,estado').limit(2000);
      if(ev.error)throw ev.error;
      const pruebas=ev.data||[],pids=pruebas.map(x=>x.id),idsEv=[...new Set(pruebas.map(x=>x.docente_id).filter(id=>id&&!nombres[id]))];
      if(idsEv.length){const pr3=await sb.from('profiles').select('id,full_name').in('id',idsEv);if(pr3.error)throw pr3.error;(pr3.data||[]).forEach(x=>nombres[x.id]=x.full_name||'Docente sin nombre')}
      let intentos=[];
      if(pids.length){const ir=await sb.from('periodo_intentos').select('prueba_id,score,created_at').in('prueba_id',pids).limit(10000);if(ir.error)throw ir.error;intentos=ir.data||[]}
      const byTest=new Map();
      intentos.forEach(x=>{const a=byTest.get(x.prueba_id)||{n:0,s:0,ns:0};a.n++;if(x.score!==null&&x.score!==undefined&&x.score!==''&&Number.isFinite(Number(x.score))){a.s+=Number(x.score);a.ns++}byTest.set(x.prueba_id,a)});
      Z.evalCurri=pruebas.map(x=>{const a=byTest.get(x.id)||{n:0,s:0,ns:0};return {docente_id:x.docente_id,docente:nombres[x.docente_id]||'Docente sin nombre',asignatura:x.asignatura||'Sin asignatura',grado:x.grado,periodo:x.periodo,estado:x.estado||'Sin estado',intentos:a.n,sumaPuntajes:a.s,nPuntajes:a.ns,titulo:x.titulo||'Evaluación sin título'}});
    }catch(evErr){Z.evalError=evErr&&evErr.message?evErr.message:'No fue posible consultar evaluaciones autorizadas';Z.evalCurri=[]}
    Z.mejoraCurri=[];Z.mejoraError='';
    try{
      const mr=await sb.from('planes_mejora').select('docente_id,asignatura,periodo,anio,estado,created_at,enviado_at').eq('colegio_id',M.colegio_id).eq('anio',anio).order('created_at',{ascending:false}).limit(3000);
      if(mr.error)throw mr.error;
      const mejoraRows=mr.data||[],idsMejora=[...new Set(mejoraRows.map(x=>x.docente_id).filter(id=>id&&!nombres[id]))];
      if(idsMejora.length){const pr4=await sb.from('profiles').select('id,full_name').in('id',idsMejora);if(pr4.error)throw pr4.error;(pr4.data||[]).forEach(x=>nombres[x.id]=x.full_name||'Docente sin nombre')}
      Z.mejoraCurri=mejoraRows.map(x=>({...x,docente:nombres[x.docente_id]||'Docente sin nombre'}));
    }catch(mejErr){Z.mejoraError=mejErr&&mejErr.message?mejErr.message:'No fue posible consultar los planes de mejoramiento';Z.mejoraCurri=[]}

  }catch(err){Z.curriError=err&&err.message?err.message:'No fue posible consultar el seguimiento curricular.';Z.curri=[]}
}
function exportarCumplimientoPeriodo(){
  const norm=s=>String(s||'').trim().toLocaleLowerCase('es');
  const groups=new Map();
  (Z.curriPlanes||[]).forEach(p=>{const key=[p.docente_id,p.asignatura,p.grado,p.periodo].join('|');const a=groups.get(key)||{docente:p.docente,asignatura:p.asignatura,grado:p.grado,periodo:p.periodo,temas:new Map(),dba:new Set(),estandares:new Set(),refPendientes:new Set()};a.temas.set(norm(p.tema),p.tema);if(p.dba)a.dba.add(p.dba);if(p.estandar){a.estandares.add(p.estandar);if(/por verificar|pendiente de validar|por validar/i.test(p.estandar))a.refPendientes.add(p.estandar)}groups.set(key,a)});
  const data=[...groups.values()].map(p=>{const acts=(Z.curri||[]).filter(x=>x.docente===p.docente&&x.asignatura===p.asignatura&&String(x.grado)===String(p.grado)&&String(x.periodo)===String(p.periodo));const dictadas=acts.filter(x=>x.estado==='dictada');const match=[...p.temas.keys()].filter(t=>dictadas.some(x=>{const z=norm(x.tema);return z&&(z===t||(z.length>=12&&t.length>=12&&(z.includes(t)||t.includes(z))))}));return [p.docente,p.asignatura,p.grado,p.periodo,p.temas.size,match.length,acts.length,dictadas.length,p.dba.size,p.estandares.size,p.refPendientes.size]});
  if(!data.length){toast('ℹ️','Sin datos','No hay planes de área por período para exportar.');return}
  const heads=['Docente','Asignatura','Grado','Período','Temas programados','Temas con coincidencia en clases dictadas','Clases con período trazable','Clases dictadas','DBA consignados','Estándares escritos en malla','Referentes marcados por verificar'];
  const cell=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  const csv='\uFEFF'+[heads.map(cell).join(';'),...data.map(r=>r.map(cell).join(';'))].join('\r\n');
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='kairuna_cumplimiento_plan_area_'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);toast('⬇️','Exportación lista',data.length+' filas de cumplimiento por período exportadas.');
}
function seguimientoCurricular(){
  const rows=Z.curri||[],f=Z.curriFiltro||(Z.curriFiltro={q:'',estado:''}),q=String(f.q||'').trim().toLocaleLowerCase('es');
  const vis=rows.filter(x=>(!q||[x.docente,x.asignatura,x.curso,x.tema].some(v=>String(v||'').toLocaleLowerCase('es').includes(q)))&&(!f.estado||x.estado===f.estado));
  const counts={dictada:0,pendiente:0,no_dictada:0,reprogramada:0};rows.forEach(x=>{if(Object.prototype.hasOwnProperty.call(counts,x.estado))counts[x.estado]++});
  const groups=new Map();
  vis.forEach(x=>{const key=[x.docente,x.asignatura,x.curso].join('|');if(!groups.has(key))groups.set(key,{docente:x.docente,asignatura:x.asignatura||'Sin asignatura',curso:x.curso||'Sin grupo',dictadas:0,pendientes:0,noDictadas:0,reprogramadas:0,conPlan:0,coinciden:0});const g=groups.get(key);if(x.estado==='dictada'){g.dictadas++;if(x.tienePlan){g.conPlan++;if(x.coincide)g.coinciden++}}else if(x.estado==='pendiente')g.pendientes++;else if(x.estado==='no_dictada')g.noDictadas++;else if(x.estado==='reprogramada')g.reprogramadas++});
  const ordered=[...groups.values()].sort((a,b)=>a.docente.localeCompare(b.docente,'es')||a.asignatura.localeCompare(b.asignatura,'es'));
  const k=(n,l)=>'<div class="dcp-kpi"><b>'+n+'</b><span>'+l+'</span></div>';
  let html='<div class="aic-card" style="padding:16px;margin-bottom:14px"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><div><h3 style="font-weight:800">📚 Seguimiento curricular institucional · '+new Date().getFullYear()+'</h3><p style="font-size:12px;color:#64748b;margin:4px 0">Registros de planeación diaria visibles para tu rol. La coincidencia temática es aproximada y no certifica aprendizaje.</p></div><button onclick="PLN.recargarCurricular()" style="border:1px solid #cbd5e1;padding:8px 11px;border-radius:8px;font-weight:700">↻ Actualizar</button></div>';
  if(Z.curriError){html+='<p style="color:#b91c1c;font-size:13px;margin-top:10px">No se pudo cargar el seguimiento: '+e(Z.curriError)+'</p>'}
  else{
    html+='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;margin:12px 0">'+k(rows.length,'Clases registradas')+k(counts.dictada,'Dictadas')+k(counts.pendiente,'Pendientes')+k(counts.no_dictada,'No dictadas')+k(counts.reprogramada,'Reprogramadas')+'</div>';
    html+='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin:8px 0 12px"><label style="font-size:12px;font-weight:700">Buscar docente, asignatura o tema<input value="'+e(f.q)+'" placeholder="Escribe para filtrar" onchange="PLN.filtroCurricular(\'q\',this.value)" style="display:block;width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:9px;margin-top:4px"></label><label style="font-size:12px;font-weight:700">Estado<select onchange="PLN.filtroCurricular(\'estado\',this.value)" style="display:block;width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:9px;margin-top:4px"><option value="">Todos</option><option value="dictada" '+(f.estado==='dictada'?'selected':'')+'>Dictadas</option><option value="pendiente" '+(f.estado==='pendiente'?'selected':'')+'>Pendientes</option><option value="no_dictada" '+(f.estado==='no_dictada'?'selected':'')+'>No dictadas</option><option value="reprogramada" '+(f.estado==='reprogramada'?'selected':'')+'>Reprogramadas</option></select></label></div>';
    html+='<p style="font-size:12px;color:#64748b;margin:4px 0 8px">Mostrando '+vis.length+' de '+rows.length+' registros. Consulta limitada a 5.000 clases del año actual.</p><div class="aic-table-wrap"><table style="min-width:850px"><thead><tr><th>DOCENTE</th><th>ASIGNATURA</th><th>GRADO / GRUPO</th><th>DICTADAS</th><th>PENDIENTES</th><th>NO DICTADAS</th><th>REPROGRAMADAS</th><th>COINCIDENCIA CON PLAN</th></tr></thead><tbody>';
    html+=ordered.map(g=>'<tr><td>'+e(g.docente)+'</td><td>'+e(g.asignatura)+'</td><td>'+e(g.curso)+'</td><td>'+g.dictadas+'</td><td>'+g.pendientes+'</td><td>'+g.noDictadas+'</td><td>'+g.reprogramadas+'</td><td>'+(g.conPlan?g.coinciden+'/'+g.conPlan+' ('+Math.round(g.coinciden/g.conPlan*100)+'%)':'Sin datos comparables')+'</td></tr>').join('')||'<tr><td colspan="8">No hay registros para los filtros seleccionados.</td></tr>';
    html+='</tbody></table></div><p style="font-size:11px;color:#64748b;margin-top:8px">La coincidencia compara el tema con el Plan de Área del mismo docente, asignatura, grado y año. Es orientativa; no reemplaza la revisión pedagógica.</p>';
  }
  const planGroups=new Map();
  (Z.curriPlanes||[]).forEach(p=>{const key=[p.docente_id,p.asignatura,p.grado,p.periodo].join('|');const a=planGroups.get(key)||{docente_id:p.docente_id,docente:p.docente,asignatura:p.asignatura,grado:p.grado,periodo:p.periodo,temas:new Map(),dba:new Set(),estandares:new Set(),refPendientes:new Set()};a.temas.set(String(p.tema).trim().toLocaleLowerCase('es'),p.tema);if(p.dba)a.dba.add(p.dba);if(p.estandar){a.estandares.add(p.estandar);if(/por verificar|pendiente de validar|por validar/i.test(p.estandar))a.refPendientes.add(p.estandar)}planGroups.set(key,a)});
  const periodoRows=[...planGroups.values()].map(p=>{const acts=rows.filter(x=>x.docente_id===p.docente_id&&x.asignatura===p.asignatura&&String(x.grado)===String(p.grado)&&String(x.periodo)===String(p.periodo));const dictadas=acts.filter(x=>x.estado==='dictada');const conCoincidencia=new Set(dictadas.filter(x=>x.coincidePeriodo).map(x=>String(x.tema||'').trim().toLocaleLowerCase('es')));const temasMatch=[...p.temas.keys()].filter(t=>dictadas.some(x=>{const z=String(x.tema||'').trim().toLocaleLowerCase('es');return z&&(z===t||(z.length>=12&&t.length>=12&&(z.includes(t)||t.includes(z))))}));return {...p,clasesPeriodo:acts.length,dictadas:dictadas.length,temasConEvidencia:temasMatch.length,temasTotal:p.temas.size}}).sort((a,b)=>String(a.docente).localeCompare(String(b.docente),'es')||String(a.asignatura).localeCompare(String(b.asignatura),'es')||Number(a.grado)-Number(b.grado)||Number(a.periodo)-Number(b.periodo));
  const sinPeriodo=rows.filter(x=>!x.periodo).length;
  html+='<div style="border-top:1px solid #e2e8f0;margin-top:16px;padding-top:14px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap"><h4 style="font-weight:800">🧭 Cumplimiento del Plan de Área por período</h4><button onclick="PLN.exportarCumplimientoPeriodo()" style="border:1px solid #cbd5e1;padding:7px 10px;border-radius:8px;font-weight:700">⬇ Exportar CSV</button></div><p style="font-size:12px;color:#64748b;margin:4px 0 8px">Compara los temas programados en cada período con temas de clases dictadas. El período de una clase solo se asigna cuando coincide con un planeador diario enviado que lo declara; no se deduce por fechas ni se inventa.</p>';
  if(Z.curriPeriodError)html+='<p style="font-size:12px;color:#b91c1c">No se pudieron consultar los planeadores enviados para clasificar períodos: '+e(Z.curriPeriodError)+'</p>';
  html+='<p style="font-size:12px;color:#64748b;margin:4px 0 8px">Clases sin período trazable: <b>'+sinPeriodo+'</b>. Los DBA y estándares se cuentan únicamente cuando están consignados en la malla; los textos marcados «por verificar» se identifican aparte y no se presentan como referentes oficiales validados.</p>';
  html+='<div class="aic-table-wrap"><table style="min-width:900px"><thead><tr><th>DOCENTE</th><th>ASIGNATURA</th><th>GRADO</th><th>PERÍODO</th><th>TEMAS PROGRAMADOS</th><th>TEMAS CON COINCIDENCIA EN CLASES DICTADAS</th><th>CLASES DEL PERÍODO</th><th>DBA CONSIGNADOS</th><th>ESTÁNDARES ESCRITOS EN MALLA</th><th>REFERENTES MARCADOS POR VERIFICAR</th></tr></thead><tbody>'+(periodoRows.map(x=>'<tr><td>'+e(x.docente)+'</td><td>'+e(x.asignatura)+'</td><td>'+e(x.grado)+'</td><td>'+e(x.periodo)+'</td><td>'+x.temasTotal+'</td><td>'+(x.clasesPeriodo?x.temasConEvidencia+'/'+x.temasTotal:'Sin registros con período trazable')+'</td><td>'+x.clasesPeriodo+' ('+x.dictadas+' dictadas)</td><td>'+x.dba.size+'</td><td>'+x.estandares.size+'</td></tr>').join('')||'<tr><td colspan="10">No hay planes de área con estructura por períodos disponibles.</td></tr>')+'</tbody></table></div>';
  html+='<p style="font-size:11px;color:#64748b;margin-top:8px">Una coincidencia temática es una señal de trazabilidad, no demuestra que todos los estudiantes hayan alcanzado el aprendizaje. Si no hay planeador enviado con período para la fecha, la clase queda sin clasificación temporal.</p></div>';
  const evalMap=new Map();
  (Z.evalCurri||[]).forEach(x=>{const k=[x.docente,x.asignatura,x.grado,x.periodo].join('|');const a=evalMap.get(k)||{docente:x.docente,asignatura:x.asignatura,grado:x.grado,periodo:x.periodo,pruebas:0,intentos:0,sumaPuntajes:0,nPuntajes:0,estados:{}};a.pruebas++;a.intentos+=x.intentos;a.sumaPuntajes+=x.sumaPuntajes;a.nPuntajes+=x.nPuntajes;a.estados[x.estado]=(a.estados[x.estado]||0)+1;evalMap.set(k,a)});
  const evalRows=[...evalMap.values()].sort((a,b)=>String(a.asignatura).localeCompare(String(b.asignatura),'es')||Number(a.grado)-Number(b.grado)||Number(a.periodo)-Number(b.periodo));
  html+='<div style="border-top:1px solid #e2e8f0;margin-top:16px;padding-top:14px"><h4 style="font-weight:800">🧪 Evaluaciones institucionales y aplicación</h4><p style="font-size:12px;color:#64748b;margin:4px 0 8px">Conteo de evaluaciones registradas y de intentos visibles según los permisos actuales. Se muestran evaluaciones en cualquier estado; el promedio es descriptivo y no equivale a un indicador oficial de desempeño.</p>';
  if(Z.evalError)html+='<p style="font-size:12px;color:#b91c1c">No fue posible consultar evaluaciones: '+e(Z.evalError)+'</p>';
  else html+='<div class="aic-table-wrap"><table style="min-width:620px"><thead><tr><th>DOCENTE</th><th>ASIGNATURA</th><th>GRADO</th><th>PERÍODO</th><th>EVALUACIONES REGISTRADAS</th><th>INTENTOS VISIBLES</th><th>PROMEDIO DE PUNTAJES</th><th>ESTADOS</th></tr></thead><tbody>'+(evalRows.map(x=>'<tr><td>'+e(x.docente)+'</td><td>'+e(x.asignatura)+'</td><td>'+e(x.grado)+'</td><td>'+e(x.periodo)+'</td><td>'+x.pruebas+'</td><td>'+x.intentos+'</td><td>'+(x.nPuntajes?(x.sumaPuntajes/x.nPuntajes).toFixed(1):'Sin intentos')+'</td><td>'+e(Object.entries(x.estados).map(([s,n])=>s+': '+n).join(' · '))+'</td></tr>').join('')||'<tr><td colspan="8">No hay evaluaciones visibles para este colegio.</td></tr>')+'</tbody></table></div>';
  const mejoraMap=new Map();
  (Z.mejoraCurri||[]).forEach(x=>{const k=[x.docente,x.asignatura,x.periodo].join('|');const a=mejoraMap.get(k)||{docente:x.docente,asignatura:x.asignatura,periodo:x.periodo,total:0,enviados:0,estados:{},ultima:null};a.total++;if(x.enviado_at)a.enviados++;a.estados[x.estado||'Sin estado']=(a.estados[x.estado||'Sin estado']||0)+1;if(!a.ultima||String(x.created_at)>String(a.ultima))a.ultima=x.created_at;mejoraMap.set(k,a)});
  const mejoraRows=[...mejoraMap.values()].sort((a,b)=>String(a.docente).localeCompare(String(b.docente),'es')||String(a.asignatura).localeCompare(String(b.asignatura),'es')||Number(a.periodo)-Number(b.periodo));
  html+='<div style="border-top:1px solid #e2e8f0;margin-top:16px;padding-top:14px"><h4 style="font-weight:800">🛠️ Acciones y planes de mejoramiento</h4><p style="font-size:12px;color:#64748b;margin:4px 0 8px">Seguimiento agregado de planes registrados por docentes, agrupado por asignatura y período. No se muestran nombres, documentos, temas individuales ni contenido privado de estudiantes.</p>';
  if(Z.mejoraError)html+='<p style="font-size:12px;color:#b91c1c">No fue posible consultar los planes de mejoramiento con los permisos actuales: '+e(Z.mejoraError)+'</p>';
  else html+='<div class="aic-table-wrap"><table style="min-width:680px"><thead><tr><th>DOCENTE</th><th>ASIGNATURA</th><th>PERÍODO</th><th>PLANES REGISTRADOS</th><th>PLANES ENVIADOS</th><th>ESTADOS</th><th>ÚLTIMO REGISTRO</th></tr></thead><tbody>'+(mejoraRows.map(x=>'<tr><td>'+e(x.docente)+'</td><td>'+e(x.asignatura)+'</td><td>'+e(x.periodo)+'</td><td>'+x.total+'</td><td>'+x.enviados+'</td><td>'+e(Object.entries(x.estados).map(([s,n])=>s+': '+n).join(' · '))+'</td><td>'+e(x.ultima?fF(String(x.ultima).slice(0,10)):'—')+'</td></tr>').join('')||'<tr><td colspan="7">No hay planes de mejoramiento registrados para este año y colegio.</td></tr>')+'</tbody></table></div>';
  html+='<p style="font-size:11px;color:#64748b;margin-top:8px">El registro de un plan evidencia una acción documentada; no prueba por sí solo que la dificultad haya sido superada. Para medir avances se requieren mediciones comparables antes y después, con población y criterios equivalentes.</p></div>';
  html+='</div>';
  return html+'</div>';
}
function exportarRecibidos(){
  const f=Z.filtro||(Z.filtro={q:'',asig:'',grado:'',estado:''}),q=String(f.q||'').trim().toLocaleLowerCase('es');
  const rows=Z.rec.filter(x=>(!q||[x.docente,x.asignatura,x.grupo,x.grado].some(v=>String(v||'').toLocaleLowerCase('es').includes(q)))&&(!f.asig||x.asignatura===f.asig)&&(!f.grado||String(x.grado)===f.grado)&&(!f.estado||(f.estado==='pendiente'?x.estado!=='revisado':x.estado==='revisado')));
  if(!rows.length){toast('ℹ️','Sin resultados','No hay planeadores para exportar con los filtros actuales.');return}
  const cols=[['enviado_at','Fecha de envío'],['docente','Docente'],['fecha','Fecha de clase'],['asignatura','Asignatura'],['grado','Grado'],['grupo','Grupo'],['estado','Estado']];
  const cell=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  const csv='\uFEFF'+[cols.map(x=>cell(x[1])).join(';'),...rows.map(x=>cols.map(([k])=>cell(k==='estado'?(x[k]==='revisado'?'Revisado':'Pendiente de revisión'):x[k])).join(';'))].join('\r\n');
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='kairuna_planeadores_recibidos_'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
  toast('⬇️','Exportación lista',rows.length+' planeador(es) autorizados exportados.');
}
function recibidos(){
  const seguimiento=seguimientoCurricular();
  const total=Z.rec.length;
  const pendientes=Z.rec.filter(x=>x.estado!=='revisado').length;
  const revisados=total-pendientes;
  const docentes=new Set(Z.rec.map(x=>x.docente).filter(Boolean)).size;
  const recientes=[...Z.rec].sort((a,b)=>String(b.enviado_at||'').localeCompare(String(a.enviado_at||'')));
  const f=Z.filtro||(Z.filtro={q:'',asig:'',grado:'',estado:''});
  const asignaturas=[...new Set(Z.rec.map(x=>x.asignatura).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
  const grados=[...new Set(Z.rec.map(x=>String(x.grado??'')).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es',{numeric:true}));
  const q=String(f.q||'').trim().toLocaleLowerCase('es');
  const visibles=recientes.filter(x=>(!q||[x.docente,x.asignatura,x.grupo,x.grado].some(v=>String(v||'').toLocaleLowerCase('es').includes(q)))&&(!f.asig||x.asignatura===f.asig)&&(!f.grado||String(x.grado)===f.grado)&&(!f.estado||(f.estado==='pendiente'?x.estado!=='revisado':x.estado==='revisado')));
  const resumenArea=new Map();
  Z.rec.forEach(x=>{
    const area=String(x.asignatura||'Sin asignatura').trim()||'Sin asignatura';
    const grado=String(x.grado??'Sin grado').trim()||'Sin grado';
    const key=area+'|'+grado;
    if(!resumenArea.has(key))resumenArea.set(key,{area,grado,total:0,pendientes:0,revisados:0,docentes:new Set()});
    const a=resumenArea.get(key);a.total++;
    if(x.estado==='revisado')a.revisados++;else a.pendientes++;
    if(x.docente)a.docentes.add(x.docente);
  });
  const resumenOrdenado=[...resumenArea.values()].sort((a,b)=>a.area.localeCompare(b.area,'es')||a.grado.localeCompare(b.grado,'es',{numeric:true}));
  const resumenDocente=new Map();
  Z.rec.forEach(x=>{const n=String(x.docente||'Docente sin nombre');if(!resumenDocente.has(n))resumenDocente.set(n,{nombre:n,total:0,pendientes:0,revisados:0,ultima:''});const d=resumenDocente.get(n);d.total++;if(x.estado==='revisado')d.revisados++;else d.pendientes++;if(String(x.enviado_at||'')>d.ultima)d.ultima=String(x.enviado_at||'')});
  const docentesOrdenados=[...resumenDocente.values()].sort((a,b)=>b.pendientes-a.pendientes||a.nombre.localeCompare(b.nombre,'es'));
  const k=(v,l)=>`<div class="dcp-kpi"><b>${v}</b><span>${l}</span></div>`;
  return`<div class="aic-card" style="padding:16px;margin-bottom:14px">
    <h3 style="font-weight:800;margin-bottom:4px">📊 Seguimiento de planeadores recibidos</h3>
    <p style="font-size:13px;color:#64748b;margin:4px 0 10px">Indicadores de los registros que esta bandeja tiene autorizados para mostrar; no representan el total histórico de clases ni de toda la institución.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px">
      ${k(total,'Planeadores recibidos')}${k(pendientes,'Pendientes de revisión')}${k(revisados,'Revisados')}${k(docentes,'Docentes que han enviado')}
    </div>
    ${total?`<p style="font-size:12px;color:#64748b;margin:10px 0 0">Último envío recibido: <b>${fF(recientes[0].enviado_at)}</b>.</p>`:'<p style="font-size:13px;color:#64748b;margin:10px 0 0">Cuando los docentes envíen sus planeadores, aparecerán aquí.</p>'}
    <h4 style="font-weight:800;margin:16px 0 6px">Resumen por asignatura y grado</h4>
    <p style="font-size:12px;color:#64748b;margin:0 0 8px">Conteo de los planeadores visibles en esta bandeja. No equivale a cobertura curricular ni al total de clases dictadas.</p>
    <div class="aic-table-wrap"><table style="min-width:560px"><thead><tr><th>ASIGNATURA</th><th>GRADO</th><th>ENVIADOS</th><th>PENDIENTES</th><th>REVISADOS</th><th>DOCENTES</th></tr></thead><tbody>${resumenOrdenado.map(a=>`<tr><td>${e(a.area)}</td><td>${e(a.grado==='Sin grado'?'Sin grado':gl(a.grado))}</td><td>${a.total}</td><td>${a.pendientes}</td><td>${a.revisados}</td><td>${a.docentes.size}</td></tr>`).join('')||'<tr><td colspan="6">Aún no hay datos para resumir.</td></tr>'}</tbody></table></div>
    <h4 style="font-weight:800;margin:16px 0 6px">Seguimiento por docente</h4>
    <div class="aic-table-wrap"><table style="min-width:500px"><thead><tr><th>DOCENTE</th><th>PLANEADORES</th><th>PENDIENTES</th><th>REVISADOS</th><th>ÚLTIMO ENVÍO</th></tr></thead><tbody>${docentesOrdenados.map(d=>`<tr><td>${e(d.nombre)}</td><td>${d.total}</td><td>${d.pendientes}</td><td>${d.revisados}</td><td>${fF(d.ultima)}</td></tr>`).join('')||'<tr><td colspan="5">Aún no hay datos.</td></tr>'}</tbody></table></div>
  </div>
  <div class="aic-card" style="padding:16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h3 style="font-weight:800;margin-bottom:8px">📥 Planeadores recibidos</h3><button onclick="PLN.exportarRecibidos()" style="background:#123C35;color:#fff;padding:9px 12px;border-radius:9px;font-weight:700">⬇ Exportar CSV filtrado</button></div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin:10px 0 14px">
    <label style="font-size:12px;font-weight:700">Buscar docente o texto<input value="${e(f.q)}" placeholder="Nombre, asignatura o grupo" onchange="PLN.filtro('q',this.value)" style="display:block;width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:9px;margin-top:4px"></label>
    <label style="font-size:12px;font-weight:700">Asignatura<select onchange="PLN.filtro('asig',this.value)" style="display:block;width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:9px;margin-top:4px"><option value="">Todas</option>${asignaturas.map(a=>`<option value="${e(a)}" ${f.asig===a?'selected':''}>${e(a)}</option>`).join('')}</select></label>
    <label style="font-size:12px;font-weight:700">Grado<select onchange="PLN.filtro('grado',this.value)" style="display:block;width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:9px;margin-top:4px"><option value="">Todos</option>${grados.map(g=>`<option value="${e(g)}" ${f.grado===g?'selected':''}>${e(gl(g))}</option>`).join('')}</select></label>
    <label style="font-size:12px;font-weight:700">Estado<select onchange="PLN.filtro('estado',this.value)" style="display:block;width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:9px;margin-top:4px"><option value="">Todos</option><option value="pendiente" ${f.estado==='pendiente'?'selected':''}>Pendientes</option><option value="revisado" ${f.estado==='revisado'?'selected':''}>Revisados</option></select></label>
    <div style="display:flex;align-items:end"><button onclick="PLN.limpiarFiltros()" style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:9px;font-weight:700">Limpiar filtros</button></div>
  </div>
  <p style="font-size:12px;color:#64748b;margin-bottom:8px">Mostrando ${visibles.length} de ${total} planeadores autorizados en esta bandeja.</p>
  <div class="aic-table-wrap"><table style="min-width:640px"><thead><tr><th>ENVIADO</th><th>DOCENTE</th><th>FECHA CLASE</th><th>ASIGNATURA</th><th>GRADO</th><th>ESTADO</th><th></th></tr></thead><tbody>${visibles.map(x=>`<tr><td>${fF(x.enviado_at)}</td><td>${e(x.docente)}</td><td>${fF(x.fecha)}</td><td>${e(x.asignatura||'')}</td><td>${e(x.grado||'')} ${e(x.grupo||'')}</td><td>${x.estado==='revisado'?'✅ Revisado':'🟡 Por revisar'}</td><td><button class="aic-link" onclick="PLN.verRec('${x.id}')">Ver</button> <button class="aic-link" onclick="PLN.imprimirRec('${x.id}')">Imprimir</button>${x.estado!=='revisado'?` <button class="aic-link" onclick="PLN.revisado('${x.id}')">Marcar revisado</button>`:''}</td></tr>`).join('')||'<tr><td colspan="7">No hay planeadores que coincidan con estos filtros.</td></tr>'}</tbody></table></div>
  ${Z.ver?`<div style="margin-top:14px;border-top:1px solid #e2e8f0;padding-top:10px"><button class="aic-link" onclick="PLN.cerrarVer()" style="font-size:14px">✖ Cerrar vista</button>${Z.ver.datos&&Z.ver.datos.archivo?`<p style="margin-top:8px"><button onclick="PLN.bajar('${e(Z.ver.datos.archivo.path)}')" style="background:#168675;color:#fff;padding:10px 14px;border-radius:10px;font-weight:700">⬇ Descargar ${e(Z.ver.datos.archivo.nombre)}</button></p>`:`<div style="margin-top:8px;max-height:70vh;overflow:auto;border:1px solid #e2e8f0;padding:10px;background:#fff">${printHtml(Z.ver)}</div>`}</div>`:''}</div>`;
}
function lista(){
  const propio=Z.cfg&&Z.cfg.modo==='propio';
  return`<div class="aic-card" style="padding:16px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><h2 style="font-weight:800;font-size:20px">📓 Planeador</h2><button onclick="PLN.nuevo()" style="background:#168675;color:#fff;padding:11px 16px;border-radius:10px;font-weight:800">➕ Nuevo planeador</button></div>
  <p style="font-size:13px;color:#64748b;margin:4px 0 10px">${propio?'Tu colegio usa su <b>propio formato</b>: descárgalo, diligéncialo y súbelo.':'Formato institucional de la plataforma. Se llena con tu plan de área, lo envías al rector y/o coordinador y también lo puedes imprimir.'}</p>
  <div class="aic-table-wrap"><table style="min-width:560px"><thead><tr><th>FECHA</th><th>ASIGNATURA</th><th>GRADO</th><th>ESTADO</th><th></th></tr></thead><tbody>${Z.lista.map(x=>`<tr><td>${fF(x.fecha)}</td><td>${e(x.asignatura||'')}</td><td>${e(x.grado||'')} ${e(x.grupo||'')}</td><td>${x.estado==='borrador'?'📝 Borrador':x.estado==='revisado'?'✅ Revisado':'📤 Enviado a '+e((x.enviado_a||[]).join(' y '))}</td><td><button class="aic-link" onclick="PLN.abrir('${x.id}')">Abrir</button> <button class="aic-link" onclick="PLN.vistaId('${x.id}')">👁 Vista previa</button> <button class="aic-link" onclick="PLN.imprimirId('${x.id}')">Imprimir</button> ${x.estado==='borrador'?`<button class="aic-link" onclick="PLN.borrar('${x.id}')">Borrar</button>`:''}</td></tr>`).join('')||'<tr><td colspan="5">Aún no tienes planeadores. Pulsa “Nuevo planeador”.</td></tr>'}</tbody></table></div></div>`;
}
function tabsU(){return`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">${[['doc','📓 Mis planeadores'],['diario','🗓️ Diario de campo de la semana'],['hist','🕘 Historial de todo']].map(x=>`<button onclick="PLN.vista('${x[0]}')" style="padding:9px 14px;border-radius:10px;font-weight:800;border:1.5px solid ${Z.vista===x[0]?'#168675':'#cbd5e1'};background:${Z.vista===x[0]?'#e4f1ec':'#fff'};color:${Z.vista===x[0]?'#123C35':'#334155'}">${x[1]}</button>`).join('')}</div>`}
function histU(){
  const a=Z.lista.map(x=>({f:x.fecha,t:'Planeador',a:x.asignatura||'',g:(x.grado!=null?gl(x.grado):'')+' '+(x.grupo||''),x:(x.datos&&x.datos.unidad)||'',st:x.estado==='borrador'?'Borrador':x.estado==='revisado'?'Revisado':'Enviado',id:x.id,k:'p'}));
  const b=Z.hist.map(x=>({f:x.fecha,t:'Diario de campo',a:x.asignatura||'',g:x.curso||'',x:x.tema||'',st:x.estado==='dada'||x.estado==='realizada'?'Dada':(x.estado||'').replace(/^./,c=>c.toUpperCase())+(x.cumplimiento!=null?' · '+x.cumplimiento+'%':''),id:x.id,k:'d'}));
  const L=[...a,...b].sort((p,q)=>String(q.f).localeCompare(String(p.f)));
  return`<div class="aic-card" style="padding:16px"><h3 style="font-weight:800;margin-bottom:4px">🕘 Historial: planeadores y diario de campo juntos</h3><p style="font-size:13px;color:#64748b;margin:4px 0 10px">Aquí están todos tus registros anteriores, de los dos formatos, ordenados por fecha. No se borró nada.</p>
  <div class="aic-table-wrap"><table style="min-width:560px"><thead><tr><th>FECHA</th><th>TIPO</th><th>ÁREA / ASIGNATURA</th><th>GRUPO</th><th>TEMA</th><th>ESTADO</th><th></th></tr></thead><tbody>${L.map(r=>`<tr><td>${fF(r.f)}</td><td>${r.t}</td><td>${e(r.a)}</td><td>${e(r.g)}</td><td>${e(r.x)}</td><td>${e(r.st)}</td><td>${r.k==='p'?`<button class="aic-link" onclick="PLN.abrir('${r.id}')">Abrir</button> <button class="aic-link" onclick="PLN.imprimirId('${r.id}')">Imprimir</button>`:`<button class="aic-link" onclick="PLN.verDia('${r.f}')">Ver en el diario</button>`}</td></tr>`).join('')||'<tr><td colspan="7">Todavía no tienes registros.</td></tr>'}</tbody></table></div></div>`}
async function guardarCur(){
  const c=Z.cur;
  if(!c||!c.fecha||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(String(c.fecha))||Number.isNaN(new Date(c.fecha+'T12:00:00').getTime())||new Date(c.fecha+'T12:00:00').toISOString().slice(0,10)!==String(c.fecha))throw new Error('Selecciona una fecha válida para la clase.');
  if(!c.asignatura||!String(c.asignatura).trim())throw new Error('Elige el área / asignatura.');
  if(c.grado===''||c.grado==null||!Number.isInteger(Number(c.grado)))throw new Error('Selecciona el grado del grupo.');
  const row={docente_id:M.id,colegio_id:M.colegio_id||null,fecha:c.fecha,asignatura:String(c.asignatura).trim(),grado:Number(c.grado),grupo:c.grupo||null,datos:c.datos,updated_at:new Date().toISOString()};
  if(c.id){
    const r=await sb.from('planeador_diario').update(row).eq('id',c.id).select('id').maybeSingle();
    if(r.error)throw r.error;
    if(!r.data)throw new Error('No se pudo actualizar el planeador. Puede que ya no tengas permiso para modificarlo.');
  }else{
    const r=await sb.from('planeador_diario').insert(row).select('id').single();
    if(r.error)throw r.error;c.id=r.data.id;
  }
}
const api={
  load,
  view(){
    if(isDir())return`<div>${isRec()?cfgPanel():''}${recibidos()}</div>`;
    if(Z.cur)return Z.cfg&&Z.cfg.modo==='propio'?formPropio():form();
    if(Z.vista==='diario')return`<div>${tabsU()}${window.DOCP?DOCP.view('diario'):'<div class="aic-card" style="padding:16px">Cargando…</div>'}</div>`;
    if(Z.vista==='hist')return`<div>${tabsU()}${histU()}</div>`;
    return`<div>${tabsU()}${lista()}</div>`;
  },
  async vista(v){Z.vista=v;try{if(v==='diario')await cargaDiario();if(v==='hist'){await cargaDiario();const h=await sb.from('planeaciones').select('id,fecha,curso,asignatura,tema,estado,cumplimiento').eq('docente_id',M.id).order('fecha',{ascending:false}).limit(300);Z.hist=h.data||[]}}catch(x){err(x)}R()},
  async verDia(f){Z.vista='diario';try{await cargaDiario();await DOCP.fd(f)}catch(x){err(x)}R()},
  modoAreas(v){Z.cur.datos.modoAreas=v;if(v==='una'){Z.cur.datos.areas=[];}else{Z.cur.datos.areas=Z.cur.asignatura?[Z.cur.asignatura]:[];Z.cur.asignatura=(Z.cur.datos.areas||[]).join(' + ')}R()},
  area(a,on){const d=Z.cur.datos,l=d.areas=d.areas||[],i=l.indexOf(a);if(on&&i<0)l.push(a);if(!on&&i>=0)l.splice(i,1);Z.cur.asignatura=l.join(' + ');R()},
  pa(a,k,v){const d=Z.cur.datos;(d.pa=d.pa||{})[a]=d.pa[a]||{};d.pa[a][k]=v},
  temaA(a,i){if(i==='')return;const f=filasPlan(a)[+i];if(!f)return;const d=Z.cur.datos;(d.pa=d.pa||{})[a]=d.pa[a]||{};const q=d.pa[a];
    q.unidad=f.tema;q.estandares=f.estandar||q.estandares||'';q.aprendizajes=f.indicador||'';q.evidencias=f.evaluacion||'';q.objetivo=q.objetivo||('Desarrollar el tema: '+f.tema);toast('✅','Llené lo de '+a,'Revisa y completa lo que falta.');R()},
  async traerDiario(){
    const c=Z.cur,d=c.datos;try{
      const dias=d.tipo==='semana'?[0,1,2,3,4]:[0];let n=0;
      const nm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      const nombres=(multi()?(d.areas||[]):[c.asignatura]).filter(Boolean).map(nm);
      for(const i of dias){
        const r=await sb.from('planeaciones').select('*').eq('docente_id',M.id).eq('fecha',addD(c.fecha,i)).order('orden');if(r.error)throw r.error;
        const its=(r.data||[]).filter(x=>!nombres.length||nombres.some(a=>nm(x.asignatura).includes(a)||a.includes(nm(x.asignatura))));
        its.forEach(it=>{n++;const set=(k,v)=>{if(v&&!String(d[k]||'').trim())d[k]=v};
          const k4=i?'s4_'+i:'s4',k5=i?'s5_'+i:'s5';
          if(!multi())set('unidad',it.tema);set('objetivo',it.objetivo);set('recursos',it.recursos);set('refuerzo',it.tarea);
          const s4=d[k4]=d[k4]||[];[[0,it.inicio],[1,it.desarrollo],[4,it.cierre]].forEach(([j,t])=>{if(t){s4[j]=s4[j]||{};if(!String(s4[j].act||'').trim())s4[j].act=t}});
          if(it.evaluacion){const s6=d.s6=d.s6||[];s6[0]=s6[0]||{};if(!String(s6[0].i||'').trim())s6[0].i=it.evaluacion}
          const s5=d[k5]=d[k5]||[];const fl=s5.findIndex(x=>!x||!Object.values(x).some(v=>v));const j=fl<0?s5.length:fl;
          s5[j]={h:it.hora||'',act:it.desarrollo||it.tema||'',est:'',part:it.cumplimiento!=null?'Cumplimiento: '+it.cumplimiento+' %':'',obs:it.observaciones||''}});
      }
      toast(n?'✅':'ℹ️',n?'Traje '+n+' clase(s) del diario':'No encontré clases en el diario',n?'Revisa y completa.':'Revisa la fecha y el área elegidas.');R()}catch(x){err(x)}},
  dia(i){Z.dia=i;R()},
  tipo(v){Z.cur.datos.tipo=v;Z.dia=0;R()},
  nuevo(){Z.dia=0;Z.cur=vacio();Z.tema='';R();window.scrollTo(0,0)},
  async abrir(id){const r=await sb.from('planeador_diario').select('*').eq('id',id).single();if(r.error)return err(r.error);Z.dia=0;Z.cur=r.data;Z.tema='';R();window.scrollTo(0,0)},
  cerrar(){Z.cur=null;load().then(R)},
  d(k,v){Z.cur.datos[k]=v},rr(){R()},
  g(sec,i,f,v){const a=Z.cur.datos[sec]=Z.cur.datos[sec]||[];a[i]=a[i]||{};a[i][f]=v},
  top(k,v,q){Z.cur[k]=v;if(k==='grado')Z.cur.grupo='';if(!q)R()},
  tema(i){
    Z.tema=i;if(i==='')return;const f=filasPlan()[+i];if(!f)return;const d=Z.cur.datos;
    d.unidad=f.tema;d.estandares=f.estandar||d.estandares||'';d.aprendizajes=f.indicador||'';d.evidencias=f.evaluacion||'';
    d.objetivo=d.objetivo||('Desarrollar el tema: '+f.tema);d.desempenos=d.desempenos||f.indicador||'';
    toast('✅','Llené lo del plan de área','Revisa y completa lo que falta.');R();
  },
  async auto(txt){
    txt=(txt||'').trim();if(txt.length<4)return;
    const c=Z.cur,d=c.datos,asig=c.asignatura||'',g=c.grado===''?null:+c.grado,low=asig.toLowerCase();
    const ar=/mate|geom|estad|c[aá]lculo/.test(low)?'Matemáticas':/lengua|lectur|castell|literat/.test(low)?'Lenguaje':/biolog|qu[ií]m|f[ií]sic|natural|ciencias n/.test(low)?'Ciencias Naturales':/social|ciudad|econom|pol[ií]t|democ|filos|historia|geograf/.test(low)?'Ciencias Sociales y Ciudadanas':/ingl/.test(low)?'Inglés':/tecnol|inform/.test(low)?'Tecnología e Informática':/art[ií]st/.test(low)?'Educación Artística':/f[ií]sica|deporte/.test(low)&&/educaci/.test(low)?'Educación Física':/[eé]tica|religi/.test(low)?'Ética y Religión':'';
    const COMP={'Matemáticas':'Razonamiento y argumentación; Comunicación, representación y modelación; Planteamiento y resolución de problemas','Lenguaje':'Comprensión lectora; Producción textual; Interpretación y análisis de textos','Ciencias Naturales':'Uso comprensivo del conocimiento científico; Explicación de fenómenos; Indagación','Ciencias Sociales y Ciudadanas':'Pensamiento social; Interpretación y análisis de perspectivas; Pensamiento reflexivo y sistémico','Inglés':'Comprensión lectora; Uso del lenguaje; Comunicación (Marco Común Europeo, nivel del grado)'};
    const set=(k,v)=>{if(v&&!String(d[k]||'').trim())d[k]=v};
    d.unidad=txt;
    const n=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
    const fp=filasPlan().find(f=>n(f.tema).includes(n(txt))||n(txt).includes(n(f.tema)));
    if(fp){set('estandares',fp.estandar);set('aprendizajes',fp.indicador);set('evidencias',fp.evaluacion);set('desempenos',fp.indicador)}
    try{
      if(ar&&g!=null){
        const ws=[...new Set(n(txt).split(/[^a-z0-9ñ]+/).filter(w=>w.length>=4))].slice(0,4);
        let q=sb.from('referentes').select('tipo,codigo,titulo,grado_min,grado_max').in('tipo',['dba','estandar']).eq('area',ar).lte('grado_min',g).or('grado_max.gte.'+g+',grado_max.is.null').limit(60);
        if(ws.length)q=q.or(ws.map(w=>'titulo.ilike.%'+w+'%').join(','));
        const r=await q;
        if(!r.error&&r.data&&r.data.length){
          const f=t=>r.data.filter(x=>x.tipo===t).slice(0,2).map(x=>(x.codigo?x.codigo+' · ':'')+x.titulo).join(' | ');
          set('dba',f('dba'));set('estandares',f('estandar'));
        }
      }
    }catch(x){console.warn(x)}
    set('competencias',COMP[ar]||'Competencias propias del área, según el plan de estudios');
    set('componente',txt);
    set('aprendizajes','Comprende, explica y aplica el tema «'+txt+'» en situaciones del contexto.');
    set('evidencias','Resuelve talleres y ejercicios sobre «'+txt+'»; explica con sus palabras lo aprendido.');
    set('objetivo','Que los estudiantes comprendan y apliquen el tema «'+txt+'» mediante actividades guiadas y autónomas.');
    set('desempenos','Identifica, explica y usa «'+txt+'» para resolver situaciones propuestas en clase.');
    set('previos','Conceptos y procedimientos de grados y clases anteriores relacionados con «'+txt+'».');
    set('recursos','Tablero, guía de trabajo, cuaderno, material impreso'+(ar==='Matemáticas'?', regla y calculadora':ar==='Ciencias Naturales'?', material de laboratorio o imágenes':'')+'.');
    set('estrategia','Aprendizaje basado en problemas y trabajo colaborativo, con explicación del docente y práctica guiada.');
    const k=sk('s4');const s4=d[k]=d[k]||[];
    const ACT=[['Pregunta y lluvia de ideas sobre «'+txt+'».','10 min','Tablero','Respuestas orales'],['Explicación del tema «'+txt+'» con ejemplos.','20 min','Tablero, guía','Apuntes en el cuaderno'],['Ejercicios guiados y luego autónomos.','20 min','Guía de trabajo','Ejercicios resueltos'],['Situación del contexto donde se usa «'+txt+'».','15 min','Situación problema','Solución explicada'],['Cierre: ¿qué aprendí y cómo lo aprendí?','10 min','Cuaderno','Síntesis escrita']];
    ACT.forEach((a,i)=>{s4[i]=s4[i]||{};const o=s4[i];['act','t','rec','ev'].forEach((f,j)=>{if(!String(o[f]||'').trim())o[f]=a[j]})});
    const s6=d.s6=d.s6||[];
    [['Comprende el tema «'+txt+'»','Preguntas orales','',''],['Aplica el tema en ejercicios','Taller o ejercicios escritos','',''],['Participación y trabajo en clase','Observación directa','','']].forEach((a,i)=>{s6[i]=s6[i]||{};const o=s6[i];if(!String(o.c||'').trim())o.c=a[0];if(!String(o.i||'').trim())o.i=a[1]});
    toast('✅','Llené los espacios del planeador','Revisa y ajusta lo que quieras.');R();
  },
  async guardar(){try{await guardarCur();toast('✅','Guardado','');R()}catch(x){toast('⚠️','No se guardó',x.message||'')}},
  async enviar(a){
    try{
      const destinos=Array.isArray(a)?[...new Set(a)]:[];
      if(!destinos.length||destinos.some(x=>!['rector','coordinador'].includes(x)))throw new Error('Selecciona Rectoría, Coordinación o ambos como destinatarios.');
      const d=Z.cur&&Z.cur.datos||{};
      const tema=String(d.unidad||'').trim()||Object.values(d.pa||{}).some(x=>String(x&&x.unidad||'').trim());
      const actividades=Object.keys(d).filter(k=>k==='s4'||/^s4_[0-4]$/.test(k)||k==='s5'||/^s5_[0-4]$/.test(k)).some(k=>Array.isArray(d[k])&&d[k].some(x=>x&&Object.values(x).some(v=>String(v||'').trim())));
      if(!tema)throw new Error('Antes de enviar, registra el tema o unidad de aprendizaje.');
      if(!actividades)throw new Error('Antes de enviar, registra al menos una actividad de la secuencia didáctica o del desarrollo real de la clase.');
      if(Z.cfg&&Z.cfg.modo==='propio'){const f=document.getElementById('pl_file')?.files[0];
        if(f){const n=f.name.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-zA-Z0-9._-]+/g,'_'),path=M.colegio_id+'/d/'+M.id+'/'+Date.now()+'_'+n;
          const u=await sb.storage.from('planeador-formatos').upload(path,f,{upsert:false});if(u.error)throw u.error;Z.cur.datos.archivo={path,nombre:f.name}}
        if(!Z.cur.datos.archivo)throw new Error('Sube tu planeador diligenciado (PDF o Word).')}
      await guardarCur();
      const r=await sb.rpc('planeador_enviar',{p_id:Z.cur.id,p_a:destinos});if(r.error)throw r.error;
      toast('📤','Enviado','A: '+destinos.join(' y '));Z.cur=null;await load();R();
    }catch(x){toast('⚠️','No se envió',x.message||'')}
  },
  async borrar(id){if(!confirm('¿Borrar este borrador?'))return;const r=await sb.from('planeador_diario').delete().eq('id',id);if(r.error)return err(r.error);await load();R()},
  htmlDe(p){return printHtml(p)},
  vista(){PLN_M(printHtml(Z.cur))},
  async vistaId(id){const r=await sb.from('planeador_diario').select('*').eq('id',id).single();if(r.error)return err(r.error);PLN_M(printHtml(r.data))},
  imprimir(){doPrint(printHtml(Z.cur),{hoja:true})},
  verFmt(){Z.verFmt=!Z.verFmt;render()},imprimirFmt(){doPrint(printHtml({datos:{}}),{hoja:true})},
  async imprimirId(id){const r=await sb.from('planeador_diario').select('*').eq('id',id).single();if(r.error)return err(r.error);doPrint(printHtml(r.data),{hoja:true})},
  /* directivos */
  async modo(m){const r=await sb.from('planeador_config').upsert({colegio_id:M.colegio_id,modo:m,updated_by:M.id,updated_at:new Date().toISOString()});if(r.error)return err(r.error);Z.cfg={...Z.cfg,modo:m,colegio_id:M.colegio_id};toast('✅','Guardado',m==='propio'?'Tus docentes usarán el formato del colegio.':'Tus docentes usarán el formato de la plataforma.');R()},
  async subirFmt(){
    const f=document.getElementById('pl_fmt')?.files[0];if(!f)return toast('⚠️','Elige el archivo','PDF o Word.');
    const n=f.name.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-zA-Z0-9._-]+/g,'_'),path=M.colegio_id+'/formato/'+Date.now()+'_'+n;
    const u=await sb.storage.from('planeador-formatos').upload(path,f,{upsert:false});if(u.error)return err(u.error);
    const r=await sb.from('planeador_config').upsert({colegio_id:M.colegio_id,modo:'propio',archivo_path:path,archivo_nombre:f.name,updated_by:M.id,updated_at:new Date().toISOString()});if(r.error)return err(r.error);
    Z.cfg={...Z.cfg,modo:'propio',archivo_path:path,archivo_nombre:f.name};toast('✅','Formato subido',f.name);R();
  },
  async formato(){const p=Z.cfg&&Z.cfg.archivo_path;if(!p)return toast('⚠️','Sin formato','Tu rector aún no ha subido el formato.');const u=await sb.storage.from('planeador-formatos').createSignedUrl(p,300,{download:Z.cfg.archivo_nombre||true});if(u.error)return err(u.error);window.open(u.data.signedUrl,'_blank')},
  async bajar(p){const u=await sb.storage.from('planeador-formatos').createSignedUrl(p,300);if(u.error)return err(u.error);window.open(u.data.signedUrl,'_blank')},
  exportarRecibidos,
  exportarCumplimientoPeriodo,
  async recargarCurricular(){await cargarSeguimientoCurricular();R()},
  filtroCurricular(k,v){Z.curriFiltro=Z.curriFiltro||{q:'',estado:''};Z.curriFiltro[k]=v;R()},
  filtro(k,v){Z.filtro=Z.filtro||{q:'',asig:'',grado:'',estado:''};Z.filtro[k]=v;R()},limpiarFiltros(){Z.filtro={q:'',asig:'',grado:'',estado:''};R()},verRec(id){Z.ver=Z.rec.find(x=>x.id===id)||null;R()},cerrarVer(){Z.ver=null;R()},
  imprimirRec(id){const x=Z.rec.find(y=>y.id===id);if(!x)return;if(x.datos&&x.datos.archivo)return api.bajar(x.datos.archivo.path);doPrint(printHtml(x),{hoja:true})},
  async revisado(id){const r=await sb.rpc('planeador_revisar',{p_id:id});if(r.error)return err(r.error);await load();R()}
};
return api;
})();
