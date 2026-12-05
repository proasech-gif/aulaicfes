/* AulaICFES — Trabajos y entregas (módulo virtual).
   Docente: material para descargar y trabajos, con límite de descargas, de entregas, de MB y tipos de archivo.
   Estudiante: descarga y entrega dentro de esos límites. Los límites los hace cumplir la base de datos. */
window.VIRT=(function(){
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isEst=()=>!(M&&(M.role==='prof'||M.role==='rector'||M.role==='coordinador'));
const isDoc=()=>M&&M.role==='prof';
const TIPOS=['pdf','doc','docx','xls','xlsx','ppt','pptx','jpg','png','zip'];
let Z={ia:{},iares:{},ocu:{},ed:'taller',es:'taller',lista:[],f:null,det:null,arch:{},ents:{},desc:{},mis:{}};
const fF=d=>d?new Date(d).toLocaleString('es-CO',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'Sin fecha';
const mb=n=>n==null?'':(n/1048576).toFixed(1)+' MB';
const nuevo=()=>({cat:'taller',titulo:'',descripcion:'',tipo:'trabajo',fecha:'',maxd:'',maxe:1,maxmb:10,tipos:['pdf','doc','docx','jpg','png'],tarde:false,cursos:[],files:[]});
const inp='style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px"';
async function load(){
  Z.f=Z.f||nuevo();
  const r=await sb.from('virtual_trabajos').select('*,virtual_trabajo_cursos(course_id),virtual_archivos(id,nombre,size)').order('created_at',{ascending:false});
  if(r.error)throw r.error;Z.lista=r.data||[];
  if(isEst()){
    const en=await sb.from('virtual_entregas').select('id,trabajo_id,nombre,estado,nota,retroalimentacion,created_at').eq('user_id',M.id).eq('estado','enviada');
    Z.mis={};(en.data||[]).forEach(x=>(Z.mis[x.trabajo_id]=Z.mis[x.trabajo_id]||[]).push(x));
    const d=await sb.from('virtual_descargas').select('archivo_id').eq('user_id',M.id);
    Z.desc={};(d.data||[]).forEach(x=>Z.desc[x.archivo_id]=(Z.desc[x.archivo_id]||0)+1);
  }
}
const R=()=>render();
/* ---------- docente ---------- */
async function crear(){
  const f=Z.f;
  if(!f.titulo.trim())return toast('⚠️','Falta el título','Escribe el título.');
  if(!f.cursos.length)return toast('⚠️','Elige cursos','Marca al menos un curso.');
  if(!f.tipos.length)return toast('⚠️','Tipos de archivo','Marca al menos un tipo permitido.');
  if(f.tipo==='material'&&!f.files.length)return toast('⚠️','Falta el archivo','Adjunta al menos un archivo para descargar.');
  toast('⏳','Guardando…',f.titulo);
  const r=await sb.from('virtual_trabajos').insert({docente_id:M.id,titulo:f.titulo.trim(),descripcion:f.descripcion.trim()||null,tipo:f.tipo,categoria:f.cat==='recuperacion'?'recuperacion':'taller',fecha_limite:f.fecha?new Date(f.fecha).toISOString():null,max_descargas:f.maxd?+f.maxd:null,max_entregas:+f.maxe||1,max_mb:+f.maxmb||10,tipos_permitidos:f.tipos,permite_tarde:!!f.tarde}).select('id').single();
  if(r.error)return err(r.error);
  const id=r.data.id;
  const c=await sb.from('virtual_trabajo_cursos').insert(f.cursos.map(x=>({trabajo_id:id,course_id:x})));
  if(c.error)return err(c.error);
  for(const file of f.files){
    const nombre=file.name.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-zA-Z0-9._-]+/g,'_');
    const path=M.id+'/'+id+'/'+Date.now()+'_'+nombre;
    const up=await sb.storage.from('virtual-material').upload(path,file,{upsert:false});
    if(up.error){toast('⚠️','No se subió '+file.name,up.error.message);continue}
    const a=await sb.from('virtual_archivos').insert({trabajo_id:id,path,nombre:file.name,tipo:(file.name.split('.').pop()||'').toLowerCase(),size:file.size});
    if(a.error)toast('⚠️','No se registró '+file.name,a.error.message);
  }
  toast('✅','Publicado',f.titulo);Z.f=nuevo();await load();R();
}
async function verEntregas(id){
  if(Z.det===id){Z.det=null;return R()}
  Z.det=id;R();
  const r=await sb.from('virtual_entregas').select('id,nombre,size,comentario,nota,retroalimentacion,created_at,path,user_id,profiles(full_name)').eq('trabajo_id',id).eq('estado','enviada').order('created_at',{ascending:false});
  Z.ents[id]=r.data||[];
  {const rb=await sb.from('rubricas').select('id,nombre,criterios').order('created_at',{ascending:false});Z.rubs=rb.data||[]}
  const ia=await sb.from('virtual_ia').select('entrega_id,resultado,estado').eq('trabajo_id',id);
  (ia.data||[]).forEach(x=>{Z.iares[x.entrega_id]={r:x.resultado,estado:x.estado}});
  const d=await sb.from('virtual_descargas').select('user_id').eq('trabajo_id',id);
  Z.ents[id+'_d']=(d.data||[]).length;R();
}
function docView(){
  const f=Z.f,cursos=(D.courses||[]).map(c=>`<label style="display:inline-flex;gap:4px;margin-right:10px;font-size:13px"><input type="checkbox" ${f.cursos.includes(c.id)?'checked':''} onchange="VIRT.curso('${c.id}',this.checked)">${c.grade}° ${e(c.name)}</label>`).join('')||'<span style="font-size:13px;color:#64748b">Primero crea un curso.</span>';
  const tipos=TIPOS.map(t=>`<label style="display:inline-flex;gap:3px;margin-right:8px;font-size:13px"><input type="checkbox" ${f.tipos.includes(t)?'checked':''} onchange="VIRT.tipo('${t}',this.checked)">.${t}</label>`).join('');
  const lista=Z.lista.map(t=>`<div class="aic-card" style="padding:14px;margin-bottom:10px"><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center">
    <div><b>${t.tipo==='trabajo'?'📎':'📥'} ${e(t.titulo)}</b> ${t.activo?'':'<span style="font-size:12px;background:#e2e8f0;border-radius:99px;padding:2px 8px">Oculto</span>'}
      <div style="font-size:12px;color:#64748b">${t.tipo==='trabajo'?'Trabajo':'Material'} · límite ${fF(t.fecha_limite)} · descargas: ${t.max_descargas??'sin límite'} por archivo${t.tipo==='trabajo'?` · entregas: ${t.max_entregas} · máx ${t.max_mb} MB · ${t.tipos_permitidos.map(x=>'.'+x).join(' ')} · ${t.permite_tarde?'acepta tarde':'no acepta tarde'}`:''}</div></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap">${t.tipo==='trabajo'?`<button class="aic-link" onclick="VIRT.entregas('${t.id}')">📬 Entregas</button>`:''}
      ${t.virtual_archivos?.length?`<button class="aic-link" onclick="VIRT.bajar('${t.id}')">⬇ Archivos</button>`:''}
      <button class="aic-link" onclick="VIRT.limites('${t.id}')">⚙ Cambiar límites</button>
      <button class="aic-link" onclick="VIRT.activo('${t.id}',${!t.activo})">${t.activo?'🙈 Ocultar':'👁 Mostrar'}</button>
      <button class="aic-link" style="color:#b91c1c" onclick="VIRT.borrar('${t.id}')">🗑</button></div></div>
    ${Z.det===t.id?entHtml(t):''}${Z.arch[t.id]?`<div style="margin-top:8px;font-size:13px">${t.virtual_archivos.map(a=>`<a href="#" class="aic-link" onclick="VIRT.verArch('${a.id}');return false">📄 ${e(a.nombre)}</a>`).join(' · ')}</div>`:''}</div>`).join('')||'<p style="color:#64748b">Aún no has publicado nada.</p>';
  return`<div style="display:grid;gap:16px"><div class="aic-card" style="padding:18px"><h2 style="font-weight:800;font-size:18px">📎 Nuevo material o trabajo</h2>
    <p style="font-size:13px;color:#64748b;margin:4px 0 12px"><b>Material</b>: tus estudiantes solo descargan. <b>Trabajo</b>: descargan (si adjuntas guía) y entregan un archivo por la plataforma. Tú pones los límites.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px">
     <label style="font-size:13px">Título<input ${inp} value="${e(f.titulo)}" oninput="VIRT.set('titulo',this.value)"></label>
     <label style="font-size:13px">Tipo<select ${inp} onchange="VIRT.set('tipo',this.value);" ><option value="trabajo" ${f.tipo==='trabajo'?'selected':''}>Trabajo (con entrega)</option><option value="material" ${f.tipo==='material'?'selected':''}>Material (solo descarga)</option></select></label>
     <label style="font-size:13px">Es un…<select ${inp} onchange="VIRT.set('cat',this.value)"><option value="taller" ${f.cat!=='recuperacion'?'selected':''}>Taller</option><option value="recuperacion" ${f.cat==='recuperacion'?'selected':''}>Recuperación</option></select></label>
     <label style="font-size:13px">Fecha límite<input type="datetime-local" ${inp} value="${f.fecha}" onchange="VIRT.set('fecha',this.value)"></label>
     <label style="font-size:13px">Descargas máx. por estudiante y archivo<input type="number" min="1" max="100" placeholder="Sin límite" ${inp} value="${f.maxd}" oninput="VIRT.set('maxd',this.value)"></label>
     ${f.tipo==='trabajo'?`<label style="font-size:13px">Entregas máx. por estudiante (1 a 10)<input type="number" min="1" max="10" ${inp} value="${f.maxe}" oninput="VIRT.set('maxe',this.value)"></label>
     <label style="font-size:13px">Peso máx. del archivo, MB (1 a 25)<input type="number" min="1" max="25" ${inp} value="${f.maxmb}" oninput="VIRT.set('maxmb',this.value)"></label>`:''}</div>
    <label style="font-size:13px;display:block;margin-top:10px">Instrucciones<textarea ${inp} rows="3" oninput="VIRT.set('descripcion',this.value)">${e(f.descripcion)}</textarea></label>
    ${f.tipo==='trabajo'?`<div style="margin-top:8px;font-size:13px"><b>Tipos de archivo que pueden entregar:</b> ${tipos}</div><label style="font-size:13px;display:block;margin-top:6px"><input type="checkbox" ${f.tarde?'checked':''} onchange="VIRT.set('tarde',this.checked)"> Aceptar entregas después de la fecha límite</label>`:''}
    <div style="margin-top:8px;font-size:13px"><b>Cursos:</b> ${cursos}</div>
    <div style="margin-top:8px;font-size:13px"><b>Archivos para descargar${f.tipo==='trabajo'?' (opcional)':''}:</b> <input type="file" multiple onchange="VIRT.archivos(this.files)"> ${f.files.length?`<span style="color:#4f46e5">${f.files.length} adjunto(s)</span>`:''}</div>
    <button onclick="VIRT.crear()" style="margin-top:12px;padding:10px 18px;border-radius:10px;background:#4f46e5;color:#fff;font-weight:700;border:0">✅ Publicar</button></div>
   <div class="aic-card" style="padding:18px"><h3 style="font-weight:800;margin-bottom:10px">Mis materiales y trabajos</h3>${lista}</div></div>`;
}
function entHtml(t){
  const rows=Z.ents[t.id];if(!rows)return'<p style="font-size:13px">Cargando…</p>';
  return`${(window.MODO&&MODO.sin())?plPanel(t,rows):iaPanel(t,rows)}<div style="margin-top:10px;font-size:12px;color:#64748b">${rows.length} entrega(s) recibida(s) · ${Z.ents[t.id+'_d']||0} descarga(s) registradas</div><div class="aic-table-wrap"><table><thead><tr><th>ESTUDIANTE</th><th>ARCHIVO</th><th>FECHA</th><th>NOTA (0-5)</th><th>COMENTARIO</th><th></th></tr></thead><tbody>${rows.map(x=>`<tr><td>${e(x.profiles?.full_name||'')}</td><td><a href="#" class="aic-link" onclick="VIRT.verEnt('${x.path}');return false">${e(x.nombre)}</a> <small>${mb(x.size)}</small></td><td>${fF(x.created_at)}${t.fecha_limite&&new Date(x.created_at)>new Date(t.fecha_limite)?' <span style="color:#b91c1c">(tarde)</span>':''}</td><td><input id="n_${x.id}" type="number" step="0.1" min="0" max="5" value="${x.nota??''}" style="width:70px;border:1px solid #cbd5e1;border-radius:6px;padding:4px"></td><td><input id="r_${x.id}" value="${e(x.retroalimentacion||'')}" placeholder="Retroalimentación" style="width:100%;min-width:140px;border:1px solid #cbd5e1;border-radius:6px;padding:4px"></td><td style="white-space:nowrap"><button class="aic-link" onclick="VIRT.nota('${x.id}','${t.id}')">💾</button> <button class="aic-link" title="Calificar con IA" ${Z.ocu[x.id]?'disabled':''} onclick="VIRT.iaCalif('${x.id}','${t.id}')">${Z.ocu[x.id]?'⏳':'🤖'}</button></td></tr>${iaFila(x,t)}`).join('')||'<tr><td colspan="6">Todavía no hay entregas.</td></tr>'}</tbody></table></div>`;
}
/* ---------- estudiante ---------- */
function estView(){
  const cats=[['taller','Taller'],['recuperacion','Recuperación']],selC=(k,v)=>`<select onchange="VIRT.cat('${k}',this.value)" style="border:1.5px solid #cbd5e1;border-radius:10px;padding:8px;font-weight:700">${cats.map(c=>`<option value="${c[0]}" ${v===c[0]?'selected':''}>${c[1]}</option>`).join('')}</select>`;
  const act=Z.lista.filter(t=>t.activo),cat=t=>t.categoria==='recuperacion'?'recuperacion':'taller';
  const ds=act.filter(t=>cat(t)===Z.ed&&(t.virtual_archivos||[]).length).map(t=>{
    const arch=(t.virtual_archivos||[]).map(a=>{const u=Z.desc[a.id]||0,ag=t.max_descargas!=null&&u>=t.max_descargas;return`<button ${ag?'disabled':''} onclick="VIRT.descargar('${a.id}')" class="aic-link" style="${ag?'opacity:.4':''}">⬇ ${e(a.nombre)} <small>${t.max_descargas!=null?`(${u}/${t.max_descargas})`:''}</small></button>`}).join(' ');
    return`<div style="border-top:1px solid #e2e8f0;padding:8px 0"><b>${e(t.titulo)}</b>${t.descripcion?`<div style="font-size:12.5px;color:#475569;white-space:pre-wrap">${e(t.descripcion)}</div>`:''}<div style="margin-top:4px">${arch}</div></div>`}).join('')||'<p style="font-size:13px;color:#64748b">Tu docente aún no ha publicado nada para descargar aquí.</p>';
  const sb2=act.filter(t=>t.tipo==='trabajo'&&cat(t)===Z.es).map(t=>{
    const mis=Z.mis[t.id]||[],usadas=mis.length,vencida=t.fecha_limite&&new Date()>new Date(t.fecha_limite),cierra=vencida&&!t.permite_tarde,agot=usadas>=t.max_entregas;
    return`<div style="border-top:1px solid #e2e8f0;padding:8px 0"><b>${e(t.titulo)}</b> <small style="color:#64748b">Límite: ${fF(t.fecha_limite)}${vencida?' (vencida)':''}</small>
     <div style="font-size:13px;margin-top:4px">Entregas usadas: <b>${usadas} de ${t.max_entregas}</b> · Máx. ${t.max_mb} MB · Tipos: ${t.tipos_permitidos.map(x=>'.'+x).join(' ')}</div>
     ${mis.map(m=>`<div style="margin-top:4px;font-size:13px">✅ ${e(m.nombre)} <small>(${fF(m.created_at)})</small>${m.nota!=null?` · <b>Nota ${m.nota}</b>`:' · sin calificar'}${m.retroalimentacion?`<div style="color:#475569">💬 ${e(m.retroalimentacion)}</div>`:''}</div>`).join('')}
     ${cierra?'<div style="color:#b91c1c;margin-top:6px">Ya no se reciben entregas.</div>':agot?'<div style="color:#b45309;margin-top:6px">Ya usaste todas tus entregas.</div>':`<div style="margin-top:8px"><input type="file" id="f_${t.id}" accept="${t.tipos_permitidos.map(x=>'.'+x).join(',')}"> <input id="c_${t.id}" placeholder="Comentario (opcional)" style="border:1px solid #cbd5e1;border-radius:8px;padding:6px"> <button onclick="VIRT.entregar('${t.id}')" style="padding:8px 14px;border-radius:10px;background:#059669;color:#fff;border:0;font-weight:700">⬆ Subir</button></div>`}</div>`}).join('')||'<p style="font-size:13px;color:#64748b">No hay nada para subir en esta categoría.</p>';
  return`<div style="display:grid;gap:14px"><h2 style="font-weight:800;font-size:20px">📎 Talleres y entregas</h2>
  <div class="aic-card" style="padding:14px"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b style="font-size:16px">⬇ Descargar</b>${selC('ed',Z.ed)}</div>${ds}</div>
  <div class="aic-card" style="padding:14px"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b style="font-size:16px">⬆ Subir</b>${selC('es',Z.es)}</div>${sb2}</div></div>`;
}


/* ---------- calificar con plantilla (entorno manual): la plataforma calcula las notas ---------- */
const nn=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const fnum=v=>{const n=parseFloat(String(v).replace(',','.'));return isNaN(n)?null:n};
function plPanel(t,rows){
  const p=(Z.pl||{})[t.id];
  const prev=p?`<div class="aic-table-wrap ac-tw" style="margin-top:10px"><table><thead><tr><th>ESTUDIANTE</th><th>DETALLE</th><th>NOTA (0-5)</th><th>ESTADO</th></tr></thead><tbody>${p.filas.map(f=>`<tr><td>${e(f.nombre)}</td><td>${e(f.detalle)}</td><td><b>${f.nota==null?'—':String(f.nota.toFixed(1)).replace('.',',')}</b></td><td>${f.entrega?'✅ Listo para aplicar':'⚠️ No encontré su entrega'}</td></tr>`).join('')}</tbody></table></div><div class="ac-actions" style="margin-top:8px"><button class="ac-btn ac-ok" onclick="VIRT.plAplicar('${t.id}')">✅ Aplicar notas (${p.filas.filter(f=>f.entrega&&f.nota!=null).length})</button><button class="ac-btn ac-neu" onclick="VIRT.plLimpiar('${t.id}')">Cancelar</button></div>`:'';
  return`<div style="margin-top:10px;border:1.5px solid #99f6e4;background:#f0fdfa;border-radius:12px;padding:12px"><b>📋 Calificar con plantilla</b>
   <div style="font-size:12.5px;color:#475569;margin:4px 0 8px">Descarga la plantilla, llénala (puntaje por criterio, o la clave de respuestas con las respuestas de cada estudiante) y súbela. La plataforma calcula las notas, tú las revisas y las aplicas.</div>
   <div class="ac-actions" style="margin:0"><button class="ac-btn ac-sec" onclick="VIRT.plDescargar('${t.id}','rubrica')">⬇ Plantilla por criterios</button><button class="ac-btn ac-sec" onclick="VIRT.plDescargar('${t.id}','clave')">⬇ Plantilla de respuestas (clave)</button><label class="ac-btn ac-ok" style="cursor:pointer;margin:0">📥 Subir plantilla para calificar<input type="file" hidden accept=".xlsx,.xls,.csv" onchange="VIRT.plSubir('${t.id}',this)"></label></div>${prev}</div>`;
}
async function plLib(){if(!window.XLSX)await loadScript(LIB.xlsx)}
async function plDescargar(tid,modo){
  await plLib();const t=Z.lista.find(x=>x.id===tid),rows=Z.ents[tid]||[];
  const nombres=[...new Set(rows.map(x=>x.profiles?.full_name).filter(Boolean))];
  let data;
  if(modo==='clave'){const n=10;data=[['Estudiante',...Array.from({length:n},(_,i)=>'P'+(i+1))],['CLAVE',...Array(n).fill('A')],...nombres.map(x=>[x])]}
  else{const cr=(t.calif_cfg&&t.calif_cfg.criterios&&t.calif_cfg.criterios.length?t.calif_cfg.criterios:[{nombre:'Contenido',max:2},{nombre:'Procedimiento',max:2},{nombre:'Presentación',max:1}]);
    data=[['Estudiante',...cr.map(c=>c.nombre+' (máx '+c.max+')')],...nombres.map(x=>[x])]}
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(data),'Plantilla');
  XLSX.writeFile(wb,'plantilla_'+(modo==='clave'?'respuestas':'criterios')+'.xlsx');
}
async function plSubir(tid,input){
  const file=input.files&&input.files[0];input.value='';if(!file)return;
  try{
    await plLib();const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});
    const A=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:''}).filter(r=>r.some(c=>String(c).trim()!==''));
    if(A.length<2)return toast('⚠️','La plantilla está vacía','Llena al menos un estudiante.');
    const rows=Z.ents[tid]||[],porNombre={};
    rows.forEach(x=>{const n=nn(x.profiles?.full_name);if(!porNombre[n]||new Date(x.created_at)>new Date(porNombre[n].created_at))porNombre[n]=x});
    const hallar=nom=>{const k=nn(nom);if(!k)return null;if(porNombre[k])return porNombre[k];const c=Object.keys(porNombre).filter(z=>z.includes(k)||k.includes(z));return c.length===1?porNombre[c[0]]:null};
    const ki=A.findIndex(r=>String(r[0]).trim().toUpperCase()==='CLAVE');
    let filas=[];
    if(ki>=0){
      const key=A[ki].slice(1).map(x=>String(x).trim().toUpperCase()),tot=key.filter(x=>x!=='').length;
      if(!tot)return toast('⚠️','La clave está vacía','Escribe la respuesta correcta de cada pregunta en la fila CLAVE.');
      A.slice(ki+1).forEach(r=>{if(!String(r[0]).trim())return;let ok=0;key.forEach((k,i)=>{if(k!==''&&String(r[i+1]).trim().toUpperCase()===k)ok++});
        filas.push({nombre:String(r[0]).trim(),nota:Math.round(ok/tot*50)/10,detalle:ok+' de '+tot+' correctas',entrega:hallar(r[0])})});
    }else{
      const H=A[0],mx=H.slice(1).map(h=>{const m=String(h).match(/m[aá]x\.?\s*([\d.,]+)/i);return m?fnum(m[1]):5});
      const tot=mx.reduce((a,b)=>a+(b||0),0);if(!tot)return toast('⚠️','No encontré los criterios','Usa la plantilla que descargaste.');
      A.slice(1).forEach(r=>{if(!String(r[0]).trim())return;let sc=0,det=[];mx.forEach((m,i)=>{const v=fnum(r[i+1]);if(v!=null){const x=Math.min(Math.max(v,0),m);sc+=x;det.push(String(H[i+1]).replace(/\s*\(.*$/,'')+': '+x+'/'+m)}});
        filas.push({nombre:String(r[0]).trim(),nota:Math.round(sc/tot*50)/10,detalle:det.join(' · ')||'Sin puntajes',entrega:hallar(r[0])})});
    }
    if(!filas.length)return toast('⚠️','No encontré estudiantes','Revisa la plantilla.');
    (Z.pl=Z.pl||{})[tid]={filas};R();
  }catch(x){toast('⚠️','No pude leer la plantilla',x.message||'Usa un archivo .xlsx o .csv')}
}
async function plAplicar(tid){
  const p=(Z.pl||{})[tid];if(!p)return;const ok=p.filas.filter(f=>f.entrega&&f.nota!=null);
  if(!ok.length)return toast('⚠️','No hay notas para aplicar','Ningún estudiante coincide con las entregas.');
  if(!confirm('¿Aplicar '+ok.length+' nota(s)?'))return;
  let n=0;
  for(const f of ok){const r=await sb.from('virtual_entregas').update({nota:f.nota,retroalimentacion:('Calificado con plantilla: '+f.detalle).slice(0,1500)}).eq('id',f.entrega.id);
    if(!r.error){n++;f.entrega.nota=f.nota;f.entrega.retroalimentacion='Calificado con plantilla: '+f.detalle}}
  Z.pl[tid]=null;toast('✅','Notas aplicadas',n+' de '+ok.length);R();
}
/* ---------- calificar con IA (trabajos escritos a mano) ---------- */
const RUB0=[{nombre:'Procedimiento',max:3,desc:'Pasos ordenados y correctos; se da crédito parcial por los pasos bien hechos'},{nombre:'Resultado',max:1.5,desc:'Respuesta final correcta y con unidades'},{nombre:'Claridad y orden',max:0.5,desc:'Letra legible, trabajo ordenado'}];
const cfgDe=t=>t.calif_cfg||{criterios:RUB0,solucion:''};
const sumaNota=r=>{const m=r.criterios.reduce((a,c)=>a+(+c.max||0),0)||1,p=r.criterios.reduce((a,c)=>a+(+c.puntaje||0),0);return Math.round(p/m*50)/10};
function iaPanel(t,rows){
  const c=cfgDe(t),ab=Z.ia[t.id],rev=rows.filter(x=>Z.iares[x.id]&&Z.iares[x.id].estado==='por_revisar').length;
  const tem=refTemas(rows);
  return`<div style="margin-top:10px;border:1.5px solid #c7d2fe;background:#eef2ff;border-radius:12px;padding:12px">
   <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><b>🤖 Calificación con IA de trabajos escritos a mano</b>
    <button class="aic-link" onclick="VIRT.iaAbrir('${t.id}')">${ab?'Cerrar criterios':'Definir criterios'}</button>
    <button class="aic-link" onclick="VIRT.iaTodos('${t.id}')" ${rows.length?'':'disabled'}>Calificar todos los pendientes</button>
    ${rev?`<span style="font-size:12px;color:#b45309">${rev} por revisar</span>`:''}</div>
   <div style="font-size:12px;color:#475569;margin-top:4px">La IA lee fotos (jpg, png) o PDF, califica por criterio con crédito parcial y propone nota y retroalimentación. <b>Nada se guarda como nota hasta que tú aprobes.</b></div>
   ${ab?`<div style="margin-top:8px;display:grid;gap:6px">
     ${(Z.rubs||[]).length?`<select onchange="VIRT.iaRub('${t.id}',this.value)" ${inp}><option value="">📐 Cargar una de mis rúbricas guardadas…</option>${Z.rubs.map(r=>`<option value="${r.id}">${e(r.nombre)}</option>`).join('')}</select>`:''}<label style="font-size:12px;font-weight:700">Criterios (una línea por criterio: Nombre | máximo | qué se evalúa)</label>
     <textarea id="ia_rub_${t.id}" rows="4" ${inp}>${e(c.criterios.map(r=>`${r.nombre} | ${r.max} | ${r.desc||''}`).join('\n'))}</textarea>
     <label style="font-size:12px;font-weight:700">Respuestas correctas o solución esperada (opcional, mejora mucho la calificación)</label>
     <textarea id="ia_sol_${t.id}" rows="3" ${inp} placeholder="Ej.: 1) a = 2 m/s²  2) x = 300 m …">${e(c.solucion||'')}</textarea>
     <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="ia_gr_${t.id}" placeholder="Grado (ej. 10°)" value="${e(c.grado||'')}" style="border:1px solid #cbd5e1;border-radius:8px;padding:6px;width:120px"><input id="ia_as_${t.id}" placeholder="Asignatura" value="${e(c.asignatura||'')}" style="border:1px solid #cbd5e1;border-radius:8px;padding:6px;width:180px"><button class="aic-link" onclick="VIRT.iaGuardarCfg('${t.id}')">💾 Guardar criterios</button></div></div>`:''}
   ${tem.length?`<div style="margin-top:10px;background:#fff;border-radius:10px;padding:10px"><b style="font-size:13px">📊 Qué reforzar en este grupo</b>
     <ul style="margin:6px 0 6px 18px;font-size:13px">${tem.map(x=>`<li>${e(x[0])} <small style="color:#64748b">(${x[1]} estudiante${x[1]>1?'s':''})</small></li>`).join('')}</ul>
     <button class="aic-link" onclick="VIRT.iaRefuerzo('${t.id}')" ${Z.ocu['ref_'+t.id]?'disabled':''}>${Z.ocu['ref_'+t.id]?'⏳ Creando…':'📝 Crear ejercicios de refuerzo'}</button></div>`:''}</div>`;
}
function refTemas(rows){
  const m={};rows.forEach(x=>{const o=Z.iares[x.id];if(!o)return;(o.r.temas_reforzar||[]).forEach(t=>{const k=String(t).trim();if(k)m[k]=(m[k]||0)+1})});
  return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8);
}
function iaFila(x,t){
  const o=Z.iares[x.id];if(!o)return'';const r=o.r,ok=o.estado==='aprobada',n=sumaNota(r);
  return`<tr><td colspan="6" style="background:${ok?'#f0fdf4':'#fffbeb'};padding:10px">
   <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><b>🤖 Propuesta de la IA: ${n} / 5</b>
    ${ok?'<span style="color:#15803d;font-size:12px;font-weight:700">✔ Aprobada por el docente</span>':''}
    ${(r.requiere_revision||!r.legible)?`<span style="background:#fde68a;border-radius:6px;padding:2px 8px;font-size:12px;font-weight:700">Requiere revisión${r.motivo_revision?': '+e(r.motivo_revision):''}</span>`:''}
    ${ok?'':`<button class="aic-link" style="font-weight:800" onclick="VIRT.iaAprobar('${x.id}','${t.id}')">✅ Aprobar</button><button class="aic-link" onclick="VIRT.iaEditar('${x.id}')">✏️ Editar</button>`}
    <button class="aic-link" onclick="VIRT.iaOcultar('${x.id}')">${Z.ia['v_'+x.id]===false?'Ver detalle':'Ocultar detalle'}</button></div>
   ${Z.ia['v_'+x.id]===false?'':`<div style="font-size:12.5px;margin-top:6px;display:grid;gap:4px">
    ${r.criterios.map(c=>`<div>• <b>${e(c.nombre)}</b>: ${c.puntaje} / ${c.max} — ${e(c.comentario)}</div>`).join('')}
    ${(r.pasos||[]).length?`<div style="margin-top:4px"><b>Paso a paso:</b> ${r.pasos.map(p=>`<div style="margin-left:10px">${p.correcto?'✅':'❌'} ${e(p.paso)}${p.nota?` <small style="color:#64748b">(${e(p.nota)})</small>`:''}</div>`).join('')}</div>`:''}
    ${(r.temas_reforzar||[]).length?`<div><b>Reforzar:</b> ${r.temas_reforzar.map(e).join(' · ')}</div>`:''}
    <div style="color:#475569">💬 ${e(r.retroalimentacion||'')}</div></div>`}</td></tr>`;
}
async function iaGuardarRes(id,tid,r,estado){
  const x=await sb.from('virtual_ia').upsert({entrega_id:id,trabajo_id:tid,resultado:r,estado,updated_at:new Date().toISOString()});
  if(x.error){err(x.error);return false}Z.iares[id]={r,estado};return true;
}
async function iaUna(id,tid){
  Z.ocu[id]=true;R();
  try{
    const r=await sb.functions.invoke('calificar-ia',{body:{entrega_id:id}});let d=r.data;
    if(r.error&&!d){try{d=await r.error.context.json()}catch(_){}}
    if(!d||d.error||d.sin_clave){toast('⚠️','No se pudo calificar',d&&d.sin_clave?'La IA aún no está activada en la plataforma.':(d&&d.error)||(r.error&&r.error.message)||'Intenta de nuevo');return false}
    return await iaGuardarRes(id,tid,d,'por_revisar');
  }finally{Z.ocu[id]=false;R()}
}
async function iaAprobar(id,tid){
  const o=Z.iares[id];if(!o)return;const r=o.r,n=sumaNota(r);
  const u=await sb.from('virtual_entregas').update({nota:n,retroalimentacion:(r.retroalimentacion||'').slice(0,1500)||null}).eq('id',id);
  if(u.error)return err(u.error);
  await iaGuardarRes(id,tid,r,'aprobada');
  const f=(Z.ents[tid]||[]).find(z=>z.id===id);if(f){f.nota=n;f.retroalimentacion=r.retroalimentacion}
  toast('✅','Nota aprobada y guardada',n+' / 5');R();
}
function iaEditar(id){
  const o=Z.iares[id];if(!o)return;const n=document.getElementById('n_'+id),rt=document.getElementById('r_'+id);
  if(n)n.value=sumaNota(o.r);if(rt)rt.value=o.r.retroalimentacion||'';
  if(n)n.focus();toast('✏️','Ajusta la nota y el comentario','Luego pulsa 💾 para guardar');
}
async function iaTodos(tid){
  const t=Z.lista.find(x=>x.id===tid);if(!t)return;
  if(!t.calif_cfg){toast('ℹ️','Primero guarda los criterios','Pulsa «Definir criterios» y luego «Guardar criterios»');return}
  const pend=(Z.ents[tid]||[]).filter(x=>!Z.iares[x.id]&&x.nota==null);
  if(!pend.length){toast('ℹ️','No hay entregas pendientes','');return}
  if(!confirm('La IA calificará '+pend.length+' entrega(s) sin nota. Tú revisas y apruebas cada una. ¿Continuar?'))return;
  let ok=0;for(const x of pend){if(await iaUna(x.id,tid))ok++;else break}
  toast('🤖','Listo',ok+' de '+pend.length+' calificadas. Revisa y aprueba.');
}
async function iaCalif(id,tid){
  const t=Z.lista.find(x=>x.id===tid);
  if(!t||!t.calif_cfg){toast('ℹ️','Primero guarda los criterios','Pulsa «Definir criterios» y luego «Guardar criterios»');Z.ia[tid]=true;return R()}
  if(await iaUna(id,tid))toast('🤖','Propuesta lista','Revísala y pulsa Aprobar');
}
async function iaGuardarCfg(tid){
  const v=k=>(document.getElementById(k+tid)||{}).value||'';
  const cr=v('ia_rub_').split('\n').map(l=>l.split('|').map(z=>z.trim())).filter(a=>a[0]).slice(0,8).map(a=>({nombre:a[0].slice(0,100),max:Math.max(.5,Math.min(10,parseFloat(String(a[1]).replace(',','.'))||1)),desc:(a[2]||'').slice(0,300)}));
  if(!cr.length){toast('⚠️','Escribe al menos un criterio','Formato: Nombre | máximo | qué se evalúa');return}
  const cfg={criterios:cr,solucion:v('ia_sol_').slice(0,4000),grado:v('ia_gr_').slice(0,30),asignatura:v('ia_as_').slice(0,80)};
  const r=await sb.from('virtual_trabajos').update({calif_cfg:cfg}).eq('id',tid);if(r.error)return err(r.error);
  const t=Z.lista.find(x=>x.id===tid);if(t)t.calif_cfg=cfg;toast('✅','Criterios guardados','');Z.ia[tid]=false;R();
}
async function iaRefuerzo(tid){
  const t=Z.lista.find(x=>x.id===tid),c=cfgDe(t),tem=refTemas(Z.ents[tid]||[]).map(x=>x[0]);if(!tem.length)return;
  Z.ocu['ref_'+tid]=true;R();
  try{
    const r=await sb.functions.invoke('calificar-ia',{body:{modo:'refuerzo',temas:tem,grado:c.grado,asignatura:c.asignatura}});let d=r.data;
    if(r.error&&!d){try{d=await r.error.context.json()}catch(_){}}
    if(!d||d.error||d.sin_clave){toast('⚠️','No se pudo crear','Intenta de nuevo');return}
    const h=`<div style="font-family:Arial;font-size:12pt;text-align:justify"><h2 style="margin:0 0 8px">${e(d.titulo||'Ejercicios de refuerzo')}</h2>${(d.ejercicios||[]).map((x,i)=>`<p><b>${i+1}. ${e(x.tema)}</b><br>${e(x.enunciado).replace(/\n/g,'<br>')}</p><p style="margin-left:14px;color:#334155"><i>Solución:</i> ${e(x.solucion).replace(/\n/g,'<br>')}</p>`).join('')}</div>`;
    const o=document.getElementById('virt-m');if(o)o.remove();
    const m=document.createElement('div');m.id='virt-m';m.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px';
    m.innerHTML=`<div style="background:#fff;border-radius:14px;max-width:760px;width:100%;max-height:90vh;overflow:auto;padding:18px"><div style="display:flex;justify-content:flex-end;gap:8px;margin-bottom:8px"><button class="aic-link" onclick="var w=window.open('','_blank');w.document.write('<html><body>'+document.getElementById('virt-m-c').innerHTML+'</body></html>');w.document.close();w.print()">🖨 Imprimir</button><button class="aic-link" onclick="document.getElementById('virt-m').remove()">✕ Cerrar</button></div><div id="virt-m-c">${h}</div></div>`;
    document.body.appendChild(m);
  }finally{Z.ocu['ref_'+tid]=false;R()}
}
const api={
  plDescargar,plSubir,plAplicar,plLimpiar(tid){(Z.pl=Z.pl||{})[tid]=null;R()},
  iaRub(tid,id){const r=(Z.rubs||[]).find(x=>x.id===id),el=document.getElementById('ia_rub_'+tid);if(r&&el)el.value=r.criterios.map(c=>`${c.nombre} | ${c.max} | ${c.desc||''}`).join('\n')},iaAbrir(tid){Z.ia[tid]=!Z.ia[tid];R()},iaGuardarCfg,iaCalif,iaTodos,iaAprobar,iaEditar,iaRefuerzo,iaOcultar(id){Z.ia['v_'+id]=Z.ia['v_'+id]===false?true:false;R()},
  cat(k,v){Z[k]=v;R()},
  load,view:()=>isEst()?estView():docView(),
  set(k,v){Z.f[k]=v;if(k==='tipo')R()},
  curso(id,on){const s=new Set(Z.f.cursos);on?s.add(id):s.delete(id);Z.f.cursos=[...s]},
  tipo(t,on){const s=new Set(Z.f.tipos);on?s.add(t):s.delete(t);Z.f.tipos=[...s]},
  archivos(fl){Z.f.files=[...fl];R()},
  crear,entregas:verEntregas,
  async bajar(id){Z.arch[id]=!Z.arch[id];R()},
  async verArch(aid){const r=await sb.rpc('virtual_pedir_descarga',{p_archivo:aid});if(r.error)return err(r.error);const u=await sb.storage.from('virtual-material').createSignedUrl(r.data,120);if(u.error)return err(u.error);window.open(u.data.signedUrl,'_blank')},
  async descargar(aid){await api.verArch(aid);await load();R()},
  async verEnt(path){const u=await sb.storage.from('virtual-entregas').createSignedUrl(path,120);if(u.error)return err(u.error);window.open(u.data.signedUrl,'_blank')},
  async nota(id,tid){
    const n=document.getElementById('n_'+id).value,rt=document.getElementById('r_'+id).value.trim();
    const r=await sb.from('virtual_entregas').update({nota:n===''?null:+n,retroalimentacion:rt||null}).eq('id',id);
    if(r.error)return err(r.error);toast('✅','Calificación guardada','');
  },
  async limites(id){
    const t=Z.lista.find(x=>x.id===id);
    const d=prompt('Descargas máximas por estudiante y archivo (vacío = sin límite):',t.max_descargas??'');if(d===null)return;
    const patch={max_descargas:d.trim()===''?null:Math.max(1,Math.min(100,+d||1))};
    if(t.tipo==='trabajo'){
      const en=prompt('Entregas máximas por estudiante (1 a 10):',t.max_entregas);if(en===null)return;
      const m=prompt('Peso máximo del archivo en MB (1 a 25):',t.max_mb);if(m===null)return;
      patch.max_entregas=Math.max(1,Math.min(10,+en||1));patch.max_mb=Math.max(1,Math.min(25,+m||10));
      patch.permite_tarde=confirm('¿Aceptar entregas después de la fecha límite?\n\nAceptar = sí · Cancelar = no');
    }
    const r=await sb.from('virtual_trabajos').update(patch).eq('id',id);if(r.error)return err(r.error);
    await load();R();
  },
  async activo(id,on){const r=await sb.from('virtual_trabajos').update({activo:on}).eq('id',id);if(r.error)return err(r.error);await load();R()},
  async borrar(id){
    if(!confirm('¿Borrar este material o trabajo con sus archivos y entregas?'))return;
    const t=Z.lista.find(x=>x.id===id);
    const a=await sb.from('virtual_archivos').select('path').eq('trabajo_id',id);
    if(a.data&&a.data.length)await sb.storage.from('virtual-material').remove(a.data.map(x=>x.path));
    const en=await sb.from('virtual_entregas').select('path').eq('trabajo_id',id);
    if(en.data&&en.data.length)await sb.storage.from('virtual-entregas').remove(en.data.map(x=>x.path));
    const r=await sb.from('virtual_trabajos').delete().eq('id',id);if(r.error)return err(r.error);
    await load();R();
  },
  async entregar(tid){
    const inpf=document.getElementById('f_'+tid),file=inpf&&inpf.files[0];
    if(!file)return toast('⚠️','Elige el archivo','Pulsa "Elegir archivo" primero.');
    const com=(document.getElementById('c_'+tid)?.value||'').trim();
    toast('⏳','Subiendo…',file.name);
    const p=await sb.rpc('virtual_pedir_entrega',{p_trabajo:tid,p_nombre:file.name,p_size:file.size});
    if(p.error)return err(p.error);
    const up=await sb.storage.from('virtual-entregas').upload(p.data.path,file,{upsert:false});
    if(up.error){await sb.rpc('virtual_cancelar_entrega',{p_entrega:p.data.entrega_id});return err(up.error)}
    const c=await sb.rpc('virtual_confirmar_entrega',{p_entrega:p.data.entrega_id,p_comentario:com||null});
    if(c.error){await sb.rpc('virtual_cancelar_entrega',{p_entrega:p.data.entrega_id});return err(c.error)}
    toast('✅','Entrega enviada',file.name);await load();R();
  }
};
return api;
})();
