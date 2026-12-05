/* AULA360 — Recursos con IA para el docente: juegos didácticos (crucigrama, sopa de letras, bingo, tarjetas),
   mapa mental y resumen, mejorar un texto con IA, corregir redacciones con rúbrica y dictado por voz.
   Es un módulo NUEVO e independiente: no cambia ni reemplaza nada de lo que ya existe.
   Sin IA (sin clave o sin crédito) los juegos, el mapa y la corrección manual siguen funcionando. */
window.RIA=(function(){
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=()=>render();
const inp='style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px"';
const btn=(c,t,x)=>`<button ${x} style="background:${c};color:#fff;padding:8px 13px;border-radius:10px;font-weight:800;font-size:13px">${t}</button>`;
const card='background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px';
const norm=s=>String(s||'').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,m=>m).replace(/[^A-ZÑ]/g,'');
const clean=s=>String(s||'').toUpperCase().replace(/Á/g,'A').replace(/É/g,'E').replace(/Í/g,'I').replace(/Ó/g,'O').replace(/[ÚÜ]/g,'U').replace(/[^A-ZÑ]/g,'');
const rnd=n=>Math.floor(Math.random()*n);
const TABS=[['guia','📘 Guías de trabajo'],['juego','🎲 Juegos didácticos'],['mapa','🧠 Mapa mental y resumen'],['mejorar','✍️ Mejorar un texto'],['corregir','📋 Corregir redacción']];
const JUEGOS=[['cruci','Crucigrama'],['sopa','Sopa de letras'],['bingo','Bingo'],['tarj','Tarjetas de estudio']];
const RUB0=[{nombre:'Idea central y contenido',max:5,desc:'Responde a la consigna con ideas claras y correctas'},{nombre:'Organización y coherencia',max:5,desc:'Inicio, desarrollo y cierre; conectores'},{nombre:'Ortografía y puntuación',max:5,desc:'Escribe correctamente y puntúa con sentido'},{nombre:'Vocabulario y estilo',max:5,desc:'Palabras precisas, variadas y adecuadas'}];
let Z={tab:'juego',gtipo:'aprendizaje',gclases:1,gtema:'',gctx:'',gtexto:'',guia:null,gia:false,grado:'',asig:'',tema:'',n:10,tj:'cruci',manual:'',items:[],juego:null,sol:false,busy:false,aviso:'',
 mtema:'',mtexto:'',mesq:'',mapa:null,
 mtx:'',mins:'',mres:'',tall:[],tsel:'',
 rub:JSON.parse(JSON.stringify(RUB0)),cons:'',red:'',corr:null,est:''};
async function load(){
  try{const r=await sb.from('talleres_preparados').select('id,titulo,grado,asignatura,contenido').order('created_at',{ascending:false}).limit(40);Z.tall=r.data||[]}catch(_){Z.tall=[]}
  const gs=(M.grados||[]);if(Z.grado===''&&gs.length===1)Z.grado=String(gs[0]);
  const as=(M.asignaturas||[]);if(!Z.asig&&as.length===1)Z.asig=as[0];
}
/* ---------- dictado por voz ---------- */
let REC=null;
function mic(k,id){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR)return toast('🎤','Tu navegador no permite dictado','Prueba con Chrome en el computador o en el celular Android.');
  if(REC){try{REC.stop()}catch(_){}REC=null;const b=document.getElementById('mic_'+k);if(b)b.style.background='#64748b';return}
  const r=new SR();r.lang='es-CO';r.continuous=true;r.interimResults=false;REC=r;
  const b=document.getElementById('mic_'+k);if(b)b.style.background='#dc2626';
  r.onresult=ev=>{let t='';for(let i=ev.resultIndex;i<ev.results.length;i++)if(ev.results[i].isFinal)t+=ev.results[i][0].transcript+' ';if(!t)return;Z[k]=(Z[k]?Z[k]+(/\s$/.test(Z[k])?'':' '):'')+t.trim();const x=document.getElementById(id);if(x)x.value=Z[k]};
  r.onend=()=>{REC=null;const b2=document.getElementById('mic_'+k);if(b2)b2.style.background='#64748b'};
  r.onerror=()=>{REC=null;const b2=document.getElementById('mic_'+k);if(b2)b2.style.background='#64748b'};
  try{r.start()}catch(_){}
}
const micB=(k,id)=>`<button id="mic_${k}" type="button" onclick="RIA.mic('${k}','${id}')" title="Dictar con la voz (pulsa otra vez para parar)" style="background:#64748b;color:#fff;border-radius:8px;padding:3px 9px;font-size:13px;font-weight:800">🎤 Dictar</button>`;
/* ---------- llamada a la IA ---------- */
/* Modelos de la plataforma para mejorar un texto (entorno manual) */
function mejorarModelo(t,ins){
  const i=String(ins||'').toLowerCase(),P=t.split(/\n{2,}/).map(x=>x.trim()).filter(Boolean);
  if(/acort|mitad|resum/.test(i)){const S=t.replace(/\s+/g,' ').match(/[^.!?]+[.!?]*/g)||[t];return S.slice(0,Math.max(1,Math.ceil(S.length/2))).join(' ').trim()}
  if(/actividad|pregunta/.test(i))return t.trim()+'\n\nActividades\n1. Explica con tus palabras la idea principal del texto.\n2. Escribe tres palabras clave y su significado.\n3. Crea un ejemplo propio relacionado con el tema y compártelo con el grupo.';
  if(/ampl|ejemplo|explic/.test(i))return t.trim()+'\n\nEjemplo\nEscribe aquí un ejemplo de la vida diaria que ayude a entender el tema.\n\nPara recordar\n• Idea principal:\n• Palabras clave:\n• Conclusión:';
  if(/sencill|claro|simple/.test(i))return 'Ideas clave\n'+P.map(p=>'• '+(p.replace(/\s+/g,' ').match(/[^.!?]+[.!?]?/)||[p])[0].trim()).join('\n')+'\n\n'+t.trim();
  if(/formal/.test(i))return t.replace(/\bpa'\b/gi,'para').replace(/\b(vamos a|vamos)\b/gi,'procederemos a').replace(/\s+/g,' ').trim();
  return t.replace(/[ \t]+/g,' ').replace(/\s+([,.;:!?])/g,'$1').replace(/([,.;:!?])(?=[^\s\d"')\]])/g,'$1 ').replace(/(^|[.!?]\s+)([a-záéíóúñ])/g,(m,a,b)=>a+b.toUpperCase()).trim();
}
async function ia(body){
  if(window.MODO&&MODO.sin()&&body.modo==='mejorar')return{ok:true,d:{texto:mejorarModelo(body.texto||'',body.instruccion)}};
  try{
    const r=await sb.functions.invoke('recursos-ia',{body});let d=r.data;
    if(r.error&&!d){try{d=await r.error.context.json()}catch(x){}}
    if(d&&d.ok)return{ok:true,d};
    if(d&&d.sin_clave)return{ok:false,msg:'La IA todavía no está activada por el administrador.'};
    if(d&&d.error)return{ok:false,msg:d.error};
    return{ok:false,msg:'No pude comunicarme con la IA.'};
  }catch(x){return{ok:false,msg:'No pude comunicarme con la IA.'}}
}
/* ---------- vista ---------- */
function view(){
  const tb=TABS.map(([k,t])=>`<button onclick="RIA.tab('${k}')" style="padding:8px 12px;border-radius:10px 10px 0 0;font-weight:800;font-size:13px;background:${Z.tab===k?'#d97706':'#f1f5f9'};color:${Z.tab===k?'#fff':'#334155'}">${t}</button>`).join('');
  return`<div style="display:grid;gap:14px"><div style="${card};background:linear-gradient(135deg,#fffbeb,#fef3c7)"><b style="font-size:18px">🎲 Recursos con IA</b><div style="font-size:13px;color:#475569;margin-top:4px">Juegos para el aula, mapas mentales, mejora de textos y corrección de redacciones con rúbrica. Todo se puede editar e imprimir. Puedes usar el micrófono 🎤 para dictar.</div></div>
  <div style="display:flex;gap:4px;flex-wrap:wrap;border-bottom:2px solid #e2e8f0">${tb}</div>${Z.aviso?`<div style="${card};background:#fffbeb;border-color:#fcd34d;font-size:13px">⚠️ ${e(Z.aviso)}</div>`:''}
  ${Z.tab==='guia'?vGuia():Z.tab==='juego'?vJuego():Z.tab==='mapa'?vMapa():Z.tab==='mejorar'?vMejorar():vCorregir()}</div>`}
const gsel=()=>`<select ${inp} onchange="RIA.set('grado',this.value)"><option value="">Grado…</option>${[0,1,2,3,4,5,6,7,8,9,10,11].map(g=>`<option value="${g}" ${String(Z.grado)===String(g)?'selected':''}>${g===0?'Transición':g+'°'}</option>`).join('')}</select>`;
const cab=(extra)=>`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">${gsel()}<input ${inp} placeholder="Asignatura" value="${e(Z.asig)}" oninput="RIA.set('asig',this.value,1)">${extra||''}</div>`;

/* ----- guías de trabajo (con IA o con plantilla) ----- */
const GTIPOS=[['aprendizaje','Guía de aprendizaje'],['practica','Guía de práctica o laboratorio'],['lectura','Lectura comprensiva'],['repaso','Repaso y refuerzo']];
function guiaPlantilla(){
  const t=Z.gtema.trim()||'[tema]';
  const prac=Z.gtipo==='practica',lec=Z.gtipo==='lectura';
  return{titulo:'Guía de '+(prac?'práctica':lec?'lectura':'trabajo')+': '+t,
   objetivo:'Al finalizar la guía, el estudiante estará en capacidad de [escribe aquí el objetivo de aprendizaje] sobre «'+t+'».',
   saberes_previos:['¿Qué sabes sobre «'+t+'»?','¿Dónde has visto o usado «'+t+'» en tu vida diaria?','Escribe una duda que tengas sobre «'+t+'».'],
   conceptos:lec?[{titulo:'Lectura',contenido:'[Pega aquí el texto que van a leer]',ejemplo:'Palabras para buscar en el diccionario: [escribe 3 a 5 palabras]'}]
     :[{titulo:'Concepto 1: [nombre]',contenido:'[Explica el concepto con tus palabras o toma la explicación del libro de texto]',ejemplo:'[Ejemplo concreto relacionado con «'+t+'»]'},{titulo:'Concepto 2: [nombre]',contenido:'[Explicación]',ejemplo:'[Ejemplo]'}],
   actividades:[{momento:'Inicio',descripcion:'Motivación: pregunta o situación que despierte el interés por «'+t+'» y revisión de los saberes previos.',tiempo:'10 min'},
     {momento:'Desarrollo',descripcion:prac?'Seguir el procedimiento: 1) [paso]  2) [paso]  3) [paso]. Registrar observaciones y resultados en una tabla.':lec?'Leer el texto en voz alta y por parejas. Responder: 1) preguntas literales [..], 2) inferenciales [..], 3) críticas [..].':'Resolver las actividades: 1) [actividad]  2) [actividad]  3) [actividad]. Trabajar de forma individual y luego compartir en parejas.',tiempo:'30 min'},
     {momento:'Cierre',descripcion:'Socializar respuestas, aclarar dudas y escribir una conclusión de dos o tres frases.',tiempo:'10 min'}],
   evaluacion:['Participa y cumple con las actividades de la guía.','Responde correctamente las preguntas sobre «'+t+'».','Presenta el trabajo ordenado, completo y a tiempo.'],
   recursos:['Cuaderno y lápiz','Libro de texto','[Otros recursos]'],
   autoevaluacion:['¿Qué aprendí hoy?','¿Qué fue lo más difícil y cómo lo resolví?','¿En qué puedo mejorar?']};
}
function guiaHtml(g){
  const li=a=>(a||[]).map(x=>`<li>${e(x)}</li>`).join('');
  return`<div id="ria_guia_doc" contenteditable="true" style="${card};line-height:1.55;outline:none" title="Puedes escribir sobre la guía para ajustarla">
  <table style="width:100%;font-size:13px;border-collapse:collapse;margin-bottom:10px"><tr><td><b>Institución:</b> ${e(M.school_name||'__________________')}</td><td><b>Docente:</b> ${e(M.full_name||'')}</td></tr><tr><td><b>Asignatura:</b> ${e(Z.asig||'__________')}</td><td><b>Grado:</b> ${Z.grado===''?'____':(+Z.grado===0?'Transición':Z.grado+'°')} &nbsp; <b>Fecha:</b> ____/____/______</td></tr><tr><td colspan="2"><b>Estudiante:</b> ______________________________ &nbsp; <b>Curso:</b> ______</td></tr></table>
  <h2 style="font-size:20px;font-weight:800;margin:6px 0">${e(g.titulo)}</h2>
  <h4 style="font-weight:800;margin-top:10px">🎯 Objetivo de aprendizaje</h4><p>${e(g.objetivo)}</p>
  <h4 style="font-weight:800;margin-top:10px">💭 Saberes previos</h4><ol style="margin-left:20px">${li(g.saberes_previos)}</ol>
  <h4 style="font-weight:800;margin-top:10px">📖 Conceptos</h4>${(g.conceptos||[]).map(c=>`<div style="margin:6px 0"><b>${e(c.titulo)}</b><p>${e(c.contenido)}</p><p><i>Ejemplo:</i> ${e(c.ejemplo)}</p></div>`).join('')}
  <h4 style="font-weight:800;margin-top:10px">✏️ Actividades</h4>${(g.actividades||[]).map(a=>`<p><b>${e(a.momento)}</b> <small>(${e(a.tiempo)})</small>: ${e(a.descripcion)}</p>`).join('')}
  <h4 style="font-weight:800;margin-top:10px">✅ Cómo se evalúa</h4><ul style="margin-left:20px">${li(g.evaluacion)}</ul>
  <h4 style="font-weight:800;margin-top:10px">🧰 Recursos</h4><ul style="margin-left:20px">${li(g.recursos)}</ul>
  <h4 style="font-weight:800;margin-top:10px">🪞 Autoevaluación</h4><ol style="margin-left:20px">${li(g.autoevaluacion)}</ol></div>`;
}
function vGuia(){
  return`<div style="${card}"><h3 style="font-weight:800">Guías de trabajo para tus estudiantes</h3>
  <div style="font-size:12.5px;color:#64748b;margin:2px 0 8px">Escribe el tema y crea la guía completa. Puedes ajustarla escribiendo directamente sobre ella, imprimirla o copiarla.</div>
  ${cab(`<select ${inp} onchange="RIA.set('gtipo',this.value)">${GTIPOS.map(([k,t])=>`<option value="${k}" ${Z.gtipo===k?'selected':''}>${t}</option>`).join('')}</select><input ${inp} type="number" min="1" max="6" value="${Z.gclases}" title="Número de clases" placeholder="Clases" oninput="RIA.set('gclases',this.value,1)">`)}
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Tema de la guía</label><div style="display:flex;gap:6px"><input ${inp} id="ria_gtema" placeholder="Ej.: Fracciones equivalentes, La célula, El texto narrativo" value="${e(Z.gtema)}" oninput="RIA.set('gtema',this.value,1)">${micB('gtema','ria_gtema')}</div>
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Contexto del grupo <small style="color:#64748b">(opcional: región, intereses, nivel)</small></label><input ${inp} placeholder="Ej.: Zona rural, les gusta el fútbol" value="${e(Z.gctx)}" oninput="RIA.set('gctx',this.value,1)">
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Texto base <small style="color:#64748b">(opcional: pega el contenido que debe usar la guía)</small></label><textarea rows="3" ${inp} oninput="RIA.set('gtexto',this.value,1)">${e(Z.gtexto)}</textarea>
  <div class="ac-actions" style="margin-top:10px"><button class="ac-btn ac-ia" onclick="RIA.guiaIA()">${Z.gia?'⏳ Creando…':'✨ Crear guía con IA'}</button><button class="ac-btn ac-sec" onclick="RIA.guiaPlt()">📝 Usar plantilla de guía</button></div></div>
  ${Z.guia?`<div class="ac-actions"><button class="ac-btn ac-ok" onclick="RIA.guiaImp()">🖨️ Imprimir guía</button><button class="ac-btn ac-neu" onclick="RIA.guiaCopia()">📋 Copiar texto</button></div>${guiaHtml(Z.guia)}`:''}`;
}
async function guiaIA(){
  if(!Z.gtema.trim())return toast('⚠️','Escribe el tema de la guía','');
  if(Z.gia)return;Z.gia=true;Z.aviso='';R();
  try{
    const r=await sb.functions.invoke('guia-ia',{body:{tema:Z.gtema,grado:Z.grado===''?null:+Z.grado,asignatura:Z.asig,tipo:Z.gtipo,clases:+Z.gclases||1,contexto:Z.gctx,texto:Z.gtexto}});
    const d=r.data||{};
    if(r.error||d.error||d.sin_clave){Z.aviso=(d.error||(d.sin_clave?'La IA todavía no está activada.':'No se pudo crear la guía.'))+' Te dejé la plantilla para que la completes.';Z.guia=guiaPlantilla()}
    else Z.guia=d;
  }catch(x){Z.aviso='No se pudo crear la guía con IA ('+(x.message||'error')+'). Te dejé la plantilla para que la completes.';Z.guia=guiaPlantilla()}
  Z.gia=false;R();
}
const guiaTxt=()=>{const d=document.getElementById('ria_guia_doc');return d?d.innerText:''};
/* ----- juegos ----- */
function vJuego(){
  return`<div style="${card}"><h3 style="font-weight:800">1. Elige el juego y las palabras</h3>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${JUEGOS.map(([k,t])=>`<button onclick="RIA.set('tj','${k}')" style="padding:7px 12px;border-radius:10px;font-weight:800;font-size:13px;border:2px solid ${Z.tj===k?'#d97706':'#e2e8f0'};background:${Z.tj===k?'#fffbeb':'#fff'}">${t}</button>`).join('')}</div>
  ${cab(`<input ${inp} type="number" min="6" max="20" value="${Z.n}" title="Cantidad de palabras" oninput="RIA.set('n',this.value,1)">`)}
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Tema</label><div style="display:flex;gap:6px"><input ${inp} id="ria_tema" placeholder="Ej.: La célula, Los verbos, La Revolución Francesa" value="${e(Z.tema)}" oninput="RIA.set('tema',this.value,1)">${micB('tema','ria_tema')}</div>
  <div style="margin:8px 0">${btn('#d97706',Z.busy?'⏳ Creando…':'✨ Crear las palabras con IA','onclick="RIA.pal()"')}</div>
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">O escribe tus propias palabras (una por línea, con la pista después de dos puntos)</label>
  <textarea id="ria_man" rows="5" ${inp} placeholder="mitocondria: Orgánulo que produce energía&#10;núcleo: Guarda el ADN de la célula" oninput="RIA.set('manual',this.value,1)">${e(Z.manual)}</textarea>
  <div style="margin-top:8px">${btn('#16a34a','🎲 Armar el juego con mis palabras','onclick="RIA.manualJuego()"')}</div></div>
  ${Z.items.length?vItems():''}${Z.juego?vJuegoRes():''}`}
function vItems(){return`<div style="${card}"><h3 style="font-weight:800">2. Palabras y pistas (puedes corregirlas)</h3>${Z.items.map((x,i)=>`<div style="display:flex;gap:6px;margin-top:6px"><input ${inp} style="max-width:170px;border:1px solid #cbd5e1;border-radius:8px;padding:6px;font-weight:700" value="${e(x.palabra)}" oninput="RIA.item(${i},'palabra',this.value)"><input ${inp} style="flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:6px" value="${e(x.pista)}" oninput="RIA.item(${i},'pista',this.value)"><button onclick="RIA.quitar(${i})" style="color:#dc2626;font-weight:800">✕</button></div>`).join('')}<div style="margin-top:10px">${btn('#16a34a','🎲 Armar el juego','onclick="RIA.armar()"')}</div></div>`}
/* sopa de letras */
function sopa(words){
  const L=words.map(w=>clean(w.palabra)).filter(w=>w.length>=3);
  const maxl=Math.max(...L.map(w=>w.length),6),tot=L.reduce((s,w)=>s+w.length,0);
  const N=Math.min(22,Math.max(12,maxl+2,Math.ceil(Math.sqrt(tot*2.4))));
  const dirs=Number(Z.grado)>0&&Number(Z.grado)<=3?[[0,1],[1,0]]:[[0,1],[1,0],[1,1],[0,-1],[-1,0],[-1,-1],[1,-1],[-1,1]];
  const G=Array.from({length:N},()=>Array(N).fill('')),S=Array.from({length:N},()=>Array(N).fill(0)),pl=[],no=[];
  L.slice().sort((a,b)=>b.length-a.length).forEach(w=>{
    for(let t=0;t<400;t++){const d=dirs[rnd(dirs.length)],r=rnd(N),c=rnd(N),er=r+d[0]*(w.length-1),ec=c+d[1]*(w.length-1);
      if(er<0||er>=N||ec<0||ec>=N)continue;let ok=true;for(let i=0;i<w.length;i++){const x=G[r+d[0]*i][c+d[1]*i];if(x&&x!==w[i]){ok=false;break}}
      if(!ok)continue;for(let i=0;i<w.length;i++){G[r+d[0]*i][c+d[1]*i]=w[i];S[r+d[0]*i][c+d[1]*i]=1}pl.push(w);return}
    no.push(w)});
  const AB='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!G[r][c])G[r][c]=AB[rnd(AB.length)];
  return{tipo:'sopa',G,S,N,pl:pl.sort(),no};
}
/* crucigrama */
function cruci(items){
  const W=items.map(x=>({w:clean(x.palabra),pista:x.pista})).filter(x=>x.w.length>=3).sort((a,b)=>b.w.length-a.w.length);
  if(!W.length)return null;
  let best=null;
  for(let intento=0;intento<80;intento++){
    const cells=new Map(),pl=[],no=[];const key=(r,c)=>r+','+c;
    const can=(w,r,c,h)=>{const dr=h?0:1,dc=h?1:0;let cross=0;
      if(cells.has(key(r-dr,c-dc))||cells.has(key(r+dr*w.length,c+dc*w.length)))return -1;
      for(let i=0;i<w.length;i++){const rr=r+dr*i,cc=c+dc*i,x=cells.get(key(rr,cc));
        if(x){if(x!==w[i])return -1;cross++}
        else{if(cells.has(key(rr+dc,cc+dr))||cells.has(key(rr-dc,cc-dr)))return -1}}
      return cross};
    const put=(o,r,c,h)=>{const dr=h?0:1,dc=h?1:0;for(let i=0;i<o.w.length;i++)cells.set(key(r+dr*i,c+dc*i),o.w[i]);pl.push({...o,r,c,h})};
    const ord=W.slice();if(intento)ord.sort(()=>Math.random()-.5);
    put(ord[0],0,0,true);
    ord.slice(1).forEach(o=>{let bs=null;const w=o.w;
      pl.forEach(p=>{for(let i=0;i<w.length;i++)for(let j=0;j<p.w.length;j++)if(w[i]===p.w[j]){const h=!p.h,rr=h?p.r+j:p.r-i,cc=h?p.c-i:p.c+j;const k=can(w,rr,cc,h);if(k>0&&(!bs||k>bs.k))bs={k,r:rr,c:cc,h}}});
      if(bs)put(o,bs.r,bs.c,bs.h);else no.push(o)});
    let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;cells.forEach((v,k)=>{const[r,c]=k.split(',').map(Number);a0=Math.min(a0,r);a1=Math.max(a1,r);b0=Math.min(b0,c);b1=Math.max(b1,c)});const area=(a1-a0+1)*(b1-b0+1)+Math.abs((a1-a0)-(b1-b0))*3;
    if(!best||pl.length>best.pl.length||(pl.length===best.pl.length&&area<best.area))best={pl,no,cells,area};
  }
  const {pl,no,cells}=best;let r0=1e9,c0=1e9,r1=-1e9,c1=-1e9;[...cells.keys()].forEach(k=>{const[r,c]=k.split(',').map(Number);r0=Math.min(r0,r);c0=Math.min(c0,c);r1=Math.max(r1,r);c1=Math.max(c1,c)});
  const H=r1-r0+1,Wd=c1-c0+1,G=Array.from({length:H},()=>Array(Wd).fill(''));cells.forEach((v,k)=>{const[r,c]=k.split(',').map(Number);G[r-r0][c-c0]=v});
  const starts=pl.map(p=>({...p,r:p.r-r0,c:p.c-c0})).sort((a,b)=>a.r-b.r||a.c-b.c);const num={};let n=0;
  starts.forEach(p=>{const k=p.r+','+p.c;if(!num[k])num[k]=++n;p.n=num[k]});
  return{tipo:'cruci',G,H,Wd,num,across:starts.filter(p=>p.h).sort((a,b)=>a.n-b.n),down:starts.filter(p=>!p.h).sort((a,b)=>a.n-b.n),no:no.map(x=>x.w)};
}
function bingo(items){
  const W=items.map(x=>({w:x.palabra.trim(),pista:x.pista})).filter(x=>x.w);if(W.length<9)return{tipo:'bingo',err:'Para el bingo necesitas al menos 9 palabras.'};
  const cards=[];for(let k=0;k<6;k++){const s=W.slice().sort(()=>Math.random()-.5).slice(0,9);cards.push(s.map(x=>x.w))}
  return{tipo:'bingo',cards,W};
}
function armar(){
  const it=Z.items.filter(x=>clean(x.palabra).length>=3);
  if(it.length<4)return toast('⚠️','Faltan palabras','Necesitas al menos 4 palabras con 3 letras o más.');
  Z.sol=false;
  Z.juego=Z.tj==='sopa'?sopa(it):Z.tj==='cruci'?cruci(it):Z.tj==='bingo'?bingo(it):{tipo:'tarj',W:it};
  if(!Z.juego)toast('⚠️','No pude armar el juego','Revisa las palabras.');
  R();setTimeout(()=>{const x=document.getElementById('ria_res');if(x)x.scrollIntoView({behavior:'smooth'})},80);
}
function vJuegoRes(){const J=Z.juego;
  return`<div id="ria_res" style="${card}"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px"><h3 style="font-weight:800;flex:1">3. Tu juego</h3>${J.tipo!=='tarj'&&J.tipo!=='bingo'?btn('#64748b',Z.sol?'🙈 Ocultar respuestas':'👁 Ver respuestas','onclick="RIA.sol()"'):''}${btn('#475569','🖨 Imprimir sin respuestas','onclick="RIA.imp(false)"')}${J.tipo==='sopa'||J.tipo==='cruci'?btn('#0d9488','🖨 Imprimir con respuestas','onclick="RIA.imp(true)"'):''}${btn('#d97706','🔀 Armar otra vez','onclick="RIA.armar()"')}</div>${juegoHtml(J,Z.sol)}</div>`}
function juegoHtml(J,sol){
  const T=Z.tema||'Juego';
  if(J.tipo==='sopa'){const f=Math.max(11,Math.min(22,Math.floor(560/J.N)));return`<table style="border-collapse:collapse;margin:0 auto">${J.G.map((row,r)=>'<tr>'+row.map((x,c)=>`<td style="width:${f+6}px;height:${f+6}px;text-align:center;border:1px solid #cbd5e1;font:700 ${f}px sans-serif;${sol&&J.S[r][c]?'background:#fde68a':''}">${x}</td>`).join('')+'</tr>').join('')}</table><div style="margin-top:10px;font-size:13px"><b>Encuentra ${J.pl.length} palabras:</b> ${J.pl.map(e).join(' · ')}</div>${J.no.length?`<div style="color:#b45309;font-size:12px;margin-top:4px">No cupieron: ${J.no.map(e).join(', ')}. Usa «Armar otra vez».</div>`:''}`}
  if(J.tipo==='cruci'){const cs=Math.max(22,Math.min(34,Math.floor(560/J.Wd)));return`<table style="border-collapse:collapse;margin:0 auto">${J.G.map((row,r)=>'<tr>'+row.map((x,c)=>x?`<td style="position:relative;width:${cs}px;height:${cs}px;border:1.5px solid #0f172a;background:#fff;text-align:center;font:700 ${cs*0.55}px sans-serif">${J.num[r+','+c]?`<span style="position:absolute;left:2px;top:0;font:700 9px sans-serif;color:#b45309">${J.num[r+','+c]}</span>`:''}${sol?x:''}</td>`:`<td style="width:${cs}px;height:${cs}px"></td>`).join('')+'</tr>').join('')}</table>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-top:12px;font-size:13px"><div><b>Horizontales →</b><ol style="list-style:none;padding:0">${J.across.map(p=>`<li><b>${p.n}.</b> ${e(p.pista)} <span style="color:#64748b">(${p.w.length})</span></li>`).join('')}</ol></div><div><b>Verticales ↓</b><ol style="list-style:none;padding:0">${J.down.map(p=>`<li><b>${p.n}.</b> ${e(p.pista)} <span style="color:#64748b">(${p.w.length})</span></li>`).join('')}</ol></div></div>${J.no.length?`<div style="color:#b45309;font-size:12px;margin-top:6px">No cupieron: ${J.no.map(e).join(', ')}. Usa «Armar otra vez».</div>`:''}`}
  if(J.tipo==='bingo'){if(J.err)return`<div style="color:#b91c1c">${e(J.err)}</div>`;return`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">${J.cards.map((cd,i)=>`<div style="border:2px solid #0f172a;border-radius:10px;padding:6px"><div style="text-align:center;font-weight:800;font-size:12px">BINGO · cartón ${i+1}</div><table style="width:100%;border-collapse:collapse;margin-top:4px">${[0,1,2].map(r=>'<tr>'+[0,1,2].map(c=>`<td style="border:1px solid #475569;height:44px;text-align:center;font:700 12px sans-serif">${e(cd[r*3+c])}</td>`).join('')+'</tr>').join('')}</table></div>`).join('')}</div><div style="margin-top:12px;font-size:13px"><b>Pistas para cantar (el docente las lee; los estudiantes marcan la palabra):</b><ol>${J.W.map(x=>`<li>${e(x.pista)} <span style="color:#64748b">→ ${e(x.w)}</span></li>`).join('')}</ol></div>`}
  return`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">${J.W.map(x=>`<div style="border:1.5px dashed #94a3b8;border-radius:10px;padding:10px;min-height:110px"><div style="font-size:13px">${e(x.pista)}</div><div style="border-top:1px dashed #cbd5e1;margin-top:10px;padding-top:6px;font-weight:800;color:#b45309">${e(x.palabra)}</div></div>`).join('')}</div><div style="font-size:12px;color:#64748b;margin-top:6px">Imprime, recorta y dobla por la línea punteada: pista adelante, respuesta atrás.</div>`}
function printWin(titulo,html){
  const w=window.open('','_blank');if(!w)return toast('⚠️','El navegador bloqueó la ventana','Permite las ventanas emergentes para imprimir.');
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${e(titulo)}</title><style>body{font-family:Arial,sans-serif;font-size:12pt;margin:18mm}h1{font-size:17pt;margin:0 0 4px}table{border-collapse:collapse}.b{page-break-inside:avoid}@media print{button{display:none}}</style></head><body><h1>${e(titulo)}</h1><div style="font-size:10pt;color:#475569;margin-bottom:10px">${e(M.full_name||'')} · ${e(Z.asig||'')} ${Z.grado!==''?'· Grado '+(Z.grado==0?'Transición':Z.grado+'°'):''} · Nombre del estudiante: ______________________</div>${html}<script>setTimeout(()=>print(),300)<\/script></body></html>`);w.document.close();
}
function imp(sol){const J=Z.juego;if(!J)return;const nm={sopa:'Sopa de letras',cruci:'Crucigrama',bingo:'Bingo',tarj:'Tarjetas de estudio'}[J.tipo];printWin(nm+(Z.tema?': '+Z.tema:'')+(sol?' (respuestas)':''),juegoHtml(J,sol))}
async function pal(){
  if(Z.busy)return;if(!Z.tema.trim())return toast('⚠️','Escribe el tema','');if(Z.grado==='')return toast('⚠️','Elige el grado','');
  Z.busy=true;Z.aviso='';R();
  const r=await ia({modo:'juego',tema:Z.tema,grado:+Z.grado,asignatura:Z.asig,n:Math.min(20,Math.max(6,+Z.n||10))});
  Z.busy=false;
  if(r.ok){Z.items=(r.d.items||[]).map(x=>({palabra:String(x.palabra||'').replace(/\s+/g,''),pista:String(x.pista||'')}));Z.juego=null}
  else Z.aviso=r.msg+' Puedes escribir tus propias palabras abajo y armar el juego igual.';
  R();
}
function manualJuego(){
  const it=Z.manual.split(/\n/).map(l=>l.trim()).filter(Boolean).map(l=>{const i=l.indexOf(':');return i>0?{palabra:l.slice(0,i).trim().replace(/\s+/g,''),pista:l.slice(i+1).trim()}:{palabra:l.replace(/\s+/g,''),pista:'(sin pista)'}});
  if(it.length<4)return toast('⚠️','Escribe al menos 4 palabras','Una por línea: palabra: pista');
  Z.items=it;armar();
}
/* ----- mapa mental ----- */
function vMapa(){
  return`<div style="${card}"><h3 style="font-weight:800">Mapa mental y resumen</h3>${cab()}
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Tema</label><div style="display:flex;gap:6px"><input ${inp} id="ria_mt" placeholder="Ej.: El ciclo del agua" value="${e(Z.mtema)}" oninput="RIA.set('mtema',this.value,1)">${micB('mtema','ria_mt')}</div>
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Texto base (opcional: pega aquí la lectura o tus apuntes y la IA solo usará esa información)</label><textarea id="ria_mx" rows="5" ${inp} oninput="RIA.set('mtexto',this.value,1)">${e(Z.mtexto)}</textarea><div style="margin-top:4px">${micB('mtexto','ria_mx')}</div>
  <div style="margin:8px 0">${btn('#d97706',Z.busy?'⏳ Creando…':'✨ Crear con IA','onclick="RIA.mapaIA()"')}</div>
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">O arma tu propio esquema (primera línea = idea central; «- » rama; «-- » idea de la rama)</label>
  <textarea id="ria_me" rows="6" ${inp} placeholder="El ciclo del agua&#10;- Evaporación&#10;-- Calor del sol&#10;-- Océanos y ríos&#10;- Condensación" oninput="RIA.set('mesq',this.value,1)">${e(Z.mesq)}</textarea><div style="margin-top:8px">${btn('#16a34a','🧠 Dibujar mi esquema','onclick="RIA.mapaMan()"')}</div></div>
  ${Z.mapa?vMapaRes():''}`}
function wrap(t,n){const w=String(t).split(/\s+/),o=[];let l='';w.forEach(x=>{if((l+' '+x).trim().length>n&&l){o.push(l);l=x}else l=(l+' '+x).trim()});if(l)o.push(l);return o.slice(0,3)}
function mapaSvg(m){
  const W=860,H=560,cx=W/2,cy=H/2,n=m.ramas.length||1,COL=['#d97706','#6366f1','#16a34a','#ef4444','#0ea5e9','#a855f7'];let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;background:#fff;border:1px solid #e2e8f0;border-radius:12px;font-family:Arial,sans-serif">`;
  const T=(x,y,t,sz,c,an,b)=>wrap(t,sz>13?16:22).map((l,i,a)=>`<text x="${x}" y="${y+(i-(a.length-1)/2)*(sz+2)+sz/3}" font-size="${sz}" text-anchor="${an||'middle'}" fill="${c}" ${b?'font-weight="700"':''}>${e(l)}</text>`).join('');
  m.ramas.forEach((r,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,c=COL[i%6],bx=cx+Math.cos(a)*170,by=cy+Math.sin(a)*150;s+=`<line x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="4"/>`;
    const k=r.hijos.length;r.hijos.forEach((h,j)=>{const sp=0.5,aa=a+(j-(k-1)/2)*sp/Math.max(1,k/2),hx=cx+Math.cos(aa)*320,hy=cy+Math.sin(aa)*215;s+=`<line x1="${bx}" y1="${by}" x2="${hx}" y2="${hy}" stroke="${c}" stroke-width="1.5"/>`+T(hx+(Math.cos(aa)>=0?8:-8),hy,h,11,'#0f172a',Math.cos(aa)>=0?'start':'end')});
    s+=`<rect x="${bx-62}" y="${by-18}" width="124" height="36" rx="18" fill="${c}"/>`+T(bx,by,r.titulo,11,'#fff','middle',1)});
  s+=`<ellipse cx="${cx}" cy="${cy}" rx="92" ry="44" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>`+T(cx,cy,m.centro,14,'#451a03','middle',1)+'</svg>';return s}
function vMapaRes(){const m=Z.mapa;return`<div style="${card}"><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px"><h3 style="font-weight:800;flex:1">Tu mapa mental</h3>${btn('#475569','🖨 Imprimir','onclick="RIA.impMapa()"')}</div>${mapaSvg(m)}${m.resumen?`<h4 style="font-weight:800;margin-top:12px">Resumen</h4><textarea id="ria_rs" rows="5" ${inp} oninput="RIA.resu(this.value)">${e(m.resumen)}</textarea>`:''}</div>`}
async function mapaIA(){
  if(Z.busy)return;if(!Z.mtema.trim()&&!Z.mtexto.trim())return toast('⚠️','Escribe el tema o pega un texto','');if(Z.grado==='')return toast('⚠️','Elige el grado','');
  Z.busy=true;Z.aviso='';R();
  const r=await ia({modo:'mapa',tema:Z.mtema,texto:Z.mtexto,grado:+Z.grado,asignatura:Z.asig});Z.busy=false;
  if(r.ok)Z.mapa={centro:String(r.d.centro||Z.mtema),ramas:(r.d.ramas||[]).slice(0,6).map(x=>({titulo:String(x.titulo||''),hijos:(x.hijos||[]).slice(0,4).map(String)})),resumen:String(r.d.resumen||'')};
  else Z.aviso=r.msg+' Puedes armar tu propio esquema abajo.';
  R();
}
function mapaMan(){
  const L=Z.mesq.split(/\n/).map(x=>x.trim()).filter(Boolean);if(L.length<3)return toast('⚠️','Escribe al menos la idea central y dos ramas','');
  const m={centro:L[0],ramas:[],resumen:''};L.slice(1).forEach(l=>{if(l.startsWith('--'))(m.ramas[m.ramas.length-1]||{hijos:[]}).hijos.push(l.replace(/^-+\s*/,''));else if(l.startsWith('-'))m.ramas.push({titulo:l.replace(/^-+\s*/,''),hijos:[]})});
  if(!m.ramas.length)return toast('⚠️','Escribe las ramas con «- »','');m.ramas=m.ramas.slice(0,6);Z.mapa=m;R();
}
function impMapa(){const m=Z.mapa;if(!m)return;printWin('Mapa mental: '+m.centro,mapaSvg(m)+(m.resumen?`<h3>Resumen</h3><p style="text-align:justify">${e(m.resumen)}</p>`:''))}
/* ----- mejorar texto ----- */
const INS=[['Hazlo más sencillo y claro para el grado'],['Acórtalo a la mitad conservando lo esencial'],['Amplíalo con más explicación y ejemplos'],['Agrega 3 actividades o preguntas al final'],['Cámbialo a un tono más formal'],['Corrige ortografía y redacción sin cambiar el contenido'],['Hazlo más motivador y cercano a los estudiantes']];
function tallerTexto(t){const c=t.contenido||{};let s=(t.titulo||'Taller')+'\n';if(c.instrucciones)s+=c.instrucciones+'\n';(c.actividades||[]).forEach((a,i)=>{s+='\n'+(i+1)+'. '+a.enunciado;(a.opciones||[]).forEach((o,j)=>{s+='\n   '+'ABCD'[j]+') '+o});if(a.respuesta)s+='\n   Respuesta: '+a.respuesta});return s}
function vMejorar(){
  return`<div style="${card}"><h3 style="font-weight:800">Mejorar un texto con IA</h3>${cab()}
  ${Z.tall.length?`<label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Traer uno de mis talleres guardados</label><select ${inp} onchange="RIA.tomaT(this.value)"><option value="">— elegir —</option>${Z.tall.map(t=>`<option value="${e(t.id)}" ${Z.tsel===t.id?'selected':''}>${e(t.titulo)}</option>`).join('')}</select>`:''}
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Texto (pega una clase, un taller, una guía o una lectura)</label><textarea id="ria_tx" rows="8" ${inp} oninput="RIA.set('mtx',this.value,1)">${e(Z.mtx)}</textarea><div style="margin-top:4px">${micB('mtx','ria_tx')}</div>
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">¿Qué quieres que haga la IA?</label><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">${INS.map((x,i)=>`<button onclick="RIA.ins(${i})" style="padding:5px 9px;border-radius:999px;border:1.5px solid #fcd34d;background:#fffbeb;font-size:12px;font-weight:700">${e(x[0])}</button>`).join('')}</div>
  <div style="display:flex;gap:6px"><input ${inp} id="ria_ins" placeholder="Escribe tu instrucción o elige una de arriba" value="${e(Z.mins)}" oninput="RIA.set('mins',this.value,1)">${micB('mins','ria_ins')}</div>
  <div style="margin-top:8px">${btn('#d97706',Z.busy?'⏳ Mejorando…':'✨ Mejorar con IA','onclick="RIA.mejora()"')}</div></div>
  ${Z.mres?`<div style="${card}"><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px"><h3 style="font-weight:800;flex:1">Resultado (puedes editarlo)</h3>${btn('#16a34a','↩ Usar como texto','onclick="RIA.usar()"')}${btn('#0d9488','📋 Copiar','onclick="RIA.copiar()"')}${btn('#475569','🖨 Imprimir','onclick="RIA.impTxt()"')}</div><textarea id="ria_out" rows="12" ${inp} oninput="RIA.set('mres',this.value,1)">${e(Z.mres)}</textarea></div>`:''}`}
async function mejora(){
  if(Z.busy)return;if(!Z.mtx.trim())return toast('⚠️','Pega o escribe el texto','');if(!Z.mins.trim())return toast('⚠️','Dime qué quieres que haga la IA','');
  Z.busy=true;Z.aviso='';R();
  const r=await ia({modo:'mejorar',texto:Z.mtx,instruccion:Z.mins,grado:Z.grado===''?-1:+Z.grado,asignatura:Z.asig});Z.busy=false;
  if(r.ok)Z.mres=String(r.d.texto||'');else Z.aviso=r.msg;R();
}
/* ----- corregir redacción ----- */
function vCorregir(){
  return`<div style="${card}"><h3 style="font-weight:800">Corregir una redacción con rúbrica</h3>${cab()}
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Rúbrica (criterio · puntaje máximo · qué se espera)</label>
  ${Z.rub.map((r,i)=>`<div style="display:flex;gap:6px;margin-top:6px"><input ${inp} style="flex:1.2;border:1px solid #cbd5e1;border-radius:8px;padding:6px;font-weight:700" value="${e(r.nombre)}" oninput="RIA.rb(${i},'nombre',this.value)"><input type="number" min="1" max="20" style="width:64px;border:1px solid #cbd5e1;border-radius:8px;padding:6px" value="${r.max}" oninput="RIA.rb(${i},'max',this.value)"><input ${inp} style="flex:2;border:1px solid #cbd5e1;border-radius:8px;padding:6px" value="${e(r.desc)}" oninput="RIA.rb(${i},'desc',this.value)"><button onclick="RIA.rbq(${i})" style="color:#dc2626;font-weight:800">✕</button></div>`).join('')}
  <div style="margin-top:6px">${btn('#64748b','➕ Agregar criterio','onclick="RIA.rba()"')}</div>
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Consigna que recibió el estudiante (opcional)</label><textarea id="ria_cs" rows="2" ${inp} oninput="RIA.set('cons',this.value,1)">${e(Z.cons)}</textarea>
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Nombre del estudiante (opcional)</label><input ${inp} value="${e(Z.est)}" oninput="RIA.set('est',this.value,1)">
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Redacción del estudiante (copia y pega el texto)</label><textarea id="ria_rd" rows="9" ${inp} oninput="RIA.set('red',this.value,1)">${e(Z.red)}</textarea><div style="margin-top:4px">${micB('red','ria_rd')}</div>
  <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">${btn('#d97706',Z.busy?'⏳ Corrigiendo…':'✨ Proponer corrección con IA','onclick="RIA.corrige()"')}${btn('#16a34a','✍️ Corregir yo mismo','onclick="RIA.corrMan()"')}</div><div style="font-size:12px;color:#64748b;margin-top:4px">La IA solo propone: tú puedes cambiar cualquier puntaje o comentario antes de imprimir.</div></div>
  ${Z.corr?vCorr():''}`}
function totales(){const c=Z.corr;let t=0,m=0;c.criterios.forEach(x=>{t+=Math.min(x.max,Math.max(0,+x.puntaje||0));m+=x.max});return{t,m,nota:m?Math.round(t/m*50)/10:0}}
function vCorr(){const c=Z.corr,T=totales();
  return`<div id="ria_cr" style="${card}"><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px"><h3 style="font-weight:800;flex:1">Corrección${Z.est?' de '+e(Z.est):''}</h3>${btn('#0d9488','📋 Copiar retroalimentación','onclick="RIA.copiarCorr()"')}${btn('#475569','🖨 Imprimir','onclick="RIA.impCorr()"')}</div>
  <table style="width:100%;border-collapse:collapse;font-size:13px"><tr style="background:#f1f5f9"><th style="padding:6px;text-align:left">Criterio</th><th style="padding:6px;width:90px">Puntaje</th><th style="padding:6px;text-align:left">Comentario</th></tr>${c.criterios.map((x,i)=>`<tr style="border-top:1px solid #e2e8f0"><td style="padding:6px;font-weight:700;vertical-align:top">${e(x.nombre)}</td><td style="padding:6px;text-align:center;vertical-align:top"><input type="number" min="0" max="${x.max}" step="0.5" value="${x.puntaje}" style="width:56px;border:1px solid #cbd5e1;border-radius:6px;padding:4px" oninput="RIA.pt(${i},this.value)"> / ${x.max}</td><td style="padding:6px"><textarea rows="2" ${inp} oninput="RIA.cm(${i},this.value)">${e(x.comentario)}</textarea></td></tr>`).join('')}</table>
  <div id="ria_tot" style="margin-top:10px;font-weight:800;font-size:15px">Total: ${T.t} / ${T.m} · Nota: ${String(T.nota.toFixed(1)).replace('.',',')} (escala 0 a 5)</div>
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Fortalezas</label><textarea rows="2" ${inp} oninput="RIA.cset('fortalezas',this.value)">${e(c.fortalezas)}</textarea>
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Aspectos por mejorar</label><textarea rows="2" ${inp} oninput="RIA.cset('mejoras',this.value)">${e(c.mejoras)}</textarea>
  <label style="display:block;font-weight:700;font-size:13px;margin-top:8px">Retroalimentación para el estudiante</label><textarea rows="4" ${inp} oninput="RIA.cset('retro',this.value)">${e(c.retro)}</textarea></div>`}
async function corrige(){
  if(Z.busy)return;if(!Z.red.trim())return toast('⚠️','Pega la redacción del estudiante','');if(Z.grado==='')return toast('⚠️','Elige el grado','');
  const rub=Z.rub.filter(r=>r.nombre.trim());if(!rub.length)return toast('⚠️','La rúbrica no tiene criterios','');
  Z.busy=true;Z.aviso='';R();
  const r=await ia({modo:'corregir',texto:Z.red,consigna:Z.cons,rubrica:rub,grado:+Z.grado,asignatura:Z.asig});Z.busy=false;
  if(r.ok){const d=r.d;Z.corr={criterios:rub.map((q,i)=>{const x=(d.criterios||[]).find(y=>String(y.nombre).trim()===q.nombre.trim())||(d.criterios||[])[i]||{};return{nombre:q.nombre,max:+q.max||5,puntaje:Math.min(+q.max||5,Math.max(0,+x.puntaje||0)),comentario:String(x.comentario||'')}}),fortalezas:String(d.fortalezas||''),mejoras:String(d.mejoras||''),retro:String(d.retroalimentacion||'')}}
  else Z.aviso=r.msg+' Puedes usar «Corregir yo mismo».';
  R();
}
function corrMan(){const rub=Z.rub.filter(r=>r.nombre.trim());if(!rub.length)return toast('⚠️','La rúbrica no tiene criterios','');Z.corr={criterios:rub.map(q=>({nombre:q.nombre,max:+q.max||5,puntaje:0,comentario:''})),fortalezas:'',mejoras:'',retro:''};R()}
const corrTxt=()=>{const c=Z.corr,T=totales();return(Z.est?'Estudiante: '+Z.est+'\n':'')+c.criterios.map(x=>'• '+x.nombre+': '+x.puntaje+'/'+x.max+(x.comentario?' — '+x.comentario:'')).join('\n')+'\nTotal: '+T.t+'/'+T.m+' · Nota: '+T.nota.toFixed(1).replace('.',',')+(c.fortalezas?'\nFortalezas: '+c.fortalezas:'')+(c.mejoras?'\nPor mejorar: '+c.mejoras:'')+(c.retro?'\n'+c.retro:'')};
function copia(t){try{navigator.clipboard.writeText(t);toast('📋','Copiado','Ya puedes pegarlo donde quieras.')}catch(_){toast('⚠️','No pude copiar','Selecciona el texto y copia con Ctrl+C.')}}
/* ---------- API pública ---------- */
return{load,view,mic,guiaIA,guiaPlt(){if(!Z.gtema.trim())return toast('⚠️','Escribe el tema de la guía','');Z.aviso='';Z.guia=guiaPlantilla();R()},guiaImp(){const d=document.getElementById('ria_guia_doc');if(d)printWin(Z.guia.titulo,d.innerHTML)},guiaCopia(){copia(guiaTxt())},
 tab(k){Z.tab=k;Z.aviso='';R()},
 set(k,v,q){Z[k]=v;if(!q)R()},
 item(i,k,v){Z.items[i][k]=v},quitar(i){Z.items.splice(i,1);R()},
 pal,manualJuego,armar,sol(){Z.sol=!Z.sol;R()},imp,impMapa,
 mapaIA,mapaMan,resu(v){if(Z.mapa)Z.mapa.resumen=v},
 mejora,ins(i){Z.mins=INS[i][0];R()},tomaT(id){Z.tsel=id;const t=Z.tall.find(x=>x.id===id);if(t){Z.mtx=tallerTexto(t);if(t.grado!=null&&Z.grado==='')Z.grado=String(t.grado);if(t.asignatura&&!Z.asig)Z.asig=t.asignatura}R()},
 usar(){Z.mtx=Z.mres;Z.mres='';R()},copiar(){copia(Z.mres)},impTxt(){printWin('Texto mejorado','<div style="white-space:pre-wrap;text-align:justify;line-height:1.5">'+e(Z.mres)+'</div>')},
 rb(i,k,v){Z.rub[i][k]=k==='max'?Math.max(1,+v||1):v},rbq(i){Z.rub.splice(i,1);R()},rba(){Z.rub.push({nombre:'',max:5,desc:''});R()},
 corrige,corrMan,pt(i,v){Z.corr.criterios[i].puntaje=v;const T=totales(),b=document.getElementById('ria_tot');if(b)b.textContent='Total: '+T.t+' / '+T.m+' · Nota: '+T.nota.toFixed(1).replace('.',',')+' (escala 0 a 5)'},
 cm(i,v){Z.corr.criterios[i].comentario=v},cset(k,v){Z.corr[k]=v},
 copiarCorr(){copia(corrTxt())},
 impCorr(){const c=Z.corr,T=totales();printWin('Corrección de redacción'+(Z.est?': '+Z.est:''),`<table border="1" cellpadding="6" style="width:100%"><tr><th>Criterio</th><th>Puntaje</th><th>Comentario</th></tr>${c.criterios.map(x=>`<tr><td><b>${e(x.nombre)}</b></td><td align="center">${x.puntaje} / ${x.max}</td><td>${e(x.comentario)}</td></tr>`).join('')}</table><p><b>Total: ${T.t} / ${T.m} · Nota: ${T.nota.toFixed(1).replace('.',',')}</b> (escala 0 a 5)</p>${c.fortalezas?`<p><b>Fortalezas:</b> ${e(c.fortalezas)}</p>`:''}${c.mejoras?`<p><b>Por mejorar:</b> ${e(c.mejoras)}</p>`:''}${c.retro?`<p style="text-align:justify">${e(c.retro)}</p>`:''}`)},
 _z:()=>Z};
})();
