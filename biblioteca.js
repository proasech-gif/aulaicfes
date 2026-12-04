/* AULA360 — Biblioteca compartida, Libro de texto con IA, Mensajes a familias y Cobertura curricular.
   Módulo NUEVO e independiente (no cambia nada existente). Usa las tablas biblioteca_recursos y cobertura_temas.
   Sin IA (sin clave o sin crédito) todo sigue funcionando en modo manual. */
window.BIB=(function(){
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=()=>render();
const inp='style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px"';
const btn=(c,t,x)=>`<button ${x} style="background:${c};color:#fff;padding:8px 13px;border-radius:10px;font-weight:800;font-size:13px">${t}</button>`;
const card='background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px';
const GR=[0,1,2,3,4,5,6,7,8,9,10,11];
const gl=g=>g===0||g==='0'?'Transición':g+'°';
const fecha=s=>{try{return new Date(s).toLocaleDateString('es-CO')}catch(_){return''}};
let Z={tab:'biblio',col:null,
 bl:[],bf:{q:'',g:'',a:'',al:'todos'},bpub:{titulo:'',tipo:'taller',grado:'',asig:'',alcance:'colegio',texto:''},bmostrar:false,
 lb:{tema:'',grado:'',asig:'',nivel:'normal',n:4,ctx:'',base:'',alc:'colegio',d:null},
 fm:{tipo:'Citación a reunión',tono:'cordial',grado:'',asig:'',det:'',asunto:'',msg:''},
 ct:[],cn:{grado:'',asig:'',periodo:'1',temas:''},cfp:'1',
 cr:[],crp:'0',busy:false,aviso:''};
async function ia(body){
  try{
    const r=await sb.functions.invoke('recursos-ia',{body});let d=r.data;
    if(r.error&&!d){try{d=await r.error.context.json()}catch(x){}}
    if(d&&d.ok)return{ok:true,d};
    if(d&&d.sin_clave)return{ok:false,msg:'La IA todavía no está activada por el administrador.'};
    if(d&&d.error)return{ok:false,msg:d.error};
    return{ok:false,msg:'No pude comunicarme con la IA.'};
  }catch(x){return{ok:false,msg:'No pude comunicarme con la IA.'}}
}
async function colegio(){
  if(Z.col!=null)return Z.col;
  try{const r=await sb.rpc('mi_colegio');Z.col=r.data}catch(_){}
  if(Z.col==null&&M&&M.colegio_id!=null)Z.col=M.colegio_id;
  return Z.col;
}
function copia(t){const mal=()=>toast('⚠️','No pude copiar','Selecciona el texto y copia con Ctrl+C.');try{navigator.clipboard.writeText(t).then(()=>toast('📋','Copiado','Ya puedes pegarlo donde quieras.'),mal)}catch(_){mal()}}
function printWin(titulo,html){
  const w=window.open('','_blank');if(!w)return toast('⚠️','El navegador bloqueó la ventana','Permite las ventanas emergentes para imprimir.');
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${e(titulo)}</title><style>body{font-family:Arial,sans-serif;font-size:12pt;margin:18mm;line-height:1.45}h1{font-size:18pt;margin:0 0 4px}h2{font-size:14pt;margin:16px 0 4px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:5px;text-align:left}.b{page-break-inside:avoid}@media print{button{display:none}}</style></head><body><h1>${e(titulo)}</h1><div style="font-size:10pt;color:#475569;margin-bottom:10px">${e(M.full_name||'')}</div>${html}<script>setTimeout(()=>print(),300)<\/script></body></html>`);w.document.close();
}
async function load(t){
  Z.tab=t||Z.tab;Z.aviso='';await colegio();
  const gs=(M.grados||[]),as=(M.asignaturas||[]);
  ['lb','fm'].forEach(k=>{});
  if(Z.lb.grado===''&&gs.length===1)Z.lb.grado=String(gs[0]);
  if(!Z.lb.asig&&as.length===1)Z.lb.asig=as[0];
  if(Z.fm.grado===''&&gs.length===1)Z.fm.grado=String(gs[0]);
  if(!Z.fm.asig&&as.length===1)Z.fm.asig=as[0];
  if(Z.cn.grado===''&&gs.length===1)Z.cn.grado=String(gs[0]);
  if(!Z.cn.asig&&as.length===1)Z.cn.asig=as[0];
  if(Z.tab==='biblio')await cargaBib();
  if(Z.tab==='cobdoc')await cargaCobDoc();
  if(Z.tab==='cobrec')await cargaCobRec();
}
/* ================= BIBLIOTECA ================= */
async function cargaBib(){
  try{const r=await sb.from('biblioteca_recursos').select('*').order('created_at',{ascending:false}).limit(300);Z.bl=r.data||[]}catch(_){Z.bl=[]}
}
function contHtml(c){
  c=c||{};
  if(c.libro)return libroHtml(c.libro);
  return`<div style="white-space:pre-wrap">${e(c.texto||'')}</div>`;
}
function contTxt(c){
  c=c||{};
  if(c.libro)return libroTxt(c.libro);
  return c.texto||'';
}
function vBiblio(){
  const f=Z.bf,uid='',mine=0;
  const lista=Z.bl.filter(x=>(f.al==='todos'||(f.al==='mios'&&x.autor_id===M.id)||(f.al==='colegio'&&x.alcance==='colegio'))&&(f.g===''||String(x.grado)===f.g)&&(!f.a||(x.asignatura||'').toLowerCase().includes(f.a.toLowerCase()))&&(!f.q||(x.titulo||'').toLowerCase().includes(f.q.toLowerCase())));
  const P=Z.bpub;
  return`<div style="display:grid;gap:12px"><div style="${card};background:linear-gradient(135deg,#eff6ff,#dbeafe)"><b style="font-size:18px">🗂️ Biblioteca compartida</b><div style="font-size:13px;color:#475569;margin-top:4px">Aquí los docentes comparten talleres, guías, juegos y libros de texto. Puedes compartir con tu colegio o con todos los colegios de AULA360, y usar lo que otros compartieron.</div></div>
  <div style="${card};display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px"><input ${inp} placeholder="🔎 Buscar por título" value="${e(f.q)}" oninput="BIB.sf('q',this.value)"><select ${inp} onchange="BIB.sf('g',this.value,1)"><option value="">Todos los grados</option>${GR.map(g=>`<option value="${g}" ${f.g===String(g)?'selected':''}>${gl(g)}</option>`).join('')}</select><input ${inp} placeholder="Asignatura" value="${e(f.a)}" oninput="BIB.sf('a',this.value)"><select ${inp} onchange="BIB.sf('al',this.value,1)"><option value="todos" ${f.al==='todos'?'selected':''}>Todo lo que puedo ver</option><option value="colegio" ${f.al==='colegio'?'selected':''}>Solo de mi colegio</option><option value="mios" ${f.al==='mios'?'selected':''}>Solo lo mío</option></select></div>
  <div>${btn('#2563eb',Z.bmostrar?'✖ Cerrar':'➕ Compartir un recurso','onclick="BIB.pub()"')}</div>
  ${Z.bmostrar?`<div style="${card};display:grid;gap:8px"><b>Compartir un recurso</b><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px"><input ${inp} placeholder="Título" value="${e(P.titulo)}" oninput="BIB.sp('titulo',this.value)"><select ${inp} onchange="BIB.sp('tipo',this.value)">${['taller','guía','juego','evaluación','plan de clase','otro'].map(t=>`<option ${P.tipo===t?'selected':''}>${t}</option>`).join('')}</select><select ${inp} onchange="BIB.sp('grado',this.value)"><option value="">Grado…</option>${GR.map(g=>`<option value="${g}" ${P.grado===String(g)?'selected':''}>${gl(g)}</option>`).join('')}</select><input ${inp} placeholder="Asignatura" value="${e(P.asig)}" oninput="BIB.sp('asig',this.value)"><select ${inp} onchange="BIB.sp('alcance',this.value)"><option value="colegio" ${P.alcance==='colegio'?'selected':''}>Solo mi colegio</option><option value="todos" ${P.alcance==='todos'?'selected':''}>Todos los colegios</option></select></div><textarea ${inp} rows="7" placeholder="Pega aquí el contenido (texto del taller, guía, preguntas…)" oninput="BIB.sp('texto',this.value)">${e(P.texto)}</textarea><div>${btn('#16a34a','📤 Compartir','onclick="BIB.guardaPub()"')}</div></div>`:''}
  ${lista.length?lista.map(x=>`<div style="${card}"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><b style="flex:1;min-width:180px">${e(x.titulo)}</b><span style="font-size:11px;background:#e0e7ff;color:#3730a3;border-radius:99px;padding:2px 9px">${e(x.tipo)}</span><span style="font-size:11px;background:${x.alcance==='todos'?'#dcfce7':'#fef3c7'};border-radius:99px;padding:2px 9px">${x.alcance==='todos'?'🌎 Todos':'🏫 Mi colegio'}</span></div><div style="font-size:12px;color:#64748b;margin:4px 0 8px">${x.grado!=null?gl(x.grado)+' · ':''}${e(x.asignatura||'')} · ${e(x.autor_nombre||'Docente')} · ${fecha(x.created_at)} · ⬇ ${x.descargas||0}</div><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('#0d9488','👁 Ver / imprimir',`onclick="BIB.ver('${x.id}')"`)}${btn('#2563eb','📋 Copiar',`onclick="BIB.usa('${x.id}')"`)}${x.autor_id===M.id?btn('#dc2626','🗑 Quitar',`onclick="BIB.quita('${x.id}')"`):''}</div></div>`).join(''):`<div style="${card};text-align:center;color:#64748b">Todavía no hay recursos con esos filtros. ¡Comparte el primero!</div>`}</div>`;
}
async function guardaPub(){
  const P=Z.bpub;if(!P.titulo.trim()||!P.texto.trim())return toast('⚠️','Falta título o contenido','');
  await sube({titulo:P.titulo.trim(),tipo:P.tipo,grado:P.grado===''?null:+P.grado,asignatura:P.asig||null,alcance:P.alcance,contenido:{texto:P.texto}});
  Z.bpub={titulo:'',tipo:'taller',grado:'',asig:'',alcance:'colegio',texto:''};Z.bmostrar=false;await cargaBib();R();
}
async function sube(o){
  const c=await colegio();
  const r=await sb.from('biblioteca_recursos').insert({...o,colegio_id:c,autor_nombre:M.full_name||null});
  if(r.error){toast('⚠️','No pude compartir',r.error.message||'Intenta de nuevo.');return false}
  toast('✅','Compartido','Ya aparece en la Biblioteca compartida.');return true;
}
/* ================= LIBRO DE TEXTO ================= */
const L0=()=>({titulo:'',introduccion:'',secciones:[{titulo:'',contenido:'',ejemplo:''}],actividades:[''],glosario:[{termino:'',definicion:''}],cierre:''});
function libroHtml(d){
  return`<h2>${e(d.titulo)}</h2><p>${e(d.introduccion)}</p>${(d.secciones||[]).map((s,i)=>`<div class="b"><h2>${i+1}. ${e(s.titulo)}</h2><p style="white-space:pre-wrap">${e(s.contenido)}</p>${s.ejemplo?`<p style="background:#f1f5f9;padding:8px;border-left:4px solid #2563eb"><b>Ejemplo:</b> ${e(s.ejemplo)}</p>`:''}</div>`).join('')}${(d.actividades||[]).filter(x=>x.trim()).length?`<h2>Actividades</h2><ol>${d.actividades.filter(x=>x.trim()).map(a=>`<li>${e(a)}</li>`).join('')}</ol>`:''}${(d.glosario||[]).filter(x=>x.termino.trim()).length?`<h2>Glosario</h2><ul>${d.glosario.filter(x=>x.termino.trim()).map(g=>`<li><b>${e(g.termino)}:</b> ${e(g.definicion)}</li>`).join('')}</ul>`:''}${d.cierre?`<h2>Para recordar</h2><p>${e(d.cierre)}</p>`:''}`;
}
function libroTxt(d){
  return[d.titulo,'',d.introduccion,''].concat((d.secciones||[]).map((s,i)=>(i+1)+'. '+s.titulo+'\n'+s.contenido+(s.ejemplo?'\nEjemplo: '+s.ejemplo:'')+'\n')).concat(['ACTIVIDADES'],(d.actividades||[]).filter(x=>x.trim()).map((a,i)=>(i+1)+'. '+a),['','GLOSARIO'],(d.glosario||[]).filter(x=>x.termino.trim()).map(g=>g.termino+': '+g.definicion),['',d.cierre||'']).join('\n');
}
function vLibro(){
  const L=Z.lb,D2=L.d;
  const ta=(path,v,rows)=>`<textarea ${inp} rows="${rows||3}" oninput="BIB.ld('${path}',this.value)">${e(v)}</textarea>`;
  return`<div style="display:grid;gap:12px"><div style="${card};background:linear-gradient(135deg,#f0fdf4,#dcfce7)"><b style="font-size:18px">📖 Libro de texto personalizado con IA</b><div style="font-size:13px;color:#475569;margin-top:4px">Escribe el tema y la plataforma arma un capítulo con explicaciones, ejemplos, actividades y glosario, a la medida de tu grupo. Luego lo editas, lo imprimes o lo compartes.</div></div>
  <div style="${card};display:grid;gap:8px"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px"><select ${inp} onchange="BIB.sl('grado',this.value,1)"><option value="">Grado…</option>${GR.map(g=>`<option value="${g}" ${String(L.grado)===String(g)?'selected':''}>${gl(g)}</option>`).join('')}</select><input ${inp} placeholder="Asignatura" value="${e(L.asig)}" oninput="BIB.sl('asig',this.value,1)"><select ${inp} onchange="BIB.sl('nivel',this.value,1)">${['sencillo','normal','avanzado'].map(n=>`<option ${L.nivel===n?'selected':''}>${n}</option>`).join('')}</select><select ${inp} onchange="BIB.sl('n',this.value,1)">${[2,3,4,5,6,8].map(n=>`<option value="${n}" ${+L.n===n?'selected':''}>${n} secciones</option>`).join('')}</select></div>
  <input ${inp} placeholder="Tema del capítulo (ej: La célula y sus partes)" value="${e(L.tema)}" oninput="BIB.sl('tema',this.value,1)">
  <input ${inp} placeholder="Personalízalo: tu región, intereses del grupo, situaciones (opcional)" value="${e(L.ctx)}" oninput="BIB.sl('ctx',this.value,1)">
  <textarea ${inp} rows="3" placeholder="Texto base (opcional): pega aquí tu material y la IA usará solo eso" oninput="BIB.sl('base',this.value,1)">${e(L.base)}</textarea>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${btn(Z.busy?'#94a3b8':'#16a34a',Z.busy?'⏳ Escribiendo…':'✨ Crear capítulo con IA',`onclick="BIB.libroIA()" ${Z.busy?'disabled':''}`)}${btn('#64748b','✍️ Armarlo yo mismo','onclick="BIB.libroMan()"')}</div></div>
  ${Z.aviso?`<div style="${card};background:#fffbeb;border-color:#fcd34d;font-size:13px">⚠️ ${e(Z.aviso)}</div>`:''}
  ${D2?`<div style="${card};display:grid;gap:8px"><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><b style="flex:1">Tu capítulo (puedes editar todo)</b>${btn('#475569','🖨 Imprimir','onclick="BIB.libroImp()"')}${btn('#2563eb','📋 Copiar','onclick="BIB.libroCopia()"')}</div>
  <input ${inp} placeholder="Título" value="${e(D2.titulo)}" oninput="BIB.ld('titulo',this.value)"><b style="font-size:12px">Introducción</b>${ta('introduccion',D2.introduccion)}
  ${D2.secciones.map((s,i)=>`<div style="border:1px solid #e2e8f0;border-radius:10px;padding:8px;display:grid;gap:6px"><div style="display:flex;gap:6px"><input ${inp} placeholder="Título de la sección ${i+1}" value="${e(s.titulo)}" oninput="BIB.ld('secciones.${i}.titulo',this.value)"><button onclick="BIB.lq('secciones',${i})" title="Quitar" style="color:#dc2626;font-weight:800">✖</button></div>${ta('secciones.'+i+'.contenido',s.contenido,5)}<input ${inp} placeholder="Ejemplo" value="${e(s.ejemplo)}" oninput="BIB.ld('secciones.${i}.ejemplo',this.value)"></div>`).join('')}
  <div>${btn('#0d9488','➕ Sección','onclick="BIB.la(\'secciones\')"')}</div>
  <b style="font-size:12px">Actividades</b>${D2.actividades.map((a,i)=>`<div style="display:flex;gap:6px"><input ${inp} value="${e(a)}" oninput="BIB.ld('actividades.${i}',this.value)"><button onclick="BIB.lq('actividades',${i})" style="color:#dc2626;font-weight:800">✖</button></div>`).join('')}<div>${btn('#0d9488','➕ Actividad','onclick="BIB.la(\'actividades\')"')}</div>
  <b style="font-size:12px">Glosario</b>${D2.glosario.map((g,i)=>`<div style="display:flex;gap:6px"><input ${inp} placeholder="Término" style="width:35%;border:1px solid #cbd5e1;border-radius:8px;padding:8px" value="${e(g.termino)}" oninput="BIB.ld('glosario.${i}.termino',this.value)"><input ${inp} placeholder="Definición" value="${e(g.definicion)}" oninput="BIB.ld('glosario.${i}.definicion',this.value)"><button onclick="BIB.lq('glosario',${i})" style="color:#dc2626;font-weight:800">✖</button></div>`).join('')}<div>${btn('#0d9488','➕ Término','onclick="BIB.la(\'glosario\')"')}</div>
  <b style="font-size:12px">Para recordar</b>${ta('cierre',D2.cierre,2)}
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;border-top:1px solid #e2e8f0;padding-top:8px"><select ${inp} style="width:auto;border:1px solid #cbd5e1;border-radius:8px;padding:8px" onchange="BIB.sl('alc',this.value,1)"><option value="colegio" ${L.alc==='colegio'?'selected':''}>Compartir con mi colegio</option><option value="todos" ${L.alc==='todos'?'selected':''}>Compartir con todos los colegios</option></select>${btn('#7c3aed','🗂️ Guardar en la Biblioteca','onclick="BIB.libroPub()"')}</div></div>`:''}</div>`;
}
async function libroIA(){
  const L=Z.lb;if(!L.tema.trim())return toast('⚠️','Escribe el tema del capítulo','');
  Z.busy=true;Z.aviso='';R();
  const r=await ia({modo:'libro',tema:L.tema,grado:L.grado===''?-1:+L.grado,asignatura:L.asig,nivel:L.nivel,n:+L.n,contexto:L.ctx,texto:L.base});
  Z.busy=false;
  if(r.ok){const d=r.d;L.d={titulo:d.titulo||L.tema,introduccion:d.introduccion||'',secciones:(d.secciones||[]).map(s=>({titulo:s.titulo||'',contenido:s.contenido||'',ejemplo:s.ejemplo||''})),actividades:(d.actividades||[]).map(String),glosario:(d.glosario||[]).map(g=>({termino:g.termino||'',definicion:g.definicion||''})),cierre:d.cierre||''}}
  else Z.aviso=r.msg+' Puedes pulsar «Armarlo yo mismo».';
  R();
}
function libroMan(){const L=Z.lb;L.d=L0();L.d.titulo=L.tema;Z.aviso='';R()}
function setPath(o,p,v){const k=p.split('.');let x=o;for(let i=0;i<k.length-1;i++)x=x[k[i]];x[k[k.length-1]]=v}
async function libroPub(){
  const L=Z.lb;if(!L.d||!L.d.titulo.trim())return toast('⚠️','El capítulo no tiene título','');
  await sube({titulo:L.d.titulo.trim(),tipo:'libro de texto',grado:L.grado===''?null:+L.grado,asignatura:L.asig||null,alcance:L.alc,contenido:{libro:L.d}});
}
/* ================= MENSAJES A FAMILIAS ================= */
const TIPOS=['Citación a reunión','Entrega de notas o informe','Tarea o trabajo pendiente','Felicitación','Inasistencia o llegadas tarde','Situación de convivencia','Salida pedagógica o evento','Otro'];
const PLANT={'Citación a reunión':'Señores padres de familia y acudientes: los saludo cordialmente. Los invito a una reunión el [fecha] a las [hora] en [lugar] para tratar: {d}. Su asistencia es muy importante. Gracias por su apoyo.','Entrega de notas o informe':'Señores padres de familia y acudientes: les informo que el [fecha] se entregan los informes académicos. {d} Los esperamos en [lugar] a las [hora]. Gracias por acompañar el proceso de sus hijos.','Tarea o trabajo pendiente':'Señores acudientes: les recuerdo que su hijo(a) tiene pendiente: {d}. La fecha de entrega es [fecha]. Agradezco su apoyo en casa.','Felicitación':'Señores acudientes: quiero felicitar a su hijo(a) por {d}. Los invito a seguir motivándolo(a). ¡Gracias por su acompañamiento!','Inasistencia o llegadas tarde':'Señores acudientes: les escribo porque he notado {d}. Les pido comunicarse conmigo para conocer la situación y apoyar a su hijo(a). Gracias.','Situación de convivencia':'Señores acudientes: les escribo para conversar sobre una situación de convivencia: {d}. Los invito a dialogar el [fecha] a las [hora]. Buscamos juntos lo mejor para su hijo(a).','Salida pedagógica o evento':'Señores padres de familia: les informo que el [fecha] se realizará {d}. Se requiere autorización firmada y [lo que deben llevar]. Gracias por su colaboración.','Otro':'Señores padres de familia y acudientes: {d}. Gracias por su atención.'};
function vFam(){
  const F=Z.fm;
  return`<div style="display:grid;gap:12px"><div style="${card};background:linear-gradient(135deg,#fdf2f8,#fce7f3)"><b style="font-size:18px">📣 Mensajes a las familias</b><div style="font-size:13px;color:#475569;margin-top:4px">Escribe de qué se trata y se arma un mensaje corto, respetuoso y listo para WhatsApp o para imprimir como circular.</div></div>
  <div style="${card};display:grid;gap:8px"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px"><select ${inp} onchange="BIB.sf2('tipo',this.value,1)">${TIPOS.map(t=>`<option ${F.tipo===t?'selected':''}>${t}</option>`).join('')}</select><select ${inp} onchange="BIB.sf2('tono',this.value,1)">${['cordial','formal','muy amable','firme pero respetuoso'].map(t=>`<option ${F.tono===t?'selected':''}>${t}</option>`).join('')}</select><select ${inp} onchange="BIB.sf2('grado',this.value,1)"><option value="">Grado…</option>${GR.map(g=>`<option value="${g}" ${String(F.grado)===String(g)?'selected':''}>${gl(g)}</option>`).join('')}</select><input ${inp} placeholder="Asignatura" value="${e(F.asig)}" oninput="BIB.sf2('asig',this.value,1)"></div>
  <textarea ${inp} rows="3" placeholder="Cuéntame los datos (ej: reunión de padres el viernes 5 a las 7am en el patio, para entregar notas del periodo 4)" oninput="BIB.sf2('det',this.value,1)">${e(F.det)}</textarea>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${btn(Z.busy?'#94a3b8':'#db2777',Z.busy?'⏳ Escribiendo…':'✨ Redactar con IA',`onclick="BIB.famIA()" ${Z.busy?'disabled':''}`)}${btn('#64748b','📄 Usar una plantilla','onclick="BIB.famPl()"')}</div></div>
  ${Z.aviso?`<div style="${card};background:#fffbeb;border-color:#fcd34d;font-size:13px">⚠️ ${e(Z.aviso)}</div>`:''}
  ${F.msg?`<div style="${card};display:grid;gap:8px"><input ${inp} placeholder="Asunto" value="${e(F.asunto)}" oninput="BIB.sf2('asunto',this.value,1)"><textarea ${inp} rows="7" oninput="BIB.sf2('msg',this.value,1)">${e(F.msg)}</textarea><div style="font-size:12px;color:#64748b">Completa lo que esté entre [corchetes] antes de enviar.</div><div style="display:flex;gap:8px;flex-wrap:wrap">${btn('#16a34a','💬 Enviar por WhatsApp','onclick="BIB.famWa()"')}${btn('#2563eb','📋 Copiar','onclick="BIB.famCopia()"')}${btn('#475569','🖨 Imprimir circular','onclick="BIB.famImp()"')}</div></div>`:''}</div>`;
}
async function famIA(){
  const F=Z.fm;if(!F.det.trim())return toast('⚠️','Cuéntame de qué trata el mensaje','');
  Z.busy=true;Z.aviso='';R();
  const r=await ia({modo:'comunicado',tipo:F.tipo,tono:F.tono,detalle:F.det,grado:F.grado===''?-1:+F.grado,asignatura:F.asig});
  Z.busy=false;
  if(r.ok){F.asunto=r.d.asunto||F.tipo;F.msg=r.d.mensaje||''}else Z.aviso=r.msg+' Puedes usar una plantilla.';
  R();
}
function famPl(){const F=Z.fm;if(!F.det.trim())return toast('⚠️','Cuéntame de qué trata el mensaje','');F.asunto=F.tipo;F.msg=PLANT[F.tipo].replace('{d}',F.det.trim().replace(/\.$/,''));Z.aviso='';R()}
/* ================= COBERTURA CURRICULAR ================= */
const EST=[['pendiente','⚪ Pendiente','#94a3b8'],['en_curso','🟡 En curso','#d97706'],['visto','🟢 Visto','#16a34a']];
async function cargaCobDoc(){
  try{const r=await sb.from('cobertura_temas').select('*').eq('docente_id',M.id).order('grado').order('asignatura').order('periodo').order('created_at');Z.ct=r.data||[]}catch(_){Z.ct=[]}
  try{const r=await sb.from('planes_area').select('asignatura,grado,anio,malla').eq('docente_id',M.id).order('grado').order('asignatura');Z.pl=r.data||[]}catch(_){Z.pl=[]}
}
function barra(v,e2,p){const t=v+e2+p||1;return`<div style="display:flex;height:12px;border-radius:99px;overflow:hidden;background:#e2e8f0"><div style="width:${v/t*100}%;background:#16a34a"></div><div style="width:${e2/t*100}%;background:#d97706"></div></div>`}
function planCard(){
  const have=new Set((Z.ct||[]).map(x=>[x.grado,x.asignatura,x.periodo,x.tema].join('|')));let n=0,falta=0,o='';
  (Z.pl||[]).forEach((p,pi)=>((p.malla&&p.malla.periodos)||[]).forEach((pe,qi)=>{const fs=(pe.filas||[]).map((f,fi)=>{const t=String(f.tema||'').trim();if(!t)return'';n++;const ya=have.has([p.grado,p.asignatura,pe.n,t.slice(0,300)].join('|'));if(!ya)falta++;return`<option value="${pi}|${qi}|${fi}" ${ya?'disabled':''}>${ya?'✓ ':''}${e(t)}</option>`}).join('');if(fs)o+=`<optgroup label="${e(p.asignatura)} · ${gl(p.grado)} · Periodo ${pe.n}">${fs}</optgroup>`}));
  return`<div style="${card};display:grid;gap:8px;border:2px solid #7dd3fc"><b>📋 Elegir temas de mi plan de área</b>${n?`<div style="font-size:13px;color:#475569">Tu plan de área tiene ${n} tema(s). Elige uno de la lista (los que tienen ✓ ya están en tu cobertura) o trae todos de una vez. Faltan por agregar: <b>${falta}</b>.</div><div style="display:flex;gap:8px;flex-wrap:wrap"><select id="cob-pick" ${inp} style="flex:1;min-width:240px"><option value="">Elige un tema de tu plan de área…</option>${o}</select><button onclick="BIB.pickPlan()" style="padding:9px 14px;border-radius:10px;background:#0284c7;color:#fff;font-weight:800">Agregar tema elegido</button><button onclick="BIB.traePlan()" style="padding:9px 14px;border-radius:10px;background:#e0f2fe;color:#075985;font-weight:800">📥 Traer todos</button></div>`:`<div style="font-size:13px;color:#475569">Aún no tienes temas en tu plan de área. Llénalos en Documentos pedagógicos → Plan de área y aparecerán aquí.</div>`}</div>`}
async function pickPlan(){
  const v=(document.getElementById('cob-pick')||{}).value;if(!v)return toast('⚠️','Elige un tema de la lista','');
  const [pi,qi,fi]=v.split('|').map(Number),p=(Z.pl||[])[pi],pe=p&&p.malla.periodos[qi],f=pe&&pe.filas[fi];if(!f)return;
  const c=await colegio();const w=await sb.from('cobertura_temas').insert({colegio_id:c,docente_nombre:M.full_name||null,grado:+p.grado,asignatura:p.asignatura,periodo:+pe.n,tema:String(f.tema).trim().slice(0,300)});
  if(w.error)return toast('⚠️','No pude guardar',w.error.message||'Intenta de nuevo.');
  toast('✅','Tema agregado',f.tema);await cargaCobDoc();R();
}
function vCobDoc(){
  const n=Z.cn,fp=Z.cfp;
  const rows=Z.ct.filter(x=>fp==='0'||String(x.periodo)===fp);
  const grupos={};rows.forEach(x=>{const k=gl(x.grado)+' · '+x.asignatura;(grupos[k]=grupos[k]||[]).push(x)});
  const tot=rows.length,vis=rows.filter(x=>x.estado==='visto').length;
  return`<div style="display:grid;gap:12px"><div style="${card};background:linear-gradient(135deg,#f0f9ff,#e0f2fe)"><b style="font-size:18px">✅ Cobertura curricular</b><div style="font-size:13px;color:#475569;margin-top:4px">Anota los temas que vas a dar y marca cuáles ya viste. El rector y el coordinador ven tu avance por grado y asignatura.</div></div>
  ${planCard()}
  <div style="${card};display:grid;gap:8px"><b>Agregar temas</b><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px"><select ${inp} onchange="BIB.sn('grado',this.value)"><option value="">Grado…</option>${GR.map(g=>`<option value="${g}" ${String(n.grado)===String(g)?'selected':''}>${gl(g)}</option>`).join('')}</select><input ${inp} placeholder="Asignatura" value="${e(n.asig)}" oninput="BIB.sn('asig',this.value,1)"><select ${inp} onchange="BIB.sn('periodo',this.value)">${[1,2,3,4].map(p=>`<option value="${p}" ${n.periodo===String(p)?'selected':''}>Periodo ${p}</option>`).join('')}</select></div><textarea ${inp} rows="3" placeholder="Escribe un tema por línea" oninput="BIB.sn('temas',this.value,1)">${e(n.temas)}</textarea><div>${btn('#0284c7','➕ Agregar','onclick="BIB.agrega()"')}</div></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><b style="font-size:13px">Ver:</b>${['0','1','2','3','4'].map(p=>`<button onclick="BIB.cfp('${p}')" style="padding:5px 11px;border-radius:99px;font-weight:700;font-size:12px;background:${fp===p?'#0284c7':'#f1f5f9'};color:${fp===p?'#fff':'#334155'}">${p==='0'?'Todos':'Periodo '+p}</button>`).join('')}<span style="margin-left:auto;font-size:13px"><b>${tot?Math.round(vis/tot*100):0}%</b> visto (${vis} de ${tot})</span></div>
  ${Object.keys(grupos).length?Object.keys(grupos).map(k=>{const a=grupos[k],v=a.filter(x=>x.estado==='visto').length,c=a.filter(x=>x.estado==='en_curso').length;return`<div style="${card}"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>${e(k)}</b><span style="font-size:12px">${Math.round(v/a.length*100)}% · ${v}/${a.length}</span></div>${barra(v,c,a.length-v-c)}<div style="margin-top:8px;display:grid;gap:5px">${a.map(x=>`<div style="display:flex;gap:6px;align-items:center;font-size:13px"><span style="font-size:11px;color:#64748b">P${x.periodo}</span><span style="flex:1">${e(x.tema)}</span><select onchange="BIB.est('${x.id}',this.value)" style="border:1px solid #cbd5e1;border-radius:8px;padding:3px;font-size:12px">${EST.map(s=>`<option value="${s[0]}" ${x.estado===s[0]?'selected':''}>${s[1]}</option>`).join('')}</select><button onclick="BIB.cq('${x.id}')" style="color:#dc2626;font-weight:800">✖</button></div>`).join('')}</div></div>`}).join(''):`<div style="${card};text-align:center;color:#64748b">Aún no has agregado temas.</div>`}</div>`;
}
async function agrega(){
  const n=Z.cn;if(n.grado===''||!n.asig.trim())return toast('⚠️','Elige el grado y escribe la asignatura','');
  const ts=n.temas.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,60);if(!ts.length)return toast('⚠️','Escribe al menos un tema','');
  const c=await colegio();
  const r=await sb.from('cobertura_temas').insert(ts.map(t=>({colegio_id:c,docente_nombre:M.full_name||null,grado:+n.grado,asignatura:n.asig.trim(),periodo:+n.periodo,tema:t.slice(0,300)})));
  if(r.error)return toast('⚠️','No pude guardar',r.error.message||'Intenta de nuevo.');
  n.temas='';await cargaCobDoc();R();
}
async function traePlan(){
  const r=await sb.from('planes_area').select('asignatura,grado,malla').eq('docente_id',M.id);
  if(r.error)return toast('⚠️','No pude leer tus planes de área','');
  if(!(r.data||[]).length)return toast('ℹ️','Aún no tienes planes de área','Llénalos en Documentos pedagógicos → Plan de área.');
  const ya=new Set((Z.ct||[]).map(x=>[x.grado,x.asignatura,x.periodo,x.tema].join('|')));const c=await colegio();const nuevos=[];
  r.data.forEach(p=>((p.malla&&p.malla.periodos)||[]).forEach(pe=>(pe.filas||[]).forEach(f=>{const t=String(f.tema||'').trim();if(!t)return;const k=[p.grado,p.asignatura,pe.n,t.slice(0,300)].join('|');if(ya.has(k))return;ya.add(k);nuevos.push({colegio_id:c,docente_nombre:M.full_name||null,grado:+p.grado,asignatura:p.asignatura,periodo:+pe.n,tema:t.slice(0,300)})})));
  if(!nuevos.length)return toast('✅','Todo al día','Ya tienes todos los temas de tu plan de área.');
  const w=await sb.from('cobertura_temas').insert(nuevos);if(w.error)return toast('⚠️','No pude guardar',w.error.message||'Intenta de nuevo.');
  toast('✅','Temas traídos',nuevos.length+' tema(s) de tu plan de área.');await cargaCobDoc();R();
}
async function estado(id,v){
  const r=await sb.from('cobertura_temas').update({estado:v,updated_at:new Date().toISOString()}).eq('id',id);
  if(r.error)return toast('⚠️','No pude cambiar el estado','');
  const x=Z.ct.find(y=>y.id===id);if(x)x.estado=v;R();
}
async function cq(id){const r=await sb.from('cobertura_temas').delete().eq('id',id);if(r.error)return toast('⚠️','No pude quitarlo','');Z.ct=Z.ct.filter(x=>x.id!==id);R()}
async function cargaCobRec(){
  try{const r=await sb.from('cobertura_temas').select('docente_id,docente_nombre,grado,asignatura,periodo,estado').limit(5000);Z.cr=r.data||[]}catch(_){Z.cr=[]}
}
function vCobRec(){
  const fp=Z.crp,rows=Z.cr.filter(x=>fp==='0'||String(x.periodo)===fp);
  const doc={};rows.forEach(x=>{const d=doc[x.docente_id]=doc[x.docente_id]||{n:x.docente_nombre||'Docente',g:{}};const k=gl(x.grado)+' · '+x.asignatura;const g=d.g[k]=d.g[k]||{v:0,c:0,p:0};g[x.estado==='visto'?'v':x.estado==='en_curso'?'c':'p']++});
  const tv=rows.filter(x=>x.estado==='visto').length;
  const ds=Object.values(doc).sort((a,b)=>a.n.localeCompare(b.n));
  return`<div style="display:grid;gap:12px"><div style="${card};background:linear-gradient(135deg,#f0f9ff,#e0f2fe)"><b style="font-size:18px">✅ Cobertura curricular del colegio</b><div style="font-size:13px;color:#475569;margin-top:4px">Avance de los temas que cada docente dice haber visto, por grado y asignatura. Es lo que los docentes marcan en su propia pantalla.</div></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${['0','1','2','3','4'].map(p=>`<button onclick="BIB.crp('${p}')" style="padding:5px 11px;border-radius:99px;font-weight:700;font-size:12px;background:${fp===p?'#0284c7':'#f1f5f9'};color:${fp===p?'#fff':'#334155'}">${p==='0'?'Todos':'Periodo '+p}</button>`).join('')}<span style="margin-left:auto;font-size:13px"><b>${rows.length?Math.round(tv/rows.length*100):0}%</b> del colegio (${tv} de ${rows.length} temas)</span>${btn('#475569','🖨 Imprimir','onclick="BIB.crImp()"')}</div>
  ${ds.length?ds.map(d=>`<div style="${card}"><b>${e(d.n)}</b><div style="display:grid;gap:8px;margin-top:8px">${Object.keys(d.g).sort().map(k=>{const g=d.g[k],t=g.v+g.c+g.p;return`<div><div style="display:flex;justify-content:space-between;font-size:13px"><span>${e(k)}</span><span>${Math.round(g.v/t*100)}% · ${g.v}/${t}</span></div>${barra(g.v,g.c,g.p)}</div>`}).join('')}</div></div>`).join(''):`<div style="${card};text-align:center;color:#64748b">Todavía ningún docente ha registrado temas. Pídeles entrar a «Cobertura curricular» en su menú.</div>`}</div>`;
}
function crImp(){
  const fp=Z.crp,rows=Z.cr.filter(x=>fp==='0'||String(x.periodo)===fp),doc={};
  rows.forEach(x=>{const d=doc[x.docente_id]=doc[x.docente_id]||{n:x.docente_nombre||'Docente',g:{}};const k=gl(x.grado)+' · '+x.asignatura;const g=d.g[k]=d.g[k]||{v:0,c:0,p:0};g[x.estado==='visto'?'v':x.estado==='en_curso'?'c':'p']++});
  let h='<table><tr><th>Docente</th><th>Grado y asignatura</th><th>Visto</th><th>En curso</th><th>Pendiente</th><th>%</th></tr>';
  Object.values(doc).forEach(d=>Object.keys(d.g).sort().forEach(k=>{const g=d.g[k],t=g.v+g.c+g.p;h+=`<tr><td>${e(d.n)}</td><td>${e(k)}</td><td>${g.v}</td><td>${g.c}</td><td>${g.p}</td><td>${Math.round(g.v/t*100)}%</td></tr>`}));
  printWin('Cobertura curricular'+(fp==='0'?'':' — Periodo '+fp),h+'</table>');
}
/* ================= vista ================= */
function view(t){
  t=t||Z.tab;Z.tab=t;
  return t==='libro'?vLibro():t==='familias'?vFam():t==='cobdoc'?vCobDoc():t==='cobrec'?vCobRec():vBiblio();
}
return{load,view,traePlan,pickPlan,
 sf(k,v,r){Z.bf[k]=v;r?R():(clearTimeout(Z._t),Z._t=setTimeout(R,350))},sp(k,v){Z.bpub[k]=v},pub(){Z.bmostrar=!Z.bmostrar;R()},guardaPub,
 ver(id){const x=Z.bl.find(y=>y.id===id);if(!x)return;printWin(x.titulo,contHtml(x.contenido))},
 async usa(id){const x=Z.bl.find(y=>y.id===id);if(!x)return;copia(contTxt(x.contenido));try{await sb.rpc('biblioteca_usar',{p_id:id});x.descargas=(x.descargas||0)+1}catch(_){}},
 async quita(id){if(!confirm('¿Quitar este recurso de la biblioteca?'))return;const r=await sb.from('biblioteca_recursos').delete().eq('id',id);if(r.error)return toast('⚠️','No pude quitarlo','');Z.bl=Z.bl.filter(x=>x.id!==id);R()},
 sl(k,v,q){Z.lb[k]=v;if(!q)R()},ld(p,v){setPath(Z.lb.d,p,v)},lq(k,i){Z.lb.d[k].splice(i,1);R()},
 la(k){const d=Z.lb.d;d[k].push(k==='secciones'?{titulo:'',contenido:'',ejemplo:''}:k==='glosario'?{termino:'',definicion:''}:'');R()},
 libroIA,libroMan,libroPub,libroImp(){const d=Z.lb.d;if(d)printWin(d.titulo,libroHtml(d))},libroCopia(){if(Z.lb.d)copia(libroTxt(Z.lb.d))},
 sf2(k,v,q){Z.fm[k]=v;if(!q)R()},famIA,famPl,
 famWa(){window.open('https://wa.me/?text='+encodeURIComponent(Z.fm.msg),'_blank')},famCopia(){copia(Z.fm.msg)},famImp(){printWin(Z.fm.asunto||'Circular','<div style="white-space:pre-wrap">'+e(Z.fm.msg)+'</div><p><br>Cordialmente,<br>'+e(M.full_name||'')+'</p>')},
 sn(k,v,q){Z.cn[k]=v;if(!q)R()},agrega,est:estado,cq,cfp(p){Z.cfp=p;R()},crp(p){Z.crp=p;R()},crImp,
 _z:()=>Z};
})();
