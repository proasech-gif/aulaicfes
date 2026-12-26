/* AULA360 — Visor de lectura de la Biblioteca virtual.
   Lee PDF dentro de la plataforma: páginas, zoom, "continuar donde ibas", subrayado con colores y notas.
   Datos del lector en Supabase: bv_progreso (última página) y bv_notas (subrayados y notas), privados de cada usuario. */
(function(){
const COLORES=[['#fde047','Amarillo'],['#86efac','Verde'],['#f9a8d4','Rosado'],['#93c5fd','Azul']];
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let S=null;

function css(){
  if(document.getElementById('lc-css'))return;
  const st=document.createElement('style');st.id='lc-css';
  st.textContent=`
#lc{position:fixed;inset:0;z-index:100000;background:#1e293b;display:flex;flex-direction:column;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
#lc *{box-sizing:border-box}
#lc .lc-bar{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:8px 10px;background:#0f172a;color:#fff}
#lc .lc-bar button,#lc .lc-bar input{border-radius:9px;font-size:13px;font-weight:700}
#lc .lc-b{background:#334155;color:#fff;padding:7px 11px;border:0;cursor:pointer}
#lc .lc-b:hover{background:#475569}
#lc .lc-b[disabled]{opacity:.4;cursor:default}
#lc .lc-t{font-weight:800;font-size:14px;flex:1;min-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#lc .lc-pg{width:58px;text-align:center;padding:6px;border:0;color:#0f172a}
#lc .lc-main{flex:1;display:flex;min-height:0}
#lc .lc-cont{flex:1;overflow:auto;padding:12px;text-align:center;-webkit-overflow-scrolling:touch}
#lc .lc-pagebox{position:relative;display:inline-block;background:#fff;box-shadow:0 4px 24px rgba(0,0,0,.45);margin:0 auto;text-align:left;vertical-align:top}
#lc canvas{display:block}
#lc .lc-hl{position:absolute;inset:0;pointer-events:none}
#lc .lc-hl i{position:absolute;mix-blend-mode:multiply;border-radius:2px}
#lc .lc-tx{position:absolute;inset:0;line-height:1;overflow:hidden}
#lc .lc-tx span{position:absolute;color:transparent;white-space:pre;transform-origin:0 0;cursor:text}
#lc .lc-tx ::selection{background:rgba(59,130,246,.38)}
#lc .lc-side{width:320px;max-width:92vw;background:#fff;color:#0f172a;overflow:auto;padding:12px;border-left:1px solid #cbd5e1}
#lc .lc-note{border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;margin-bottom:8px;font-size:13px;cursor:pointer}
#lc .lc-note:hover{background:#f8fafc}
#lc .lc-sel{position:absolute;left:0;right:0;bottom:14px;display:flex;justify-content:center;pointer-events:none;z-index:3}
#lc .lc-sel div{pointer-events:auto;background:#0f172a;color:#fff;border-radius:14px;padding:8px 12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;box-shadow:0 6px 24px rgba(0,0,0,.5);font-size:13px;font-weight:700}
#lc .lc-sw{width:26px;height:26px;border-radius:50%;border:2px solid #fff;cursor:pointer}
#lc .lc-modal{position:fixed;inset:0;background:rgba(15,23,42,.6);display:flex;align-items:center;justify-content:center;z-index:5;padding:14px}
#lc .lc-card{background:#fff;color:#0f172a;border-radius:16px;padding:16px;width:420px;max-width:100%}
#lc textarea{width:100%;min-height:110px;border:1px solid #cbd5e1;border-radius:10px;padding:8px;font-size:14px}
#lc .lc-msg{color:#cbd5e1;padding:40px 14px;font-size:15px}
@media(max-width:700px){#lc .lc-side{position:absolute;right:0;top:0;bottom:0;z-index:4;box-shadow:-8px 0 24px rgba(0,0,0,.4)}}`;
  document.head.appendChild(st);
}

function toast_(m,d){try{window.toast&&window.toast(m.ic||'ℹ️',m.t,d||'')}catch(_){}}

async function abrir(l,ctx){
  css();cerrar(true);
  const sb=ctx.sb;
  S={l,sb,uid:ctx.uid,pdf:null,p:1,n:0,fit:true,z:1.2,notas:[],tok:0,task:null,panel:false,desc:ctx.descargar,nueva:ctx.nueva,hoja:null,medir:document.createElement('canvas').getContext('2d'),tp:null};
  const ov=document.createElement('div');ov.id='lc';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Lector del libro');
  ov.innerHTML=`<div class="lc-bar">
    <button class="lc-b" onclick="LECTOR.cerrar()" aria-label="Cerrar el libro">✕ Cerrar</button>
    <div class="lc-t" title="${e(l.titulo)}">${e(l.titulo)}</div>
    <button class="lc-b" id="lc-prev" onclick="LECTOR.ir(-1)" aria-label="Página anterior">◀</button>
    <input class="lc-pg" id="lc-pg" type="number" min="1" value="1" aria-label="Número de página" onchange="LECTOR.pag(this.value)"><span id="lc-n" style="font-size:13px">de …</span>
    <button class="lc-b" id="lc-next" onclick="LECTOR.ir(1)" aria-label="Página siguiente">▶</button>
    <button class="lc-b" onclick="LECTOR.zoom(-1)" aria-label="Alejar">−</button><span id="lc-z" style="font-size:12px;min-width:42px;text-align:center"></span><button class="lc-b" onclick="LECTOR.zoom(1)" aria-label="Acercar">+</button>
    <button class="lc-b" onclick="LECTOR.ajustar()">↔ Ajustar</button>
    <button class="lc-b" onclick="LECTOR.notaPag()">📝 Nota</button>
    <button class="lc-b" id="lc-pn" onclick="LECTOR.panel()">📚 Mis notas</button>
    ${S.desc?'<button class="lc-b" onclick="LECTOR.bajar()">⬇️ Descargar</button>':''}
    <button class="lc-b" onclick="LECTOR.pestana()" title="Abrir el archivo en otra pestaña">↗ Otra pestaña</button>
  </div>
  <div class="lc-main"><div class="lc-cont" id="lc-cont"><div class="lc-msg" id="lc-msg">⏳ Abriendo el libro…</div></div><div class="lc-side" id="lc-side" style="display:none"></div></div>
  <div class="lc-sel" id="lc-sel" style="display:none"></div>`;
  document.body.appendChild(ov);document.body.style.overflow='hidden';
  S.ov=ov;S.cont=ov.querySelector('#lc-cont');
  document.addEventListener('keydown',tecla);document.addEventListener('selectionchange',selCambio);
  window.addEventListener('resize',redim);
  try{
    const r=await sb.storage.from('biblioteca').createSignedUrl(l.archivo_path,3600);
    if(r.error||!r.data)throw new Error(r.error?r.error.message:'sin enlace');
    S.url=r.data.signedUrl;
    if(!window.pdfjsLib){await ctx.loadScript(ctx.LIB.pdf)}
    pdfjsLib.GlobalWorkerOptions.workerSrc=ctx.LIB.pdfw;
    const t=pdfjsLib.getDocument({url:S.url});
    S.pdf=await t.promise;S.n=S.pdf.numPages;
    const [pr,nt]=await Promise.all([
      sb.from('bv_progreso').select('pagina').eq('libro_id',l.id).maybeSingle(),
      sb.from('bv_notas').select('*').eq('libro_id',l.id).order('created_at')]);
    S.notas=(nt&&nt.data)||[];
    const pg=pr&&pr.data?Math.min(Math.max(1,pr.data.pagina),S.n):1;
    S.cont.innerHTML='';
    await ir(pg,true);
    if(pg>1)toast_({ic:'🔖',t:'Continúas en la página '+pg},'donde te quedaste');
  }catch(err){
    if(!S)return;
    const m=S.cont.querySelector('#lc-msg')||S.cont;
    m.className='lc-msg';m.innerHTML=`No se pudo mostrar el libro aquí.<br><small>${e(err.message||'')}</small><br><br><button class="lc-b" onclick="LECTOR.pestana()">↗ Abrirlo en otra pestaña</button>`;
    if(!S.cont.contains(m))S.cont.appendChild(m);
  }
}

function cerrar(silencio){
  if(!S)return;
  guardarProgreso(true);
  try{S.task&&S.task.cancel()}catch(_){}
  try{S.pdf&&S.pdf.destroy()}catch(_){}
  document.removeEventListener('keydown',tecla);document.removeEventListener('selectionchange',selCambio);window.removeEventListener('resize',redim);
  if(S.ov)S.ov.remove();document.body.style.overflow='';S=null;
}

async function ir(p,abs){
  if(!S||!S.pdf)return;
  const q=abs?p:S.p+p;if(q<1||q>S.n)return;
  S.p=q;await dibujar();guardarProgreso();
}
function pag(v){const n=parseInt(v);if(n>=1&&n<=S.n)ir(n,true);else{document.getElementById('lc-pg').value=S.p}}
function zoom(d){if(!S||!S.pdf)return;S.z=Math.min(4,Math.max(.4,(S.esc||S.z)*(d>0?1.2:1/1.2)));S.fit=false;dibujar()}
function ajustar(){if(!S)return;S.fit=true;dibujar()}
let rt=null;function redim(){clearTimeout(rt);rt=setTimeout(()=>{if(S&&S.pdf&&S.fit)dibujar()},200)}
function tecla(ev){
  if(!S)return;const tag=(ev.target&&ev.target.tagName)||'';if(tag==='TEXTAREA'||tag==='INPUT')return;
  if(ev.key==='Escape'){if(S.ov.querySelector('.lc-modal'))modalCerrar();else cerrar()}
  else if(ev.key==='ArrowRight'||ev.key==='PageDown')ir(1);
  else if(ev.key==='ArrowLeft'||ev.key==='PageUp')ir(-1);
}

async function dibujar(){
  const tok=++S.tok;
  const page=await S.pdf.getPage(S.p);if(tok!==S.tok||!S)return;
  const b1=page.getViewport({scale:1});
  const disp=Math.max(200,S.cont.clientWidth-24);
  const esc=S.fit?Math.min(3,disp/b1.width):S.z;S.esc=esc;
  const vp=page.getViewport({scale:esc});
  const dpr=Math.min(window.devicePixelRatio||1,2.5);
  const box=document.createElement('div');box.className='lc-pagebox';box.style.width=vp.width+'px';box.style.height=vp.height+'px';
  const cv=document.createElement('canvas');cv.width=Math.floor(vp.width*dpr);cv.height=Math.floor(vp.height*dpr);cv.style.width=vp.width+'px';cv.style.height=vp.height+'px';
  const hl=document.createElement('div');hl.className='lc-hl';
  const tx=document.createElement('div');tx.className='lc-tx';
  box.append(cv,hl,tx);
  try{S.task&&S.task.cancel()}catch(_){}
  const ctx=cv.getContext('2d');
  const task=page.render({canvasContext:ctx,canvas:cv,viewport:vp,transform:dpr!==1?[dpr,0,0,dpr,0,0]:null});S.task=task;
  try{await task.promise}catch(er){if(er&&er.name==='RenderingCancelledException')return;throw er}
  if(tok!==S.tok||!S)return;
  S.cont.innerHTML='';S.cont.appendChild(box);S.cont.scrollTop=0;
  S.box=box;S.hl=hl;S.tx=tx;S.vp=vp;
  try{await capaTexto(page,vp,tx)}catch(_){}
  if(tok!==S.tok||!S)return;
  pintar();actualizarBarra();
  box.addEventListener('click',clicPagina);
}

/* Capa de texto propia (independiente de la versión de pdf.js): permite seleccionar y subrayar */
async function capaTexto(page,vp,cont){
  const tc=await page.getTextContent();const U=pdfjsLib.Util;const m=S.medir;
  const frag=document.createDocumentFragment();
  for(const it of tc.items){
    if(!it.str||!it.str.trim()&&it.str.length<2)continue;
    const t=U.transform(vp.transform,it.transform);
    const fh=Math.hypot(t[2],t[3]);if(!fh||fh<2)continue;
    const ang=Math.atan2(t[1],t[0]);
    const sp=document.createElement('span');sp.textContent=it.str;
    sp.style.cssText=`left:${t[4]}px;top:${t[5]-fh*.82}px;font-size:${fh}px;font-family:sans-serif;`;
    m.font=fh+'px sans-serif';const w=m.measureText(it.str).width||1;
    const sx=it.width?(it.width*vp.scale)/w:1;
    sp.style.transform=(ang?`rotate(${ang}rad) `:'')+`scaleX(${isFinite(sx)&&sx>0?sx:1})`;
    frag.appendChild(sp);
  }
  cont.appendChild(frag);
}

function pintar(){
  if(!S||!S.hl)return;
  S.hl.innerHTML=S.notas.filter(n=>n.pagina===S.p&&n.tipo==='subrayado'&&Array.isArray(n.rects)).map(n=>n.rects.map(r=>`<i style="left:${r.x*100}%;top:${r.y*100}%;width:${r.w*100}%;height:${r.h*100}%;background:${e(n.color||'#fde047')}"></i>`).join('')).join('');
}
function actualizarBarra(){
  document.getElementById('lc-pg').value=S.p;document.getElementById('lc-n').textContent='de '+S.n;
  document.getElementById('lc-prev').disabled=S.p<=1;document.getElementById('lc-next').disabled=S.p>=S.n;
  document.getElementById('lc-z').textContent=Math.round(S.esc*100/1.333)+'%';
  const k=S.notas.length;document.getElementById('lc-pn').textContent='📚 Mis notas'+(k?' ('+k+')':'');
  if(S.panel)listaPanel();
}

/* Progreso */
let pt=null;
function guardarProgreso(ya){
  if(!S||!S.pdf)return;const s=S;
  const f=async()=>{try{await s.sb.from('bv_progreso').upsert({user_id:s.uid,libro_id:s.l.id,pagina:s.p,total:s.n,updated_at:new Date().toISOString()})}catch(_){}};
  clearTimeout(pt);if(ya)f();else pt=setTimeout(f,900);
}

/* Selección y subrayado */
function rangoValido(){
  const sel=window.getSelection();if(!S||!S.tx||!sel||sel.isCollapsed||!sel.rangeCount)return null;
  const r=sel.getRangeAt(0);if(!S.tx.contains(r.commonAncestorContainer))return null;
  const txt=sel.toString().trim();return txt?{r,txt}:null;
}
function selCambio(){
  if(!S)return;const bar=document.getElementById('lc-sel');if(!bar)return;
  if(S.ov.querySelector('.lc-modal'))return;
  const v=rangoValido();
  if(!v){bar.style.display='none';return}
  bar.innerHTML=`<div onmousedown="event.preventDefault()" ontouchstart="event.stopPropagation()"><span>Subrayar:</span>${COLORES.map(([c,n])=>`<span class="lc-sw" role="button" aria-label="Subrayar en ${n}" style="background:${c}" onclick="LECTOR.subrayar('${c}',false)"></span>`).join('')}<button class="lc-b" onclick="LECTOR.subrayar('#fde047',true)">📝 Con nota</button></div>`;
  bar.style.display='flex';
}
function rectsDe(r){
  const b=S.box.getBoundingClientRect(),out=[];
  const w=document.createTreeWalker(S.tx,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){
    if(!r.intersectsNode(n))continue;
    const rr=document.createRange();rr.selectNodeContents(n);
    if(n===r.startContainer)rr.setStart(n,r.startOffset);
    if(n===r.endContainer)rr.setEnd(n,r.endOffset);
    for(const c of rr.getClientRects()){if(c.width<1||c.height<2)continue;
      out.push({x:+((c.left-b.left)/b.width).toFixed(5),y:+((c.top-b.top)/b.height).toFixed(5),w:+(c.width/b.width).toFixed(5),h:+(c.height/b.height).toFixed(5)})}
  }
  return out;
}
async function subrayar(color,conNota){
  const v=rangoValido();if(!v)return;
  const rects=rectsDe(v.r),texto=v.txt.slice(0,1500);if(!rects.length)return;
  window.getSelection().removeAllRanges();document.getElementById('lc-sel').style.display='none';
  const guardar=async nota=>{
    const row={libro_id:S.l.id,user_id:S.uid,pagina:S.p,tipo:'subrayado',color,texto,nota:nota||null,rects};
    const r=await S.sb.from('bv_notas').insert(row).select().single();
    if(r.error){toast_({ic:'⚠️',t:'No se pudo guardar el subrayado'},r.error.message);return}
    S.notas.push(r.data);pintar();actualizarBarra();
  };
  if(conNota)modal({titulo:'Nota para el texto subrayado',cita:texto,color,colores:true,onSave:(n,c)=>{color=c||color;return guardar(n)}});
  else await guardar(null);
}
function notaPag(){
  if(!S||!S.pdf)return;
  modal({titulo:'Nota de la página '+S.p,onSave:async n=>{
    if(!n)return;
    const r=await S.sb.from('bv_notas').insert({libro_id:S.l.id,user_id:S.uid,pagina:S.p,tipo:'nota',color:'#fde047',nota:n}).select().single();
    if(r.error){toast_({ic:'⚠️',t:'No se pudo guardar la nota'},r.error.message);return}
    S.notas.push(r.data);actualizarBarra();
  }});
}
function clicPagina(ev){
  if(!S||!S.box)return;const s=window.getSelection();if(s&&!s.isCollapsed)return;
  const b=S.box.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width,y=(ev.clientY-b.top)/b.height;
  const n=S.notas.find(n=>n.pagina===S.p&&n.tipo==='subrayado'&&(n.rects||[]).some(r=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h));
  if(n)editar(n.id);
}
function editar(id){
  const n=S.notas.find(x=>x.id===id);if(!n)return;
  modal({titulo:n.tipo==='nota'?'Nota de la página '+n.pagina:'Texto subrayado (página '+n.pagina+')',cita:n.texto,texto:n.nota||'',color:n.color,colores:n.tipo==='subrayado',
    onSave:async(t,c)=>{const ch={nota:t||null};if(c)ch.color=c;const r=await S.sb.from('bv_notas').update(ch).eq('id',id);
      if(r.error){toast_({ic:'⚠️',t:'No se pudo guardar'},r.error.message);return}Object.assign(n,ch);pintar();actualizarBarra()},
    onDel:async()=>{const r=await S.sb.from('bv_notas').delete().eq('id',id);
      if(r.error){toast_({ic:'⚠️',t:'No se pudo borrar'},r.error.message);return}S.notas=S.notas.filter(x=>x.id!==id);pintar();actualizarBarra()}});
}
function modal(o){
  modalCerrar();
  const m=document.createElement('div');m.className='lc-modal';
  let col=o.color||'#fde047';
  m.innerHTML=`<div class="lc-card"><b style="font-size:16px">${e(o.titulo)}</b>
    ${o.cita?`<blockquote style="margin:10px 0;padding:8px 10px;background:#f8fafc;border-left:4px solid ${e(col)};font-size:13px;color:#475569;max-height:110px;overflow:auto">${e(o.cita)}</blockquote>`:''}
    ${o.colores?`<div style="display:flex;gap:8px;margin:8px 0" id="lc-cols">${COLORES.map(([c,n])=>`<span class="lc-sw" data-c="${c}" role="button" aria-label="${n}" style="background:${c};border-color:${c===col?'#0f172a':'#fff'};box-shadow:0 0 0 1px #94a3b8"></span>`).join('')}</div>`:''}
    <textarea id="lc-ta" placeholder="Escribe aquí tu nota (opcional)">${e(o.texto||'')}</textarea>
    <div style="display:flex;gap:8px;margin-top:10px;justify-content:flex-end">${o.onDel?'<button class="lc-b" id="lc-del" style="background:#b91c1c;margin-right:auto">🗑 Borrar</button>':''}<button class="lc-b" id="lc-no" style="background:#64748b">Cancelar</button><button class="lc-b" id="lc-ok" style="background:#2563eb">Guardar</button></div></div>`;
  S.ov.appendChild(m);
  m.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{col=b.dataset.c;m.querySelectorAll('[data-c]').forEach(x=>x.style.borderColor=x.dataset.c===col?'#0f172a':'#fff')});
  m.querySelector('#lc-no').onclick=modalCerrar;
  m.querySelector('#lc-ok').onclick=async()=>{const t=m.querySelector('#lc-ta').value.trim();modalCerrar();await o.onSave(t,col)};
  if(o.onDel)m.querySelector('#lc-del').onclick=async()=>{if(confirm('¿Borrar esto? No se puede deshacer.')){modalCerrar();await o.onDel()}};
  m.addEventListener('mousedown',ev=>{if(ev.target===m)modalCerrar()});
  setTimeout(()=>{const t=m.querySelector('#lc-ta');t&&t.focus()},30);
}
function modalCerrar(){const m=S&&S.ov&&S.ov.querySelector('.lc-modal');if(m)m.remove()}

/* Panel de notas */
function panel(){S.panel=!S.panel;const p=document.getElementById('lc-side');p.style.display=S.panel?'block':'none';if(S.panel)listaPanel();setTimeout(()=>{if(S.fit)dibujar()},50)}
function listaPanel(){
  const p=document.getElementById('lc-side');
  const L=[...S.notas].sort((a,b)=>a.pagina-b.pagina||String(a.created_at).localeCompare(String(b.created_at)));
  p.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="font-size:15px">📚 Mis notas y subrayados</b><button class="lc-b" style="background:#e2e8f0;color:#0f172a" onclick="LECTOR.panel()" aria-label="Cerrar el panel">✕</button></div>`
   +(L.length?L.map(n=>`<div class="lc-note" onclick="LECTOR.ver('${n.id}')" style="border-left:5px solid ${e(n.color||'#fde047')}"><small style="color:#64748b;font-weight:800">Página ${n.pagina} · ${n.tipo==='nota'?'Nota':'Subrayado'}</small>${n.texto?`<div style="margin-top:3px">“${e(n.texto.length>160?n.texto.slice(0,160)+'…':n.texto)}”</div>`:''}${n.nota?`<div style="margin-top:4px;color:#1d4ed8">📝 ${e(n.nota)}</div>`:''}</div>`).join(''):'<p style="color:#64748b;font-size:13px">Aún no tienes notas en este libro. Selecciona un texto con el mouse (o el dedo) para subrayarlo, o pulsa <b>📝 Nota</b> para escribir una nota de la página.</p>');
}
async function ver(id){const n=S.notas.find(x=>x.id===id);if(!n)return;if(n.pagina!==S.p)await ir(n.pagina,true);editar(id)}

async function bajar(){
  if(!S)return;const r=await S.sb.storage.from('biblioteca').createSignedUrl(S.l.archivo_path,3600,{download:(S.l.titulo||'libro')+'.pdf'});
  if(r.error||!r.data){toast_({ic:'⚠️',t:'No se pudo descargar'},r.error?r.error.message:'');return}
  const a=document.createElement('a');a.href=r.data.signedUrl;a.download=(S.l.titulo||'libro')+'.pdf';document.body.appendChild(a);a.click();a.remove();
}
function pestana(){if(S&&S.nueva)S.nueva(S.l)}

window.LECTOR={abrir,cerrar,ir:p=>ir(p),pag,zoom,ajustar,notaPag,panel,ver,subrayar,bajar,pestana,_S:()=>S};
})();
