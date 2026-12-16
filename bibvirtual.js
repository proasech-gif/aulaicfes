/* AULA360 — Biblioteca virtual: catálogo, lectura, préstamos, estantería, reseñas y administración (todos los roles) */
window.BV=(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fF=d=>d?new Date(d).toLocaleDateString('es-CO',{day:'2-digit',month:'short',year:'numeric'}):'';
const inp='style="border:1px solid #d3dbe7;border-radius:10px;padding:8px 10px;width:100%;font-size:13px;background:#fff;font-family:inherit"';
const bt=(c,x='')=>`style="background:${c};color:#fff;padding:7px 12px;border-radius:10px;font-weight:800;font-size:12.5px;${x}"`;
const gl=g=>g==0?'Transición':g+'°';
let Z={mat:null,tab:'cat',L:[],ok:false,q:'',cat:'',gr:'',idi:'',tipo:'',ord:'az',sel:null,est:{},pres:[],gest:[],res:[],gestor:false,adm:false,col:null,f:null,csv:'',busy:false,fgest:'todos'};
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
const MATERIAS={'Matemáticas':{icono:'➗',areas:['Aritmética','Geometría euclidiana','Geometría vectorial','Geometría analítica','Álgebra','Cálculo y análisis matemático','Probabilidad','Teoría de números','Álgebra lineal','Ecuaciones diferenciales','Métodos numéricos','Cálculo vectorial o de varias variables','Grafos','Teoría de cuerdas'],niveles:[['Matemáticas para bachillerato','De sexto a once'],['Matemáticas para preescolar','Transición'],['Matemáticas para primaria','De primero a quinto']]}};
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
  return`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><button onclick="BV.nuevo()" ${bt('#16a34a')}>➕ Agregar libro</button></div>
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
  ${f.tipo!=='fisico'&&f.tipo!=='enlace'?`<label style="font-size:12px;font-weight:700;display:block;margin-top:10px">Archivo PDF (solo si tienes permiso para compartirlo)</label><input type="file" accept="application/pdf" onchange="BV.pdf(this.files[0])" ${inp}>${f.archivo_path?`<small style="color:#15803d">✅ Archivo cargado</small>`:''}`:''}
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
function nuevo(){Z.f={titulo:'',autor:'',editorial:'',anio:'',isbn:'',categoria:'General',tema:'',idioma:'es',tipo:'digital',ejemplares:1,ubicacion:'',url_lectura:'',descripcion:'',grados:[],archivo_path:null};R()}
function editar(id){const l=Z.L.find(x=>x.id===id);Z.f={...l,grados:l.grados||[]};R()}
async function pdf(file){
  if(!file)return;if(file.size>25*1024*1024){toast('⚠️','Archivo muy pesado','Máximo 25 MB');return}
  const col=Z.f.colegio_id==null&&Z.f.id&&Z.adm?'global':(Z.col||'global');
  const path=`${Z.adm&&!Z.col?'global':col}/${Date.now()}-${file.name.replace(/[^\w.\-]+/g,'_')}`;
  const r=await sb.storage.from('biblioteca').upload(path,file,{contentType:'application/pdf'});
  if(!ok(r,'PDF cargado'))return;Z.f.archivo_path=path;R()}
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
  const r=await sb.from('bv_libros').insert(data);if(!ok(r,data.length+' libro(s) importados'))return;Z.csv='';await recargar()}
return{load,view,
 tab:k=>{Z.tab=k;Z.sel=null;Z.f=null;R()},materia:m=>{Z.mat=m;R();window.scrollTo({top:0})},abrir,cerrar:()=>{Z.sel=null;R()},contar,leer,estado,pedir,cancelar,renovar,prestar,devolver,stars,resenar,borrarRes,nuevo,editar,pdf,guardar,borrar,importar,
 f:(k,v)=>{Z[k]=v;if(k==='q'){R();const x=document.getElementById('bv-q');if(x){x.focus();x.setSelectionRange(v.length,v.length)}}else R()},
 limpiar:()=>{Z.q=Z.cat=Z.gr=Z.idi=Z.tipo='';R()},fg:k=>{Z.fgest=k;R()},
 ff:(k,v)=>{Z.f[k]=v},fg2:v=>{Z.f.grados=v.split(',').map(x=>parseInt(x)).filter(x=>x>=0&&x<=11)},pintar:()=>R(),cancelarF:()=>{Z.f=null;R()}};
})();
