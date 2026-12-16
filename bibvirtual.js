/* AULA360 — Biblioteca virtual: catálogo, lectura, préstamos, estantería, reseñas y administración (todos los roles) */
window.BV=(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fF=d=>d?new Date(d).toLocaleDateString('es-CO',{day:'2-digit',month:'short',year:'numeric'}):'';
const inp='style="border:1px solid #d3dbe7;border-radius:10px;padding:8px 10px;width:100%;font-size:13px;background:#fff;font-family:inherit"';
const bt=(c,x='')=>`style="background:${c};color:#fff;padding:7px 12px;border-radius:10px;font-weight:800;font-size:12.5px;${x}"`;
const MAXMB=50;
const errSub=m=>/exceed|too large|payload|size/i.test(m||'')?`Supera el tamaño que permite la plataforma (${MAXMB} MB). Comprime el PDF o súbelo como enlace.`:m;
const gl=g=>g==0?'Transición':g+'°';
let Z={auto:(()=>{try{return localStorage.getItem('bv_auto')!=='0'}catch(_){return true}})(),lt:null,mat:null,tab:'cat',L:[],ok:false,q:'',cat:'',gr:'',idi:'',tipo:'',ord:'az',sel:null,est:{},pres:[],gest:[],res:[],gestor:false,adm:false,col:null,f:null,csv:'',busy:false,fgest:'todos'};
async function load(){
  const [c,s,p,g,gs,ad,co]=await Promise.all([sb.rpc('bv_catalogo'),sb.from('bv_estante').select('*'),sb.from('bv_prestamos').select('*').order('solicitado_at',{ascending:false}),sb.rpc('bv_gestor'),sb.rpc('bv_gestion'),sb.rpc('bv_admin'),sb.rpc('bv_col')]);
  Z.L=c.data||[];Z.est={};(s.data||[]).forEach(x=>Z.est[x.libro_id]=x.estado);
  Z.pres=(p.data||[]).filter(x=>x.user_id===(M&&M.id));Z.gestor=!!g.data;Z.adm=!!ad.data;Z.col=co.data;Z.gest=Z.gestor?(gs.data||[]):[];
  Z.ok=true;
}
const hue=t=>{let h=0;for(const c of String(t))h=(h*31+c.charCodeAt(0))%360;return h};
function portada(l,w=92){const h=hue(l.titulo),ini=l.titulo.replace(/^(el|la|los|las|the|a)\s+/i,'').slice(0,1).toUpperCase();
  return`<div style="width:${w}px;height:${Math.round(w*1.45)}px;border-radius:6px 10px 10px 6px;background:linear-gradient(135deg,hsl(${h},55%,38%),hsl(${(h+40)%360},60%,28%));color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:8px;box-shadow:3px 3px 8px #0003,inset 4px 0 0 #fff3;flex:none"><div style="font-size:${Math.round(w/8)}px;font-weight:700;line-height:1.15;overflow:hidden;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical">${e(l.titulo)}</div><div style="font-size:${Math.round(w/2.6)}px;font-weight:800;opacity:.35;text-align:right;line-height:1">${e(ini)}</div></div>`}
function disp(l){return Math.max(0,(l.ejemplares||0)-(l.prestados||0))}
function insignias(l){
  const b=[];
  if(l.tipo==='enlace')b.push(['🔗 Enlace abierto','#0f766e']);
  else{if(l.tipo!=='fisico')b.push(['📖 Digital','#1e63e9']);if(l.tipo==='fisico'||l.tipo==='ambos')b.push([disp(l)>0?`📕 ${disp(l)} disponible${disp(l)===1?'':'s'}`:'📕 Sin ejemplares','#'+(disp(l)>0?'16a34a':'b45309')])}
  return b.map(([t,c])=>`<span style="background:${c}1a;color:${c};border:1px solid ${c}55;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:800;white-space:nowrap">${t}</span>`).join(' ');
}
const estrellas=n=>n?`<span style="color:#f59e0b">★</span> ${String(n).replace('.',',')}`:'';
function tarjeta(l){
  return`<button onclick="BV.abrir('${l.id}')" style="text-align:left;display:flex;gap:10px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:10px;width:100%">${portada(l,64)}<div style="min-width:0"><div style="font-weight:800;font-size:13.5px;line-height:1.25">${e(l.titulo)}</div><div style="font-size:12px;color:#64748b;margin:2px 0 5px">${e(l.autor||'')}${l.anio?' · '+l.anio:''}</div><div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center">${insignias(l)} ${l.n_resenas?`<span style="font-size:11.5px">${estrellas(l.estrellas)}</span>`:''}</div>${Z.est[l.id]?`<div style="font-size:11px;color:#7c3aed;margin-top:4px">${{quiero:'🔖 Quiero leerlo',leyendo:'📖 Leyendo',leido:'✅ Leído'}[Z.est[l.id]]}</div>`:''}</div></button>`;
}
function filtrar(){
  const q=Z.q.trim().toLowerCase(),g=Z.gr;
  let r=Z.L.filter(l=>(!q||[l.titulo,l.autor,l.tema,l.categoria,l.isbn,l.editorial].join(' ').toLowerCase().includes(q))&&(!Z.cat||l.categoria===Z.cat)&&(!Z.idi||l.idioma===Z.idi)&&(!Z.tipo||(Z.tipo==='digital'?['digital','ambos'].includes(l.tipo):Z.tipo==='fisico'?['fisico','ambos'].includes(l.tipo):l.tipo===Z.tipo))&&(g===''||(l.grados||[]).includes(+g)));
  if(Z.ord==='az')r.sort((a,b)=>a.titulo.localeCompare(b.titulo,'es'));
  else if(Z.ord==='nuevo')r.sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  else if(Z.ord==='leidos')r.sort((a,b)=>(b.lecturas||0)-(a.lecturas||0));
  else if(Z.ord==='estrellas')r.sort((a,b)=>(b.estrellas||0)-(a.estrellas||0));
  return r;
}
function tabs(){
  const t=[['cat','🔎 Catálogo'],['mat','🗂 Por materias'],['est','🔖 Mi estantería'],['pre','🔁 Mis préstamos'+(Z.pres.filter(x=>['solicitado','prestado'].includes(x.estado)).length?' ('+Z.pres.filter(x=>['solicitado','prestado'].includes(x.estado)).length+')':'')]];
  if(Z.gestor)t.push(['ges','📋 Préstamos del colegio'+(Z.gest.filter(x=>x.estado==='solicitado').length?' ('+Z.gest.filter(x=>x.estado==='solicitado').length+')':'')],['adm','🛠 Administrar']);
  return`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:12px 0">${t.map(([k,l])=>`<button onclick="BV.tab('${k}')" class="px-3 py-1.5 rounded-lg text-sm shadow-sm ${Z.tab===k&&!Z.sel&&!Z.f?'on':'bg-white'}">${l}</button>`).join('')}</div>`;
}
function view(){
  const dig=Z.L.filter(l=>l.tipo!=='fisico'&&l.tipo!=='enlace').length,fis=Z.L.filter(l=>l.tipo==='fisico'||l.tipo==='ambos').length;
  let h=`<div style="max-width:980px;margin:0 auto"><div class="aic-card" style="padding:16px 18px;background:linear-gradient(135deg,#1e3a8a,#4f46e5);color:#fff"><h2 style="font-weight:800;font-size:21px">🏛️ Biblioteca virtual AULA360</h2><p style="font-size:13px;opacity:.9">Busca, lee, pide prestado y recomienda libros. ${Z.ok?`<b>${Z.L.length}</b> títulos · <b>${dig}</b> para leer en línea · <b>${fis}</b> con ejemplares físicos.`:''}</p></div>${tabs()}`;
  if(!Z.ok)return h+'<p>⏳ Cargando…</p></div>';
  if(Z.lt)return h+vLote()+'</div>';
  if(Z.f)return h+vForm()+'</div>';
  if(Z.sel)return h+vFicha()+'</div>';
  h+=({cat:vCat,mat:vMat,est:vEst,pre:vPre,ges:vGes,adm:vAdm}[Z.tab]||vCat)();
  return h+'</div>';
}
function vCat(){
  const r=filtrar(),cats=[...new Set(Z.L.map(l=>l.categoria))].sort(),sin=!Z.q&&!Z.cat&&!Z.gr&&!Z.idi&&!Z.tipo;
  const opt=(a,v)=>a.map(([k,l])=>`<option value="${e(k)}" ${String(v)===String(k)?'selected':''}>${e(l)}</option>`).join('');
  let h=`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:12px">
   <input id="bv-q" value="${e(Z.q)}" placeholder="🔎 Título, autor o tema…" oninput="BV.f('q',this.value)" style="grid-column:1/-1;border:1px solid #cbd5e1;border-radius:12px;padding:10px 12px;font-size:14px">
   <select onchange="BV.f('cat',this.value)" ${inp}><option value="">Todas las categorías</option>${opt(cats.map(c=>[c,c]),Z.cat)}</select>
   <select onchange="BV.f('gr',this.value)" ${inp}><option value="">Todos los grados</option>${opt([0,1,2,3,4,5,6,7,8,9,10,11].map(g=>[g,gl(g)]),Z.gr)}</select>
   <select onchange="BV.f('idi',this.value)" ${inp}><option value="">Todos los idiomas</option>${opt([['es','Español'],['en','Inglés']],Z.idi)}</select>
   <select onchange="BV.f('tipo',this.value)" ${inp}><option value="">Todos los formatos</option>${opt([['digital','📖 Digital'],['fisico','📕 Físico'],['enlace','🔗 Enlaces']],Z.tipo)}</select>
   <select onchange="BV.f('ord',this.value)" ${inp}>${opt([['az','Orden A–Z'],['nuevo','Más nuevos'],['leidos','Más leídos'],['estrellas','Mejor calificados']],Z.ord)}</select></div>`;
  if(sin){
    const fila=(t,a)=>a.length?`<div style="font-weight:800;margin:14px 0 6px">${t}</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px">${a.map(tarjeta).join('')}</div>`:'';
    const g=M&&M.grade!=null?+M.grade:null;
    h+=fila('🔥 Los más leídos',[...Z.L].filter(l=>l.lecturas>0).sort((a,b)=>b.lecturas-a.lecturas).slice(0,4));
    h+=fila('🆕 Recién agregados',[...Z.L].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).slice(0,4));
    if(g!=null)h+=fila('🎓 Para tu grado ('+gl(g)+')',Z.L.filter(l=>(l.grados||[]).includes(g)&&l.tipo!=='enlace').slice(0,4));
    h+=`<div style="font-weight:800;margin:16px 0 6px">📚 Todo el catálogo <small style="color:#64748b">(${r.length})</small></div>`;
  }else h+=`<div style="font-size:13px;color:#64748b;margin-bottom:8px">${r.length} resultado(s) <button onclick="BV.limpiar()" style="color:#4f46e5;text-decoration:underline;margin-left:6px">Quitar filtros</button></div>`;
  return h+(r.length?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px">${r.map(tarjeta).join('')}</div>`:'<p style="color:#64748b">No encontramos libros con esa búsqueda. Prueba con otra palabra.</p>');
}
/* ---------- catálogos por materias ---------- */
const MATERIAS={'Matemáticas':{icono:'➗',areas:['Aritmética','Geometría euclidiana','Geometría vectorial','Geometría analítica','Álgebra','Cálculo diferencial','Cálculo integral','Análisis matemático','Probabilidad','Teoría de números','Álgebra lineal','Ecuaciones diferenciales','Métodos numéricos','Cálculo vectorial o de varias variables','Grafos','Teoría de cuerdas'],niveles:[['Matemáticas para bachillerato','De sexto a once'],['Matemáticas para preescolar','Transición'],['Matemáticas para primaria','De primero a quinto']]}};
function seccionMat(nombre,sub,arr){
  return`<div style="margin:14px 0 6px"><b style="font-size:15px">${e(nombre)}</b> ${sub?`<small style="color:#64748b">${e(sub)}</small> `:''}<small style="color:#64748b">(${arr.length})</small></div>${arr.length?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px">${arr.map(tarjeta).join('')}</div>`:`<div style="font-size:12.5px;color:#94a3b8;border:1px dashed #cbd5e1;border-radius:10px;padding:10px">Aún no hay libros en esta sección.${Z.gestor?' Agrégalos en 🛠 Administrar.':''}</div>`}`;
}
function vMat(){
  const mats=[...new Set([...Object.keys(MATERIAS),...Z.L.map(l=>l.materia).filter(Boolean)])];
  if(!Z.mat){
    return`<p style="font-size:13px;color:#64748b;margin-bottom:10px">Elige una materia para ver su catálogo organizado por temas.</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px">${mats.map(m=>`<button onclick="BV.materia('${e(m)}')" class="aic-card" style="padding:16px;text-align:left"><div style="font-size:28px">${(MATERIAS[m]||{}).icono||'📘'}</div><b style="font-size:15px">${e(m)}</b><div style="font-size:12px;color:#64748b">${Z.L.filter(l=>l.materia===m).length} títulos</div></button>`).join('')}</div>`;
  }
  const cfg=MATERIAS[Z.mat]||{areas:[],niveles:[]},mine=Z.L.filter(l=>l.materia===Z.mat);
  const ya=new Set([...cfg.areas,...cfg.niveles.map(n=>n[0])]);
  const otras=[...new Set(mine.map(l=>l.area).filter(a=>a&&!ya.has(a)))];
  return`<button onclick="BV.materia(null)" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white">◀ Todas las materias</button>
  <h3 style="font-weight:800;font-size:19px;margin:12px 0 2px">${(cfg.icono||'📘')} ${e(Z.mat)}</h3><p style="font-size:12.5px;color:#64748b">${mine.length} títulos en ${cfg.areas.length+cfg.niveles.length+otras.length} secciones.</p>
  <div style="font-weight:800;margin:14px 0 0;font-size:12px;color:#4f46e5;letter-spacing:.04em">POR TEMA</div>
  ${cfg.areas.map(a=>seccionMat(a,'',mine.filter(l=>l.area===a))).join('')}
  ${otras.map(a=>seccionMat(a,'',mine.filter(l=>l.area===a))).join('')}
  <div style="font-weight:800;margin:22px 0 0;font-size:12px;color:#4f46e5;letter-spacing:.04em">POR NIVEL ESCOLAR</div>
  ${cfg.niveles.map(([n,sub])=>seccionMat(n,sub,mine.filter(l=>l.area===n))).join('')}`;
}

function enlaces(l){
  const q=encodeURIComponent((l.titulo+' '+(l.autor||'')).trim()),w=l.idioma==='en'?'en':'es';
  return[['Wikisource',`https://${w}.wikisource.org/w/index.php?search=${q}`],['Proyecto Gutenberg',`https://www.gutenberg.org/ebooks/search/?query=${q}`],['Biblioteca Cervantes',`https://www.cervantesvirtual.com/buscador/?q=${q}`],['Internet Archive',`https://archive.org/search?query=${q}`]];
}
function vFicha(){
  const l=Z.L.find(x=>x.id===Z.sel);if(!l)return'';
  const mis=Z.pres.find(p=>p.libro_id===l.id&&['solicitado','prestado'].includes(p.estado)),fis=l.tipo==='fisico'||l.tipo==='ambos';
  const prom=l.n_resenas?`${estrellas(l.estrellas)} (${l.n_resenas})`:'Sin reseñas todavía';
  return`<button onclick="BV.cerrar()" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white" style="margin-bottom:10px">◀ Volver</button>
  <div class="aic-card" style="padding:16px"><div style="display:flex;gap:16px;flex-wrap:wrap">${portada(l,130)}<div style="flex:1;min-width:240px"><h3 style="font-weight:800;font-size:20px">${e(l.titulo)}</h3><div style="color:#475569;margin:2px 0 8px">${e(l.autor||'Autor desconocido')}${l.anio?' · '+l.anio:''}${l.editorial?' · '+e(l.editorial):''}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">${insignias(l)}<span style="font-size:12px">${prom}</span></div>
   <p style="font-size:13.5px;line-height:1.55;margin-bottom:8px">${e(l.descripcion||'Sin descripción.')}</p>
   <div style="font-size:12.5px;color:#475569;line-height:1.7"><b>Categoría:</b> ${e(l.categoria)}${l.tema?' · '+e(l.tema):''}<br><b>Idioma:</b> ${l.idioma==='en'?'Inglés':'Español'}${(l.grados||[]).length&&(l.grados||[]).length<12?`<br><b>Grados sugeridos:</b> ${l.grados.map(gl).join(', ')}`:''}${l.isbn?`<br><b>ISBN:</b> ${e(l.isbn)}`:''}${fis&&l.ubicacion?`<br><b>Ubicación en la biblioteca:</b> ${e(l.ubicacion)}`:''}${fis?`<br><b>Ejemplares:</b> ${l.ejemplares} (${disp(l)} disponible${disp(l)===1?'':'s'})${l.en_cola?` · ${l.en_cola} en espera`:''}`:''}</div></div></div>
  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">
   ${l.archivo_path?`<button onclick="BV.leer('${l.id}')" ${bt('#1e63e9')}>📖 Leer en línea</button>`:''}
   ${l.url_lectura?`<a href="${e(l.url_lectura)}" target="_blank" rel="noopener" onclick="BV.contar('${l.id}')" ${bt('#1e63e9','text-decoration:none;display:inline-block')}>${l.tipo==='enlace'?'🔗 Abrir sitio':'📖 Leer en línea'}</a>`:''}
   ${fis?(mis?(mis.estado==='solicitado'?`<button onclick="BV.cancelar('${mis.id}')" ${bt('#475569')}>Cancelar mi solicitud</button>`:`<span style="font-size:13px;color:#15803d;font-weight:800;align-self:center">Lo tienes prestado hasta ${fF(mis.vence_at)}</span>`):l.ejemplares>0?`<button onclick="BV.pedir('${l.id}')" ${bt('#16a34a')}>${disp(l)>0?'📕 Pedir prestado':'📕 Reservar (hay lista de espera)'}</button>`:''):''}
   ${['quiero','leyendo','leido'].map(k=>`<button onclick="BV.estado('${l.id}','${k}')" style="padding:7px 12px;border-radius:10px;font-weight:800;font-size:12.5px;border:1.5px solid ${Z.est[l.id]===k?'#7c3aed':'#cbd5e1'};background:${Z.est[l.id]===k?'#f3e8ff':'#fff'}">${{quiero:'🔖 Quiero leerlo',leyendo:'📖 Leyendo',leido:'✅ Leído'}[k]}</button>`).join('')}
   ${Z.est[l.id]?`<button onclick="BV.estado('${l.id}',null)" style="font-size:12px;color:#64748b;text-decoration:underline">Quitar</button>`:''}</div>
   ${!l.archivo_path&&!l.url_lectura&&l.tipo!=='fisico'?`<div style="margin-top:12px;padding:10px 12px;background:#f0f9ff;border-radius:10px;font-size:12.5px"><b>Buscar para leer gratis</b> <small style="color:#64748b">(abre una búsqueda en bibliotecas abiertas; no todas las obras están en todas)</small><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${enlaces(l).map(([n,u])=>`<a href="${e(u)}" target="_blank" rel="noopener" onclick="BV.contar('${l.id}')" style="border:1px solid #bae6fd;background:#fff;border-radius:8px;padding:5px 10px;font-size:12.5px;font-weight:700;text-decoration:none">${n} ↗</a>`).join('')}</div></div>`:''}</div>
  ${vResenas(l)}`;
}
function vResenas(l){
  const mi=Z.res.find(r=>r.user_id===(M&&M.id));
  return`<div class="aic-card" style="padding:16px;margin-top:12px"><b>💬 Reseñas</b>
  <div style="margin:10px 0;padding:10px;background:#f8fafc;border-radius:10px"><div style="font-size:12.5px;font-weight:700;margin-bottom:4px">${mi?'Tu reseña':'Deja tu reseña'}</div>
   <div style="display:flex;gap:4px;margin-bottom:6px">${[1,2,3,4,5].map(n=>`<button onclick="BV.stars(${n})" style="font-size:22px;color:${n<=(Z.f2||(mi&&mi.estrellas)||0)?'#f59e0b':'#cbd5e1'}">★</button>`).join('')}</div>
   <textarea id="bv-rt" rows="2" placeholder="¿Qué te pareció? (opcional)" ${inp}>${e(mi?mi.texto||'':'')}</textarea><button onclick="BV.resenar('${l.id}')" ${bt('#7c3aed','margin-top:6px')}>Publicar reseña</button></div>
  ${Z.res.length?Z.res.map(r=>`<div style="padding:8px 0;border-top:1px solid #f1f5f9"><div style="font-size:12.5px"><b>${e(r.autor_nombre||'Lector')}</b> <span style="color:#f59e0b">${'★'.repeat(r.estrellas)}</span> <small style="color:#64748b">${fF(r.created_at)}</small>${Z.gestor||r.user_id===(M&&M.id)?` <button onclick="BV.borrarRes('${r.id}')" style="font-size:11px;color:#b91c1c;margin-left:6px">borrar</button>`:''}</div>${r.texto?`<div style="font-size:13px;margin-top:2px">${e(r.texto)}</div>`:''}</div>`).join(''):'<p style="font-size:13px;color:#64748b">Aún nadie ha opinado. ¡Sé el primero!</p>'}</div>`;
}
function vEst(){
  const g={quiero:[],leyendo:[],leido:[]};Z.L.forEach(l=>{if(Z.est[l.id])g[Z.est[l.id]].push(l)});
  const t={quiero:'🔖 Quiero leer',leyendo:'📖 Leyendo ahora',leido:'✅ Ya leídos'};
  if(!Object.values(g).some(a=>a.length))return'<p style="color:#64748b">Tu estantería está vacía. Abre un libro y márcalo como <b>Quiero leerlo</b>, <b>Leyendo</b> o <b>Leído</b>.</p>';
  return Object.keys(g).map(k=>g[k].length?`<div style="font-weight:800;margin:14px 0 6px">${t[k]} <small style="color:#64748b">(${g[k].length})</small></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px">${g[k].map(tarjeta).join('')}</div>`:'').join('');
}
function vPre(){
  const nom=id=>(Z.L.find(l=>l.id===id)||{}).titulo||'Libro';
  if(!Z.pres.length)return'<p style="color:#64748b">No tienes préstamos. En el catálogo busca un libro 📕 físico y pulsa <b>Pedir prestado</b>. El bibliotecario te lo entrega.</p>';
  const E={solicitado:['⏳ Solicitado','#b45309'],prestado:['📕 Prestado','#16a34a'],devuelto:['↩️ Devuelto','#64748b'],cancelado:['✖ Cancelado','#64748b']};
  return`<div class="aic-table-wrap"><table style="min-width:560px"><thead><tr><th>LIBRO</th><th>ESTADO</th><th>FECHAS</th><th></th></tr></thead><tbody>${Z.pres.map(p=>{const v=p.estado==='prestado'&&new Date(p.vence_at)<new Date();return`<tr><td><button onclick="BV.abrir('${p.libro_id}')" style="font-weight:700;text-align:left">${e(nom(p.libro_id))}</button></td><td><span style="color:${v?'#dc2626':E[p.estado][1]};font-weight:800">${v?'⚠️ Vencido':E[p.estado][0]}</span></td><td style="font-size:12px">${p.estado==='prestado'?'Vence '+fF(p.vence_at)+(p.renovaciones?` · renovado ${p.renovaciones}x`:''):p.estado==='devuelto'?'Devuelto '+fF(p.devuelto_at):'Pedido '+fF(p.solicitado_at)}</td><td>${p.estado==='solicitado'?`<button onclick="BV.cancelar('${p.id}')" ${bt('#475569')}>Cancelar</button>`:p.estado==='prestado'&&!v?`<button onclick="BV.renovar('${p.id}')" ${bt('#1e63e9')}>Renovar +7 días</button>`:''}</td></tr>`}).join('')}</tbody></table></div><p style="font-size:12px;color:#64748b;margin-top:6px">Puedes tener hasta 3 libros entre solicitados y prestados. Cada préstamo dura 7 días y se puede renovar 2 veces si nadie más lo espera.</p>`;
}
function vGes(){
  const L=Z.gest.filter(x=>Z.fgest==='todos'||x.estado===Z.fgest),venc=Z.gest.filter(x=>x.estado==='prestado'&&new Date(x.vence_at)<new Date()).length;
  const f=(k,l)=>`<button onclick="BV.fg('${k}')" class="px-3 py-1.5 rounded-lg text-sm shadow-sm ${Z.fgest===k?'on':'bg-white'}">${l}</button>`;
  return`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${f('todos','Todos')}${f('solicitado','⏳ Solicitudes')}${f('prestado','📕 Prestados'+(venc?' ('+venc+' vencidos)':''))}${f('devuelto','↩️ Devueltos')}</div>
  ${L.length?`<div class="aic-table-wrap"><table style="min-width:680px"><thead><tr><th>LIBRO</th><th>ESTUDIANTE</th><th>ESTADO</th><th>FECHAS</th><th></th></tr></thead><tbody>${L.map(p=>{const v=p.estado==='prestado'&&new Date(p.vence_at)<new Date();return`<tr><td>${e(p.titulo)}</td><td>${e(p.nombre||'')}<br><small style="color:#64748b">${e(p.curso||'')}</small></td><td style="font-weight:800;color:${v?'#dc2626':'#334155'}">${v?'⚠️ Vencido':{solicitado:'⏳ Solicitado',prestado:'📕 Prestado',devuelto:'↩️ Devuelto'}[p.estado]}</td><td style="font-size:12px">${p.estado==='prestado'?'Vence '+fF(p.vence_at):p.estado==='devuelto'?fF(p.devuelto_at):'Pedido '+fF(p.solicitado_at)}</td><td style="white-space:nowrap">${p.estado==='solicitado'?`<button onclick="BV.prestar('${p.id}')" ${bt('#16a34a')}>Entregar</button>`:p.estado==='prestado'?`<button onclick="BV.devolver('${p.id}')" ${bt('#1e63e9')}>Recibir devolución</button>`:''}</td></tr>`}).join('')}</tbody></table></div>`:'<p style="color:#64748b">No hay movimientos.</p>'}`;
}
function vAdm(){
  const mios=Z.L.filter(l=>Z.adm||l.colegio_id!=null);
  const top=[...Z.L].sort((a,b)=>(b.lecturas||0)-(a.lecturas||0)).slice(0,5).filter(l=>l.lecturas>0);
  return`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><button onclick="BV.nuevo()" ${bt('#16a34a')}>➕ Agregar libro</button><button onclick="BV.ltNuevo()" ${bt('#7c3aed')}>📚 Subir varios libros (lote de PDF)</button><button onclick="BV.repetidos(false)" ${bt('#b45309')}>🧹 Eliminar libros repetidos</button></div>
  <label style="display:flex;gap:6px;align-items:center;font-size:12.5px;margin-bottom:12px"><input type="checkbox" ${Z.auto?'checked':''} onchange="BV.setAuto(this.checked)"> Eliminar repetidos automáticamente después de subir un lote o importar un inventario</label>
  <div class="aic-card" style="padding:12px;margin-bottom:12px"><b style="font-size:13px">📥 Importar inventario (tu biblioteca física)</b><p style="font-size:12px;color:#64748b;margin:4px 0">Pega una línea por libro, separada por punto y coma: <code>título;autor;categoría;ejemplares;ubicación;isbn</code>. Puedes copiarlas desde Excel.</p><textarea id="bv-csv" rows="4" placeholder="Cien años de soledad;Gabriel García Márquez;Literatura colombiana;3;Estante A2;9780307474728" ${inp}>${e(Z.csv)}</textarea><button onclick="BV.importar()" ${bt('#1e63e9','margin-top:6px')}>Importar</button></div>
  ${top.length?`<div style="font-size:13px;margin-bottom:10px"><b>📊 Más leídos:</b> ${top.map(l=>e(l.titulo)+' ('+l.lecturas+')').join(' · ')}</div>`:''}
  <div class="aic-table-wrap"><table style="min-width:640px"><thead><tr><th>LIBRO</th><th>TIPO</th><th>EJEMPLARES</th><th>ORIGEN</th><th></th></tr></thead><tbody>${mios.map(l=>`<tr><td><b>${e(l.titulo)}</b><br><small style="color:#64748b">${e(l.autor||'')}</small></td><td>${l.tipo}</td><td>${l.tipo==='fisico'||l.tipo==='ambos'?l.ejemplares+' ('+l.prestados+' prestados)':'—'}</td><td>${l.colegio_id==null?'Plataforma':'Mi colegio'}</td><td style="white-space:nowrap"><button onclick="BV.editar('${l.id}')" ${bt('#475569')}>Editar</button> <button onclick="BV.borrar('${l.id}')" ${bt('#b91c1c')}>Borrar</button></td></tr>`).join('')}</tbody></table></div>`;
}
function vForm(){
  const f=Z.f;
  const c=(k,l,t='text',x='')=>`<div><label style="font-size:12px;font-weight:700">${l}</label><input type="${t}" value="${e(f[k]==null?'':f[k])}" oninput="BV.ff('${k}',this.value)" ${inp} ${x}></div>`;
  return`<div class="aic-card" style="padding:16px"><h3 style="font-weight:800;margin-bottom:10px">${f.id?'✏️ Editar libro':'➕ Agregar libro'}</h3>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">${c('titulo','Título *')}${c('autor','Autor')}${c('editorial','Editorial')}${c('anio','Año','number')}${c('isbn','ISBN')}${c('categoria','Categoría *')}${c('tema','Tema')}<div><label style="font-size:12px;font-weight:700">Materia (catálogo por materias)</label><select onchange="BV.ff('materia',this.value);BV.ff('area','');BV.pintar()" ${inp}><option value="">— Ninguna —</option>${Object.keys(MATERIAS).map(m=>`<option ${f.materia===m?'selected':''}>${e(m)}</option>`).join('')}</select></div>${f.materia&&MATERIAS[f.materia]?`<div><label style="font-size:12px;font-weight:700">Sección de ${e(f.materia)}</label><select onchange="BV.ff('area',this.value)" ${inp}><option value="">— Elige —</option>${[...MATERIAS[f.materia].areas,...MATERIAS[f.materia].niveles.map(n=>n[0])].map(a=>`<option ${f.area===a?'selected':''}>${e(a)}</option>`).join('')}</select></div>`:''}
  <div><label style="font-size:12px;font-weight:700">Idioma</label><select onchange="BV.ff('idioma',this.value)" ${inp}><option value="es" ${f.idioma==='es'?'selected':''}>Español</option><option value="en" ${f.idioma==='en'?'selected':''}>Inglés</option></select></div>
  <div><label style="font-size:12px;font-weight:700">Formato</label><select onchange="BV.ff('tipo',this.value);BV.pintar()" ${inp}>${[['digital','📖 Digital (PDF o enlace)'],['fisico','📕 Físico (para prestar)'],['ambos','📖📕 Digital y físico'],['enlace','🔗 Sitio / enlace']].map(([k,l])=>`<option value="${k}" ${f.tipo===k?'selected':''}>${l}</option>`).join('')}</select></div>
  ${['fisico','ambos'].includes(f.tipo)?c('ejemplares','Número de ejemplares','number')+c('ubicacion','Ubicación (estante)'):''}
  ${f.tipo!=='fisico'?c('url_lectura','Enlace para leer (opcional)','url'):''}</div>
  <label style="font-size:12px;font-weight:700;display:block;margin-top:10px">Grados sugeridos (separados por coma, 0 = transición)</label><input value="${e((f.grados||[]).join(','))}" oninput="BV.fg2(this.value)" placeholder="Ej: 9,10,11" ${inp}>
  <label style="font-size:12px;font-weight:700;display:block;margin-top:10px">Descripción</label><textarea rows="3" oninput="BV.ff('descripcion',this.value)" ${inp}>${e(f.descripcion||'')}</textarea>
  ${f.tipo!=='fisico'&&f.tipo!=='enlace'?`<label style="font-size:12px;font-weight:700;display:block;margin-top:10px">Archivo PDF, máximo ${MAXMB} MB (solo si tienes permiso para compartirlo)</label><input type="file" accept="application/pdf" onchange="BV.pdf(this.files[0])" ${inp}>${f.archivo_path?`<small style="color:#15803d">✅ Archivo cargado</small>`:''}`:''}
  <p style="font-size:11.5px;color:#64748b;margin-top:8px">⚖️ Sube solo obras de dominio público, con licencia abierta o con autorización. Cada colegio es responsable de los archivos que carga.</p>
  <div style="display:flex;gap:8px;margin-top:10px"><button onclick="BV.guardar()" ${bt('#16a34a')} ${Z.busy?'disabled':''}>${Z.busy?'Guardando…':'💾 Guardar'}</button><button onclick="BV.cancelarF()" ${bt('#475569')}>Cancelar</button></div></div>`;
}
const R=()=>render();
const ok=(r,m)=>{if(r&&r.error){toast('⚠️','No se pudo',r.error.message);return false}if(m)toast('✅',m,'');return true};
async function recargar(){await load();R()}
async function abrir(id){Z.sel=id;Z.res=[];Z.f2=0;R();window.scrollTo({top:0});
  const r=await sb.from('bv_resenas').select('*').eq('libro_id',id).order('created_at',{ascending:false});Z.res=r.data||[];const mi=Z.res.find(x=>x.user_id===(M&&M.id));Z.f2=mi?mi.estrellas:0;R()}
function contar(id){sb.rpc('bv_abrir',{p_libro:id}).then(()=>{})}
async function leer(id){const l=Z.L.find(x=>x.id===id);if(!l)return;const r=await sb.storage.from('biblioteca').createSignedUrl(l.archivo_path,3600);
  if(r.error||!r.data){toast('⚠️','No se pudo abrir el archivo',r.error?r.error.message:'');return}contar(id);window.open(r.data.signedUrl,'_blank','noopener')}
async function estado(id,k){
  const r=k?await sb.from('bv_estante').upsert({libro_id:id,estado:k,user_id:M.id,updated_at:new Date().toISOString()}):await sb.from('bv_estante').delete().eq('libro_id',id);
  if(!ok(r))return;if(k)Z.est[id]=k;else delete Z.est[id];R()}
async function pedir(id){const r=await sb.rpc('bv_solicitar',{p_libro:id});if(!ok(r,'Solicitud enviada. El bibliotecario te avisará cuando puedas recogerlo.'))return;await recargar()}
async function cancelar(id){const r=await sb.rpc('bv_cancelar',{p_prestamo:id});if(!ok(r,'Solicitud cancelada'))return;await recargar()}
async function renovar(id){const r=await sb.rpc('bv_renovar',{p_prestamo:id});if(!ok(r,'Renovado 7 días más'))return;await recargar()}
async function prestar(id){const r=await sb.rpc('bv_prestar',{p_prestamo:id,p_dias:7});if(!ok(r,'Libro entregado (7 días)'))return;await recargar()}
async function devolver(id){const r=await sb.rpc('bv_devolver',{p_prestamo:id});if(!ok(r,'Devolución registrada'))return;await recargar()}
function stars(n){Z.f2=n;R()}
async function resenar(id){
  if(!Z.f2){toast('⚠️','Elige las estrellas','Toca de 1 a 5 estrellas');return}
  const t=(document.getElementById('bv-rt')||{}).value||'';
  const r=await sb.from('bv_resenas').upsert({libro_id:id,user_id:M.id,autor_nombre:M.full_name||'Lector',estrellas:Z.f2,texto:t.trim()||null},{onConflict:'libro_id,user_id'});
  if(!ok(r,'Reseña publicada'))return;await abrir(id);await load();R()}
async function borrarRes(id){const r=await sb.from('bv_resenas').delete().eq('id',id);if(!ok(r))return;Z.res=Z.res.filter(x=>x.id!==id);await load();R()}
/* ---------- subida por lotes: la plataforma lee cada PDF y llena los datos ---------- */
const nrm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
const llave=l=>nrm(l.isbn)?'i:'+nrm(l.isbn):'t:'+nrm(l.titulo)+'|'+nrm(l.autor);
const tit=t=>t.replace(/\.pdf$/i,'').replace(/[_]+/g,' ').replace(/\s*\(\d+\)\s*$/,'').replace(/\s+/g,' ').trim();
function deNombre(n){
  let t=tit(n),a='';const m=t.match(/^(.+?)\s+[-–—]\s+(.+)$/);
  if(m){t=m[1].trim();a=m[2].trim()}
  if(t===t.toLowerCase()||t===t.toUpperCase())t=t.toLowerCase().replace(/(^|\s)(\p{L})/gu,(x,y,z)=>y+z.toUpperCase());
  return{titulo:t,autor:a};
}
function idiomaDe(txt){const w=' '+txt.toLowerCase().replace(/[^a-záéíóúñ ]+/g,' ')+' ';const c=l=>l.reduce((n,x)=>n+(w.split(' '+x+' ').length-1),0);return c(['the','and','of','to','is','that','for'])>c(['el','la','de','que','y','los','en'])?'en':'es'}
async function leerPdf(file){
  const r={};
  try{
    await loadScript(LIB.pdf);pdfjsLib.GlobalWorkerOptions.workerSrc=LIB.pdfw;
    const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;
    r.paginas=pdf.numPages;
    const md=await pdf.getMetadata().catch(()=>null),inf=(md&&md.info)||{};
    if(inf.Title&&inf.Title.trim().length>3&&!/^(microsoft word|untitled|sin t[ií]tulo)/i.test(inf.Title.trim()))r.titulo=inf.Title.trim();
    if(inf.Author&&inf.Author.trim().length>2)r.autor=inf.Author.trim();
    let txt='';for(let i=1;i<=Math.min(4,pdf.numPages);i++){const pg=await pdf.getPage(i),c=await pg.getTextContent();txt+=' '+c.items.map(x=>x.str).join(' ')}
    txt=txt.replace(/\s+/g,' ');
    const isbn=txt.match(/ISBN(?:-1[03])?:?\s*((?:97[89][- ]?)?(?:\d[- ]?){9}[\dXx])/);
    if(isbn)r.isbn=isbn[1].replace(/\s+/g,'');
    const an=txt.match(/(?:©|copyright|\(c\)|edici[oó]n|edition)\D{0,25}((?:1[5-9]|20)\d\d)/i);
    if(an)r.anio=+an[1];
    if(txt.length>200)r.idioma=idiomaDe(txt);
  }catch(_){r.sinLectura=true}
  return r;
}
function ltNuevo(){Z.lt={mat:'',area:'',grados:'',idioma:'',cat:'',files:[],busy:false,prog:'',leyendo:false};R()}
async function ltArchivos(list){
  const L=Z.lt,ex=new Set(Z.L.map(l=>(l.titulo||'').toLowerCase()));
  const fs=[...list].filter(f=>/\.pdf$/i.test(f.name)).slice(0,40-L.files.length);
  if(!fs.length){toast('⚠️','Solo PDF','Elige archivos con extensión .pdf');return}
  L.leyendo=true;R();
  for(const f of fs){
    if(f.size>MAXMB*1024*1024){L.files.push({file:f,titulo:tit(f.name),autor:'',error:`Pesa ${Math.round(f.size/1048576)} MB y el máximo es ${MAXMB} MB. Comprímelo (por ejemplo en ilovepdf.com) o súbelo a Drive y agrégalo como enlace.`});continue}
    const n=deNombre(f.name),m=await leerPdf(f);
    const row={file:f,titulo:n.titulo||m.titulo||tit(f.name),autor:n.autor||m.autor||'',anio:m.anio||'',isbn:m.isbn||'',paginas:m.paginas||null,idioma:m.idioma||'',sinLectura:!!m.sinLectura};
    if(m.titulo&&m.titulo.length<120&&m.titulo.toLowerCase()!==row.titulo.toLowerCase())row.tituloPdf=m.titulo;
    row.dup=ex.has(row.titulo.toLowerCase());
    L.files.push(row);R();
  }
  L.leyendo=false;R();
}
function vLote(){
  const L=Z.lt,areas=L.mat&&MATERIAS[L.mat]?[...MATERIAS[L.mat].areas,...MATERIAS[L.mat].niveles.map(n=>n[0])]:[];
  const ok=L.files.filter(x=>!x.error&&!x.omit);
  return`<button onclick="BV.ltCerrar()" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white" style="margin-bottom:10px">◀ Volver</button>
  <div class="aic-card" style="padding:16px"><h3 style="font-weight:800;margin-bottom:4px">📚 Subir varios libros de una vez</h3>
  <p style="font-size:12.5px;color:#64748b;margin-bottom:10px">1) Elige la materia y la sección: se aplica a todos. 2) Elige los PDF (hasta 40, de máximo ${MAXMB} MB cada uno). 3) La plataforma lee cada PDF y llena título, autor, páginas, ISBN, año e idioma. Tú revisas y pulsas <b>Subir</b>.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
   <div><label style="font-size:12px;font-weight:700">Materia *</label><select onchange="BV.ltF('mat',this.value);BV.ltF('area','')" ${inp}><option value="">— Elige —</option>${Object.keys(MATERIAS).map(m=>`<option ${L.mat===m?'selected':''}>${e(m)}</option>`).join('')}</select></div>
   <div><label style="font-size:12px;font-weight:700">Sección *</label><select onchange="BV.ltF('area',this.value,1)" ${inp}><option value="">— Elige —</option>${areas.map(a=>`<option ${L.area===a?'selected':''}>${e(a)}</option>`).join('')}</select></div>
   <div><label style="font-size:12px;font-weight:700">Grados (ej: 9,10,11)</label><input value="${e(L.grados)}" oninput="BV.ltF('grados',this.value,1)" placeholder="Opcional" ${inp}></div>
   <div><label style="font-size:12px;font-weight:700">Idioma de todos</label><select onchange="BV.ltF('idioma',this.value)" ${inp}><option value="">Detectar de cada PDF</option><option value="es" ${L.idioma==='es'?'selected':''}>Español</option><option value="en" ${L.idioma==='en'?'selected':''}>Inglés</option></select></div></div>
  <label style="font-size:12px;font-weight:700;display:block;margin-top:12px">Archivos PDF</label><input type="file" accept="application/pdf" multiple onchange="BV.ltArchivos(this.files);this.value=''" ${inp} ${L.busy||L.leyendo?'disabled':''}>
  ${L.leyendo?'<p style="font-size:13px;color:#4f46e5;margin-top:8px">⏳ Leyendo los PDF…</p>':''}
  ${L.files.length?`<div class="aic-table-wrap" style="margin-top:12px"><table style="min-width:760px"><thead><tr><th>TÍTULO</th><th>AUTOR</th><th>AÑO</th><th>ISBN</th><th>PÁG.</th><th></th></tr></thead><tbody>${L.files.map((x,i)=>x.omit?'':`<tr><td><input value="${e(x.titulo)}" oninput="BV.ltRow(${i},'titulo',this.value)" ${inp}>${x.dup?'<small style="color:#b45309">⚠️ Ya hay un libro con este título</small>':''}${x.tituloPdf?`<small style="color:#64748b;display:block">El PDF dice: ${e(x.tituloPdf)} <button onclick="BV.ltUsar(${i})" style="color:#4f46e5;text-decoration:underline">usar</button></small>`:''}${x.error?`<small style="color:#b91c1c">${e(x.error)}</small>`:''}${x.sinLectura?'<small style="color:#64748b;display:block">No pude leer el contenido; datos tomados del nombre del archivo.</small>':''}</td><td><input value="${e(x.autor)}" oninput="BV.ltRow(${i},'autor',this.value)" ${inp}></td><td><input type="number" value="${e(x.anio)}" oninput="BV.ltRow(${i},'anio',this.value)" style="width:72px;${'border:1px solid #d3dbe7;border-radius:10px;padding:8px 6px;font-size:13px'}"></td><td><input value="${e(x.isbn)}" oninput="BV.ltRow(${i},'isbn',this.value)" style="width:130px;border:1px solid #d3dbe7;border-radius:10px;padding:8px 6px;font-size:13px"></td><td style="font-size:12px">${x.paginas||'—'}</td><td><button onclick="BV.ltQuitar(${i})" style="color:#b91c1c;font-size:12px">quitar</button></td></tr>`).join('')}</tbody></table></div>
   <p style="font-size:11.5px;color:#64748b;margin-top:6px">Revisa los datos que la plataforma completó: los PDF no siempre traen título y autor correctos.</p>`:''}
  <label style="display:flex;gap:6px;align-items:center;font-size:12.5px;margin-top:10px"><input type="checkbox" ${L.omitir!==false?'checked':''} onchange="BV.ltF('omitir',this.checked,1)"> Omitir los libros que ya están en la biblioteca y los repetidos dentro del lote</label>
  <p style="font-size:11.5px;color:#64748b;margin-top:8px">⚖️ Sube solo obras de dominio público, con licencia abierta o con autorización. Cada colegio es responsable de los archivos que carga.</p>
  <div style="display:flex;gap:8px;align-items:center;margin-top:10px"><button onclick="BV.ltSubir()" ${bt('#16a34a')} ${L.busy||L.leyendo||!ok.length?'disabled':''}>${L.busy?'Subiendo…':`⬆ Subir ${ok.length||''} libro${ok.length===1?'':'s'}`}</button>${L.prog?`<span style="font-size:13px">${e(L.prog)}</span>`:''}</div></div>`;
}
async function ltSubir(){
  const L=Z.lt,ok=L.files.filter(x=>!x.error&&!x.omit);
  if(!L.mat||!L.area){toast('⚠️','Falta la sección','Elige la materia y la sección');return}
  if(ok.some(x=>!(x.titulo||'').trim())){toast('⚠️','Hay títulos vacíos','Completa o quita esos libros');return}
  let omitidos=0;
  if(L.omitir!==false){const vistos=new Set(Z.L.map(llave)),keep=[];ok.sort((a,b)=>b.file.size-a.file.size).forEach(x=>{const k=llave(x);if(vistos.has(k)){omitidos++}else{vistos.add(k);keep.push(x)}});ok.length=0;ok.push(...keep);if(!ok.length){toast('ℹ️','Nada que subir',`Los ${omitidos} libro(s) ya estaban en la biblioteca`);return}}
  const gr=L.grados.split(',').map(x=>parseInt(x)).filter(x=>x>=0&&x<=11),rows=[],fallos=[];
  L.busy=true;const col=Z.col!=null?String(Z.col):'global';
  for(let i=0;i<ok.length;i++){
    const x=ok[i];L.prog=`Subiendo ${i+1} de ${ok.length}…`;R();
    const path=`${col}/${Date.now()}-${i}-${x.file.name.replace(/[^\w.\-]+/g,'_')}`;
    const r=await sb.storage.from('biblioteca').upload(path,x.file,{contentType:'application/pdf'});
    if(r.error){fallos.push(x.titulo+': '+errSub(r.error.message));continue}
    rows.push({colegio_id:Z.col,titulo:x.titulo.trim(),autor:x.autor||null,anio:x.anio?+x.anio:null,isbn:x.isbn||null,categoria:L.mat,tema:L.area,materia:L.mat,area:L.area,idioma:L.idioma||x.idioma||'es',grados:gr,tipo:'digital',archivo_path:path,descripcion:`${L.area}${x.paginas?' · '+x.paginas+' páginas':''}.`});
  }
  let ins=null;if(rows.length)ins=await sb.from('bv_libros').insert(rows);
  L.busy=false;L.prog='';
  if(ins&&ins.error){toast('⚠️','No se pudieron guardar los datos',ins.error.message);R();return}
  toast(fallos.length?'⚠️':'✅',`${rows.length} libro(s) subido(s)`,(omitidos?omitidos+' repetido(s) omitido(s). ':'')+(fallos.length?fallos.length+' fallaron':''));
  if(Z.auto&&rows.length)await repetidos(true);
  if(fallos.length){L.files=L.files.filter(x=>fallos.some(f=>f.startsWith(x.titulo)));R();return}
  Z.lt=null;Z.tab='mat';Z.mat=L.mat;await recargar();
}

async function repetidos(auto){
  const pre=await sb.rpc('bv_repetidos',{p_aplicar:false});
  if(pre.error){if(!auto)toast('⚠️','No se pudo revisar',pre.error.message);return}
  const d=pre.data||{};
  if(!d.eliminados){if(!auto)toast('✅','No hay libros repetidos','Tu catálogo está limpio');return}
  if(!auto&&!confirm(`Encontré ${d.eliminados} libro(s) repetido(s) en ${d.grupos} título(s):\n\n${(d.detalle||[]).slice(0,8).map(x=>'• '+x.titulo+' ('+x.copias+' copias)').join('\n')}${d.detalle.length>8?'\n…':''}\n\nSe conserva el que tiene archivo o más uso, y se pasan a él los préstamos, estantes y reseñas. ¿Eliminar los repetidos?`))return;
  const r=await sb.rpc('bv_repetidos',{p_aplicar:true});
  if(r.error){toast('⚠️','No se pudo limpiar',r.error.message);return}
  const paths=(r.data&&r.data.paths)||[];if(paths.length)await sb.storage.from('biblioteca').remove(paths);
  toast('🧹',`${r.data.eliminados} repetido(s) eliminado(s)`,'');await recargar();
}
function setAuto(v){Z.auto=!!v;try{localStorage.setItem('bv_auto',v?'1':'0')}catch(_){}}

function nuevo(){Z.f={titulo:'',autor:'',editorial:'',anio:'',isbn:'',categoria:'General',tema:'',idioma:'es',tipo:'digital',ejemplares:1,ubicacion:'',url_lectura:'',descripcion:'',grados:[],archivo_path:null};R()}
function editar(id){const l=Z.L.find(x=>x.id===id);Z.f={...l,grados:l.grados||[]};R()}
async function pdf(file){
  if(!file)return;if(file.size>MAXMB*1024*1024){toast('⚠️','Archivo muy pesado','Máximo '+MAXMB+' MB');return}
  const col=Z.f.colegio_id==null&&Z.f.id&&Z.adm?'global':(Z.col||'global');
  const path=`${Z.adm&&!Z.col?'global':col}/${Date.now()}-${file.name.replace(/[^\w.\-]+/g,'_')}`;
  const r=await sb.storage.from('biblioteca').upload(path,file,{contentType:'application/pdf'});
  if(r.error){toast('⚠️','No se pudo subir',errSub(r.error.message));return}toast('✅','PDF cargado','');Z.f.archivo_path=path;R()}
async function guardar(){
  const f=Z.f;if(!(f.titulo||'').trim()||!(f.categoria||'').trim()){toast('⚠️','Faltan datos','El título y la categoría son obligatorios');return}
  Z.busy=true;R();
  const row={titulo:f.titulo.trim(),autor:f.autor||null,editorial:f.editorial||null,anio:f.anio?+f.anio:null,isbn:f.isbn||null,categoria:f.categoria.trim(),tema:f.tema||null,idioma:f.idioma||'es',descripcion:f.descripcion||null,grados:f.grados||[],tipo:f.tipo,url_lectura:f.tipo==='fisico'?null:(f.url_lectura||null),archivo_path:f.archivo_path||null,ejemplares:['fisico','ambos'].includes(f.tipo)?Math.max(0,+f.ejemplares||0):0,ubicacion:f.ubicacion||null,materia:f.materia||null,area:f.materia?(f.area||null):null};
  const r=f.id?await sb.from('bv_libros').update(row).eq('id',f.id):await sb.from('bv_libros').insert({...row,colegio_id:Z.col});
  Z.busy=false;if(!ok(r,'Libro guardado')){R();return}Z.f=null;await recargar()}
async function borrar(id){if(!confirm('¿Borrar este libro del catálogo? También se borran sus préstamos y reseñas.'))return;const r=await sb.from('bv_libros').delete().eq('id',id);if(!ok(r,'Libro borrado'))return;await recargar()}
async function importar(){
  const t=(document.getElementById('bv-csv')||{}).value||'';Z.csv=t;
  const rows=t.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>x.split(';').map(c=>c.trim())).filter(c=>c[0]);
  if(!rows.length){toast('⚠️','No hay líneas','Pega al menos un libro');return}
  const data=rows.slice(0,500).map(c=>({colegio_id:Z.col,titulo:c[0],autor:c[1]||null,categoria:c[2]||'General',ejemplares:Math.max(0,parseInt(c[3])||1),ubicacion:c[4]||null,isbn:c[5]||null,tipo:'fisico',idioma:'es'}));
  const vistos=new Set(Z.L.map(llave)),nuevos=data.filter(x=>{const k=llave(x);if(vistos.has(k))return false;vistos.add(k);return true}),om=data.length-nuevos.length;
  if(!nuevos.length){toast('ℹ️','Nada que importar','Todos esos libros ya estaban en la biblioteca');return}
  const r=await sb.from('bv_libros').insert(nuevos);if(!ok(r,nuevos.length+' libro(s) importados'+(om?' · '+om+' repetido(s) omitido(s)':'')))return;Z.csv='';await recargar()}
return{load,view,
 tab:k=>{Z.tab=k;Z.sel=null;Z.f=null;R()},materia:m=>{Z.mat=m;R();window.scrollTo({top:0})},repetidos,setAuto,ltNuevo,ltArchivos,ltSubir,ltCerrar:()=>{Z.lt=null;R()},ltF:(k,v,q)=>{Z.lt[k]=v;if(!q)R()},ltRow:(i,k,v)=>{Z.lt.files[i][k]=v;if(k==='titulo')Z.lt.files[i].dup=false},ltQuitar:i=>{Z.lt.files[i].omit=true;R()},ltUsar:i=>{const x=Z.lt.files[i];x.titulo=x.tituloPdf;x.tituloPdf=null;R()},abrir,cerrar:()=>{Z.sel=null;R()},contar,leer,estado,pedir,cancelar,renovar,prestar,devolver,stars,resenar,borrarRes,nuevo,editar,pdf,guardar,borrar,importar,
 f:(k,v)=>{Z[k]=v;if(k==='q'){R();const x=document.getElementById('bv-q');if(x){x.focus();x.setSelectionRange(v.length,v.length)}}else R()},
 limpiar:()=>{Z.q=Z.cat=Z.gr=Z.idi=Z.tipo='';R()},fg:k=>{Z.fgest=k;R()},
 ff:(k,v)=>{Z.f[k]=v},fg2:v=>{Z.f.grados=v.split(',').map(x=>parseInt(x)).filter(x=>x>=0&&x<=11)},pintar:()=>R(),cancelarF:()=>{Z.f=null;R()}};
})();
