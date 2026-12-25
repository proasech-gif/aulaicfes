/* AULA360 — Biblioteca virtual: catálogo, lectura, préstamos, estantería, reseñas y administración (todos los roles) */
window.BV=(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fF=d=>d?new Date(d).toLocaleDateString('es-CO',{day:'2-digit',month:'short',year:'numeric'}):'';
const inp='style="border:1px solid #d3dbe7;border-radius:10px;padding:8px 10px;width:100%;font-size:13px;background:#fff;font-family:inherit"';
const bt=(c,x='')=>`style="background:${c};color:#fff;padding:7px 12px;border-radius:10px;font-weight:800;font-size:12.5px;${x}"`;
const MAXMB=50;
const errSub=m=>/exceed|too large|payload|size/i.test(m||'')?`Supera el tamaño que permite la plataforma (${MAXMB} MB). Comprime el PDF o súbelo como enlace.`:m;
const gl=g=>g==0?'Transición':g+'°';
const esT=l=>l.tipo==='fisico'||l.tipo==='ambos',esV=l=>l.tipo!=='fisico';
const LB=()=>Z.L.filter(l=>l.activo!==false&&(Z.bib==='trad'?esT(l):esV(l)));
const SALA=['Referencia','Hemeroteca'];
const DEWEY={0:'Generalidades, informática y obras de referencia',1:'Filosofía y psicología',2:'Religión',3:'Ciencias sociales',4:'Lenguas',5:'Ciencias naturales y matemáticas',6:'Tecnología y ciencias aplicadas',7:'Artes y recreación',8:'Literatura',9:'Historia y geografía'};
const COL_T=[{k:'Referencia',i:'📖',d:'Enciclopedias, diccionarios, atlas y directorios. Se consultan en sala, no se prestan.'},{k:'General',i:'📗',d:'Libros temáticos de estudio y divulgación, para consulta y préstamo.'},{k:'Literatura',i:'📚',d:'Novela, cuento, poesía, teatro, historieta y leyenda, separados por públicos.'},{k:'Hemeroteca',i:'📰',d:'Revistas, periódicos y boletines. Se consultan en sala.'}];
const COL_V=[{k:'Curricular',i:'🎓',d:'El núcleo: materiales por área, asignatura y nivel.'},{k:'Consulta',i:'🔎',d:'Diccionarios, enciclopedias, glosarios, atlas y manuales de acceso rápido.'},{k:'Plan lector',i:'📚',d:'Literatura por rango de edad, nivel lector o género.'},{k:'Complementario',i:'🧩',d:'Guías, talleres, cuadernos, infografías, artículos y material audiovisual.'},{k:'Institucional',i:'🏫',d:'Material propio creado por docentes y por la institución.'}];
const PUBLICOS=['Infantil','Juvenil','Adultos'],GENEROS=['Novela','Cuento','Poesía','Teatro','Historieta','Leyenda y mitología','Álbum','Novela gráfica'];
const AREAS_C={'Matemáticas y Estadística':['Matemáticas','Estadística'],'Ciencias Naturales':['Biología','Química','Física','Ciencias ambientales'],'Lenguaje y Comunicación':['Lenguaje','Lectura crítica','Idiomas extranjeros'],'Ciencias Sociales y Humanidades':['Historia','Geografía','Filosofía','Economía','Constitución y ciudadanía'],'Tecnología e Informática':['Programación','Pensamiento computacional','Herramientas digitales','Robótica'],'Artes y Educación Física':['Música','Artes visuales','Expresión corporal','Salud y deporte']};
const NIVELES=['Primaria','Secundaria','Media','Pregrado','Posgrado'],TREC=['Libro completo','Capítulo','Artículo','Guía / Taller','Cuaderno de trabajo','Audiolibro','Video','Infografía','Sitio / enlace'],FORMATOS=['PDF','EPUB','Audio','Video','Enlace externo'],LICENCIAS=['Dominio público','Creative Commons','Licencia comercial','Uso interno'];
const ESTADOS_F=[['bueno','Bueno'],['regular','Regular'],['deteriorado','Deteriorado (para expurgo)']];
const sel=(k,ph,opts,v)=>`<select onchange="BV.f('${k}',this.value)" ${inp}>${ph===null?'':`<option value="">${ph}</option>`}${opts.map(o=>{const [a,b]=Array.isArray(o)?o:[o,o];return`<option value="${e(a)}" ${String(v)===String(a)?'selected':''}>${e(b)}</option>`}).join('')}</select>`;
const hay=l=>nrm([l.titulo,l.subtitulo,l.autor,l.tema,l.categoria,l.isbn,l.editorial,l.dewey,l.signatura,l.codigo,l.materia,l.area,l.descripcion,(l.palabras_clave||[]).join(' ')].join(' '));
function apa(l){
  let a=(l.autor||'').trim();
  if(a&&!a.includes(',')){const p=a.split(/\s+/);if(p.length>1)a=p[p.length-1]+', '+p.slice(0,-1).map(x=>x[0].toUpperCase()+'.').join(' ')}
  return`${a?a+(a.endsWith('.')?' ':'. '):''}(${l.anio||'s. f.'}). ${l.titulo}${l.subtitulo?': '+l.subtitulo:''}. ${l.editorial?l.editorial+'. ':''}${l.url_lectura||''}`.trim();
}
let Z={orgAuto:(()=>{try{return localStorage.getItem('bv_org')!=='0'}catch(_){return true}})(),cfg:{cap:30,ent:5},cg:null,bib:'virtual',zona:null,dwSel:null,rec:[],q:'',gr:'',idi:'',cl:'',ac:'',asg:'',niv:'',trec:'',lic:'',fmt:'',dw:'',pub:'',gen:'',solo:false,auto:(()=>{try{return localStorage.getItem('bv_auto')!=='0'}catch(_){return true}})(),lt:null,mat:null,tab:'cat',L:[],ok:false,ord:'az',sel:null,est:{},pres:[],gest:[],res:[],gestor:false,adm:false,col:null,f:null,csv:'',busy:false,fgest:'todos'};
async function load(){
  const [c,s,p,g,gs,ad,co,rc]=await Promise.all([sb.rpc('bv_catalogo'),sb.from('bv_estante').select('*'),sb.from('bv_prestamos').select('*').order('solicitado_at',{ascending:false}),sb.rpc('bv_gestor'),sb.rpc('bv_gestion'),sb.rpc('bv_admin'),sb.rpc('bv_col'),sb.rpc('bv_recomendados')]);
  Z.L=c.data||[];Z.est={};(s.data||[]).forEach(x=>Z.est[x.libro_id]=x.estado);
  Z.pres=(p.data||[]).filter(x=>x.user_id===(M&&M.id));Z.gestor=!!g.data;Z.adm=!!ad.data;Z.col=co.data;Z.gest=Z.gestor?(gs.data||[]):[];Z.rec=(rc&&rc.data)||[];
  Z.ok=true;
}
const hue=t=>{let h=0;for(const c of String(t))h=(h*31+c.charCodeAt(0))%360;return h};
function portada(l,w=92){const h=hue(l.titulo),ini=l.titulo.replace(/^(el|la|los|las|the|a)\s+/i,'').slice(0,1).toUpperCase();
  return`<div style="width:${w}px;height:${Math.round(w*1.45)}px;border-radius:6px 10px 10px 6px;background:linear-gradient(135deg,hsl(${h},55%,38%),hsl(${(h+40)%360},60%,28%));color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:8px;box-shadow:3px 3px 8px #0003,inset 4px 0 0 #fff3;flex:none"><div style="font-size:${Math.round(w/8)}px;font-weight:700;line-height:1.15;overflow:hidden;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical">${e(l.titulo)}</div><div style="font-size:${Math.round(w/2.6)}px;font-weight:800;opacity:.35;text-align:right;line-height:1">${e(ini)}</div></div>`}
function disp(l){return Math.max(0,(l.ejemplares||0)-(l.prestados||0))}
const estrellas=n=>n?`<span style="color:#f59e0b">★</span> ${String(n).replace('.',',')}`:'';
/* ---------- catálogos por materias ---------- */
const MATERIAS={'Matemáticas':{icono:'➗',areas:['Aritmética','Geometría euclidiana','Geometría vectorial','Geometría analítica','Álgebra','Cálculo diferencial','Cálculo integral','Análisis matemático','Probabilidad','Teoría de números','Álgebra lineal','Ecuaciones diferenciales','Métodos numéricos','Cálculo vectorial o de varias variables','Grafos','Teoría de cuerdas'],niveles:[['Matemáticas para bachillerato','De sexto a once'],['Matemáticas para preescolar','Transición'],['Matemáticas para primaria','De primero a quinto']]}};
function seccionMat(nombre,sub,arr){
  return`<div style="margin:14px 0 6px"><b style="font-size:15px">${e(nombre)}</b> ${sub?`<small style="color:#64748b">${e(sub)}</small> `:''}<small style="color:#64748b">(${arr.length})</small></div>${arr.length?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px">${arr.map(tarjeta).join('')}</div>`:`<div style="font-size:12.5px;color:#94a3b8;border:1px dashed #cbd5e1;border-radius:10px;padding:10px">Aún no hay libros en esta sección.${Z.gestor?' Agrégalos en 🛠 Administrar.':''}</div>`}`;
}
function vMat(){
  const B=LB(),mats=[...new Set([...Object.keys(MATERIAS),...B.map(l=>l.materia).filter(Boolean)])];
  if(!Z.mat){
    return`<p style="font-size:13px;color:#64748b;margin-bottom:10px">Elige una materia para ver su catálogo organizado por temas.</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px">${mats.map(m=>`<button onclick="BV.materia('${e(m)}')" class="aic-card" style="padding:16px;text-align:left"><div style="font-size:28px">${(MATERIAS[m]||{}).icono||'📘'}</div><b style="font-size:15px">${e(m)}</b><div style="font-size:12px;color:#64748b">${B.filter(l=>l.materia===m).length} títulos</div></button>`).join('')}</div>`;
  }
  const cfg=MATERIAS[Z.mat]||{areas:[],niveles:[]},mine=B.filter(l=>l.materia===Z.mat);
  const ya=new Set([...cfg.areas,...cfg.niveles.map(n=>n[0])]);
  const otras=[...new Set(mine.map(l=>l.area).filter(a=>a&&!ya.has(a)))];
  return`<button onclick="BV.materia(null)" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white">◀ Todas las materias</button>
  <h3 style="font-weight:800;font-size:19px;margin:12px 0 2px">${(cfg.icono||'📘')} ${e(Z.mat)}</h3><p style="font-size:12.5px;color:#64748b">${mine.length} títulos en ${cfg.areas.length+cfg.niveles.length+otras.length} secciones.</p>
  <div style="font-weight:800;margin:14px 0 0;font-size:12px;color:#4f46e5;letter-spacing:.04em">POR TEMA</div>
  ${cfg.areas.map(a=>seccionMat(a,'',mine.filter(l=>l.area===a))).join('')}
  ${otras.map(a=>seccionMat(a,'',mine.filter(l=>l.area===a))).join('')}
  ${mine.some(l=>!l.area)?seccionMat('Sin sección','',mine.filter(l=>!l.area)):''}
  <div style="font-weight:800;margin:22px 0 0;font-size:12px;color:#4f46e5;letter-spacing:.04em">POR NIVEL ESCOLAR</div>
  ${cfg.niveles.map(([n,sub])=>seccionMat(n,sub,mine.filter(l=>l.area===n))).join('')}`;
}

function insignias(l){
  const b=[];
  if(Z.bib==='trad'){
    if(l.solo_sala||SALA.includes(l.coleccion))b.push(['📖 Solo en sala','#7c3aed']);
    else b.push([disp(l)>0?`📕 ${disp(l)} disponible${disp(l)===1?'':'s'}`:'📕 Sin ejemplares','#'+(disp(l)>0?'16a34a':'b45309')]);
    if(l.estado_fisico==='deteriorado')b.push(['♻️ Deteriorado','#b45309']);
  }else{
    if(l.tipo==='enlace')b.push(['🔗 Enlace abierto','#0f766e']);else b.push(['📖 '+(l.formato||'Digital'),'#1e63e9']);
    if(l.licencia)b.push([l.licencia,'#475569']);
    if(Z.rec.some(r=>r.libro_id===l.id))b.push(['⭐ Recomendado','#b45309']);
  }
  return b.map(([t,c])=>`<span style="background:${c}1a;color:${c};border:1px solid ${c}55;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:800;white-space:nowrap">${t}</span>`).join(' ');
}
function tarjeta(l){
  return`<button onclick="BV.abrir('${l.id}')" style="text-align:left;display:flex;gap:10px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:10px;width:100%">${portada(l,64)}<div style="min-width:0"><div style="font-weight:800;font-size:13.5px;line-height:1.25">${e(l.titulo)}</div><div style="font-size:12px;color:#64748b;margin:2px 0 5px">${e(l.autor||'')}${l.anio?' · '+l.anio:''}</div>${Z.bib==='trad'&&l.signatura?`<div style="font-size:11.5px;font-family:monospace;color:#92400e;margin-bottom:4px">📍 ${e(l.signatura)}</div>`:''}<div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center">${insignias(l)} ${l.n_resenas?`<span style="font-size:11.5px">${estrellas(l.estrellas)}</span>`:''}</div>${Z.est[l.id]?`<div style="font-size:11px;color:#7c3aed;margin-top:4px">${{quiero:'🔖 Quiero leerlo',leyendo:'📖 Leyendo',leido:'✅ Leído'}[Z.est[l.id]]}</div>`:''}</div></button>`;
}
function filtrar(){
  const q=nrm(Z.q),g=Z.gr;
  let r=LB().filter(l=>(!q||hay(l).includes(q))&&(!Z.cl||l.coleccion===Z.cl)&&(!Z.idi||l.idioma===Z.idi)&&(g===''||(l.grados||[]).includes(+g))&&(!Z.ac||l.area_conocimiento===Z.ac)&&(!Z.asg||l.materia===Z.asg)&&(!Z.niv||(l.niveles||[]).includes(Z.niv))&&(!Z.trec||l.tipo_recurso===Z.trec)&&(!Z.lic||l.licencia===Z.lic)&&(!Z.fmt||l.formato===Z.fmt)&&(!Z.dw||(l.dewey||'').startsWith(Z.dw))&&(!Z.pub||l.publico===Z.pub)&&(!Z.gen||l.genero===Z.gen)&&(!Z.solo||disp(l)>0));
  if(Z.ord==='az')r.sort((a,b)=>a.titulo.localeCompare(b.titulo,'es'));
  else if(Z.ord==='sig')r.sort(cmpSig);
  else if(Z.ord==='nuevo')r.sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  else if(Z.ord==='leidos')r.sort((a,b)=>(b.lecturas||0)-(a.lecturas||0));
  else if(Z.ord==='estrellas')r.sort((a,b)=>(b.estrellas||0)-(a.estrellas||0));
  return r;
}
function tabs(){
  const n=Z.pres.filter(x=>['solicitado','prestado'].includes(x.estado)).length,t=Z.bib==='trad';
  const T=t?[['cat','🔎 Catálogo (OPAC)'],['zonas','🏛️ Colecciones'],['dewey','🔢 Estanterías Dewey'],['mapa','🗺️ Mapa de estantes'],['est','🔖 Mi estantería'],['pre','🔁 Mis préstamos'+(n?' ('+n+')':'')]]
   :[['cat','🔎 Buscar'],['zonas','🏫 Colecciones'],['mat','🗂 Por materias'],['est','🔖 Mi estantería']];
  if(Z.gestor){if(t)T.push(['ges','📋 Préstamos del colegio'+(Z.gest.filter(x=>x.estado==='solicitado').length?' ('+Z.gest.filter(x=>x.estado==='solicitado').length+')':'')]);T.push(['adm','🛠 Administrar'])}
  return`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:12px 0">${T.map(([k,l])=>`<button onclick="BV.tab('${k}')" class="px-3 py-1.5 rounded-lg text-sm shadow-sm ${Z.tab===k&&!Z.sel&&!Z.f?'on':'bg-white'}">${l}</button>`).join('')}</div>`;
}
function view(){
  const t=Z.bib==='trad',B=LB();
  const sw=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">${[['virtual','💻 Biblioteca virtual'],['trad','📚 Biblioteca tradicional']].map(([k,l])=>`<button onclick="BV.bib('${k}')" style="flex:1;min-width:170px;padding:10px 14px;border-radius:12px;font-weight:800;font-size:14px;border:2px solid ${Z.bib===k?'#4f46e5':'#cbd5e1'};background:${Z.bib===k?'#eef2ff':'#fff'};color:${Z.bib===k?'#3730a3':'#475569'}">${l}</button>`).join('')}</div>`;
  const ej=B.reduce((s,l)=>s+(l.ejemplares||0),0),pr=B.reduce((s,l)=>s+(l.prestados||0),0);
  const head=t?`<div class="aic-card" style="padding:16px 18px;background:linear-gradient(135deg,#78350f,#b45309);color:#fff"><h2 style="font-weight:800;font-size:21px">📚 Biblioteca tradicional</h2><p style="font-size:13px;opacity:.92">Colecciones de referencia, general, literatura y hemeroteca, ordenadas por clasificación Dewey. Pide prestado y recoge el libro en el mostrador. ${Z.ok?`<b>${B.length}</b> títulos · <b>${ej}</b> ejemplares · <b>${pr}</b> prestados.`:''}</p></div>`
   :`<div class="aic-card" style="padding:16px 18px;background:linear-gradient(135deg,#1e3a8a,#4f46e5);color:#fff"><h2 style="font-weight:800;font-size:21px">💻 Biblioteca virtual AULA360</h2><p style="font-size:13px;opacity:.9">Material digital organizado por área, asignatura y nivel. Busca, lee, recomienda y cita. ${Z.ok?`<b>${B.length}</b> recursos · <b>${B.filter(l=>l.archivo_path).length}</b> para leer aquí · <b>${B.filter(l=>l.url_lectura).length}</b> con enlace.`:''}</p></div>`;
  let h=`<div style="max-width:980px;margin:0 auto">${sw}${head}${tabs()}`;
  if(!Z.ok)return h+'<p>⏳ Cargando…</p></div>';
  if(Z.lt)return h+vLote()+'</div>';
  if(Z.cg)return h+vCarga()+'</div>';
  if(Z.f)return h+vForm()+'</div>';
  if(Z.sel)return h+vFicha()+'</div>';
  h+=({cat:vCat,zonas:vZonas,dewey:vDewey,mapa:vMapa,mat:vMat,est:vEst,pre:vPre,ges:vGes,adm:vAdm}[Z.tab]||vCat)();
  return h+'</div>';
}
function vCat(){
  const t=Z.bib==='trad',r=filtrar(),B=LB();
  const sin=!Z.q&&!Z.gr&&!Z.idi&&!Z.cl&&!Z.ac&&!Z.asg&&!Z.niv&&!Z.trec&&!Z.lic&&!Z.fmt&&!Z.dw&&!Z.pub&&!Z.gen&&!Z.solo;
  const asgs=[...new Set(B.map(l=>l.materia).filter(Boolean))].sort(),gr=[0,1,2,3,4,5,6,7,8,9,10,11].map(g=>[g,gl(g)]),idi=[['es','Español'],['en','Inglés']];
  const orden=t?[['az','Orden A–Z'],['sig','Por signatura'],['nuevo','Más nuevos'],['leidos','Más consultados']]:[['az','Orden A–Z'],['nuevo','Más nuevos'],['leidos','Más leídos'],['estrellas','Mejor calificados']];
  const fil=t?[sel('cl','Todas las colecciones',COL_T.map(c=>c.k),Z.cl),sel('dw','Toda la clasificación Dewey',Object.keys(DEWEY).map(n=>[n,n+'00 · '+DEWEY[n]]),Z.dw),sel('pub','Todos los públicos',PUBLICOS,Z.pub),sel('gen','Todos los géneros',GENEROS,Z.gen),sel('idi','Todos los idiomas',idi,Z.idi),sel('ord',null,orden,Z.ord)]
   :[sel('ac','Todas las áreas',Object.keys(AREAS_C),Z.ac),sel('asg','Todas las asignaturas',asgs,Z.asg),sel('niv','Todos los niveles',NIVELES,Z.niv),sel('gr','Todos los grados',gr,Z.gr),sel('trec','Todos los tipos de recurso',TREC,Z.trec),sel('fmt','Todos los formatos',FORMATOS,Z.fmt),sel('idi','Todos los idiomas',idi,Z.idi),sel('lic','Todas las licencias',LICENCIAS,Z.lic),sel('cl','Todas las colecciones',COL_V.map(c=>c.k),Z.cl),sel('ord',null,orden,Z.ord)];
  let h=`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-bottom:12px">
   <input id="bv-q" value="${e(Z.q)}" placeholder="${t?'🔎 Título, autor, tema, Dewey, signatura o ISBN…':'🔎 Título, autor, palabra clave o resumen…'}" oninput="BV.f('q',this.value)" style="grid-column:1/-1;border:1px solid #cbd5e1;border-radius:12px;padding:10px 12px;font-size:14px">
   ${fil.join('')}${t?`<label style="display:flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" ${Z.solo?'checked':''} onchange="BV.f('solo',this.checked)"> Solo disponibles</label>`:''}</div>`;
  if(sin){
    const fila=(tt,a)=>a.length?`<div style="font-weight:800;margin:14px 0 6px">${tt}</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px">${a.map(tarjeta).join('')}</div>`:'';
    const g=M&&M.grade!=null?+M.grade:null;
    if(!t){const ids=new Set(Z.rec.map(x=>x.libro_id));h+=fila('⭐ Recomendados por tus docentes',B.filter(l=>ids.has(l.id)).slice(0,4))}
    h+=fila(t?'🔥 Los más consultados':'🔥 Los más leídos',[...B].filter(l=>l.lecturas>0).sort((a,b)=>b.lecturas-a.lecturas).slice(0,4));
    h+=fila('🆕 Recién agregados',[...B].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).slice(0,4));
    if(g!=null)h+=fila('🎓 Para tu grado ('+gl(g)+')',B.filter(l=>(l.grados||[]).includes(g)&&l.tipo!=='enlace').slice(0,4));
    h+=`<div style="font-weight:800;margin:16px 0 6px">📚 Todo el catálogo <small style="color:#64748b">(${r.length})</small></div>`;
  }else h+=`<div style="font-size:13px;color:#64748b;margin-bottom:8px">${r.length} resultado(s) <button onclick="BV.limpiar()" style="color:#4f46e5;text-decoration:underline;margin-left:6px">Quitar filtros</button></div>`;
  return h+(r.length?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px">${r.map(tarjeta).join('')}</div>`:`<p style="color:#64748b">${B.length?'No encontramos libros con esa búsqueda. Prueba con otra palabra.':'Esta biblioteca aún no tiene libros.'+(Z.gestor?' Agrégalos en 🛠 Administrar.':'')}</p>`);
}
function lista(arr){return arr.length?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px">${arr.map(tarjeta).join('')}</div>`:`<div style="font-size:12.5px;color:#94a3b8;border:1px dashed #cbd5e1;border-radius:10px;padding:10px">Aún no hay libros aquí.${Z.gestor?' Agrégalos en 🛠 Administrar.':''}</div>`}
function sec(nombre,arr){return`<div style="margin:14px 0 6px"><b style="font-size:15px">${e(nombre)}</b> <small style="color:#64748b">(${arr.length})</small></div>${lista(arr)}`}
function vZonas(){
  const t=Z.bib==='trad',defs=t?COL_T:COL_V,B=LB();
  if(!Z.zona)return`<p style="font-size:13px;color:#64748b;margin-bottom:10px">${t?'Así está dividida la biblioteca física. Elige una colección para ver sus libros.':'Elige una colección para ver su contenido.'}</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px">${defs.map(d=>`<button onclick="BV.zona('${d.k}')" class="aic-card" style="padding:16px;text-align:left"><div style="font-size:28px">${d.i}</div><b style="font-size:15px">${d.k}</b><div style="font-size:12px;color:#64748b;margin:2px 0">${d.d}</div><div style="font-size:12px;font-weight:800">${B.filter(l=>l.coleccion===d.k).length} títulos</div></button>`).join('')}</div>`;
  const d=defs.find(x=>x.k===Z.zona)||{i:'',d:''},arr=B.filter(l=>l.coleccion===Z.zona).sort((a,b)=>cmpSig(a,b)||a.titulo.localeCompare(b.titulo,'es'));
  let h=`<button onclick="BV.zona(null)" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white">◀ Todas las colecciones</button><h3 style="font-weight:800;font-size:19px;margin:12px 0 2px">${d.i} ${e(Z.zona)}</h3><p style="font-size:12.5px;color:#64748b">${d.d} · ${arr.length} títulos.</p>`;
  if(t&&Z.zona==='Literatura'){
    const g=[];[...PUBLICOS,'Sin clasificar'].forEach(p=>[...GENEROS,'Otros'].forEach(n=>{const a=arr.filter(l=>(l.publico||'Sin clasificar')===p&&(l.genero||'Otros')===n);if(a.length)g.push(sec(p+' · '+n,a))}));
    return h+(g.join('')||lista([]));
  }
  if(!t&&Z.zona==='Curricular'){
    const g=[...Object.keys(AREAS_C),'Sin área'].map(a=>{const x=arr.filter(l=>(l.area_conocimiento||'Sin área')===a);return x.length?sec(a,x):''}).join('');
    return h+(g||lista([]));
  }
  return h+lista(arr);
}
function vDewey(){
  const B=LB(),cl=l=>(l.dewey||'').trim()[0];
  if(Z.dwSel==null)return`<p style="font-size:13px;color:#64748b;margin-bottom:10px">La Clasificación Decimal Dewey agrupa los libros por materia en 10 grandes áreas. Cada libro tiene una <b>signatura</b> (el código del lomo) que dice en qué estante está.</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px">${Object.keys(DEWEY).map(n=>`<button onclick="BV.dwz('${n}')" class="aic-card" style="padding:14px;text-align:left"><div style="font-size:22px;font-weight:800;color:#b45309">${n}00</div><b style="font-size:13.5px">${DEWEY[n]}</b><div style="font-size:12px;color:#64748b">${B.filter(l=>cl(l)===n).length} títulos</div></button>`).join('')}<button onclick="BV.dwz('x')" class="aic-card" style="padding:14px;text-align:left"><div style="font-size:22px">❔</div><b style="font-size:13.5px">Sin clasificar</b><div style="font-size:12px;color:#64748b">${B.filter(l=>!cl(l)).length} títulos</div></button></div>`;
  const arr=B.filter(l=>Z.dwSel==='x'?!cl(l):cl(l)===Z.dwSel).sort(cmpSig);
  return`<button onclick="BV.dwz(null)" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white">◀ Todas las clases</button><h3 style="font-weight:800;font-size:19px;margin:12px 0 2px">${Z.dwSel==='x'?'Sin clasificar':Z.dwSel+'00 · '+DEWEY[Z.dwSel]}</h3><p style="font-size:12.5px;color:#64748b">${arr.length} títulos, en el orden del estante: de izquierda a derecha y de arriba hacia abajo.</p>${lista(arr)}`;
}

function vFicha(){
  const l=Z.L.find(x=>x.id===Z.sel);if(!l)return'';
  const t=Z.bib==='trad',mis=Z.pres.find(p=>p.libro_id===l.id&&['solicitado','prestado'].includes(p.estado)),fis=t&&esT(l),sala=l.solo_sala||SALA.includes(l.coleccion);
  const prom=l.n_resenas?`${estrellas(l.estrellas)} (${l.n_resenas})`:'Sin reseñas todavía';
  const recs=Z.rec.filter(r=>r.libro_id===l.id),yoRec=recs.some(r=>r.mia),docente=M&&(M.role==='prof'||Z.gestor);
  const dw=(l.dewey||'').trim()?`${e(l.dewey)}${DEWEY[l.dewey.trim()[0]]?' ('+e(DEWEY[l.dewey.trim()[0]])+')':''}`:'';
  const rows=(t?[['Colección',l.coleccion],['Clasificación Dewey',dw],['Signatura (lomo)',l.signatura?`<code>${e(l.signatura)}</code>`:''],['Público',l.publico],['Género',l.genero],['Idioma',l.idioma==='en'?'Inglés':'Español'],['ISBN',l.isbn],['Ubicación en la biblioteca',l.ubicacion],['Estado del ejemplar',{bueno:'Bueno',regular:'Regular',deteriorado:'Deteriorado'}[l.estado_fisico]],['Ejemplares',fis&&!sala?`${l.ejemplares} (${disp(l)} disponible${disp(l)===1?'':'s'})${l.en_cola?` · ${l.en_cola} en espera`:''}`:(sala?`${l.ejemplares||1} · solo consulta en sala`:'')]]
   :[['Código',l.codigo],['Colección',l.coleccion],['Área del conocimiento',l.area_conocimiento],['Asignatura',l.materia?e(l.materia)+(l.area?' · '+e(l.area):''):''],['Nivel educativo',(l.niveles||[]).join(', ')],['Grados sugeridos',(l.grados||[]).length&&(l.grados||[]).length<12?l.grados.map(gl).join(', '):''],['Tipo de recurso',l.tipo_recurso],['Formato',l.formato],['Idioma',l.idioma==='en'?'Inglés':'Español'],['Licencia',l.licencia||'Sin especificar'],['Descarga',l.archivo_path?(l.permite_descarga?'Permitida':'Solo lectura en línea'):''],['Palabras clave',(l.palabras_clave||[]).join(', ')],['ISBN',l.isbn]])
   .filter(x=>x[1]).map(([a,b])=>`<b>${a}:</b> ${typeof b==='string'&&b.startsWith('<code>')?b:(a==='Asignatura'||a==='Clasificación Dewey'?b:e(b))}`).join('<br>');
  return`<button onclick="BV.cerrar()" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white" style="margin-bottom:10px">◀ Volver</button>
  <div class="aic-card" style="padding:16px"><div style="display:flex;gap:16px;flex-wrap:wrap">${portada(l,130)}<div style="flex:1;min-width:240px"><h3 style="font-weight:800;font-size:20px">${e(l.titulo)}</h3>${l.subtitulo?`<div style="color:#475569">${e(l.subtitulo)}</div>`:''}<div style="color:#475569;margin:2px 0 8px">${e(l.autor||'Autor desconocido')}${l.anio?' · '+l.anio:''}${l.editorial?' · '+e(l.editorial):''}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">${insignias(l)}<span style="font-size:12px">${prom}</span></div>
   ${recs.length&&!t?`<div style="font-size:12.5px;color:#b45309;margin-bottom:6px">⭐ Recomendado por ${[...new Set(recs.map(r=>e(r.docente)))].join(', ')}${recs.find(r=>r.nota)?` — “${e(recs.find(r=>r.nota).nota)}”`:''}</div>`:''}
   <p style="font-size:13.5px;line-height:1.55;margin-bottom:8px">${e(l.descripcion||'Sin descripción.')}</p>
   <div style="font-size:12.5px;color:#475569;line-height:1.7">${rows}${!t&&esT(l)?'<br><b>También:</b> hay ejemplares físicos en la biblioteca tradicional':''}${t&&l.archivo_path?'<br><b>También:</b> hay versión digital en la biblioteca virtual':''}</div></div></div>
  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">
   ${l.archivo_path?`<button onclick="BV.leer('${l.id}')" ${bt('#1e63e9')}>📖 Leer en línea</button>`:''}
   ${l.archivo_path&&l.permite_descarga?`<button onclick="BV.bajar('${l.id}')" ${bt('#0f766e')}>⬇️ Descargar</button>`:''}
   ${l.url_lectura?`<a href="${e(l.url_lectura)}" target="_blank" rel="noopener" onclick="BV.contar('${l.id}')" ${bt('#1e63e9','text-decoration:none;display:inline-block')}>${l.tipo==='enlace'?'🔗 Abrir sitio':'📖 Leer en línea'}</a>`:''}
   ${fis?(sala?`<span style="font-size:13px;color:#7c3aed;font-weight:800;align-self:center">📖 Material de consulta en sala: se lee en la biblioteca, no se presta</span>`:mis?(mis.estado==='solicitado'?`<button onclick="BV.cancelar('${mis.id}')" ${bt('#475569')}>Cancelar mi solicitud</button>`:`<span style="font-size:13px;color:#15803d;font-weight:800;align-self:center">Lo tienes prestado hasta ${fF(mis.vence_at)}</span>`):l.ejemplares>0?`<button onclick="BV.pedir('${l.id}')" ${bt('#16a34a')}>${disp(l)>0?'📕 Pedir prestado':'📕 Reservar (hay lista de espera)'}</button>`:''):''}
   ${!t?`<button onclick="BV.apa('${l.id}')" ${bt('#475569')}>📋 Copiar cita APA</button>`:''}
   ${!t&&docente?`<button onclick="BV.recomendar('${l.id}')" ${bt('#b45309')}>${yoRec?'⭐ Quitar mi recomendación':'⭐ Recomendar a mis estudiantes'}</button>`:''}
   ${['quiero','leyendo','leido'].map(k=>`<button onclick="BV.estado('${l.id}','${k}')" style="padding:7px 12px;border-radius:10px;font-weight:800;font-size:12.5px;border:1.5px solid ${Z.est[l.id]===k?'#7c3aed':'#cbd5e1'};background:${Z.est[l.id]===k?'#f3e8ff':'#fff'}">${{quiero:'🔖 Quiero leerlo',leyendo:'📖 Leyendo',leido:'✅ Leído'}[k]}</button>`).join('')}
   ${Z.est[l.id]?`<button onclick="BV.estado('${l.id}',null)" style="font-size:12px;color:#64748b;text-decoration:underline">Quitar</button>`:''}</div>
   ${!t&&!l.archivo_path&&!l.url_lectura&&l.tipo!=='fisico'?`<div style="margin-top:12px;padding:10px 12px;background:#f0f9ff;border-radius:10px;font-size:12.5px"><b>Buscar para leer gratis</b> <small style="color:#64748b">(abre una búsqueda en bibliotecas abiertas; no todas las obras están en todas)</small><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${enlaces(l).map(([n,u])=>`<a href="${e(u)}" target="_blank" rel="noopener" onclick="BV.contar('${l.id}')" style="border:1px solid #bae6fd;background:#fff;border-radius:8px;padding:5px 10px;font-size:12.5px;font-weight:700;text-decoration:none">${n} ↗</a>`).join('')}</div></div>`:''}</div>
  ${vResenas(l)}`;
}

function vAdm(){
  const t=Z.bib==='trad',mios=Z.L.filter(l=>(Z.adm||l.colegio_id!=null)&&(t?esT(l):esV(l)));
  const top=[...LB()].sort((a,b)=>(b.lecturas||0)-(a.lecturas||0)).slice(0,5).filter(l=>l.lecturas>0);
  const rev=mios.filter(l=>l.activo!==false&&l.coleccion!=='Hemeroteca'&&(!l.dewey||(!t&&!l.materia))),det=mios.filter(l=>l.activo!==false&&l.estado_fisico==='deteriorado'),ret=mios.filter(l=>l.activo===false);
  return`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><button onclick="BV.nuevo()" ${bt('#16a34a')}>➕ ${t?'Agregar libro':'Agregar recurso'}</button>${t?`<button onclick="BV.cgNuevo()" ${bt('#7c3aed')}>📦 Cargar libros por área o materia</button>`:`<button onclick="BV.ltNuevo()" ${bt('#7c3aed')}>📚 Subir varios libros (lote de PDF)</button>`}<button onclick="BV.repetidos(false)" ${bt('#b45309')}>🧹 Eliminar libros repetidos</button></div>
  <label style="display:flex;gap:6px;align-items:center;font-size:12.5px;margin-bottom:12px"><input type="checkbox" ${Z.auto?'checked':''} onchange="BV.setAuto(this.checked)"> Eliminar repetidos automáticamente después de subir un lote o importar un inventario</label>
  <div class="aic-card" style="padding:12px;margin-bottom:12px"><b style="font-size:13px">🧭 Organizar la biblioteca (como un bibliotecólogo)</b><label style="display:flex;gap:6px;align-items:center;font-size:12.5px;margin:6px 0"><input type="checkbox" ${Z.orgAuto?'checked':''} onchange="BV.setOrg(this.checked)"> <b>Organizar automáticamente cada libro que se suba</b> (revisa el libro, lo clasifica y lo ubica)</label><p style="font-size:12px;color:#64748b;margin:4px 0">Pone número <b>Dewey</b> a los libros que no lo tienen, crea la <b>signatura</b> del lomo (Dewey + clave de autor + letra del título; en literatura, letra del género + clave del autor)${t?' y ubica todos los libros en <b>estantes y entrepaños</b>, de izquierda a derecha y de arriba hacia abajo':''}. No cambia el Dewey que ya tenga cada libro.</p><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:end">${t?`<div><label style="font-size:12px;font-weight:700">Libros por entrepaño</label><input type="number" min="5" value="${Z.cfg.cap}" oninput="BV.cfg('cap',this.value)" style="width:90px;border:1px solid #d3dbe7;border-radius:10px;padding:7px"></div><div><label style="font-size:12px;font-weight:700">Entrepaños por estante</label><input type="number" min="1" value="${Z.cfg.ent}" oninput="BV.cfg('ent',this.value)" style="width:90px;border:1px solid #d3dbe7;border-radius:10px;padding:7px"></div>`:''}<button onclick="BV.organizar()" ${bt('#1e63e9')}>🧭 Organizar</button></div></div>
  ${t?`<div class="aic-card" style="padding:12px;margin-bottom:12px"><b style="font-size:13px">📥 Importar inventario (tu biblioteca física)</b><p style="font-size:12px;color:#64748b;margin:4px 0">Una línea por libro, separada por punto y coma: <code>título;autor;categoría;ejemplares;ubicación;isbn;dewey;colección</code>. Solo el título es obligatorio. La colección puede ser Referencia, General, Literatura o Hemeroteca. Si pones el Dewey, la signatura se genera sola. Puedes copiarlas desde Excel.</p><textarea id="bv-csv" rows="4" placeholder="Cien años de soledad;Gabriel García Márquez;Novela;3;Estante A2;9780307474728;863;Literatura" ${inp}>${e(Z.csv)}</textarea><button onclick="BV.importar()" ${bt('#1e63e9','margin-top:6px')}>Importar</button></div>
  <div class="aic-card" style="padding:12px;margin-bottom:12px"><b style="font-size:13px">♻️ Gestión de fondo (expurgo)</b><p style="font-size:12px;color:#64748b;margin:4px 0">Revisa el fondo cada cierto tiempo. Marca los libros dañados u obsoletos como <b>Deteriorado</b> al editarlos y retíralos aquí para no saturar los estantes.</p>
   ${det.length?det.map(l=>`<div style="display:flex;gap:8px;align-items:center;font-size:13px;padding:4px 0"><span style="flex:1">♻️ <b>${e(l.titulo)}</b> <small style="color:#64748b">${e(l.signatura||'')}</small></span><button onclick="BV.expurgar('${l.id}',false)" ${bt('#b91c1c')}>Retirar</button></div>`).join(''):'<div style="font-size:12.5px;color:#64748b">No hay libros marcados como deteriorados.</div>'}
   ${ret.length?`<div style="font-weight:700;font-size:12.5px;margin-top:8px">Retirados (${ret.length})</div>${ret.map(l=>`<div style="display:flex;gap:8px;align-items:center;font-size:13px;padding:3px 0"><span style="flex:1;color:#64748b">${e(l.titulo)}</span><button onclick="BV.expurgar('${l.id}',true)" ${bt('#475569')}>Reactivar</button></div>`).join('')}`:''}</div>`:''}
  ${rev.length?`<div class="aic-card" style="padding:12px;margin-bottom:12px"><b style="font-size:13px">🔍 Por revisar (${rev.length})</b><p style="font-size:12px;color:#64748b;margin:4px 0">La plataforma no pudo clasificar estos libros con seguridad. Ábrelos, completa el número Dewey o la materia y guarda.</p>${rev.slice(0,12).map(l=>`<div style="display:flex;gap:8px;align-items:center;font-size:13px;padding:3px 0"><span style="flex:1">${e(l.titulo)} <small style="color:#64748b">${e(l.autor||'')}</small></span><button onclick="BV.editar('${l.id}')" ${bt('#475569')}>Revisar</button></div>`).join('')}${rev.length>12?`<small style="color:#64748b">y ${rev.length-12} más…</small>`:''}</div>`:''}
  ${top.length?`<div style="font-size:13px;margin-bottom:10px"><b>📊 Más ${t?'consultados':'leídos'}:</b> ${top.map(l=>e(l.titulo)+' ('+l.lecturas+')').join(' · ')}</div>`:''}
  <div class="aic-table-wrap"><table style="min-width:700px"><thead><tr><th>${t?'SIGNATURA':'CÓDIGO'}</th><th>LIBRO</th><th>COLECCIÓN</th><th>${t?'EJEMPLARES':'FORMATO'}</th><th>ORIGEN</th><th></th></tr></thead><tbody>${mios.map(l=>`<tr style="${l.activo===false?'opacity:.5':''}"><td style="font-size:12px;font-family:monospace">${e(t?(l.signatura||'—'):(l.codigo||''))}</td><td><b>${e(l.titulo)}</b>${l.activo===false?' <small>(retirado)</small>':''}<br><small style="color:#64748b">${e(l.autor||'')}</small></td><td>${e(l.coleccion||'—')}</td><td>${t?l.ejemplares+' ('+l.prestados+' prestados)':e(l.formato||l.tipo)}</td><td>${l.colegio_id==null?'Plataforma':'Mi colegio'}</td><td style="white-space:nowrap"><button onclick="BV.editar('${l.id}')" ${bt('#475569')}>Editar</button> <button onclick="BV.borrar('${l.id}')" ${bt('#b91c1c')}>Borrar</button></td></tr>`).join('')}</tbody></table></div>`;
}
function vForm(){
  const f=Z.f,t=Z.bib==='trad';
  const c=(k,l,ty='text',x='')=>`<div><label style="font-size:12px;font-weight:700">${l}</label><input type="${ty}" value="${e(f[k]==null?'':f[k])}" oninput="BV.ff('${k}',this.value)" ${inp} ${x}></div>`;
  const s=(k,l,opts,re,ph)=>`<div><label style="font-size:12px;font-weight:700">${l}</label><select onchange="BV.ff('${k}',this.value);${re?'BV.pintar()':''}" ${inp}>${ph?`<option value="">${ph}</option>`:''}${opts.map(o=>{const [a,b]=Array.isArray(o)?o:[o,o];return`<option value="${e(a)}" ${String(f[k]||'')===String(a)?'selected':''}>${e(b)}</option>`}).join('')}</select></div>`;
  const idi=s('idioma','Idioma',[['es','Español'],['en','Inglés']]);
  let campos;
  if(t){
    campos=`${c('titulo','Título *')}${c('autor','Autor')}${c('editorial','Editorial')}${c('anio','Año','number')}${c('isbn','ISBN')}${s('coleccion','Colección',COL_T.map(x=>x.k),1)}
     <div><label style="font-size:12px;font-weight:700">Número Dewey (ej: 510 o 863.4)</label><div style="display:flex;gap:6px"><input value="${e(f.dewey||'')}" oninput="BV.ff('dewey',this.value)" ${inp}><button onclick="BV.sugD()" ${bt('#475569','white-space:nowrap')}>Sugerir</button></div></div>
     <div><label style="font-size:12px;font-weight:700">Signatura (código del lomo)</label><div style="display:flex;gap:6px"><input value="${e(f.signatura||'')}" oninput="BV.ff('signatura',this.value)" ${inp}><button onclick="BV.sig()" ${bt('#475569','white-space:nowrap')}>Generar</button></div></div>
     ${s('publico','Público',PUBLICOS,0,'— No aplica —')}${s('genero','Género literario',GENEROS,0,'— No aplica —')}${idi}
     ${c('ejemplares','Número de ejemplares','number')}${c('ubicacion','Ubicación (estante)')}${s('estado_fisico','Estado del ejemplar',ESTADOS_F)}`;
  }else{
    const asg=[...new Set([...(f.area_conocimiento?AREAS_C[f.area_conocimiento]||[]:Object.values(AREAS_C).flat()),...Object.keys(MATERIALS_SAFE())])];
    const cfg=MATERIAS[f.materia];
    campos=`${c('titulo','Título *')}${c('subtitulo','Subtítulo')}${c('autor','Autor(es)')}${c('editorial','Editorial o fuente')}${c('anio','Año de publicación','number')}${c('isbn','ISBN')}${idi}
     ${s('coleccion','Colección',COL_V.map(x=>x.k),0)}${s('area_conocimiento','Área del conocimiento',Object.keys(AREAS_C),1,'— Elige —')}
     ${s('materia','Asignatura',asg,1,'— Ninguna —')}
     ${cfg?s('area','Sección de '+f.materia,[...cfg.areas,...cfg.niveles.map(n=>n[0])],0,'— Elige —'):c('area','Tema o sección')}
     ${s('tipo_recurso','Tipo de recurso',TREC,0,'— Elige —')}${s('formato','Formato',FORMATOS,0,'— Automático —')}${s('licencia','Licencia',LICENCIAS,0,'— Sin especificar —')}
     ${s('tipo','Se presenta como',[['digital','📖 Digital (PDF o enlace)'],['enlace','🔗 Sitio / enlace'],['ambos','📖📕 Digital y físico']],1)}
     ${f.tipo==='ambos'?c('ejemplares','Ejemplares físicos','number')+c('ubicacion','Ubicación (estante)'):''}
     ${c('url_lectura','Enlace para leer (opcional)','url')}`;
  }
  return`<div class="aic-card" style="padding:16px"><h3 style="font-weight:800;margin-bottom:10px">${f.id?'✏️ Editar':'➕ Agregar'} ${t?'libro (biblioteca tradicional)':'recurso (biblioteca virtual)'}</h3>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">${campos}</div>
  ${t&&SALA.includes(f.coleccion)?'<p style="font-size:12px;color:#7c3aed;margin-top:8px">📖 Esta colección es de consulta en sala: no se presta.</p>':''}
  ${t?'':`<label style="font-size:12px;font-weight:700;display:block;margin-top:10px">Nivel educativo</label><div>${NIVELES.map(n=>`<label style="font-size:12.5px;margin-right:12px"><input type="checkbox" ${(f.niveles||[]).includes(n)?'checked':''} onchange="BV.nv('${n}',this.checked)"> ${n}</label>`).join('')}</div>
  <label style="font-size:12px;font-weight:700;display:block;margin-top:10px">Palabras clave (separadas por coma)</label><input value="${e((f.palabras_clave||[]).join(', '))}" oninput="BV.fk(this.value)" placeholder="Ej: cinemática, vectores, preparación exámenes" ${inp}>`}
  <label style="font-size:12px;font-weight:700;display:block;margin-top:10px">Grados sugeridos (separados por coma, 0 = transición)</label><input value="${e((f.grados||[]).join(','))}" oninput="BV.fg2(this.value)" placeholder="Ej: 9,10,11" ${inp}>
  <label style="font-size:12px;font-weight:700;display:block;margin-top:10px">${t?'Descripción':'Resumen (3 a 5 líneas)'}</label><textarea rows="3" oninput="BV.ff('descripcion',this.value)" ${inp}>${e(f.descripcion||'')}</textarea>
  ${!t&&f.tipo!=='enlace'?`<label style="font-size:12px;font-weight:700;display:block;margin-top:10px">Archivo PDF, máximo ${MAXMB} MB (solo si tienes permiso para compartirlo)</label><input type="file" accept="application/pdf" onchange="BV.pdf(this.files[0])" ${inp}>${f.archivo_path?`<small style="color:#15803d">✅ Archivo cargado</small>`:''}
  <label style="display:flex;gap:6px;align-items:center;font-size:12.5px;margin-top:8px"><input type="checkbox" ${f.permite_descarga!==false?'checked':''} onchange="BV.ff('permite_descarga',this.checked)"> Permitir que los lectores descarguen el archivo (si no, solo se lee en línea)</label>`:''}
  <p style="font-size:11.5px;color:#64748b;margin-top:8px">⚖️ Sube solo obras de dominio público, con licencia abierta o con autorización. Cada colegio es responsable de los archivos que carga.</p>
  <div style="display:flex;gap:8px;margin-top:10px"><button onclick="BV.guardar()" ${bt('#16a34a')} ${Z.busy?'disabled':''}>${Z.busy?'Guardando…':'💾 Guardar'}</button><button onclick="BV.cancelarF()" ${bt('#475569')}>Cancelar</button></div></div>`;
}
const MATERIALS_SAFE=()=>MATERIAS;
/* ---------- bibliotecólogo automático (norma Biblioteca Nacional de Colombia) ---------- */
const GEN_L={'Álbum':'A','Cuento':'C','Poesía':'P','Novela':'N','Teatro':'T','Historieta':'H','Leyenda y mitología':'LM','Novela gráfica':'NG'};
const GEN_COL={N:'#2563eb',C:'#16a34a',P:'#7c3aed',T:'#ea580c',H:'#db2777',LM:'#0d9488',NG:'#475569',A:'#ca8a04'};
const BANDA={Infantil:'#facc15',Juvenil:'#2563eb',Adultos:'#dc2626'};
const CUT={A:1,B:1,C:1,D:2,E:2,F:2,G:3,H:3,I:3,J:4,K:4,L:4,M:5,N:5,O:6,P:6,Q:6,R:7,S:7,T:7,U:8,V:8,W:8,X:9,Y:9,Z:9};
const SALAS=['Referencia','Sala general','Literatura','Hemeroteca'];
const DEWEY_RULES=[
 [/diccionario.*(ingles|english)|(ingles|english).*diccionario/,'423'],[/diccionario.*(lengua|espanol|castellano)|(lengua|espanol).*diccionario/,'463'],[/diccionario/,'403'],[/enciclopedia|almanaque/,'030'],[/atlas/,'912'],
 [/logicaproposicional|logicamatematica|logicasimbolica|teoriadeconjuntos|^conjuntos/,'511.3'],[/numerosreales|desigualdades|funcionesreales|funcionesdeuna|inecuaciones/,'510'],[/limitesdeunafuncion|^limites|continuidad|derivadas?|diferenciales|derivacion/,'515.33'],
 [/algebralineal/,'512.5'],[/ecuacionesdiferenciales/,'515.35'],[/calculodiferencial/,'515.33'],[/calculointegral/,'515.43'],[/calculovectorial|variasvariables/,'515.63'],[/analisismatematico|analisisreal/,'515'],[/calculo/,'515'],
 [/geometriaanalitica|geometriavectorial/,'516.3'],[/trigonometria/,'516.24'],[/geometria/,'516'],[/probabilidad/,'519.2'],[/estadistica/,'519.5'],[/teoriadenumeros/,'512.7'],[/metodosnumericos/,'518'],[/grafos/,'511.5'],[/aritmetica/,'513'],[/algebra/,'512'],[/cuerdas/,'530.14'],[/matematica/,'510'],
 [/astronomia/,'520'],[/fisica/,'530'],[/quimica/,'540'],[/geologia/,'550'],[/biologia|genetica/,'570'],[/ecologia|ambient/,'577'],[/botanica|plantas/,'580'],[/zoologia|animales/,'590'],[/cienciasnaturales|ciencia/,'500'],
 [/medicina|salud/,'610'],[/ingenieria/,'620'],[/robotica/,'629.892'],[/agricultura/,'630'],[/programacion/,'005.1'],[/informatica|computacion|computacional|herramientasdigitales|digital/,'004'],
 [/logica/,'160'],[/etica|valores/,'170'],[/filosofia/,'100'],[/psicologia/,'150'],[/religion|biblia/,'200'],[/sociologia/,'301'],[/constitucion/,'342.861'],[/ciudadania/,'323.6'],[/politica/,'320'],[/economia/,'330'],[/derecho/,'340'],[/pedagogia|educacion/,'370'],
 [/lecturacritica/,'028'],[/ortografia/,'465'],[/gramatica|lenguaje|espanol/,'460'],[/ingles|idiomasextranjeros/,'420'],[/frances/,'440'],[/aleman/,'430'],
 [/historia.*colombia|colombia.*historia/,'986.1'],[/historia/,'900'],[/geografia/,'910'],
 [/musica/,'780'],[/dibujo/,'741'],[/artesvisuales|artesplasticas|arte/,'700'],[/expresioncorporal|danza/,'792.8'],[/deporte|educacionfisica/,'796'],
 [/poesia/,'808.1'],[/teatro/,'808.2'],[/novela|cuento|narrativa/,'808.3'],[/literatura/,'800']];
function sugerirDewey(l){
  const t=nrm([l.materia,l.area,l.tema,l.categoria,l.titulo].join(' '));
  if(l.coleccion==='Literatura'||l.genero){const en=l.idioma==='en',g=l.genero;return(en?{'Poesía':'821','Teatro':'822'}:{'Poesía':'861','Teatro':'862'})[g]||(en?'823':'863')}
  for(const [re,d] of DEWEY_RULES)if(re.test(t))return d;
  return'';
}
function apellido(a){a=String(a||'').trim();if(!a)return'';if(a.includes(','))return a.split(',')[0].trim();const p=a.split(/\s+/);let ap=p.pop();while(p.length&&/^(de|del|la|las|los|van|von|da|di)$/i.test(p[p.length-1]))ap=p.pop()+' '+ap;return ap}
const letras=t=>nrm(t).replace(/[0-9]/g,'').toUpperCase();
function claveAutor(a){const L=letras(apellido(a));if(!L)return'';return L[0]+(CUT[L[1]]||'')+(CUT[L[2]]||'')}
function tituloInicial(t){return nrm(String(t||'').replace(/^[^A-Za-zÁÉÍÓÚÑáéíóúñ0-9]+/,'').replace(/^(el|la|los|las|un|una|unos|unas)\s+/i,'')).replace(/[0-9]/g,'').slice(0,1)}
function mapaLit(){const map={};Z.L.filter(l=>l.coleccion==='Literatura'&&l.signatura).forEach(l=>{const m=/^([A-Z]{1,2}) ([A-Z]{3})(\d+)$/.exec(l.signatura);if(m)(map[m[2]]||(map[m[2]]={}))[nrm(l.autor)]=+m[3]});return map}
function numLit(autor,k,map){const a=nrm(autor)||'anonimo',m=map[k]||(map[k]={});if(m[a])return m[a];const n=Math.max(0,...Object.values(m))+1;m[a]=n;return n}
function firma(l,map){
  if(l.coleccion==='Literatura'){const g=GEN_L[l.genero]||'N',k=(letras(apellido(l.autor))||letras(l.titulo)).slice(0,3).padEnd(3,'X');return g+' '+k+numLit(l.autor,k,map)}
  const d=(l.dewey||'').trim();if(!d)return'';
  return(l.coleccion==='Referencia'?'R ':'')+d+' '+claveAutor(l.autor||String(l.titulo||'').replace(/^(el|la|los|las|un|una)\s+/i,''))+tituloInicial(l.titulo);
}
function genSig(f,map){return firma(f,map||mapaLit())}
const salaDe=l=>l.coleccion==='Referencia'?'Referencia':l.coleccion==='Hemeroteca'?'Hemeroteca':l.coleccion==='Literatura'?'Literatura':'Sala general';
function kSig(l){
  if(l.coleccion==='Literatura'){const m=/^([A-Z]{1,2}) ([A-Z]{3})(\d+)$/.exec(l.signatura||'');return m?m[1]+'|'+m[2]+'|'+String(m[3]).padStart(4,'0'):'~|'+nrm(l.autor)+'|'+nrm(l.titulo)}
  if(l.coleccion==='Hemeroteca')return nrm(l.titulo);
  const d=String(l.dewey||'').trim();if(!d)return'~'+nrm(l.titulo);
  const [i,f='']=d.split('.');return i.padStart(3,'0')+'.'+f.padEnd(8,'0')+' '+((l.signatura||'').split(' ').pop()||nrm(l.titulo));
}
const cmpSig=(a,b)=>kSig(a)<kSig(b)?-1:kSig(a)>kSig(b)?1:0;
function planEstantes(arr,cap,ent){
  const out={};
  SALAS.forEach(sala=>arr.filter(l=>salaDe(l)===sala).sort(cmpSig).forEach((l,i)=>{const e1=Math.floor(i/cap);out[l.id]=`${sala} · Estante ${Math.floor(e1/ent)+1} · Entrepaño ${e1%ent+1}`}));
  return out;
}
function adivinarColeccion(l){
  const t=nrm([l.titulo,l.categoria,l.tema].join(' '));
  if(/diccionario|enciclopedia|atlas|almanaque|directorio/.test(t))return'Referencia';
  if(/revista|periodico|boletin/.test(t))return'Hemeroteca';
  if(/literatura|novela|cuento|poesia|teatro|leyenda|mitolog|historieta|comic/.test(t))return'Literatura';
  return'General';
}
function adivinarGenero(l){const t=nrm([l.categoria,l.tema,l.titulo].join(' '));return/poesia|poemas|versos/.test(t)?'Poesía':/teatro|obradeteatro/.test(t)?'Teatro':/cuento/.test(t)?'Cuento':/leyenda|mitolog/.test(t)?'Leyenda y mitología':/historieta|comic/.test(t)?'Historieta':'Novela'}
async function organizar(silencioso){
  const t=Z.bib==='trad',cap=Math.max(5,+Z.cfg.cap||30),ent=Math.max(1,+Z.cfg.ent||5);
  const mias=Z.L.filter(l=>l.activo!==false&&(t?esT(l):esV(l))&&(l.colegio_id===Z.col||(Z.adm&&l.colegio_id==null)));
  if(!mias.length){if(!silencioso){const gl=Z.L.filter(l=>l.activo!==false&&(t?esT(l):esV(l))&&l.colegio_id==null).length;
    toast('ℹ️','No hay libros de tu colegio para organizar',gl?`Los ${gl} libros compartidos de la plataforma los organiza el administrador. Sube libros de tu colegio para organizarlos aquí.`:'Agrega libros primero')}return 0}
  const map=mapaLit(),items=[],st={dew:0,sig:0,col:0,mat:0};
  mias.forEach(l=>{
    const x={id:l.id,coleccion:l.coleccion,dewey:l.dewey,genero:l.genero,publico:l.publico,signatura:l.signatura};
    if(!l.materia){const c=clasificar({titulo:l.titulo,categoria:l.categoria,tema:l.tema});if(c.materia){x.materia=c.materia;x.area_conocimiento=c.area_conocimiento;if(c.area&&!l.area)x.area=c.area;st.mat++}}
    if(t&&!x.coleccion){x.coleccion=adivinarColeccion(l);st.col++}
    if(t&&x.coleccion==='Literatura'&&!x.genero)x.genero=adivinarGenero(l);
    if(!x.dewey&&x.coleccion!=='Hemeroteca'){const d=sugerirDewey({...l,...x});if(d){x.dewey=d;st.dew++}}
    if(!x.signatura&&x.coleccion!=='Hemeroteca'){const s=firma({...l,...x},map);if(s){x.signatura=s;st.sig++}}
    if(t)x.solo_sala=SALA.includes(x.coleccion);
    items.push(x);
  });
  let ub={};
  if(t){const vistas=mias.map(l=>({...l,...items.find(x=>x.id===l.id)}));ub=planEstantes(vistas,cap,ent);items.forEach(x=>{x.ubicacion=ub[x.id]})}
  if(!silencioso&&!confirm(`Voy a organizar ${items.length} libro(s):\n• ${st.mat} recibirán materia y área\n• ${st.dew} recibirán número Dewey sugerido\n• ${st.sig} recibirán signatura (código del lomo)\n${t?`• ${st.col} serán asignados a una colección\n• Todos se ubicarán en estantes (${cap} libros por entrepaño, ${ent} entrepaños por estante)\n`:''}\nLos números Dewey que ya tenían NO se cambian. ¿Continuar?`))return 0;
  const r=await sb.rpc('bv_organizar',{p_items:items});
  if(r.error){toast('⚠️','No se pudo organizar',r.error.message);return 0}
  if(!silencioso)toast('🧭','Biblioteca organizada',`${r.data} libro(s) clasificados${t?' y ubicados en estantes':''}`);
  await recargar();return r.data;
}
function rango(arr){
  if(!arr.length)return'';const s=[...arr].sort(cmpSig),lab=l=>l.coleccion==='Literatura'?(l.signatura||'—'):(l.coleccion==='Hemeroteca'?(l.titulo||'').slice(0,12):(l.dewey||'—'));
  const a=lab(s[0]),b=lab(s[s.length-1]);return a===b?a:a+' → '+b;
}
function vMapa(){
  const T=LB(),G={},sin=[];
  T.forEach(l=>{const m=/^(.+?) · Estante (\d+) · Entrepaño (\d+)$/.exec(l.ubicacion||'');if(!m){sin.push(l);return}((G[m[1]]||(G[m[1]]={}))[+m[2]]||(G[m[1]][+m[2]]={}))[+m[3]]=(((G[m[1]]||{})[+m[2]]||{})[+m[3]]||[]).concat(l)});
  let h=`<p style="font-size:13px;color:#64748b;margin-bottom:10px">Así quedan ordenados los libros en los estantes: de izquierda a derecha y de arriba hacia abajo, siguiendo la clasificación Dewey. ${Z.gestor?'Si agregas libros, pulsa <b>Organizar</b> en 🛠 Administrar para reubicarlos.':''}</p>
   <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><button onclick="BV.imprimir()" ${bt('#475569')}>🖨️ Imprimir tejuelos y rótulos de estantes</button></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:12px;margin-bottom:12px"><span><b>Banda del tejuelo:</b></span>${Object.entries(BANDA).map(([k,c])=>`<span><span style="display:inline-block;width:12px;height:12px;background:${c};border-radius:3px;vertical-align:middle"></span> ${k}</span>`).join('')}<span>· Informativos: rótulo blanco · Literatura: color por género</span></div>`;
  SALAS.filter(s=>G[s]).forEach(sala=>{
    h+=`<div class="aic-card" style="padding:14px;margin-bottom:12px"><b style="font-size:16px">🏷️ ${e(sala)}</b>`;
    Object.keys(G[sala]).map(Number).sort((a,b)=>a-b).forEach(es=>{
      const todos=Object.values(G[sala][es]).flat();
      h+=`<div style="margin:10px 0 4px;padding:8px 10px;background:#fef3c7;border-radius:10px"><b>Estante ${es}</b> <small style="color:#78350f">${todos.length} libros · ${e(rango(todos))}</small></div>`;
      Object.keys(G[sala][es]).map(Number).sort((a,b)=>a-b).forEach(en=>{const b=G[sala][es][en];
        h+=`<div style="font-size:12.5px;padding:3px 10px"><b>Entrepaño ${en}</b> <small style="color:#64748b">(${e(rango(b))})</small><div style="color:#475569">${[...b].sort(cmpSig).slice(0,8).map(l=>e(l.titulo)).join(' · ')}${b.length>8?' · …':''}</div></div>`});
    });
    h+='</div>';
  });
  if(sin.length)h+=`<div class="aic-card" style="padding:14px"><b>Sin ubicar (${sin.length})</b><p style="font-size:12.5px;color:#64748b">${Z.gestor?'Pulsa <b>Organizar</b> en 🛠 Administrar para ubicarlos en estantes.':'Aún no tienen estante asignado.'}</p><div style="font-size:12.5px">${sin.slice(0,10).map(l=>e(l.titulo)).join(' · ')}${sin.length>10?' · …':''}</div></div>`;
  if(!T.length)h+='<p style="color:#64748b">Aún no hay libros en esta biblioteca.</p>';
  return h;
}
function imprimir(){
  const B=LB().filter(l=>l.signatura).sort((a,b)=>(a.ubicacion||'~').localeCompare(b.ubicacion||'~','es',{numeric:true})||cmpSig(a,b));
  if(!B.length){toast('ℹ️','No hay signaturas todavía','Pulsa Organizar en 🛠 Administrar');return}
  const lab=l=>{const lit=l.coleccion==='Literatura',g=lit&&/^([A-Z]{1,2}) /.exec(l.signatura);return`<div class="t" style="background:${lit?(GEN_COL[g&&g[1]]||'#2563eb'):'#fff'};color:${lit?'#fff':'#000'}"><div class="b" style="background:${BANDA[l.publico]||'#e5e7eb'}"></div>${l.signatura.split(' ').map(x=>`<div>${e(x)}</div>`).join('')}<small>${e(l.codigo||'')}</small></div>`};
  const est={};B.forEach(l=>{const m=/^(.+?) · Estante (\d+) · Entrepaño/.exec(l.ubicacion||'');if(m)(est[m[1]+' · Estante '+m[2]]||(est[m[1]+' · Estante '+m[2]]=[])).push(l)});
  const w=window.open('','_blank');if(!w){toast('⚠️','El navegador bloqueó la ventana','Permite las ventanas emergentes e inténtalo de nuevo');return}
  w.document.write(`<!doctype html><meta charset="utf-8"><title>Tejuelos y rótulos</title><style>body{font-family:Arial,sans-serif;margin:14px}h2{margin:16px 0 6px}.g{display:flex;flex-wrap:wrap;gap:6px}.t{width:3.5cm;height:2.5cm;border:1px solid #333;box-sizing:border-box;padding:0 4px 3px;text-align:center;font-weight:700;font-size:13px;line-height:1.15;display:flex;flex-direction:column;justify-content:center;position:relative;page-break-inside:avoid}.t .b{position:absolute;left:0;right:0;top:0;height:.4cm}.t small{font-size:7px;font-weight:400;position:absolute;bottom:1px;left:0;right:0}.r{border:3px solid #333;padding:10px 18px;font-size:20px;font-weight:800;display:inline-block;margin:4px;page-break-inside:avoid}.r small{display:block;font-size:13px;font-weight:600}@media print{.n{display:none}}</style><button class="n" onclick="print()">🖨️ Imprimir</button><h2>Rótulos de estantes</h2>${Object.keys(est).map(k=>`<div class="r">${e(k)}<small>${e(rango(est[k]))}</small></div>`).join('')}<h2>Tejuelos (rótulos del lomo, 3,5 × 2,5 cm)</h2><div class="g">${B.map(lab).join('')}</div>`);
  w.document.close();setTimeout(()=>{try{w.focus();w.print()}catch(_){}},500);
}
/* ---------- cargar libros por área o materia (tradicional) ---------- */
function cgNuevo(){Z.cg={col:'',ac:'',asg:'',area:'',dewey:'',genero:'Novela',publico:'Juvenil',txt:'',org:Z.orgAuto,busy:false};R()}
function vCarga(){
  const C=Z.cg,lit=C.col==='Literatura',asg=C.ac?AREAS_C[C.ac]:Object.values(AREAS_C).flat(),sug=lit?sugerirDewey({coleccion:'Literatura',genero:C.genero}):sugerirDewey({materia:C.asg,area:C.area});
  const o=(arr,v)=>arr.map(x=>`<option ${v===x?'selected':''}>${e(x)}</option>`).join('');
  return`<button onclick="BV.cgCerrar()" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white" style="margin-bottom:10px">◀ Volver</button>
  <div class="aic-card" style="padding:16px"><h3 style="font-weight:800;margin-bottom:4px">📦 Cargar libros por área o materia</h3>
  <p style="font-size:12.5px;color:#64748b;margin-bottom:10px">1) Pega la lista, una línea por libro (si quieres, elige antes el área y la materia; si no, la plataforma las deduce del título). 2) La plataforma les pone el <b>número Dewey</b>, la <b>signatura</b> y el <b>código de inventario</b>, y los ubica en los <b>estantes</b>, como lo haría un bibliotecólogo.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
   <div><label style="font-size:12px;font-weight:700">Colección</label><select onchange="BV.cgF('col',this.value)" ${inp}><option value="">🤖 Automática (la plataforma decide)</option>${o(['General','Literatura','Referencia','Hemeroteca'],C.col)}</select></div>
   ${lit?`<div><label style="font-size:12px;font-weight:700">Género</label><select onchange="BV.cgF('genero',this.value)" ${inp}>${o(GENEROS,C.genero)}</select></div><div><label style="font-size:12px;font-weight:700">Público</label><select onchange="BV.cgF('publico',this.value)" ${inp}>${o(PUBLICOS,C.publico)}</select></div>`
   :`<div><label style="font-size:12px;font-weight:700">Área del conocimiento</label><select onchange="BV.cgF('ac',this.value);BV.cgF('asg','')" ${inp}><option value="">🤖 Automática</option>${o(Object.keys(AREAS_C),C.ac)}</select></div>
   <div><label style="font-size:12px;font-weight:700">Asignatura o materia</label><select onchange="BV.cgF('asg',this.value)" ${inp}><option value="">🤖 Automática (por el título)</option>${o(asg,C.asg)}</select></div>
   <div><label style="font-size:12px;font-weight:700">Tema o sección (opcional)</label><input value="${e(C.area)}" oninput="BV.cgF('area',this.value,1)" placeholder="Ej: Álgebra lineal" ${inp}></div>
   <div><label style="font-size:12px;font-weight:700">Número Dewey <small style="color:#64748b">(sugerido: ${sug||'—'})</small></label><input value="${e(C.dewey)}" oninput="BV.cgF('dewey',this.value,1)" placeholder="${sug||'Déjalo vacío para sugerirlo por libro'}" ${inp}></div>`}</div>
  <label style="font-size:12px;font-weight:700;display:block;margin-top:12px">Lista de libros <small style="font-weight:400;color:#64748b">(título;autor;ejemplares;año;isbn — solo el título es obligatorio. Mejor el autor como "Apellido, Nombre")</small></label>
  <textarea rows="8" oninput="BV.cgF('txt',this.value,1)" placeholder="Álgebra lineal;Grossman, Stanley;2;2012&#10;Cálculo;Stewart, James;3" ${inp}>${e(C.txt)}</textarea>
  <label style="display:flex;gap:6px;align-items:center;font-size:12.5px;margin-top:8px"><input type="checkbox" ${C.org?'checked':''} onchange="BV.cgF('org',this.checked,1)"> Organizar la biblioteca al terminar (reubicar todos los libros en los estantes)</label>
  <div style="display:flex;gap:8px;margin-top:12px"><button onclick="BV.cgSubir()" ${bt('#16a34a')} ${C.busy?'disabled':''}>${C.busy?'Cargando…':'📦 Cargar y organizar'}</button><button onclick="BV.cgCerrar()" ${bt('#475569')}>Cancelar</button></div></div>`;
}
async function cgSubir(){
  const C=Z.cg,lit=C.col==='Literatura';
  const lines=C.txt.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>x.split(';').map(c=>c.trim())).filter(c=>c[0]);
  if(!lines.length){toast('⚠️','No hay libros','Pega al menos una línea');return}
    const map=mapaLit(),vistos=new Set(Z.L.map(llave)),rows=[];let om=0;
  for(const c of lines.slice(0,500)){
    const col=C.col||adivinarColeccion({titulo:c[0]}),lt=col==='Literatura',cl=(C.asg||lt)?null:clasificar({titulo:c[0]});
    const o={colegio_id:Z.col,titulo:c[0],autor:c[1]||null,ejemplares:Math.max(0,parseInt(c[2])||1),anio:c[3]?+c[3]||null:null,isbn:c[4]||null,tipo:'fisico',idioma:'es',coleccion:col,solo_sala:SALA.includes(col),
      categoria:lt?'Literatura':(C.asg||(cl&&cl.materia)||col),materia:lt?null:(C.asg||(cl&&cl.materia)||null),area:lt?null:(C.area||(cl&&cl.area)||null),area_conocimiento:lt?'Lenguaje y Comunicación':(C.ac||(cl&&cl.area_conocimiento)||null),genero:lt?(C.col?C.genero:adivinarGenero({titulo:c[0]})):null,publico:lt?(C.publico||null):null};
    o.dewey=C.dewey||(cl&&cl.dewey)||sugerirDewey(o)||null;
    const k=llave(o);if(vistos.has(k)){om++;continue}vistos.add(k);
    o.signatura=o.coleccion==='Hemeroteca'?null:(firma(o,map)||null);rows.push(o);
  }
  if(!rows.length){toast('ℹ️','Nada que cargar','Todos esos libros ya estaban en la biblioteca');return}
  C.busy=true;R();
  const r=await sb.from('bv_libros').insert(rows);C.busy=false;
  if(r.error){toast('⚠️','No se pudo cargar',r.error.message);R();return}
  toast('✅',`${rows.length} libro(s) cargados`,om?om+' repetido(s) omitido(s)':'');
  const org=C.org;Z.cg=null;await load();
  if(org)await organizar(true);else R();
  Z.tab='mapa';R();
}

/* ---------- clasificación automática por título y por contenido ---------- */
const TEMAS=[
 ['Matemáticas','Matemáticas y Estadística','510',['teorema','ecuacion','derivada','integral','matriz','vector','polinomio','demostracion','algebra','geometria','calculo','probabilidad','limite','conjunto','triangulo','sucesion','axioma','lema','corolario']],
 ['Física','Ciencias Naturales','530',['fuerza','energia','velocidad','aceleracion','newton','electrico','magnetico','onda','termodinamica','cinematica','relatividad','cuantica','particula','gravedad']],
 ['Química','Ciencias Naturales','540',['quimica','molecula','atomo','reaccion','acido','enlace','compuesto','electron','oxidacion','estequiometria']],
 ['Biología','Ciencias Naturales','570',['celula','organismo','genetica','especie','evolucion','ecosistema','proteina','biologia','metabolismo','fotosintesis']],
 ['Historia','Ciencias Sociales y Humanidades','900',['historia','siglo','guerra','imperio','revolucion','colonia','independencia','dinastia','batalla']],
 ['Filosofía','Ciencias Sociales y Humanidades','100',['filosofia','metafisica','razon','etica','conocimiento','ontologia','virtud','epistemologia']],
 ['Economía','Ciencias Sociales y Humanidades','330',['economia','mercado','precio','oferta','demanda','capital','inflacion','empresa']],
 ['Geografía','Ciencias Sociales y Humanidades','910',['geografia','clima','relieve','territorio','continente','cartografia']],
 ['Lenguaje','Lenguaje y Comunicación','460',['gramatica','oracion','verbo','sustantivo','adjetivo','ortografia','sintaxis','lingüistica']],
 ['Idiomas extranjeros','Lenguaje y Comunicación','420',['grammar','english','vocabulary','tense','the','and']],
 ['Programación','Tecnología e Informática','005.1',['algoritmo','programa','software','codigo','variable','python','java','compilador','computador']],
 ['Música','Artes y Educación Física','780',['musica','melodia','ritmo','armonia','compas','partitura','instrumento']],
 ['Artes visuales','Artes y Educación Física','700',['pintura','dibujo','escultura','artista','estetica','pincel']]];
const SUBMAT=[['515.33',['derivada','limite','continuidad']],['515.43',['integral','primitiva','antiderivada']],['512.5',['matriz','autovalor','determinante','vectorial']],['519.2',['probabilidad','aleatoria','esperanza']],['516',['triangulo','angulo','circunferencia','poligono']],['511.5',['grafo','vertice','arista']],['512.7',['primo','congruencia','divisibilidad']],['512',['polinomio','ecuacion','factorizacion']],['513',['fraccion','suma','multiplicacion','decimal']]];
const D_TEMA=[[/^51/,'Matemáticas','Matemáticas y Estadística'],[/^5[23]/,'Física','Ciencias Naturales'],[/^54/,'Química','Ciencias Naturales'],[/^577/,'Ciencias ambientales','Ciencias Naturales'],[/^5[789]/,'Biología','Ciencias Naturales'],[/^5/,'Ciencias naturales','Ciencias Naturales'],[/^005/,'Programación','Tecnología e Informática'],[/^629\.89/,'Robótica','Tecnología e Informática'],[/^00/,'Herramientas digitales','Tecnología e Informática'],[/^61/,'Salud y deporte','Artes y Educación Física'],[/^6/,'Tecnología','Tecnología e Informática'],[/^1[0-3]|^16|^17/,'Filosofía','Ciencias Sociales y Humanidades'],[/^15/,'Psicología','Ciencias Sociales y Humanidades'],[/^2/,'Religión','Ciencias Sociales y Humanidades'],[/^3[24]/,'Constitución y ciudadanía','Ciencias Sociales y Humanidades'],[/^33/,'Economía','Ciencias Sociales y Humanidades'],[/^37/,'Educación','Ciencias Sociales y Humanidades'],[/^3/,'Ciencias sociales','Ciencias Sociales y Humanidades'],[/^4[234]/,'Idiomas extranjeros','Lenguaje y Comunicación'],[/^4/,'Lenguaje','Lenguaje y Comunicación'],[/^78/,'Música','Artes y Educación Física'],[/^79/,'Salud y deporte','Artes y Educación Física'],[/^7/,'Artes visuales','Artes y Educación Física'],[/^8/,'Lenguaje','Lenguaje y Comunicación'],[/^91/,'Geografía','Ciencias Sociales y Humanidades'],[/^9/,'Historia','Ciencias Sociales y Humanidades']];
function seccionDe(d){const T=[['513','Aritmética'],['512.5','Álgebra lineal'],['512.7','Teoría de números'],['512','Álgebra'],['515.33','Cálculo diferencial'],['515.43','Cálculo integral'],['515.35','Ecuaciones diferenciales'],['515.63','Cálculo vectorial o de varias variables'],['515','Análisis matemático'],['516.3','Geometría analítica'],['516','Geometría euclidiana'],['518','Métodos numéricos'],['519','Probabilidad'],['511.5','Grafos']];for(const [p,n] of T)if(String(d).startsWith(p))return n;return''}
const tokens=t=>{const m={};String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z\s]/g,' ').split(/\s+/).filter(Boolean).forEach(w=>{m[w]=(m[w]||0)+1});return m};
const puntuar=(tk,lista)=>{let s=0;for(const w in tk)for(const t of lista){const T=nrm(t);if(T.length>=5?w.startsWith(T):w===T){s+=tk[w];break}}return s};
function clasificar(l){
  const out={dewey:'',materia:'',area_conocimiento:'',area:'',coleccion:'Curricular',genero:null,fuente:''};
  const tt=nrm([l.titulo,l.categoria].join(' '));let d='';
  for(const [re,x] of DEWEY_RULES)if(re.test(tt)){d=x;out.fuente='título';break}
  if(!d&&l.texto){
    const tk=tokens(l.texto);let best=null,b2=0;
    TEMAS.forEach(t=>{const sc=puntuar(tk,t[3]);if(!best||sc>best.sc){if(best)b2=best.sc;best={t,sc}}else if(sc>b2)b2=sc});
    if(best&&best.sc>=6&&best.sc>=b2*1.3){d=best.t[2];out.fuente='contenido';
      if(d==='510'){const sm=SUBMAT.map(s=>[s[0],puntuar(tk,s[1])]).sort((a,b)=>b[1]-a[1])[0];if(sm&&sm[1]>=3)d=sm[0]}}
  }
  if(!d)return out;
  out.dewey=d;const m=D_TEMA.find(x=>x[0].test(d));if(m){out.materia=m[1];out.area_conocimiento=m[2]}
  if(out.materia==='Matemáticas')out.area=seccionDe(d);
  if(/^(030|403|423|463|912)/.test(d))out.coleccion='Consulta';
  else if(/^8/.test(d)){out.coleccion='Plan lector';out.genero=adivinarGenero({titulo:l.titulo,categoria:l.categoria})}
  return out;
}
const txtCls=c=>c&&c.dewey?`${c.materia||'—'}${c.area?' · '+c.area:''}<br><small style="color:#64748b">Dewey ${e(c.dewey)} · por ${c.fuente}</small>`:'<small style="color:#b45309">Sin clasificar<br>(la plataforma lo marcará por revisar)</small>';

function enlaces(l){
  const q=encodeURIComponent((l.titulo+' '+(l.autor||'')).trim()),w=l.idioma==='en'?'en':'es';
  return[['Wikisource',`https://${w}.wikisource.org/w/index.php?search=${q}`],['Proyecto Gutenberg',`https://www.gutenberg.org/ebooks/search/?query=${q}`],['Biblioteca Cervantes',`https://www.cervantesvirtual.com/buscador/?q=${q}`],['Internet Archive',`https://archive.org/search?query=${q}`]];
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
const R=()=>render();
const ok=(r,m)=>{if(r&&r.error){toast('⚠️','No se pudo',r.error.message);return false}if(m)toast('✅',m,'');return true};
async function recargar(){await load();R()}
async function abrir(id){Z.sel=id;Z.res=[];Z.f2=0;R();window.scrollTo({top:0});
  const r=await sb.from('bv_resenas').select('*').eq('libro_id',id).order('created_at',{ascending:false});Z.res=r.data||[];const mi=Z.res.find(x=>x.user_id===(M&&M.id));Z.f2=mi?mi.estrellas:0;R()}
function contar(id){sb.rpc('bv_abrir',{p_libro:id}).then(()=>{})}
async function abrirArchivo(l,opts,errMsg){
  const w=window.open('','_blank');
  if(w){try{w.opener=null;w.document.write('<p style="font-family:sans-serif;padding:20px">⏳ Abriendo el libro…</p>')}catch(_){}}
  const r=await sb.storage.from('biblioteca').createSignedUrl(l.archivo_path,3600,opts);
  if(r.error||!r.data){if(w)w.close();toast('⚠️',errMsg,r.error?r.error.message:'');return}
  contar(l.id);
  if(w){w.location.href=r.data.signedUrl}
  else if(confirm('Tu navegador bloqueó la ventana nueva. ¿Abrir el libro en esta misma pestaña? (para volver, pulsa la flecha atrás)'))location.href=r.data.signedUrl;
}
async function leer(id){const l=Z.L.find(x=>x.id===id);if(l)await abrirArchivo(l,undefined,'No se pudo abrir el archivo')}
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
    txt=txt.replace(/\s+/g,' ');r.texto=txt.slice(0,3500);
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
    row.texto=m.texto||'';row.cls=clasificar({titulo:row.titulo,texto:row.texto});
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
  <p style="font-size:12.5px;color:#64748b;margin-bottom:10px">1) Elige los PDF (hasta 40, de máximo ${MAXMB} MB cada uno). 2) La plataforma <b>lee cada libro</b>: llena título, autor, páginas, ISBN, año e idioma, y decide solo la <b>materia, el número Dewey, la colección y la signatura</b>. 3) Revisa y pulsa <b>Subir</b>: queda organizado en la biblioteca. Si prefieres, elige tú la materia y la sección para todos.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
   <div><label style="font-size:12px;font-weight:700">Materia</label><select onchange="BV.ltF('mat',this.value);BV.ltF('area','')" ${inp}><option value="">🤖 Automática (la plataforma decide)</option>${Object.keys(MATERIAS).map(m=>`<option ${L.mat===m?'selected':''}>${e(m)}</option>`).join('')}</select></div>
   <div><label style="font-size:12px;font-weight:700">Sección</label><select onchange="BV.ltF('area',this.value,1)" ${inp}><option value="">— Elige —</option>${areas.map(a=>`<option ${L.area===a?'selected':''}>${e(a)}</option>`).join('')}</select></div>
   <div><label style="font-size:12px;font-weight:700">Grados (ej: 9,10,11)</label><input value="${e(L.grados)}" oninput="BV.ltF('grados',this.value,1)" placeholder="Opcional" ${inp}></div>
   <div><label style="font-size:12px;font-weight:700">Licencia de todos</label><select onchange="BV.ltF('licencia',this.value,1)" ${inp}><option value="">Sin especificar</option>${LICENCIAS.map(x=>`<option ${L.licencia===x?'selected':''}>${x}</option>`).join('')}</select></div>
   <div><label style="font-size:12px;font-weight:700">Idioma de todos</label><select onchange="BV.ltF('idioma',this.value)" ${inp}><option value="">Detectar de cada PDF</option><option value="es" ${L.idioma==='es'?'selected':''}>Español</option><option value="en" ${L.idioma==='en'?'selected':''}>Inglés</option></select></div></div>
  <label style="font-size:12px;font-weight:700;display:block;margin-top:12px">Archivos PDF</label><input type="file" accept="application/pdf" multiple onchange="BV.ltArchivos(this.files);this.value=''" ${inp} ${L.busy||L.leyendo?'disabled':''}>
  ${L.leyendo?'<p style="font-size:13px;color:#4f46e5;margin-top:8px">⏳ Leyendo los PDF…</p>':''}
  ${L.files.length?`<div class="aic-table-wrap" style="margin-top:12px"><table style="min-width:760px"><thead><tr><th>TÍTULO</th><th>AUTOR</th><th>AÑO</th><th>ISBN</th><th>PÁG.</th><th>CLASIFICACIÓN</th><th></th></tr></thead><tbody>${L.files.map((x,i)=>x.omit?'':`<tr><td><input value="${e(x.titulo)}" oninput="BV.ltRow(${i},'titulo',this.value)" ${inp}>${x.dup?'<small style="color:#b45309">⚠️ Ya hay un libro con este título</small>':''}${x.tituloPdf?`<small style="color:#64748b;display:block">El PDF dice: ${e(x.tituloPdf)} <button onclick="BV.ltUsar(${i})" style="color:#4f46e5;text-decoration:underline">usar</button></small>`:''}${x.error?`<small style="color:#b91c1c">${e(x.error)}</small>`:''}${x.sinLectura?'<small style="color:#64748b;display:block">No pude leer el contenido; datos tomados del nombre del archivo.</small>':''}</td><td><input value="${e(x.autor)}" oninput="BV.ltRow(${i},'autor',this.value)" ${inp}></td><td><input type="number" value="${e(x.anio)}" oninput="BV.ltRow(${i},'anio',this.value)" style="width:72px;${'border:1px solid #d3dbe7;border-radius:10px;padding:8px 6px;font-size:13px'}"></td><td><input value="${e(x.isbn)}" oninput="BV.ltRow(${i},'isbn',this.value)" style="width:130px;border:1px solid #d3dbe7;border-radius:10px;padding:8px 6px;font-size:13px"></td><td style="font-size:12px">${x.paginas||'—'}</td><td style="font-size:12px">${L.mat?e(L.mat)+(L.area?' · '+e(L.area):''):txtCls(x.cls)}</td><td><button onclick="BV.ltQuitar(${i})" style="color:#b91c1c;font-size:12px">quitar</button></td></tr>`).join('')}</tbody></table></div>
   <p style="font-size:11.5px;color:#64748b;margin-top:6px">Revisa los datos que la plataforma completó: los PDF no siempre traen título y autor correctos.</p>`:''}
  <label style="display:flex;gap:6px;align-items:center;font-size:12.5px;margin-top:10px"><input type="checkbox" ${L.omitir!==false?'checked':''} onchange="BV.ltF('omitir',this.checked,1)"> Omitir los libros que ya están en la biblioteca y los repetidos dentro del lote</label>
  <p style="font-size:11.5px;color:#64748b;margin-top:8px">⚖️ Sube solo obras de dominio público, con licencia abierta o con autorización. Cada colegio es responsable de los archivos que carga.</p>
  <div style="display:flex;gap:8px;align-items:center;margin-top:10px"><button onclick="BV.ltSubir()" ${bt('#16a34a')} ${L.busy||L.leyendo||!ok.length?'disabled':''}>${L.busy?'Subiendo…':`⬆ Subir ${ok.length||''} libro${ok.length===1?'':'s'}`}</button>${L.prog?`<span style="font-size:13px">${e(L.prog)}</span>`:''}</div></div>`;
}
async function ltSubir(){
  const L=Z.lt,ok=L.files.filter(x=>!x.error&&!x.omit);
  if(L.mat&&!L.area){toast('⚠️','Falta la sección','Elige la sección o deja la materia en automática');return}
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
    const cl=L.mat?{materia:L.mat,area:L.area,area_conocimiento:(Object.keys(AREAS_C).find(k=>AREAS_C[k].includes(L.mat))||null),coleccion:'Curricular',genero:null,dewey:sugerirDewey({materia:L.mat,area:L.area,titulo:x.titulo})||''}:(x.cls||clasificar({titulo:x.titulo,texto:x.texto}));
    const dw=cl.dewey||null;rows.push({dewey:dw,signatura:dw?firma({dewey:dw,autor:x.autor,titulo:x.titulo,coleccion:cl.coleccion==='Plan lector'?'Curricular':cl.coleccion,genero:cl.genero}):null,colegio_id:Z.col,titulo:x.titulo.trim(),autor:x.autor||null,anio:x.anio?+x.anio:null,isbn:x.isbn||null,categoria:cl.materia||'General',tema:cl.area||null,materia:cl.materia||null,area:cl.area||null,area_conocimiento:cl.area_conocimiento||null,genero:cl.genero||null,idioma:L.idioma||x.idioma||'es',grados:gr,tipo:'digital',coleccion:cl.coleccion||'Curricular',formato:'PDF',tipo_recurso:'Libro completo',licencia:L.licencia||null,archivo_path:path,descripcion:`${cl.area||cl.materia||'Libro'}${x.paginas?' · '+x.paginas+' páginas':''}.`});
  }
  let ins=null;if(rows.length)ins=await sb.from('bv_libros').insert(rows);
  L.busy=false;L.prog='';
  if(ins&&ins.error){toast('⚠️','No se pudieron guardar los datos',ins.error.message);R();return}
  toast(fallos.length?'⚠️':'✅',`${rows.length} libro(s) subido(s)`,(omitidos?omitidos+' repetido(s) omitido(s). ':'')+(fallos.length?fallos.length+' fallaron':''));
  if(Z.auto&&rows.length)await repetidos(true);
  if(fallos.length){L.files=L.files.filter(x=>fallos.some(f=>f.startsWith(x.titulo)));R();return}
  const cnt={};rows.forEach(r=>{const k=r.materia||'Sin clasificar';cnt[k]=(cnt[k]||0)+1});
  Z.lt=null;Z.tab=L.mat?'mat':'zonas';Z.mat=L.mat||null;Z.zona=null;await load();
  if(Z.orgAuto){const n=await organizar(true);if(n)toast('🧭','Libros organizados por la plataforma',Object.entries(cnt).map(([k,v])=>k+': '+v).join(' · '))}
  R();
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
function setOrg(v){Z.orgAuto=!!v;try{localStorage.setItem('bv_org',v?'1':'0')}catch(_){}}
function setAuto(v){Z.auto=!!v;try{localStorage.setItem('bv_auto',v?'1':'0')}catch(_){}}

async function pdf(file){
  if(!file)return;if(file.size>MAXMB*1024*1024){toast('⚠️','Archivo muy pesado','Máximo '+MAXMB+' MB');return}
  const col=Z.f.colegio_id==null&&Z.f.id&&Z.adm?'global':(Z.col||'global');
  const path=`${Z.adm&&!Z.col?'global':col}/${Date.now()}-${file.name.replace(/[^\w.\-]+/g,'_')}`;
  const r=await sb.storage.from('biblioteca').upload(path,file,{contentType:'application/pdf'});
  if(r.error){toast('⚠️','No se pudo subir',errSub(r.error.message));return}toast('✅','PDF cargado','Leyendo el libro…');Z.f.archivo_path=path;R();
  const m=await leerPdf(file),f=Z.f;
  if(m.titulo&&!f.titulo)f.titulo=m.titulo.slice(0,150);if(!f.titulo)f.titulo=tit(file.name);
  if(m.autor&&!f.autor)f.autor=m.autor;if(m.anio&&!f.anio)f.anio=m.anio;if(m.isbn&&!f.isbn)f.isbn=m.isbn;if(m.idioma)f.idioma=m.idioma;
  const c=clasificar({titulo:f.titulo,texto:m.texto});
  if(c.dewey){if(!f.dewey)f.dewey=c.dewey;if(!f.materia&&c.materia){f.materia=c.materia;f.area_conocimiento=c.area_conocimiento;if(c.area)f.area=c.area}f.coleccion=f.coleccion==='Curricular'?c.coleccion:f.coleccion;toast('🧭','Libro revisado',`${c.materia||'Tema'} · Dewey ${c.dewey} (por ${c.fuente})`)}
  R()}
async function borrar(id){if(!confirm('¿Borrar este libro del catálogo? También se borran sus préstamos y reseñas.'))return;const r=await sb.from('bv_libros').delete().eq('id',id);if(!ok(r,'Libro borrado'))return;await recargar()}
function nuevo(){
  Z.f=Z.bib==='trad'?{titulo:'',autor:'',editorial:'',anio:'',isbn:'',idioma:'es',tipo:'fisico',coleccion:'General',dewey:'',signatura:'',publico:'',genero:'',ejemplares:1,ubicacion:'',estado_fisico:'bueno',descripcion:'',grados:[],archivo_path:null}
   :{titulo:'',subtitulo:'',autor:'',editorial:'',anio:'',isbn:'',idioma:'es',tipo:'digital',coleccion:'Curricular',area_conocimiento:'',materia:'',area:'',niveles:[],palabras_clave:[],tipo_recurso:'Libro completo',formato:'',licencia:'',permite_descarga:true,url_lectura:'',ejemplares:0,ubicacion:'',descripcion:'',grados:[],archivo_path:null};
  R();
}
function editar(id){const l=Z.L.find(x=>x.id===id);Z.f={...l,grados:l.grados||[],niveles:l.niveles||[],palabras_clave:l.palabras_clave||[]};R()}
async function guardar(){
  const f=Z.f,t=Z.bib==='trad';
  if(!(f.titulo||'').trim()){toast('⚠️','Falta el título','El título es obligatorio');return}
  Z.busy=true;R();
  const fis=['fisico','ambos'].includes(f.tipo);
  const row={titulo:f.titulo.trim(),subtitulo:f.subtitulo||null,autor:f.autor||null,editorial:f.editorial||null,anio:f.anio?+f.anio:null,isbn:f.isbn||null,
   categoria:(f.id&&f.categoria)?f.categoria:(t?(f.coleccion||'General'):(f.materia||f.area_conocimiento||f.coleccion||'General')),tema:f.tema||null,idioma:f.idioma||'es',descripcion:f.descripcion||null,grados:f.grados||[],tipo:f.tipo,
   url_lectura:f.tipo==='fisico'?null:(f.url_lectura||null),archivo_path:f.archivo_path||null,ejemplares:fis?Math.max(0,+f.ejemplares||0):0,ubicacion:f.ubicacion||null,
   materia:f.materia||null,area:f.area||null,coleccion:f.coleccion||null,dewey:f.dewey||null,signatura:f.signatura||null,publico:f.publico||null,genero:f.genero||null,
   solo_sala:!!f.solo_sala||SALA.includes(f.coleccion),estado_fisico:f.estado_fisico||'bueno',area_conocimiento:f.area_conocimiento||null,niveles:f.niveles||[],
   formato:f.formato||(f.archivo_path?'PDF':(f.url_lectura?'Enlace externo':null)),tipo_recurso:f.tipo_recurso||null,palabras_clave:f.palabras_clave||[],licencia:f.licencia||null,permite_descarga:f.permite_descarga!==false};
  const r=f.id?await sb.from('bv_libros').update(row).eq('id',f.id):await sb.from('bv_libros').insert({...row,colegio_id:Z.col});
  Z.busy=false;if(!ok(r,'Guardado')){R();return}Z.f=null;if(Z.orgAuto&&!f.id){await load();if(await organizar(true)){toast('🧭','Libro organizado','Clasificado y ubicado por la plataforma');return}}await recargar();
}
async function importar(){
  const txt=(document.getElementById('bv-csv')||{}).value||'';Z.csv=txt;
  const rows=txt.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>x.split(';').map(c=>c.trim())).filter(c=>c[0]);
  if(!rows.length){toast('⚠️','No hay líneas','Pega al menos un libro');return}
  const lmap=mapaLit(),data=rows.slice(0,500).map(c=>{
    const col=(COL_T.find(x=>nrm(x.k)===nrm(c[7]))||{k:'General'}).k,o={colegio_id:Z.col,titulo:c[0],autor:c[1]||null,categoria:c[2]||col,ejemplares:Math.max(0,parseInt(c[3])||1),ubicacion:c[4]||null,isbn:c[5]||null,tipo:'fisico',idioma:'es',coleccion:col,dewey:c[6]||sugerirDewey({titulo:c[0],categoria:c[2]||'',coleccion:col,genero:col==='Literatura'?adivinarGenero({categoria:c[2],titulo:c[0]}):null})||null,genero:col==='Literatura'?adivinarGenero({categoria:c[2],titulo:c[0]}):null,solo_sala:SALA.includes(col)};
    o.signatura=col==='Hemeroteca'?null:(genSig({dewey:o.dewey,autor:o.autor,titulo:o.titulo,coleccion:col,genero:o.genero},lmap)||null);return o;
  });
  const vistos=new Set(Z.L.map(llave)),nuevos=data.filter(x=>{const k=llave(x);if(vistos.has(k))return false;vistos.add(k);return true}),om=data.length-nuevos.length;
  if(!nuevos.length){toast('ℹ️','Nada que importar','Todos esos libros ya estaban en la biblioteca');return}
  const r=await sb.from('bv_libros').insert(nuevos);if(!ok(r,nuevos.length+' libro(s) importados'+(om?' · '+om+' repetido(s) omitido(s)':'')))return;Z.csv='';
  if(Z.auto)await repetidos(true);if(Z.orgAuto){await load();if(await organizar(true))return}await recargar();
}
async function recomendar(id){const r=await sb.rpc('bv_recomendar',{p_libro:id});if(!ok(r,r.data==='quitada'?'Recomendación quitada':'Recomendado a tus estudiantes'))return;const x=await sb.rpc('bv_recomendados');Z.rec=x.data||[];R()}
async function bajar(id){const l=Z.L.find(x=>x.id===id);if(l)await abrirArchivo(l,{download:(l.titulo||'libro')+'.pdf'},'No se pudo descargar')}
async function apaCopiar(id){const l=Z.L.find(x=>x.id===id);if(!l)return;const c=apa(l);
  try{await navigator.clipboard.writeText(c);toast('📋','Cita APA copiada',c)}catch(_){prompt('Copia la cita:',c)}}
async function expurgar(id,volver){if(!volver&&!confirm('¿Retirar este libro del catálogo? Podrás reactivarlo después.'))return;const r=await sb.from('bv_libros').update({activo:!!volver}).eq('id',id);if(!ok(r,volver?'Libro reactivado':'Libro retirado (expurgo)'))return;await recargar()}
return{load,view,
 tab:k=>{Z.tab=k;Z.sel=null;Z.f=null;Z.cg=null;Z.lt=null;Z.zona=null;Z.dwSel=null;R()},organizar:()=>organizar(false),imprimir,cgNuevo,cgSubir,cgCerrar:()=>{Z.cg=null;R()},cgF:(k,v,q)=>{Z.cg[k]=v;if(!q)R()},cfg:(k,v)=>{Z.cfg[k]=v},sugD:()=>{const d=sugerirDewey(Z.f);if(d)Z.f.dewey=d;else toast('ℹ️','No pude sugerir un número','Escríbelo a mano');R()},bib:k=>{Z.bib=k;Z.tab='cat';Z.sel=null;Z.f=null;Z.lt=null;Z.cg=null;Z.zona=null;Z.dwSel=null;Z.mat=null;R()},zona:k=>{Z.zona=k;R();window.scrollTo({top:0})},dwz:k=>{Z.dwSel=k;R();window.scrollTo({top:0})},recomendar,bajar,clasificar,apa:apaCopiar,expurgar,sig:()=>{if(!Z.f.dewey)toast('ℹ️','Falta el número Dewey','Escríbelo primero (ej: 510)');Z.f.signatura=genSig(Z.f)||Z.f.signatura;R()},nv:(n,v)=>{const a=new Set(Z.f.niveles||[]);v?a.add(n):a.delete(n);Z.f.niveles=[...a]},fk:v=>{Z.f.palabras_clave=v.split(',').map(x=>x.trim()).filter(Boolean)},materia:m=>{Z.mat=m;R();window.scrollTo({top:0})},repetidos,setAuto,setOrg,ltNuevo,ltArchivos,ltSubir,ltCerrar:()=>{Z.lt=null;R()},ltF:(k,v,q)=>{Z.lt[k]=v;if(!q)R()},ltRow:(i,k,v)=>{const x=Z.lt.files[i];x[k]=v;if(k==='titulo'){x.dup=false;x.cls=clasificar({titulo:v,texto:x.texto})}},ltQuitar:i=>{Z.lt.files[i].omit=true;R()},ltUsar:i=>{const x=Z.lt.files[i];x.titulo=x.tituloPdf;x.tituloPdf=null;x.cls=clasificar({titulo:x.titulo,texto:x.texto});R()},abrir,cerrar:()=>{Z.sel=null;R()},contar,leer,estado,pedir,cancelar,renovar,prestar,devolver,stars,resenar,borrarRes,nuevo,editar,pdf,guardar,borrar,importar,
 f:(k,v)=>{Z[k]=v;if(k==='q'){R();const x=document.getElementById('bv-q');if(x){x.focus();x.setSelectionRange(v.length,v.length)}}else R()},
 limpiar:()=>{Z.q=Z.gr=Z.idi=Z.cl=Z.ac=Z.asg=Z.niv=Z.trec=Z.lic=Z.fmt=Z.dw=Z.pub=Z.gen='';Z.solo=false;R()},fg:k=>{Z.fgest=k;R()},
 ff:(k,v)=>{Z.f[k]=v},fg2:v=>{Z.f.grados=v.split(',').map(x=>parseInt(x)).filter(x=>x>=0&&x<=11)},pintar:()=>R(),cancelarF:()=>{Z.f=null;R()}};
})();
