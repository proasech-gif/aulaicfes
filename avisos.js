/* AULA360 — Avisos y pendientes (docente, directivo, administrador) */
window.CAV=(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hoy=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'America/Bogota'})).toISOString().slice(0,10).replace(/T.*/,'');
const hoyK=()=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Bogota'}));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let Z={av:[],leidos:new Set(),pe:[],ok:false,err:'',vista:'av',msg:''};
const puedePublicar=()=>!!(M&&(M.is_admin||((M.role==='rector'||M.role==='coordinador')&&M.colegio_id)));
async function load(){
  try{
    const [a,l,p]=await Promise.all([
      sb.from('avisos').select('*').order('created_at',{ascending:false}).limit(60),
      sb.from('avisos_leidos').select('aviso_id').eq('user_id',M.id),
      sb.from('pendientes').select('*').eq('user_id',M.id).order('hecho').order('fecha',{ascending:true,nullsFirst:false}).order('created_at',{ascending:false}).limit(200)]);
    Z.err=(a.error||l.error||p.error)?((a.error||l.error||p.error).message):'';
    Z.av=a.data||[];Z.leidos=new Set((l.data||[]).map(x=>x.aviso_id));Z.pe=p.data||[];
  }catch(x){Z.err=x.message||'No se pudo cargar'}
  Z.ok=true;
}
async function contar(){
  try{const [a,l]=await Promise.all([sb.from('avisos').select('id').limit(60),sb.from('avisos_leidos').select('aviso_id').eq('user_id',M.id)]);
    const s=new Set((l.data||[]).map(x=>x.aviso_id));return (a.data||[]).filter(x=>!s.has(x.id)).length}catch(x){return 0}
}
function vista(v){Z.vista=v;render()}
async function leer(id){
  if(Z.leidos.has(id))return;Z.leidos.add(id);render();
  await sb.from('avisos_leidos').insert({aviso_id:id,user_id:M.id});
}
async function leerTodos(){
  const nuevos=Z.av.filter(x=>!Z.leidos.has(x.id));if(!nuevos.length)return;
  nuevos.forEach(x=>Z.leidos.add(x.id));render();
  await sb.from('avisos_leidos').insert(nuevos.map(x=>({aviso_id:x.id,user_id:M.id})));
}
async function publicar(){
  const t=(document.getElementById('av_t').value||'').trim(),m=(document.getElementById('av_m').value||'').trim();
  const dEl=document.getElementById('av_d');
  if(!t||!m){toast('⚠️','Faltan datos','Escribe el título y el mensaje.');return}
  const destino=M.is_admin?(dEl&&dEl.value==='colegio'&&M.colegio_id?'colegio':'docentes'):'colegio';
  const fila={autor_id:M.id,autor_nombre:M.full_name||'',titulo:t,mensaje:m,destino,colegio_id:destino==='colegio'?M.colegio_id:null};
  const r=await sb.from('avisos').insert(fila).select().single();
  if(r.error){toast('⚠️','No se pudo publicar',r.error.message);return}
  Z.av.unshift(r.data);Z.leidos.add(r.data.id);
  await sb.from('avisos_leidos').insert({aviso_id:r.data.id,user_id:M.id});
  toast('✅','Aviso publicado','Los destinatarios lo verán en su pestaña de avisos.');render();
}
async function borrar(id){
  if(!confirm('¿Borrar este aviso para todos?'))return;
  const r=await sb.from('avisos').delete().eq('id',id);
  if(r.error){toast('⚠️','No se pudo borrar',r.error.message);return}
  Z.av=Z.av.filter(x=>x.id!==id);render();
}
async function agregar(){
  const t=(document.getElementById('pe_t').value||'').trim(),f=document.getElementById('pe_f').value||null;
  if(!t){toast('⚠️','Escribe la tarea','');return}
  const r=await sb.from('pendientes').insert({user_id:M.id,texto:t,fecha:f}).select().single();
  if(r.error){toast('⚠️','No se pudo guardar',r.error.message);return}
  Z.pe.unshift(r.data);render();
}
async function marcar(id){
  const x=Z.pe.find(p=>p.id===id);if(!x)return;x.hecho=!x.hecho;render();
  await sb.from('pendientes').update({hecho:x.hecho}).eq('id',id);
}
async function quitar(id){
  Z.pe=Z.pe.filter(p=>p.id!==id);render();
  await sb.from('pendientes').delete().eq('id',id);
}
function vAvisos(){
  const nuevos=Z.av.filter(x=>!Z.leidos.has(x.id)).length;
  const form=puedePublicar()?`<div class="aic-card" style="padding:14px;margin-bottom:14px"><h3 style="font-weight:800;margin-bottom:8px">📣 Publicar un aviso</h3>
  <input id="av_t" maxlength="150" placeholder="Título" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:8px">
  <textarea id="av_m" maxlength="3000" rows="3" placeholder="Mensaje" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:8px"></textarea>
  ${M.is_admin?`<select id="av_d" style="padding:10px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:8px"><option value="docentes">A todos los docentes y directivos</option>${M.colegio_id?'<option value="colegio">Solo a mi colegio</option>':''}</select><br>`:'<p style="font-size:12.5px;color:#64748b;margin-bottom:8px">Lo verán los docentes de tu colegio.</p>'}
  <button onclick="CAV.publicar()" style="background:#1e63e9;color:#fff;padding:10px 16px;border-radius:10px;font-weight:700">Publicar</button></div>`:'';
  const lista=Z.av.length?Z.av.map(x=>{const nu=!Z.leidos.has(x.id),mio=x.autor_id===M.id||M.is_admin;
    return`<div class="aic-card" onclick="CAV.leer('${x.id}')" style="padding:13px;margin-bottom:10px;border-left:5px solid ${nu?'#dc2626':'#cbd5e1'};${nu?'background:#fff7ed':''}">
    <div style="display:flex;justify-content:space-between;gap:8px"><b>${nu?'🔴 ':''}${e(x.titulo)}</b>${mio?`<button onclick="event.stopPropagation();CAV.borrar('${x.id}')" style="font-size:12px;color:#b91c1c">🗑️ Borrar</button>`:''}</div>
    <p style="margin:6px 0;white-space:pre-wrap;font-size:14px">${e(x.mensaje)}</p>
    <small style="color:#64748b">${e(x.autor_nombre||'Administración')} · ${new Date(x.created_at).toLocaleDateString('es-CO',{day:'2-digit',month:'short',year:'numeric'})} · ${x.destino==='colegio'?'Mi colegio':'Todos'}</small></div>`}).join(''):'<div class="aic-card" style="padding:16px;color:#64748b">Todavía no hay avisos.</div>';
  return form+(nuevos?`<div style="margin-bottom:10px"><button onclick="CAV.leerTodos()" style="background:#f1f5f9;padding:8px 14px;border-radius:10px;font-weight:700">✔️ Marcar los ${nuevos} como leídos</button></div>`:'')+lista;
}
function vPend(){
  const h=hoyK(),ab=Z.pe.filter(p=>!p.hecho).length;
  const fila=p=>{const venc=!p.hecho&&p.fecha&&p.fecha<h,hoyp=!p.hecho&&p.fecha===h;
    return`<div class="aic-card" style="padding:10px 12px;margin-bottom:8px;display:flex;align-items:center;gap:10px;${p.hecho?'opacity:.55':''}">
    <input type="checkbox" ${p.hecho?'checked':''} onchange="CAV.marcar('${p.id}')" style="width:22px;height:22px">
    <div style="flex:1"><span style="${p.hecho?'text-decoration:line-through':''}">${e(p.texto)}</span>${p.fecha?`<br><small style="color:${venc?'#dc2626':hoyp?'#d97706':'#64748b'}">${venc?'⚠️ Vencida · ':hoyp?'📌 Hoy · ':'📅 '}${p.fecha}</small>`:''}</div>
    <button onclick="CAV.quitar('${p.id}')" style="font-size:16px">🗑️</button></div>`};
  return`<div class="aic-card" style="padding:14px;margin-bottom:14px"><h3 style="font-weight:800;margin-bottom:8px">✅ Mis pendientes (${ab} por hacer)</h3>
  <input id="pe_t" maxlength="300" placeholder="Ej.: Entregar notas del periodo" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:8px">
  <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="pe_f" type="date" style="padding:10px;border:1px solid #cbd5e1;border-radius:10px">
  <button onclick="CAV.agregar()" style="background:#16a34a;color:#fff;padding:10px 16px;border-radius:10px;font-weight:700">Agregar</button></div></div>`+
  (Z.pe.length?Z.pe.map(fila).join(''):'<div class="aic-card" style="padding:16px;color:#64748b">No tienes pendientes. ¡Bien!</div>');
}
function view(){
  if(!Z.ok)return'<div class="aic-card" style="padding:16px">Cargando…</div>';
  const nuevos=Z.av.filter(x=>!Z.leidos.has(x.id)).length;
  const tb=(k,t)=>`<button onclick="CAV.vista('${k}')" style="padding:9px 14px;border-radius:10px;font-weight:700;${Z.vista===k?'background:#1e63e9;color:#fff':'background:#f1f5f9'}">${t}</button>`;
  return`<div>${Z.err?`<div class="aic-card" style="padding:12px;color:#b91c1c;margin-bottom:10px">⚠️ ${e(Z.err)}</div>`:''}
  <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">${tb('av','🔔 Avisos'+(nuevos?' ('+nuevos+')':''))}${tb('pe','✅ Mis pendientes')}</div>
  ${Z.vista==='av'?vAvisos():vPend()}</div>`;
}
return{load,view,vista,leer,leerTodos,publicar,borrar,agregar,marcar,quitar,contar};
})();
