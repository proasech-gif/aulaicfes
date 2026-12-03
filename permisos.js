/* AULA360 — Formatos y solicitudes de permisos.
   Docente: formato de solicitud y de recibido (se llenan solos con membrete, rector y sus datos), diligenciar en línea, enviar, imprimir.
   Rector/coordinador: suben los formatos propios del colegio, reciben solicitudes y las responden (WhatsApp o correo). */
window.PERM=(function(){
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fd=x=>{if(!x)return'';const d=new Date(String(x).length===10?x+'T00:00:00':x);return d.toLocaleDateString('es-CO',{day:'2-digit',month:'long',year:'numeric'})};
const ft=x=>x?new Date(x).toLocaleString('es-CO',{dateStyle:'short',timeStyle:'short'}):'';
const isDir=()=>M&&(M.role==='rector'||M.role==='coordinador');
const R=()=>render();
const MOTIVOS=['Cita médica o examen','Calamidad doméstica','Licencia por luto','Diligencia personal','Capacitación o formación','Licencia de maternidad o paternidad','Representación institucional','Otro'];
let Z={pact:{},act:{},man:[],mid:1,hz:{ok:false},cf:null,cfSecs:'',cfFile:null,cfNombre:'',dir:[],perm:[],fmt:[],df:[],fuente:{},f:{dest:'',motivo:'',desde:'',hasta:'',hd:'',hh:'',detalle:'',comp:''},ult:null,busy:false};
const inp='style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px"';
const nom=id=>((Z.dir.find(p=>p.id===id)||{}).full_name)||(id===M.id?M.full_name:'—');
const per=id=>Z.dir.find(p=>p.id===id)||null;
const rector=()=>Z.dir.find(p=>p.role==='rector')||(M.role==='rector'?{full_name:M.full_name,role:'rector'}:null);
async function load(){
  if(typeof MSG==='undefined')await loadScript('mensajes.js?v=1');
  const d=await sb.rpc('directorio_colegio');if(d.error)throw d.error;Z.dir=d.data||[];
  const p=await sb.from('permisos').select('*').order('created_at',{ascending:false}).limit(100);if(p.error)throw p.error;Z.perm=p.data||[];
  const f=await sb.from('permiso_formatos').select('*');Z.fmt=f.data||[];
  try{const ac=await sb.from('permiso_actividades').select('*').order('fecha');Z.pact={};(ac.data||[]).forEach(a=>{(Z.pact[a.permiso_id]=Z.pact[a.permiso_id]||[]).push(a)})}catch(x){Z.pact={}}
  if(!isDir())await loadHz();
  window.PERM_FMT=Z.fmt;window.PERM_FUENTE=Z.fuente;if(!isDir()){try{const dfr=await sb.from('docente_formatos').select('*').eq('docente_id',M.id);Z.df=dfr.data||[]}catch(x){Z.df=[]}window.PERM_DF=Z.df;const cu=await sb.from('courses').select('id,grade,name').eq('teacher_id',M.id).order('grade').order('name');Z.cursos=cu.data||[];window.PERM_CURSOS=Z.cursos;if(!Z.cur&&Z.cursos.length)Z.cur=Z.cursos[0].id}
  // nombres de los solicitantes (para rector/coordinador)
  if(isDir()){const c=await sb.from('clase_formato').select('*').eq('colegio_id',M.colegio_id||0).maybeSingle();Z.cf=c.data||null;if(Z.cf&&!Z.cfSecs)Z.cfSecs=(Z.cf.secciones||[]).join('\n')}
  try{const h=await sb.from('permiso_habilitaciones').select('*').is('usado_at',null).is('revocado_at',null).gt('vence_at',new Date().toISOString()).order('created_at',{ascending:false});Z.hab=h.data||[]}catch(x){Z.hab=[]}
  Z.ult=null;
}
/* ---------- Reglas del permiso: fechas + actividades por clase (todo se valida también en el servidor) ---------- */
const DIASN=['','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const hoyCO=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Bogota'});
const wd=f=>new Date(f+'T12:00:00').getDay()||7;
function mas(f,n){const d=new Date(f+'T12:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)}
async function loadHz(){Z.hz={ok:false};
  try{const ds=await sb.from('hz_docentes').select('id').eq('user_id',M.id);const ids=(ds.data||[]).map(x=>x.id);if(!ids.length)return;
    const vs=await sb.from('hz_versiones').select('id,tipo,desde,hasta').eq('estado','publicado');const vers=vs.data||[];if(!vers.length)return;
    const as=await sb.from('hz_asignaciones').select('id,grupo_id,asignatura_id').in('docente_id',ids);const asig=as.data||[];if(!asig.length)return;
    const [cl,gr,asn,fr]=await Promise.all([sb.from('hz_clases').select('asignacion_id,dia,franja_id,version_id').in('asignacion_id',asig.map(x=>x.id)).in('version_id',vers.map(x=>x.id)).limit(5000),sb.from('hz_grupos').select('id,grado,nombre'),sb.from('hz_asignaturas').select('id,nombre,area'),sb.from('hz_franjas').select('id,nombre,orden')]);
    const clases=cl.data||[];if(!clases.length)return;
    Z.hz={ok:true,vers,asig,clases,gr:gr.data||[],as:asn.data||[],fr:fr.data||[]}}catch(x){Z.hz={ok:false}}}
function dias(){const f=Z.f;if(!f.desde||!f.hasta||f.hasta<f.desde)return[];const out=[];let d=f.desde,n=0;while(d<=f.hasta&&n<=60){if(wd(d)<=6)out.push(d);d=mas(d,1);n++}return out}
function clasesDe(fe){const H=Z.hz;if(!H||!H.ok)return[];const w=wd(fe);
  const em=H.vers.find(v=>v.tipo==='emergente'&&v.desde&&v.hasta&&String(v.desde)<=fe&&fe<=String(v.hasta));
  const vid=em?em.id:(H.vers.find(v=>v.tipo!=='emergente')||{}).id;if(!vid)return[];const m=new Map();
  H.clases.filter(c=>c.version_id===vid&&c.dia===w).forEach(c=>{const a=H.asig.find(x=>x.id===c.asignacion_id);if(!a)return;const k=a.grupo_id+'|'+a.asignatura_id;const fr=H.fr.find(x=>x.id===c.franja_id);const o=m.get(k)||{gid:a.grupo_id,sid:a.asignatura_id,horas:[]};if(fr)o.horas.push(fr);m.set(k,o)});
  return[...m.values()].map(o=>{const g=H.gr.find(x=>x.id===o.gid),s=H.as.find(x=>x.id===o.sid);return{fecha:fe,gid:o.gid,sid:o.sid,key:fe+'|'+o.gid+'|'+o.sid,auto:true,grupo:g?(g.grado===0?'Transición':g.grado+'°')+(g.nombre?' '+g.nombre:''):'—',asig:s?s.nombre:'—',area:s?(s.area||''):'',horas:o.horas.sort((a,b)=>a.orden-b.orden).map(x=>x.nombre).join(', ')}})}
function filas(){const out=[];dias().forEach(fe=>{clasesDe(fe).forEach(r=>out.push(r));Z.man.filter(m=>m.fecha===fe).forEach(m=>out.push({fecha:fe,key:'m'+m.id,id:m.id,man:true,grupo:m.grupo,area:m.area,asig:m.asig,horas:''}))});return out}
const A_=r=>Z.act[r.key]||{};
const t_=s=>String(s||'').trim();
function rowOk(r){const a=A_(r);return!!(t_(r.grupo)&&t_(r.area)&&t_(r.asig)&&(t_(a.txt).length>=10||a.file)&&t_(a.ins).length>=15&&t_(a.eva).length>=15)}
const habMia=()=>isDir()?null:(Z.hab||[]).find(h=>h.docente_id===M.id)||null;
const minDesde=()=>{const h=habMia();return h?mas(hoyCO(),-h.dias_atras):hoyCO()};
function gate(){const f=Z.f,falta=[],hoy=hoyCO();
  if(!f.dest)falta.push('Elige a quién se lo envías');if(!f.motivo)falta.push('Elige el motivo');
  if(!f.desde)falta.push('Elige en el calendario la fecha de inicio');if(!f.hasta)falta.push('Elige en el calendario la fecha de fin');
  if(f.desde&&f.desde<minDesde())falta.push(habMia()?'La fecha de inicio es más antigua de lo que el rector te habilitó':'La fecha de inicio no puede ser anterior a hoy');
  if(f.desde&&f.hasta&&f.hasta<f.desde)falta.push('La fecha de fin no puede ser antes que la de inicio');
  if(f.desde&&f.hasta&&f.hasta>=f.desde){if((new Date(f.hasta)-new Date(f.desde))/864e5>60)falta.push('Un permiso no puede pasar de 60 días');
    const ds=dias(),rows=filas();
    if(Z.hz.ok){rows.forEach(r=>{if(!rowOk(r))falta.push(DIASN[wd(r.fecha)]+' '+fd(r.fecha)+' · '+r.grupo+' · '+r.asig+': completa actividad, instrucciones y evaluación')})}
    else{ds.filter(d=>wd(d)<=5).forEach(d=>{const rs=rows.filter(r=>r.fecha===d);if(!rs.length)falta.push(DIASN[wd(d)]+' '+fd(d)+': agrega las clases de ese día con su actividad');else rs.forEach(r=>{if(!rowOk(r))falta.push(DIASN[wd(d)]+' '+fd(d)+' · '+(r.grupo||'clase')+': completa grado, área, asignatura, actividad, instrucciones y evaluación')})})}}
  return{ok:!falta.length,falta}}
const gateHtml=g=>g.ok?'<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:12px;font-size:13px">✅ <b>Todo completo.</b> Ya puedes guardar tu permiso. Al guardarlo se habilita imprimirlo, descargarlo y enviarlo.</div>'
  :`<div style="background:#fffbeb;border:1px solid #fcd34d;border-radius:12px;padding:12px;font-size:13px">🔒 <b>Aún no puedes guardar, descargar, imprimir ni enviar el permiso.</b> Falta:<ul style="margin:6px 0 0 18px;padding:0">${g.falta.slice(0,12).map(x=>`<li>${e(x)}</li>`).join('')}${g.falta.length>12?`<li>…y ${g.falta.length-12} más</li>`:''}</ul></div>`;
const dateIn=(k,val,min,max)=>`<input type="date" ${inp} value="${val}" min="${min}" ${max?`max="${max}"`:''} autocomplete="off" inputmode="none" onkeydown="if(event.key!=='Tab')return false" onpaste="return false" ondrop="return false" onclick="try{this.showPicker()}catch(x){}" onchange="PERM.setFecha('${k}',this.value)">`;
const taS='style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font-size:13px"';
function rowHtml(r){const a=A_(r),k=r.key;
  const cab=r.man?`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px"><label style="font-size:12px">Grado y grupo<input ${inp} value="${e(r.grupo)}" placeholder="Ej.: 9° A" oninput="PERM.manCampo(${r.id},'grupo',this.value)"></label><label style="font-size:12px">Área<input ${inp} value="${e(r.area)}" placeholder="Ej.: Matemáticas" oninput="PERM.manCampo(${r.id},'area',this.value)"></label><label style="font-size:12px">Asignatura<input ${inp} value="${e(r.asig)}" placeholder="Ej.: Álgebra" oninput="PERM.manCampo(${r.id},'asig',this.value)"></label></div><div style="text-align:right"><button class="aic-link" onclick="PERM.delMan(${r.id})">🗑 Quitar esta clase</button></div>`
    :`<div><span style="background:#e8f1ff;color:#1e40af;border-radius:6px;padding:2px 7px;font-size:12px;font-weight:700;margin-right:4px">${e(r.grupo)}</span><span style="background:#e8f1ff;color:#1e40af;border-radius:6px;padding:2px 7px;font-size:12px;font-weight:700;margin-right:4px">${e(r.asig)}</span><small style="color:#64748b">Área: ${e(r.area||'—')}${r.horas?' · '+e(r.horas):''}</small></div>`;
  return`<div style="background:#f8fafc;border-radius:10px;padding:10px;margin-top:8px">${cab}
   <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px"><b style="font-size:13px">Actividad</b><span data-rk="${r.key}" style="font-size:12px;font-weight:700">${rowOk(r)?'✅ Lista':'⚠️ Falta completar'}</span></div>
   <textarea rows="2" ${taS} placeholder="Escribe la actividad (mínimo 10 letras) o sube un archivo" oninput="PERM.act('${k}','txt',this.value)">${e(a.txt||'')}</textarea>
   <div style="font-size:12px;margin:4px 0">${a.file?`📎 ${e(a.file.nombre)} <button class="aic-link" onclick="PERM.quitarAct('${k}')">Quitar archivo</button>`:`O sube el archivo de la actividad: <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png" onchange="PERM.subirAct('${k}',this.files[0])" style="font-size:12px">`}</div>
   <label style="font-size:12.5px;font-weight:700">Instrucciones para los estudiantes<textarea rows="2" ${taS} placeholder="Qué deben hacer, cómo, dónde lo entregan y cuándo (mínimo 15 letras)" oninput="PERM.act('${k}','ins',this.value)">${e(a.ins||'')}</textarea></label>
   <label style="font-size:12.5px;font-weight:700;display:block;margin-top:6px">Evaluación de la actividad<textarea rows="2" ${taS} placeholder="Cómo se va a evaluar: criterios, valor, fecha de entrega (mínimo 15 letras)" oninput="PERM.act('${k}','eva',this.value)">${e(a.eva||'')}</textarea></label></div>`}
function actividadesHtml(){const ds=dias();
  if(!ds.length)return'<div style="background:#f1f5f9;border-radius:10px;padding:12px;font-size:13px;color:#475569">🔒 Primero elige en el calendario la fecha de inicio y la de fin. Aquí te aparecerán las clases que te tocan cada día.</div>';
  const rows=filas();
  return(Z.hz.ok?'':'<div style="background:#eff6ff;border-radius:10px;padding:10px;font-size:12.5px;color:#1e40af;margin-bottom:8px">ℹ️ El horario de tu colegio aún no está publicado en la plataforma. Agrega tú las clases de cada día (grado, área y asignatura).</div>')
  +ds.map(fe=>{const rs=rows.filter(r=>r.fecha===fe),aut=clasesDe(fe);
    return`<div style="border:1px solid #e2e8f0;border-radius:12px;padding:10px;margin-bottom:10px"><b style="font-size:14px">${DIASN[wd(fe)]} ${fd(fe)}</b>${Z.hz.ok&&!aut.length?' <small style="color:#047857">Según tu horario no tienes clases este día.</small>':''}${rs.map(rowHtml).join('')}<div style="margin-top:8px"><button class="aic-link" onclick="PERM.addMan('${fe}')">+ Agregar ${Z.hz.ok?'otra clase':'una clase'} de este día</button></div></div>`}).join('')}
function anuncio(){const h=habMia();return(h?`<div style="background:#ecfeff;border:2px solid #22d3ee;border-radius:14px;padding:12px 16px;font-size:14px;margin-bottom:10px">🔓 <b>El rector te habilitó un permiso con fechas anteriores</b> (hasta ${h.dias_atras} día(s) atrás). Sirve para un solo permiso y vence el ${new Date(h.vence_at).toLocaleDateString('es-CO',{day:'numeric',month:'long'})}.${h.nota?` <i>Nota: ${e(h.nota)}</i>`:''}</div>`:'')+`<div style="background:#fff7ed;border:2px solid #fb923c;border-radius:14px;padding:14px 16px;font-size:14px;line-height:1.45">📢 <b>Para diligenciar tu permiso debes subir o generar las actividades para los días que vas a faltar, teniendo en cuenta las áreas y los grados.</b><div style="font-size:13px;color:#7c2d12;margin-top:6px">Cada actividad lleva sus <b>instrucciones</b> y una <b>evaluación</b>. Mientras falte algo, el permiso no se puede guardar, descargar, imprimir ni enviar.</div></div>`}
function vForm(){const f=Z.f,hoy=hoyCO(),dests=Z.dir.filter(p=>p.role==='rector'||p.role==='coordinador'),g=gate();
  return`<div class="aic-card" style="padding:16px"><h3 style="font-weight:800;font-size:17px">✍️ Paso 1 · Datos del permiso</h3><p style="font-size:13px;color:#64748b;margin:4px 0 10px">Las fechas se escogen en el calendario (no se escriben). Tu nombre, tu documento y el colegio ya van puestos.</p>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
   <label style="font-size:13px">Enviar a<select ${inp} onchange="PERM.setCampo('dest',this.value)"><option value="">Elige…</option>${dests.map(p=>`<option value="${p.id}" ${f.dest===p.id?'selected':''}>${e(p.full_name)} · ${p.role==='rector'?'Rector':'Coordinador'}</option>`).join('')}</select></label>
   <label style="font-size:13px">Motivo<select ${inp} onchange="PERM.setCampo('motivo',this.value)"><option value="">Elige…</option>${MOTIVOS.map(m=>`<option ${f.motivo===m?'selected':''}>${m}</option>`).join('')}</select></label>
   <label style="font-size:13px">Desde (elige en el calendario)${dateIn('desde',f.desde,minDesde(),'')}</label>
   <label style="font-size:13px">Hasta (elige en el calendario)${dateIn('hasta',f.hasta,f.desde||minDesde(),f.desde?mas(f.desde,60):'')}</label>
   <label style="font-size:13px">Hora de salida (opcional)<input type="time" ${inp} value="${f.hd}" onchange="PERM.f.hd=this.value"></label>
   <label style="font-size:13px">Hora de regreso (opcional)<input type="time" ${inp} value="${f.hh}" onchange="PERM.f.hh=this.value"></label></div>
   <label style="font-size:13px;display:block;margin-top:8px">Descripción (opcional)<textarea rows="2" ${inp} oninput="PERM.f.detalle=this.value">${e(f.detalle)}</textarea></label>
   <label style="font-size:13px;display:block;margin-top:8px">Otras observaciones (opcional)<textarea rows="2" ${inp} oninput="PERM.f.comp=this.value">${e(f.comp)}</textarea></label></div>
  <div class="aic-card" style="padding:16px"><h3 style="font-weight:800;font-size:17px">📚 Paso 2 · Actividades para los días que faltarás</h3><p style="font-size:13px;color:#64748b;margin:4px 0 10px">Por cada clase de esos días escribe o sube la actividad, deja las instrucciones y la evaluación.</p>${actividadesHtml()}</div>
  <div class="aic-card" style="padding:16px"><h3 style="font-weight:800;font-size:17px">✅ Paso 3 · Guardar mi permiso</h3><div id="perm-gate" style="margin:8px 0">${gateHtml(g)}</div>
   <button id="perm-save" onclick="PERM.guardar()" ${g.ok&&!Z.busy?'':'disabled'} style="background:#246be0;color:#fff;padding:10px 16px;border-radius:10px;font-weight:800;${g.ok&&!Z.busy?'':'opacity:.45;cursor:not-allowed'}">${g.ok?'Guardar mi permiso':'🔒 Guardar mi permiso'}</button>
   <p style="font-size:12px;color:#64748b;margin:8px 0 0">Al guardarlo se habilita imprimir o descargar el formato (solicitud y recibido) y enviarlo al rector o coordinador por la plataforma.</p></div>`}
const ESTADO=p=>p.estado==='aprobado'?'✅ Aprobado':p.estado==='negado'?'⛔ No aprobado':p.estado==='borrador'?'📝 Guardado, falta enviarlo':'🕒 Pendiente';
const actList=A=>A.length?A.map(a=>`<div style="font-size:12px;border-top:1px solid #e2e8f0;padding:4px 0"><b>${fd(a.fecha)} · ${e(a.grupo)} · ${e(a.asignatura)}</b> <span style="color:#64748b">(${e(a.area)})</span><br>${a.actividad?e(a.actividad)+'<br>':''}${a.archivo_path?`📎 <button class="aic-link" onclick="PERM.bajarAct('${e(a.archivo_path)}','${e(a.archivo_nombre||'actividad')}')">${e(a.archivo_nombre||'archivo')}</button><br>`:''}<i>Instrucciones:</i> ${e(a.instrucciones)}<br><i>Evaluación:</i> ${e(a.evaluacion)}</div>`).join(''):'<div style="font-size:12px;color:#64748b">Sin clases ese período según el horario.</div>';
function filaMia(p){const A=Z.pact[p.id]||[],x=fuenteDe('solicitud')==='institucion'&&hayInst('solicitud'),btn=(fn,tx)=>`<button class="aic-link" onclick="${fn}">${tx}</button>`;
  let acc=btn(`PERM.imprimirId('${p.id}','solicitud')`,'🖨️ Imprimir / descargar solicitud');
  if(x)acc+=' '+btn("PERM.bajarFmt('solicitud','docente')",'⬇ Formato de la institución');
  if(p.estado==='borrador')acc+=' '+btn(`PERM.enviarId('${p.id}')`,'✉️ Enviar')+' '+btn(`PERM.descartar('${p.id}')`,'🗑 Descartar');
  if(p.estado==='aprobado'||p.estado==='negado')acc+=' '+btn(`PERM.imprimirId('${p.id}','recibido')`,'🖨️ Recibido');
  return`<tr><td>${ft(p.created_at)}</td><td>${e(p.motivo)}</td><td>${fd(p.fecha_desde)} – ${fd(p.fecha_hasta)}</td><td>${e(nom(p.destinatario_id))}</td><td>${ESTADO(p)}${p.respuesta?`<br><small>${e(p.respuesta)}</small>`:''}<details style="margin-top:4px"><summary style="font-size:12px;cursor:pointer">Actividades (${A.length})</summary>${actList(A)}</details></td><td>${acc}</td></tr>`}
function actsHtml(s){const A=(s&&s.id&&Z.pact[s.id])||[];if(!A.length)return'';
  return`<h3 style="font-size:11.5pt;margin:14px 0 4px">Actividades que se dejan para los días del permiso</h3><table style="width:100%;border-collapse:collapse;font-size:9pt"><tr style="background:#f1f5f9">${['Fecha','Grado','Área / asignatura','Actividad','Instrucciones','Evaluación'].map(h=>`<th style="border:1px solid #000;padding:4px;text-align:left">${h}</th>`).join('')}</tr>${A.map(a=>`<tr>${[fd(a.fecha),e(a.grupo),e(a.area)+' / '+e(a.asignatura),e(a.actividad||'')+(a.archivo_nombre?'<br><i>Archivo: '+e(a.archivo_nombre)+'</i>':''),e(a.instrucciones),e(a.evaluacion)].map(c=>`<td style="border:1px solid #000;padding:4px;vertical-align:top;white-space:pre-line">${c}</td>`).join('')}</tr>`).join('')}</table>`}

/* ---------- Documentos imprimibles ---------- */
function hdr(titulo){return`${lhHtml(18)}<h2 style="text-align:center;margin:10px 0 2px;font-size:14pt">${titulo}</h2>`}
function fila(a,b){return`<tr><td style="border:1px solid #000;padding:6px;width:32%;font-weight:700;background:#f1f5f9">${a}</td><td style="border:1px solid #000;padding:6px">${b||'&nbsp;'}</td></tr>`}
function datosDoc(sol,persona){
  const L=LH(),r=rector();
  const nombre=sol?(sol.solicitante_id===M.id?M.full_name:nom(sol.solicitante_id)):'';
  const doc=sol&&sol.solicitante_id===M.id?(M.document||''):'';
  return`<table style="width:100%;border-collapse:collapse;font-size:10.5pt;margin-top:8px">
   ${fila('Institución',e(L.l1))}${fila('Rector(a)',e(r?r.full_name:''))}${fila('Dirigido a',e(sol?nom(sol.destinatario_id):''))}
   ${fila(persona==='administrativo'?'Nombre del funcionario':'Nombre del docente',e(nombre))}${fila('Documento de identidad',e(doc))}
   ${persona==='administrativo'?fila('Cargo',''):fila('Área / asignaturas',e(sol&&sol.solicitante_id===M.id?[M.area,(M.asignaturas||[]).join(', ')].filter(Boolean).join(' · '):''))}</table>`;
}
function htmlSolicitud(sol,persona){
  const s=sol||{};
  return`<div style="font-family:Arial,Helvetica,sans-serif;color:#000">${hdr('SOLICITUD DE PERMISO')}
  <p style="text-align:right;font-size:10pt">Fecha de solicitud: ${s.created_at?fd(s.created_at):fd(new Date().toISOString().slice(0,10))}</p>
  ${datosDoc(sol,persona)}
  <table style="width:100%;border-collapse:collapse;font-size:10.5pt;margin-top:8px">${fila('Motivo',e(s.motivo))}${fila('Desde',s.fecha_desde?fd(s.fecha_desde)+(s.hora_desde?' · '+e(s.hora_desde):''):'')}${fila('Hasta',s.fecha_hasta?fd(s.fecha_hasta)+(s.hora_hasta?' · '+e(s.hora_hasta):''):'')}${fila('Descripción',e(s.detalle))}${s.compensacion?fila('Observaciones','<span style="white-space:pre-line">'+e(s.compensacion)+'</span>'):''}</table>${actsHtml(s)}
  <div style="display:flex;justify-content:space-between;margin-top:60px;font-size:10pt"><div style="width:45%;border-top:1px solid #000;text-align:center;padding-top:4px">Firma de quien solicita</div><div style="width:45%;border-top:1px solid #000;text-align:center;padding-top:4px">Visto bueno rector(a) o coordinador(a)</div></div></div>`;
}
function htmlRecibido(sol,persona){
  const s=sol||{};const resp=s.respondido_por?nom(s.respondido_por):'';
  return`<div style="font-family:Arial,Helvetica,sans-serif;color:#000">${hdr('RECIBIDO Y RESPUESTA DE PERMISO')}
  <p style="text-align:right;font-size:10pt">Fecha de respuesta: ${s.respondido_at?fd(s.respondido_at):'______________'}</p>
  ${datosDoc(sol,persona)}
  <table style="width:100%;border-collapse:collapse;font-size:10.5pt;margin-top:8px">${fila('Motivo del permiso',e(s.motivo))}${fila('Fechas',s.fecha_desde?fd(s.fecha_desde)+' al '+fd(s.fecha_hasta):'')}
  ${fila('Respuesta',s.estado&&s.estado!=='pendiente'?'<b>'+(s.estado==='aprobado'?'APROBADO':'NO APROBADO')+'</b>':'☐ Aprobado &nbsp;&nbsp; ☐ No aprobado')}${fila('Observaciones',e(s.respuesta))}${fila('Respondió',e(resp))}</table>
  <div style="display:flex;justify-content:space-between;margin-top:60px;font-size:10pt"><div style="width:45%;border-top:1px solid #000;text-align:center;padding-top:4px">Firma rector(a) o coordinador(a)</div><div style="width:45%;border-top:1px solid #000;text-align:center;padding-top:4px">Recibido por el solicitante</div></div></div>`;
}
/* ---------- Vista docente ---------- */
function fmtOf(persona,clase){return Z.fmt.find(x=>x.persona===persona&&x.clase===clase)}
const hayInst=k=>k==='solicitud'||k==='recibido'?fmtOf('docente',k):(Z.df.find(x=>x.clase===k)||fmtOf('docente',k));
const fuenteDe=k=>Z.fuente[k]||(hayInst(k)?'institucion':'plataforma');
const optBtn=(k,v,tx,dis)=>`<button ${dis?'disabled':''} onclick="PERM.fuente('${k}','${v}')" style="padding:7px 11px;border-radius:9px;font-weight:700;font-size:13px;border:1.5px solid ${fuenteDe(k)===v?'#1e63e9':'#cbd5e1'};background:${fuenteDe(k)===v?'#e8f1ff':'#fff'};color:${dis?'#94a3b8':'#334155'}">${tx}</button>`;
function fm2(clase,tit,desc){const x=hayInst(clase),f=fuenteDe(clase);
  return`<div style="border:1px solid #e2e8f0;border-radius:12px;padding:12px;flex:1;min-width:250px"><b>${tit}</b><p style="font-size:12px;color:#64748b;margin:4px 0 8px">${desc}</p>
  <div style="display:flex;gap:6px;flex-wrap:wrap">${optBtn(clase,'plataforma','🌐 Formato de la plataforma')}${optBtn(clase,'institucion','🏫 Formato de la institución',!x)}</div>
  <div style="margin-top:8px;font-size:12.5px">${f==='institucion'&&x?`📄 ${e(x.nombre)}`:`<span style="color:#475569">Hecho según los lineamientos del Ministerio de Educación Nacional: lleva membrete, datos del rector y los tuyos.</span>`}${x?'':'<div style="color:#b45309;margin-top:4px">Tu coordinador aún no ha subido el formato de la institución.</div>'}
  <div style="color:#b45309;margin-top:6px">🔒 Se habilita para imprimir o descargar cuando guardas tu permiso con las actividades (abajo, en «Mis solicitudes»).</div></div></div>`}
function pl2(clase,tit){const x=hayInst(clase),f=fuenteDe(clase),propio=Z.df.find(y=>y.clase===clase);
  return`<div style="border:1px solid #e2e8f0;border-radius:12px;padding:12px;flex:1;min-width:250px"><b>${tit}</b>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${optBtn(clase,'plataforma','🌐 Plataforma (MEN)')}${optBtn(clase,'institucion','🏫 De mi institución',!x)}</div>
  <div style="font-size:12.5px;margin-top:8px;color:#475569">${f==='institucion'&&x?'📄 '+e(x.nombre)+(propio?' <button class="aic-link" onclick="PERM.quitarPlantilla(\''+clase+'\')">🗑 Quitar</button>':''):'Se arma con el membrete, los estudiantes de tu curso y los lineamientos del MEN.'}</div>
  <div style="margin-top:8px;font-size:12px"><b>Subir la de mi institución</b> (Word o Excel):<br><input type="file" accept=".docx,.xlsx,.pdf" onchange="PERM.subirPlantilla('${clase}',this.files[0])" style="font-size:12px;margin-top:4px"></div></div>`}
function vDoc(){
  const f=Z.f,dests=Z.dir.filter(p=>p.role==='rector'||p.role==='coordinador');
  const fmOld=(clase,tit,desc)=>{const x=fmtOf('docente',clase);return`<div style="border:1px solid #e2e8f0;border-radius:12px;padding:12px;flex:1;min-width:240px"><b>${tit}</b><p style="font-size:12px;color:#64748b;margin:4px 0 8px">${desc}</p>
   <button class="aic-link" onclick="PERM.imprimirBlanco('${clase}')">🖨️ Ver e imprimir (ya lleva el membrete, el rector y tus datos)</button>${x?`<br><button class="aic-link" onclick="PERM.bajarFmt('${clase}','docente')">⬇ Formato propio del colegio: ${e(x.nombre)}</button>`:''}</div>`};
  const plOld=(clase,tit)=>{const x=fmtOf('docente',clase);return`<div style="border:1px solid #e2e8f0;border-radius:12px;padding:12px;flex:1;min-width:240px"><b>${tit}</b><div style="font-size:12px;color:#64748b;margin:6px 0">${x?'📄 '+e(x.nombre):'Tu rector aún no ha subido esta planilla.'}</div>${x?`<button class="aic-link" onclick="PERM.bajarFmt('${clase}','docente')">⬇ Descargar</button>`:''}</div>`};
  const mis=Z.perm.map(filaMia).join('');
  const ult=Z.ult?(Z.ult.enviado?`<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:12px"><b>✅ Solicitud enviada por la plataforma.</b> Puedes avisarle también:<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${MSG.avisoBtns(Z.ult.persona,Z.ult.asunto,Z.ult.texto)}<button class="aic-link" onclick="PERM.imprimirId('${Z.ult.id}','solicitud')">🖨️ Imprimir mi solicitud</button></div></div>`:`<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:12px"><b>✅ Permiso guardado con sus actividades.</b> Ahora puedes imprimirlo o descargarlo para que te lo autoricen, o enviarlo por la plataforma:<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px"><button class="aic-link" onclick="PERM.imprimirId('${Z.ult.id}','solicitud')">🖨️ Imprimir / descargar solicitud</button><button class="aic-link" onclick="PERM.enviarId('${Z.ult.id}')">✉️ Enviar al rector o coordinador</button></div></div>`):'';
  return`<div style="display:grid;gap:14px">
  ${anuncio()}
  <div class="aic-card" style="padding:16px"><h3 style="font-weight:800;font-size:17px">🗓 Formato de permisos</h3><p style="font-size:13px;color:#64748b;margin:4px 0 10px">Estos son los dos formatos. Se llenan solos con el membrete del colegio, los datos del rector y los tuyos.</p>
   <div style="display:flex;flex-wrap:wrap;gap:12px">${fm2('solicitud','1. Formato de solicitud de permiso','Con este pides el permiso.')}${fm2('recibido','2. Formato de recibido del permiso','Con este el rector o el coordinador te responden.')}</div></div>
  <div class="aic-card" style="padding:16px"><h3 style="font-weight:800;font-size:17px">📋 Planillas del colegio</h3><p style="font-size:13px;color:#64748b;margin:4px 0 10px">Para cada planilla elige: el formato de la plataforma (hecho con los lineamientos del MEN) o el formato de tu institución, que subes tú.</p><div style="display:flex;flex-wrap:wrap;gap:12px">${pl2('planilla_asistencia','Planilla / lista de asistencia')}${pl2('planilla_notas','Planilla de notas')}</div>${(Z.cursos||[]).length?`<div style="margin-top:12px;padding-top:10px;border-top:1px solid #e2e8f0"><b style="font-size:14px">Planilla lista con mis estudiantes</b><p style="font-size:12px;color:#64748b;margin:4px 0 8px">La plataforma toma el modelo de tu colegio y escribe los nombres de tu curso. Si tu rector no subió un modelo, te arma una con el membrete.</p><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><select style="border:1px solid #cbd5e1;border-radius:8px;padding:8px" onchange="PERM.setCur(this.value)">${Z.cursos.map(c=>`<option value="${c.id}" ${c.id===Z.cur?'selected':''}>${c.grade===0?'Transición':c.grade+'°'} ${e(c.name)}</option>`).join('')}</select><button onclick="PERM.planilla('planilla_asistencia')" style="background:#246be0;color:#fff;padding:9px 14px;border-radius:10px;font-weight:800">⬇ Asistencia de mi curso</button><button onclick="PERM.planilla('planilla_notas')" style="background:#246be0;color:#fff;padding:9px 14px;border-radius:10px;font-weight:800">⬇ Notas de mi curso</button></div></div>`:''}</div>
  ${ult}${vForm()}
  <div class="aic-card" style="padding:16px"><h3 style="font-weight:800;font-size:17px">Mis solicitudes</h3><div class="aic-table-wrap" style="margin-top:8px"><table><thead><tr><th>FECHA</th><th>MOTIVO</th><th>DÍAS</th><th>PARA</th><th>ESTADO</th><th></th></tr></thead><tbody>${mis||'<tr><td colspan="6">Todavía no has pedido permisos.</td></tr>'}</tbody></table></div></div></div>`;
}
/* ---------- Vista rector / coordinador ---------- */
function habCard(){
  const profs=(Z.dir||[]).filter(p=>p.role==='prof'),act=Z.hab||[],ya=new Set(act.map(h=>h.docente_id));
  const lista=act.map(h=>`<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;margin-top:6px;font-size:13px">🔓 <b>${e(nom(h.docente_id))}</b> · hasta ${h.dias_atras} día(s) atrás · vence ${new Date(h.vence_at).toLocaleDateString('es-CO',{day:'numeric',month:'short'})}${h.nota?' · '+e(h.nota):''}${M.role==='rector'?` <button class="aic-link" style="color:#dc2626" onclick="PERM.revocarHab('${h.id}')">Quitar permiso</button>`:''}</div>`).join('');
  return`<div class="aic-card" style="padding:16px"><h3 style="font-weight:800;font-size:17px">🔓 Permisos con fechas anteriores</h3>
  <p style="font-size:13px;color:#64748b;margin:4px 0 10px">Por defecto los docentes <b>no pueden</b> pedir un permiso con fecha que ya pasó. ${M.role==='rector'?'Solo tú, como rector, puedes habilitarle a un docente <b>un</b> permiso con fechas anteriores. Vale por 7 días y se usa una sola vez.':'Solo el rector puede habilitar esto.'}</p>
  ${M.role==='rector'?`<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end">
   <label style="font-size:12px;flex:2;min-width:200px">Docente<select id="hab-doc" style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px"><option value="">Elige al docente…</option>${profs.filter(p=>!ya.has(p.id)).map(p=>`<option value="${p.id}">${e(p.full_name||nom(p.id))}</option>`).join('')}</select></label>
   <label style="font-size:12px;width:130px">Hasta cuántos días atrás<input id="hab-dias" type="number" min="1" max="30" value="3" style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px"></label>
   <label style="font-size:12px;flex:2;min-width:200px">Nota (opcional)<input id="hab-nota" maxlength="200" placeholder="Ej: cita médica de urgencia" style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px"></label>
   <button class="aic-btn" onclick="PERM.habilitar()" style="padding:10px 14px;border-radius:10px;background:#2563eb;color:#fff;font-weight:800;border:0">Habilitar</button></div>`:''}
  ${lista?`<div style="margin-top:10px"><b style="font-size:13px">Habilitaciones activas</b>${lista}</div>`:''}</div>`}
function vDir(){
  const celda=(persona,clase)=>{const x=fmtOf(persona,clase);return`<div style="border:1px solid #e2e8f0;border-radius:12px;padding:10px;flex:1;min-width:230px"><b>${clase==='solicitud'?'Formato de solicitud':'Formato de recibido'}</b> <small style="color:#64748b">(${persona==='docente'?'docentes':'administrativos'})</small>
   <div style="font-size:12px;margin:6px 0">${x?`📄 ${e(x.nombre)} <button class="aic-link" onclick="PERM.bajarFmt('${clase}','${persona}')">⬇</button> <button class="aic-link" onclick="PERM.quitarFmt('${clase}','${persona}')">🗑</button>`:'Sin archivo propio: se usa el de la plataforma (ya listo).'}</div>
   <input type="file" accept=".pdf,.doc,.docx" onchange="PERM.subirFmt('${clase}','${persona}',this.files[0])" style="font-size:12px"></div>`};
  const plan=(clase,tit)=>{const x=fmtOf('docente',clase);return`<div style="border:1px solid #e2e8f0;border-radius:12px;padding:10px;flex:1;min-width:230px"><b>${tit}</b>
   <div style="font-size:12px;margin:6px 0">${x?`📄 ${e(x.nombre)} <button class="aic-link" onclick="PERM.bajarFmt('${clase}','docente')">⬇</button> <button class="aic-link" onclick="PERM.quitarFmt('${clase}','docente')">🗑</button>`:'Aún no has subido ninguna.'}</div>
   <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" onchange="PERM.subirFmt('${clase}','docente',this.files[0])" style="font-size:12px"></div>`};
  const pend=Z.perm.filter(p=>p.estado==='pendiente'),resp=Z.perm.filter(p=>p.estado!=='pendiente');
  const fila=p=>{const s=per(p.solicitante_id);return`<div style="border:1px solid ${p.estado==='pendiente'?'#fcd34d':'#e2e8f0'};border-radius:12px;padding:10px 12px;margin-bottom:8px"><b>${e(nom(p.solicitante_id))}</b> · ${e(p.motivo)}<div style="font-size:12px;color:#64748b">${fd(p.fecha_desde)} – ${fd(p.fecha_hasta)}${p.hora_desde?' · '+e(p.hora_desde)+(p.hora_hasta?'–'+e(p.hora_hasta):''):''} · enviado ${ft(p.created_at)}</div>${p.detalle?`<div style="font-size:13px;margin-top:4px">${e(p.detalle)}</div>`:''}${p.compensacion?`<div style="font-size:13px;color:#475569;white-space:pre-line">Observaciones: ${e(p.compensacion)}</div>`:''}<details style="margin-top:6px" ${p.estado==='pendiente'?'open':''}><summary style="font-size:13px;cursor:pointer;font-weight:700">📚 Actividades que deja (${(Z.pact[p.id]||[]).length})</summary>${actList(Z.pact[p.id]||[])}</details>
   ${p.estado==='pendiente'?`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;align-items:center"><input id="pr-${p.id}" placeholder="Comentario (opcional)" style="flex:1;min-width:200px;border:1px solid #cbd5e1;border-radius:8px;padding:8px"><button onclick="PERM.responder('${p.id}','aprobado')" style="background:#16a34a;color:#fff;padding:8px 12px;border-radius:8px;font-weight:700">Aprobar</button><button onclick="PERM.responder('${p.id}','negado')" style="background:#dc2626;color:#fff;padding:8px 12px;border-radius:8px;font-weight:700">No aprobar</button></div>`
   :`<div style="margin-top:6px;font-size:13px">${p.estado==='aprobado'?'✅ Aprobado':'⛔ No aprobado'}${p.respuesta?' · '+e(p.respuesta):''}</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">${MSG.avisoBtns(s,'Respuesta a tu permiso',`Tu permiso (${p.motivo}) fue ${p.estado==='aprobado'?'APROBADO':'NO APROBADO'}.${p.respuesta?' '+p.respuesta:''}`)}<button class="aic-link" onclick="PERM.imprimirId('${p.id}','recibido')">🖨️ Recibido</button></div>`}</div>`};
  return`<div style="display:grid;gap:14px">
  <div class="aic-card" style="padding:14px;font-size:13px;color:#475569">ℹ️ Los formatos de la plataforma ya vienen listos (membrete, datos del colegio y lineamientos del MEN). Los docentes escogen entre ese formato y el de la institución. Las planillas y listas las sube cada docente.</div>
  <div class="aic-card" style="padding:16px"><h3 style="font-weight:800;font-size:17px">🏫 Formatos de permisos de la institución</h3>${M.role==='coordinador'?`<p style="font-size:13px;color:#64748b;margin:4px 0 10px">Sube aquí el formato de solicitud y el de recibido de tu institución (PDF o Word). Los docentes podrán escoger entre el tuyo y el de la plataforma.</p><div style="display:flex;flex-wrap:wrap;gap:12px">${celda('docente','solicitud')}${celda('docente','recibido')}</div>`:`<p style="font-size:13px;color:#64748b;margin:4px 0 10px">Estos formatos los sube el coordinador.</p><div style="font-size:13px">${['solicitud','recibido'].map(c=>{const x=fmtOf('docente',c);return`<div>• ${c==='solicitud'?'Solicitud':'Recibido'}: ${x?'📄 '+e(x.nombre):'sin archivo (se usa el de la plataforma)'}</div>`}).join('')}</div>`}</div>
  ${habCard()}
  <div class="aic-card" style="padding:16px"><h3 style="font-weight:800;font-size:17px">🗓 Permisos pendientes (${pend.length})</h3>${pend.map(fila).join('')||'<p style="font-size:13px;color:#64748b">No hay permisos por responder.</p>'}</div>
  <div class="aic-card" style="padding:16px"><h3 style="font-weight:800;font-size:17px">Permisos respondidos</h3>${resp.map(fila).join('')||'<p style="font-size:13px;color:#64748b">Aún no hay respuestas.</p>'}</div></div>`;
}
const api={
  async habilitar(){const d=(document.getElementById('hab-doc')||{}).value,n=+((document.getElementById('hab-dias')||{}).value),nt=(document.getElementById('hab-nota')||{}).value||'';
    if(!d)return toast('⚠️','Elige al docente','');if(!(n>=1&&n<=30))return toast('⚠️','Días no válidos','Escribe un número entre 1 y 30.');
    const r=await sb.rpc('permiso_habilitar',{p_docente:d,p_dias:n,p_nota:nt});if(r.error)return err(r.error);toast('✅','Habilitado','Al docente le llegó un aviso.');await load();R()},
  async revocarHab(id){if(!confirm('¿Quitar esta habilitación?'))return;const r=await sb.rpc('permiso_revocar_habilitacion',{p_id:id});if(r.error)return err(r.error);toast('✅','Habilitación quitada','');await load();R()},
  load,view:()=>isDir()?vDir():vDoc(),f:Z.f,
  enviar(){return this.guardar()},
  setCur(v){Z.cur=v},
  fuente(k,v){Z.fuente[k]=v;R()},
  async subirPlantilla(clase,f){
    if(!f)return;if(!/\.(pdf|docx|xlsx)$/i.test(f.name))return toast('⚠️','Formato no válido','Sube un Word (.docx), Excel (.xlsx) o PDF.');
    if(f.size>15*1024*1024)return toast('⚠️','Archivo muy pesado','Máximo 15 MB.');
    try{const path=M.colegio_id+'/d-'+M.id+'/'+clase+'-'+Date.now()+'-'+f.name.replace(/[^\w.\-]+/g,'_');
      const up=await sb.storage.from('formatos-colegio').upload(path,f);if(up.error)throw up.error;
      const old=Z.df.find(x=>x.clase===clase);
      const w=await sb.from('docente_formatos').upsert({docente_id:M.id,colegio_id:M.colegio_id,clase,path,nombre:f.name,updated_at:new Date().toISOString()},{onConflict:'docente_id,clase'});if(w.error)throw w.error;
      if(old)sb.storage.from('formatos-colegio').remove([old.path]);
      Z.fuente[clase]='institucion';toast('✅','Formato guardado','Ya puedes usarlo.');await load();R()}catch(x){err(x)}},
  async quitarPlantilla(clase){const x=Z.df.find(y=>y.clase===clase);if(!x||!confirm('¿Quitar tu formato de la institución? Se usará el de la plataforma.'))return;
    const d=await sb.from('docente_formatos').delete().eq('docente_id',M.id).eq('clase',clase);if(d.error)return err(d.error);sb.storage.from('formatos-colegio').remove([x.path]);delete Z.fuente[clase];await load();R()},
  async planilla(clase){if(!Z.cur)return toast('⚠️','Elige el curso','');await loadScript('planillas.js?v=2');await PLA.generar(clase,Z.cur)},
  imprimirBlanco(clase){toast('🔒','Primero guarda tu permiso','Se habilita cuando completas las actividades.')},
  imprimirBlancoAdm(){doPrint(htmlSolicitud(null,'administrativo'),{hoja:true,tipo:'PER'})},
  imprimirForm(){toast('🔒','Primero guarda tu permiso','Se habilita cuando completas las actividades.')},
  imprimirId(id,clase){const p=Z.perm.find(x=>x.id===id);if(!p)return;if(clase==='recibido'&&(p.estado==='borrador'||p.estado==='pendiente'))return toast('🔒','Aún no hay respuesta','El recibido se habilita cuando el rector o coordinador responde.');doPrint(clase==='solicitud'?htmlSolicitud(p,'docente'):htmlRecibido(p,'docente'),{hoja:true,tipo:'PER'})},
  setCampo(k,v){Z.f[k]=v;this.refGate()},
  setFecha(k,v){if(v&&k==='desde'&&v<minDesde()){toast('⚠️','Esa fecha ya pasó',habMia()?'El rector te habilitó solo hasta '+habMia().dias_atras+' día(s) atrás.':'Elige hoy o un día después. Si necesitas fechas anteriores, pídele al rector que te habilite.');R();return}
    Z.f[k]=v;if(k==='desde'&&Z.f.hasta&&Z.f.hasta<v)Z.f.hasta='';R()},
  act(k,c,v){Z.act[k]=Z.act[k]||{};Z.act[k][c]=v;this.refGate()},
  addMan(fe){Z.man.push({id:Z.mid++,fecha:fe,grupo:'',area:M.area||'',asig:''});R()},
  delMan(id){const k='m'+id;Z.man=Z.man.filter(m=>m.id!==id);const a=Z.act[k];if(a&&a.file)sb.storage.from('formatos-colegio').remove([a.file.path]);delete Z.act[k];R()},
  manCampo(id,c,v){const m=Z.man.find(x=>x.id===id);if(m)m[c]=v;this.refGate()},
  refGate(){const g=gate(),b=document.getElementById('perm-save'),bx=document.getElementById('perm-gate');if(bx)bx.innerHTML=gateHtml(g);
    if(b){b.disabled=!(g.ok&&!Z.busy);b.style.opacity=g.ok&&!Z.busy?'1':'.45';b.style.cursor=g.ok&&!Z.busy?'pointer':'not-allowed';b.textContent=(g.ok?'':'🔒 ')+'Guardar mi permiso'}
    filas().forEach(r=>{document.querySelectorAll('[data-rk="'+r.key+'"]').forEach(s=>s.textContent=rowOk(r)?'✅ Lista':'⚠️ Falta completar')})},
  async subirAct(k,f){if(!f)return;if(!/\.(pdf|docx?|xlsx?|pptx?|jpe?g|png)$/i.test(f.name))return toast('⚠️','Archivo no válido','Sube PDF, Word, Excel, PowerPoint o imagen.');
    if(f.size>15*1024*1024)return toast('⚠️','Archivo muy pesado','Máximo 15 MB.');
    try{const path=M.colegio_id+'/d-'+M.id+'/act-'+Date.now()+'-'+f.name.replace(/[^\w.\-]+/g,'_');const up=await sb.storage.from('formatos-colegio').upload(path,f);if(up.error)throw up.error;
      Z.act[k]=Z.act[k]||{};Z.act[k].file={path,nombre:f.name};R()}catch(x){err(x)}},
  quitarAct(k){const a=Z.act[k];if(a&&a.file){sb.storage.from('formatos-colegio').remove([a.file.path]);delete a.file}R()},
  async bajarAct(path,nombre){const u=await sb.storage.from('formatos-colegio').createSignedUrl(path,120,{download:nombre});if(u.error)return err(u.error);window.open(u.data.signedUrl,'_blank')},
  async guardar(){if(Z.busy)return;const g=gate();if(!g.ok){this.refGate();return toast('🔒','Todavía falta completar',g.falta[0]||'')}
    const f=Z.f,acts=filas().map(r=>{const a=A_(r);return{fecha:r.fecha,grupo:t_(r.grupo),area:t_(r.area),asignatura:t_(r.asig),hz_grupo_id:r.gid||null,hz_asignatura_id:r.sid||null,actividad:t_(a.txt),instrucciones:t_(a.ins),evaluacion:t_(a.eva),archivo_path:a.file?a.file.path:'',archivo_nombre:a.file?a.file.nombre:''}});
    Z.busy=true;R();
    const r=await sb.rpc('permiso_guardar',{p_dest:f.dest,p_motivo:f.motivo,p_desde:f.desde,p_hasta:f.hasta,p_hdesde:f.hd||'',p_hhasta:f.hh||'',p_detalle:f.detalle||'',p_comp:f.comp||'',p_acts:acts});
    Z.busy=false;if(r.error){R();return err(r.error)}
    const id=r.data,persona=per(f.dest),motivo=f.motivo,txt=`${M.full_name} solicita un permiso en AULA360.\nMotivo: ${motivo}\nDel ${fd(f.desde)} al ${fd(f.hasta)}${f.detalle?'\n'+f.detalle:''}\nRevisa las actividades y responde en AULA360 → Documentos.`;
    Object.assign(Z.f,{dest:f.dest,motivo:'',desde:'',hasta:'',hd:'',hh:'',detalle:'',comp:''});Z.act={};Z.man=[];
    await load();Z.ult={id,persona,asunto:'Solicitud de permiso: '+motivo,texto:txt,enviado:false};R()},
  async enviarId(id){if(Z.busy)return;const p=Z.perm.find(x=>x.id===id);if(!p)return;Z.busy=true;const r=await sb.rpc('permiso_enviar',{p_id:id});Z.busy=false;if(r.error)return err(r.error);
    const persona=per(p.destinatario_id),txt=`${M.full_name} solicita un permiso en AULA360.\nMotivo: ${p.motivo}\nDel ${fd(p.fecha_desde)} al ${fd(p.fecha_hasta)}${p.detalle?'\n'+p.detalle:''}\nRevisa las actividades y responde en AULA360 → Documentos.`;
    await load();Z.ult={id,persona,asunto:'Solicitud de permiso: '+p.motivo,texto:txt,enviado:true};R()},
  async descartar(id){if(!confirm('¿Descartar este permiso guardado? Se borran también sus actividades.'))return;const A=Z.pact[id]||[];const r=await sb.rpc('permiso_descartar',{p_id:id});if(r.error)return err(r.error);
    const fs=A.map(a=>a.archivo_path).filter(Boolean);if(fs.length)sb.storage.from('formatos-colegio').remove(fs);await load();R()},
  async responder(id,estado){
    const c=(document.getElementById('pr-'+id)?.value||'').trim();
    if(estado==='negado'&&!c&&!confirm('¿No aprobar sin escribir un comentario?'))return;
    const r=await sb.rpc('permiso_responder',{p_id:id,p_estado:estado,p_resp:c});if(r.error)return err(r.error);
    toast('✅','Respuesta enviada','Puedes avisarle también por WhatsApp o correo.');await load();R();
  },
  set cfSecs(v){Z.cfSecs=v},
  async leerCF(f){
    if(!f)return;const ext=(f.name.split('.').pop()||'').toLowerCase();
    if(!['pdf','docx'].includes(ext))return toast('⚠️','Formato no válido','Sube un Word (.docx) o un PDF.');
    toast('⏳','Leyendo el formato…',f.name);
    try{
      const lines=await readFile(f,ext==='pdf'?'pdf':'word'),seen=new Set(),out=[];
      lines.forEach(l=>{l=String(l||'').replace(/\s*;\s*/g,' · ').trim();if(l.length>=3&&l.length<=70&&!seen.has(l.toLowerCase())){seen.add(l.toLowerCase());out.push(l)}});
      Z.cfSecs=out.slice(0,30).join('\n');Z.cfFile=f;Z.cfNombre=f.name;
      toast('✅','Secciones leídas','Revisa la lista y pulsa Guardar formato.');
    }catch(x){return err(x)}
    R();
  },
  async guardarCF(){
    const secs=Z.cfSecs.split(/\n/).map(x=>x.trim()).filter(Boolean).slice(0,40);
    if(!secs.length)return toast('⚠️','Escribe o sube las secciones del formato','');
    let path=Z.cf&&Z.cf.path||null,nombre=Z.cf&&Z.cf.nombre||Z.cfNombre||'Formato del colegio';
    if(Z.cfFile){
      const np=M.colegio_id+'/clase-'+Date.now()+'-'+Z.cfFile.name.replace(/[^\w.\-]+/g,'_');
      const up=await sb.storage.from('formatos-colegio').upload(np,Z.cfFile);if(up.error)return err(up.error);
      if(path)sb.storage.from('formatos-colegio').remove([path]);path=np;nombre=Z.cfFile.name;
    }
    const w=await sb.from('clase_formato').upsert({colegio_id:M.colegio_id,path,nombre,secciones:secs,updated_by:M.id,updated_at:new Date().toISOString()},{onConflict:'colegio_id'});
    if(w.error)return err(w.error);
    Z.cfFile=null;toast('✅','Formato guardado','Los docentes ya pueden elegirlo.');await load();R();
  },
  async quitarCF(){
    if(!confirm('¿Quitar el formato de clase del colegio? Los docentes usarán el de la plataforma.'))return;
    const d=await sb.from('clase_formato').delete().eq('colegio_id',M.colegio_id);if(d.error)return err(d.error);
    if(Z.cf&&Z.cf.path)sb.storage.from('formatos-colegio').remove([Z.cf.path]);Z.cf=null;Z.cfSecs='';await load();R();
  },
  async subirFmt(clase,persona,f){
    if(!f)return;
    if(!/\.(pdf|docx?|xlsx?)$/i.test(f.name))return toast('⚠️','Formato no válido','Sube un PDF, Word o Excel.');
    if(f.size>15*1024*1024)return toast('⚠️','Archivo muy pesado','Máximo 15 MB.');
    const path=M.colegio_id+'/'+persona+'-'+clase+'-'+Date.now()+'-'+f.name.replace(/[^\w.\-]+/g,'_');
    const up=await sb.storage.from('formatos-colegio').upload(path,f);if(up.error)return err(up.error);
    const old=fmtOf(persona,clase);
    const w=await sb.from('permiso_formatos').upsert({colegio_id:M.colegio_id,persona,clase,path,nombre:f.name,updated_by:M.id,updated_at:new Date().toISOString()},{onConflict:'colegio_id,persona,clase'});
    if(w.error)return err(w.error);
    if(old)sb.storage.from('formatos-colegio').remove([old.path]);
    toast('✅','Formato guardado','');await load();R();
  },
  async quitarFmt(clase,persona){
    if(!confirm('¿Quitar este formato? Se usará el de la plataforma.'))return;
    const x=fmtOf(persona,clase);if(!x)return;
    const d=await sb.from('permiso_formatos').delete().eq('colegio_id',M.colegio_id).eq('persona',persona).eq('clase',clase);if(d.error)return err(d.error);
    sb.storage.from('formatos-colegio').remove([x.path]);await load();R();
  },
  async bajarFmt(clase,persona){const x=fmtOf(persona,clase);if(!x)return;
    const u=await sb.storage.from('formatos-colegio').createSignedUrl(x.path,120,{download:x.nombre});if(u.error)return err(u.error);window.open(u.data.signedUrl,'_blank')}
};
function solPropio(o){return Object.assign({solicitante_id:M.id,destinatario_id:'',created_at:null},o||{})}
return api;
})();
