/* AULA360 — Modo sin internet (ONLINE / OFFLINE).
   - Lecturas: cada consulta que sale bien se guarda en el dispositivo (IndexedDB, separada por usuario); sin internet se responde con la última copia.
   - Escrituras: las operaciones que se pueden diferir se guardan en una cola local. Si una petición pudo llegar al servidor pero se perdió la respuesta, queda en revisión manual para evitar reenvíos duplicados.
   - No guarda contraseñas ni tokens propios; al cerrar sesión se borra la copia de lectura. Los cambios pendientes se conservan.
   - Si algo falla aquí, la plataforma sigue funcionando como siempre (todo va envuelto en try/catch). */
(function(){
'use strict';
const DB='aula360_offline',MAXC=1500000;
const RPC_COLA=/^(submit_attempt|periodo_enviar|saber_submit|lab_guardar_entrega|lab_registrar_asistencia|mensaje_enviar|permiso_guardar)$/;
const MUT=/^(insert|update|upsert|delete)$/;
const RED=/failed to fetch|networkerror|network request failed|load failed|fetch failed|typeerror|timeout|offline/i;
// Cachear solo contenido educativo y de planeación. Datos personales, notas, asistencia,
// mensajes, documentos y resultados permanecen fuera de la caché local de lectura.
const CACHE_TABLES=new Set(['asignaturas','questions','courses','planes_area','planeador_diario','planeador_config','referentes','colegios','municipios','departamentos','simulacros','simulacro_targets','saber_sims','saber_sim_items','saber_sim_targets','periodo_pruebas','periodo_items','periodo_targets']);
const RPC_CACHE=/^(periodo_banco)$/;
const FK=()=>'aula360_forzado_'+(uid()||'x');
const forzado=()=>{try{return localStorage.getItem(FK())==='1'}catch(e){return false}};
let idb=null,sb=null,estado={online:navigator.onLine,pend:0,sync:false,err:0,conf:0,rev:0};
/* ---------- IndexedDB mínima ---------- */
function abre(){return idb||(idb=new Promise((ok,ko)=>{try{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('cache');d.createObjectStore('cola',{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}catch(e){ko(e)}}))}
async function tx(store,modo,fn){const d=await abre();return new Promise((ok,ko)=>{const t=d.transaction(store,modo),s=t.objectStore(store);let out;try{out=fn(s)}catch(e){return ko(e)}t.oncomplete=()=>ok(out&&out.result!==undefined?out.result:out);t.onerror=()=>ko(t.error);t.onabort=()=>ko(t.error)})}
const gGet=(k)=>tx('cache','readonly',s=>s.get(k));
const gPut=(k,v)=>tx('cache','readwrite',s=>s.put(v,k));
async function limpiaCache(uid){const d=await abre();return new Promise(ok=>{const t=d.transaction('cache','readwrite'),s=t.objectStore('cache'),c=s.openCursor();c.onsuccess=()=>{const x=c.result;if(!x)return;if(!uid||String(x.key).startsWith(uid+'|'))x.delete();x.continue()};t.oncomplete=()=>ok();t.onerror=()=>ok()})}
async function depuraCacheNoPermitida(){
  const d=await abre();
  return new Promise(ok=>{
    const t=d.transaction('cache','readwrite'),s=t.objectStore('cache'),cur=s.openCursor();
    cur.onsuccess=()=>{
      const x=cur.result;if(!x)return;
      const p=String(x.key||'').split('|'),kind=p[2],name=p[3];
      const permitido=kind==='rpc'?RPC_CACHE.test(name||''):(kind==='from'&&CACHE_TABLES.has(name));
      if(!permitido)x.delete();
      x.continue();
    };
    t.oncomplete=()=>ok();t.onerror=()=>ok();t.onabort=()=>ok();
  });
}
depuraCacheNoPermitida().catch(()=>{});
async function colaTodos(uid){const d=await abre();return new Promise(ok=>{const r=d.transaction('cola','readonly').objectStore('cola').getAll();r.onsuccess=()=>ok((r.result||[]).filter(o=>o.uid===uid).sort((a,b)=>a.ts-b.ts));r.onerror=()=>ok([])})}
const colaPut=o=>tx('cola','readwrite',s=>s.put(o));
const colaDel=id=>tx('cola','readwrite',s=>s.delete(id));
/* ---------- usuario actual (solo lectura del id) ---------- */
function uid(){
  try{if(typeof M!=='undefined'&&M&&M.id)return M.id}catch(e){}
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k)){const j=JSON.parse(localStorage.getItem(k));return j&&j.user&&j.user.id||null}}}catch(e){}
  return null;
}
const esRed=(r)=>!!(r&&r.error&&(RED.test(String(r.error.message||r.error))||(!navigator.onLine&&!r.error.code)));
const uuid=()=>(crypto.randomUUID?crypto.randomUUID():'x'+Date.now()+Math.random().toString(16).slice(2));
/* ---------- envoltura de consultas ---------- */
function constructor_(kind,name,args0,real){
  const mk=calls=>new Proxy(function(){},{
    get(_,p){
      if(p==='then')return(res,rej)=>ejecuta(calls).then(res,rej);
      if(p==='catch'||p==='finally')return(...a)=>ejecuta(calls)[p](...a);
      if(typeof p==='symbol')return undefined;
      return(...a)=>mk([...calls,[p,a]]);
    }});
  async function ejecuta(calls){
    const run=()=>{let b=kind==='rpc'?real.rpc(name,...args0):real.from(name);calls.forEach(([m,a])=>{b=b[m](...a)});return b};
    let first=kind==='rpc'?'rpc':(calls[0]&&calls[0][0]);
    const esMut=kind==='from'&&MUT.test(first||'');
    const esRpcCola=kind==='rpc'&&RPC_COLA.test(name);
    const u=uid();
    const scope=(()=>{try{return encodeURIComponent(JSON.stringify({role:M.role||'',colegio_id:M.colegio_id||'',admin:!!M.is_admin,teacher_status:M.teacher_status||'',activo:M.activo!==false,asignaturas:M.asignaturas||[],banco_subjects:M.banco_subjects||[],grados:M.grados||[]}))}catch(e){return''}})();
    let key=null;try{key=u+'|'+scope+'|'+kind+'|'+name+'|'+JSON.stringify(args0)+'|'+JSON.stringify(calls)}catch(e){}
    const rolAutorizado=(()=>{try{return !!(M&&(M.is_admin||(M.role==='prof'&&M.teacher_status==='aprobado'&&M.activo!==false)))}catch(e){return false}})();
    const cacheable=kind==='rpc'?(RPC_CACHE.test(name)&&rolAutorizado):(kind==='from'&&CACHE_TABLES.has(name));
    let r;
    const F=forzado()&&!!u;
    const sinRedAntes=F||!navigator.onLine;
    if((F||!navigator.onLine)&&!esMut&&!esRpcCola){
      if(key&&cacheable){try{const c=await gGet(key);if(c&&c.s){const o=JSON.parse(c.s);return{data:o.data,count:o.count,error:null,status:200,statusText:'OK (copia local)',offline:true}}}catch(e){}}
      return{data:null,error:{message:cacheable?'No hay una copia local de esta consulta. Conéctate y prepara el modo sin internet.':'Esta consulta requiere conexión y no se guarda localmente por privacidad.'},status:0,statusText:'Sin conexión',offline:true};
    }
    if((F||!navigator.onLine)&&(esMut||esRpcCola))r={data:null,error:{message:'Failed to fetch (modo sin internet)'}};
    else try{r=await run()}catch(e){r={data:null,error:{message:String(e&&e.message||e)}}}
    if(esMut||esRpcCola){
      if(esRed(r)||(!navigator.onLine&&r.error)||F){
        if(!u)return r;
        const ambiguo=!sinRedAntes&&esRed(r);
        let fingerprint=null;try{fingerprint=kind+'|'+name+'|'+JSON.stringify(kind==='rpc'?args0:[])+'|'+JSON.stringify(calls)}catch(e){}
        if(!ambiguo&&fingerprint){
          const previo=(await colaTodos(u)).find(x=>(x.estado==='pend'||x.estado==='revisar')&&x.scope===scope&&x.fingerprint===fingerprint);
          if(previo&&previo.estado==='revisar'){aviso('Ya existe un cambio que requiere verificación. Revisa la cola antes de volver a enviarlo.');return{data:null,error:{message:'Este cambio ya requiere verificación; no se creó otro envío.'},status:409,statusText:'Requiere verificación'};}
          if(previo){
            const payload=esMut?(calls.find(c=>c[0]===first)||[0,[null]])[1][0]:null;
            let dat=esMut?(Array.isArray(payload)?payload.map(x=>({...x})):payload?{...payload}:null):{ok:true,queued:true,sin_conexion:true};
            if(previo.localId&&dat&&!Array.isArray(dat)&&dat.id==null)dat.id=previo.localId;
            if(previo.localId&&Array.isArray(dat)&&dat[0]&&dat[0].id==null)dat[0].id=previo.localId;
            if(previo.localId&&calls.some(c=>c[0]==='single'||c[0]==='maybeSingle')&&Array.isArray(dat))dat=dat[0];
            refresca();return{data:dat,error:null,status:202,statusText:'Cambio ya guardado en la cola local',queued:true,count:null};
          }
        }
        const op={id:uuid(),uid:u,scope,fingerprint,ts:Date.now(),kind,name,calls,args:kind==='rpc'?args0:[],estado:ambiguo?'revisar':'pend',intentos:0,msg:ambiguo?'La petición se envió y se perdió la respuesta. Verifica el servidor antes de reenviar para evitar duplicados.':null};
        let localId=null;
        if(esMut&&first==='insert'&&calls.some(c=>c[0]==='select')){localId='local-'+uuid();op.localId=localId}
        try{await colaPut(op)}catch(e){return r}
        refresca();
        if(ambiguo)aviso('La conexión falló después de enviar el cambio. Verifica si quedó guardado antes de reenviar.');
        const payload=esMut?(calls.find(c=>c[0]===first)||[0,[null]])[1][0]:null;
        let dat=esMut?(Array.isArray(payload)?payload.map(x=>({...x})):payload?{...payload}:null):{ok:true,queued:true,sin_conexion:true};
        if(localId&&dat&&!Array.isArray(dat)&&dat.id==null)dat.id=localId;
        if(localId&&Array.isArray(dat)&&dat[0]&&dat[0].id==null)dat[0].id=localId;
        if(localId&&calls.some(c=>c[0]==='single'||c[0]==='maybeSingle')&&Array.isArray(dat))dat=dat[0];
        return{data:dat,error:null,status:202,statusText:'Guardado sin conexión',queued:true,count:null};
      }
      if(!r.error)invalida(name);
      return r;
    }
    // lectura
    if(!r.error&&key&&u&&cacheable){try{const s=JSON.stringify({data:r.data,count:r.count==null?null:r.count});if(s.length<MAXC)gPut(key,{s,ts:Date.now()}).catch(()=>{})}catch(e){}}
    else if(esRed(r)&&key&&u&&cacheable){
      try{const c=await gGet(key);if(c&&c.s){const o=JSON.parse(c.s);return{data:o.data,count:o.count,error:null,status:200,statusText:'OK (copia local)',offline:true}}}catch(e){}
    }
    return r;
  }
  return mk([]);
}
async function invalida(tabla){/* las lecturas viejas de esa tabla se reemplazan solas en la próxima consulta en línea */}
/* ---------- cola y sincronización ---------- */
let sincronizando=false;
async function refresca(){
  try{const u=uid();const L=u?await colaTodos(u):[];estado.pend=L.filter(x=>x.estado==='pend').length;estado.err=L.filter(x=>x.estado==='error').length;estado.conf=L.filter(x=>x.estado==='conflicto').length;estado.rev=L.filter(x=>x.estado==='revisar').length}catch(e){}
  pinta();
}
async function conflictoUpdate(real,op){
  // No pisar información más nueva del servidor: si la fila tiene updated_at posterior al cambio local, se marca conflicto.
  try{
    if(op.kind!=='from'||!op.calls[0]||op.calls[0][0]!=='update')return false;
    let b=real.from(op.name).select('updated_at');
    op.calls.slice(1).forEach(([m,a])=>{if(/^(eq|neq|in|is|gt|gte|lt|lte|like|ilike|match|filter)$/.test(m))b=b[m](...a)});
    const r=await b.limit(5);if(r.error||!r.data)return false;
    return r.data.some(x=>x.updated_at&&new Date(x.updated_at).getTime()>op.ts);
  }catch(e){return false}
}
async function reintentar(id){
  const u=uid();if(!u||!navigator.onLine)return aviso('Conéctate a internet antes de reintentar.');
  const L=await colaTodos(u),op=L.find(x=>x.id===id);
  if(!op||op.estado!=='revisar')return;
  if(!confirm('Este cambio pudo haberse guardado en el servidor. Reenviarlo podría duplicar información. ¿Ya verificaste que NO se guardó y deseas reenviarlo?'))return;
  op.estado='pend';op.msg='Reintento confirmado por el usuario.';await colaPut(op);await sincroniza(true);
}
async function sincroniza(manual){
  if(sincronizando||!sb)return;const u=uid();if(!u||!navigator.onLine||forzado())return;
  const real=sb.__real;let L=await colaTodos(u);L=L.filter(x=>x.estado==='pend'||(manual&&x.estado==='error'));
  if(!L.length)return refresca();
  sincronizando=true;estado.sync=true;pinta();let ok=0,fallo=false;
  try{
    try{await sb.auth.getSession()}catch(e){}
    const mapa={};
    (await colaTodos(u)).forEach(o=>{if(o.estado==='map')mapa[o.localId]=o.real});
    const reemplaza=(v)=>{if(typeof v==='string')return mapa[v]!==undefined?mapa[v]:v;if(Array.isArray(v))return v.map(reemplaza);if(v&&typeof v==='object'&&Object.getPrototypeOf(v)===Object.prototype){const o={};for(const k in v)o[k]=reemplaza(v[k]);return o}return v};
    for(const op of L){
      try{
        if(Object.keys(mapa).length){op.calls=reemplaza(op.calls);op.args=reemplaza(op.args||[])}
        if(await conflictoUpdate(real,op)){op.estado='conflicto';op.msg='El servidor tiene un cambio más reciente.';await colaPut(op);continue}
        let q=op.kind==='rpc'?real.rpc(op.name,...(op.args||[])):real.from(op.name);
        (op.calls||[]).forEach(([m,a])=>{q=q[m](...a)});
        const r=await q;
        if(esRed(r)){op.estado='revisar';op.msg='No se pudo confirmar si el servidor recibió este cambio. Verifica el registro antes de reenviar para evitar duplicados.';op.intentos++;await colaPut(op);fallo=true;break}
        if(r.error){op.estado='error';op.msg=String(r.error.message||r.error).slice(0,200);op.intentos++;await colaPut(op);continue}
        if(op.localId){const d=Array.isArray(r.data)?r.data[0]:r.data;if(d&&d.id!=null){mapa[op.localId]=d.id;await colaPut({id:'map-'+op.localId,uid:u,ts:0,estado:'map',localId:op.localId,real:d.id})}}
        await colaDel(op.id);ok++;
      }catch(e){op.intentos++;try{await colaPut(op)}catch(_){}fallo=true;break}
    }
  }finally{sincronizando=false;estado.sync=false;estado.fallo=fallo;await refresca()}
  if(ok){aviso('✅ Sincronizado: '+ok+' cambio'+(ok>1?'s':'')+' enviado'+(ok>1?'s':''));try{dispatchEvent(new Event('aula360-sync'))}catch(e){}}
}
function aviso(t){try{if(typeof toast==='function')toast('🔄','Sincronización',t.replace(/^✅ /,''));}catch(e){}}
/* ---------- indicador discreto ---------- */
let el=null,panel=null;
function pinta(){
  try{
    if(!document.body)return;
    if(!el){el=document.createElement('button');el.id='offl-ind';el.onclick=abrePanel;document.body.appendChild(el);
      const st=document.createElement('style');st.textContent=`#offl-ind{position:fixed;right:12px;bottom:12px;z-index:9000;font:700 11.5px "Segoe UI",system-ui,Arial,sans-serif;padding:6px 11px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#334155;box-shadow:0 2px 8px rgba(15,23,42,.18);cursor:pointer;opacity:.92}
#offl-ind.ok{opacity:.55}#offl-ind:hover{opacity:1}#offl-ind.off{background:#fff7ed;border-color:#fdba74;color:#9a3412}#offl-ind.pen{background:#edf7f3;border-color:#9acbbc;color:#123C35}#offl-ind.syn{background:#edf7f3;border-color:#9acbbc;color:#123C35}#offl-ind.err{background:#fef2f2;border-color:#fca5a5;color:#991b1b}
#offl-pan{position:fixed;right:12px;bottom:48px;z-index:9001;width:min(340px,calc(100vw - 24px));background:#fff;border:1px solid #dde5f0;border-radius:14px;padding:14px;box-shadow:0 12px 36px rgba(15,23,42,.28);font:13px "Segoe UI",system-ui,Arial,sans-serif;color:#1e293b}
#offl-pan b{color:#123C35}#offl-pan button{margin:8px 6px 0 0;padding:7px 12px;border-radius:9px;border:1px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}#offl-pan .pri{background:#123C35;color:#fff;border-color:#123C35}`;document.head.appendChild(st)}
    const e=estado;let t,c;
    if(e.sync){t='🔄 Sincronizando…';c='syn'}
    else if(e.conf||e.err||e.rev||e.fallo&&e.pend){t='⚠️ Revisión de sincronización · '+(e.pend+e.err+e.conf+e.rev)+' pendiente'+((e.pend+e.err+e.conf+e.rev)>1?'s':'');c='err'}
    else if(forzado()){t='📴 Modo sin internet activado'+(e.pend?' · '+e.pend+' por enviar':'');c='off'}
    else if(!e.online){t='📴 Sin conexión · trabajando sin internet'+(e.pend?' · '+e.pend+' por enviar':'');c='off'}
    else if(e.pend){t='⏳ '+e.pend+' pendiente'+(e.pend>1?'s':'')+' de sincronizar';c='pen'}
    else{t='● Conectado · sincronizado';c='ok'}
    el.className=c;el.textContent=t;
    if(!uid()&&c==='ok')el.style.display='none';else el.style.display='';
  }catch(e){}
}
async function abrePanel(){
  if(panel){panel.remove();panel=null;return}
  const u=uid();const L=(u?await colaTodos(u):[]).filter(x=>x.estado!=='map');
  panel=document.createElement('div');panel.id='offl-pan';
  const nom=o=>o.kind==='rpc'?o.name:(o.calls[0]?o.calls[0][0]:'')+' en '+o.name;
  panel.innerHTML=`<b>${estado.online?'Con conexión':'Sin conexión'}</b><div style="margin-top:6px;color:#475569">${L.length?`Hay <b>${L.length}</b> cambio(s) guardados en este dispositivo:<ul style="margin:6px 0 0 16px;padding:0">${L.slice(0,8).map(o=>`<li>${nom(o).replace(/[<>&]/g,'')} — ${o.estado==='pend'?'pendiente':o.estado==='error'?'error: '+(o.msg||'').replace(/[<>&]/g,''):o.estado==='revisar'?'requiere verificación: '+(o.msg||'').replace(/[<>&]/g,''):'conflicto: '+(o.msg||'').replace(/[<>&]/g,'')}${o.estado==='revisar'?` <button onclick="OFFL.reintentar('${o.id}')">Verifiqué y reenviar</button>`:''}</li>`).join('')}</ul>`:'Todo está sincronizado. Puedes seguir con el contenido educativo y de planeación descargado. Por privacidad, perfiles, asistencias, calificaciones, resultados y documentos requieren conexión.'}</div><div><button class="pri" onclick="OFFL.sync(true);document.getElementById('offl-pan').remove()">🔄 Sincronizar ahora</button><button onclick="document.getElementById('offl-pan').remove()">Cerrar</button></div>`;
  document.body.appendChild(panel);
}
/* ---------- preparar para trabajar sin internet ---------- */
async function preparar(){
  if(!navigator.onLine)return aviso('Necesitas internet para descargar.');
  const u=uid();if(!u||typeof go!=='function')return;
  const ids=[...new Set([...document.querySelectorAll('[onclick^="go("]')].map(b=>((b.getAttribute('onclick')||'').match(/go\('([^']+)'/)||[])[1]).filter(Boolean))].filter(x=>!/^(perfil)$/.test(x));
  const start=typeof tab!=='undefined'?tab:ids[0];
  const ov=document.createElement('div');ov.id='offl-prep';ov.style.cssText='position:fixed;inset:0;z-index:99998;background:rgba(9,20,45,.7);display:flex;align-items:center;justify-content:center;font-family:"Segoe UI",Arial,sans-serif';
  ov.innerHTML='<div style="background:#fff;border-radius:18px;padding:24px;max-width:380px;width:92%;text-align:center"><div style="font-size:34px">📥</div><b style="font-size:17px;color:#123C35">Preparando para trabajar sin internet</b><div id="offl-prep-t" style="margin:10px 0;color:#475569;font-size:13px">Descargando tus pantallas y datos…</div><div style="height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden"><div id="offl-prep-b" style="height:100%;width:0;background:#168675;transition:width .3s"></div></div><div style="font-size:12px;color:#64748b;margin-top:10px">No cierres esta ventana.</div><div style="font-size:11px;color:#64748b;margin-top:8px">Por privacidad, perfiles, asistencias, calificaciones, resultados y documentos requieren conexión a internet.</div></div>';
  document.body.appendChild(ov);
  const set=(i,n,t)=>{const b=document.getElementById('offl-prep-b'),x=document.getElementById('offl-prep-t');if(b)b.style.width=Math.round(i/n*100)+'%';if(x)x.textContent=t};
  // banco de preguntas (para crear exámenes sin internet)
  let extra=[];
  try{
    const r=await sb.from('asignaturas').select('nombre,banco_subject').order('nombre');
    const subs=(r.data||[]).filter(x=>x.banco_subject&&(M.is_admin||!(M.asignaturas&&M.asignaturas.length)||M.asignaturas.includes(x.nombre)||(M.banco_subjects||[]).includes(x.banco_subject)));
    extra=subs;
  }catch(e){}
  const n=ids.length+extra.length;let i=0;
  for(const t of ids){set(i,n,'Pantalla '+(i+1)+' de '+n);try{await go(t)}catch(e){}await new Promise(r=>setTimeout(r,500));i++}
  for(const sj of extra){set(i,n,'Banco de preguntas: '+sj.nombre);try{await sb.rpc('periodo_banco',{p_subject:sj.banco_subject,p_grade:null})}catch(e){}i++}
  try{localStorage.setItem('aula360_prep_'+u,String(Date.now()))}catch(e){}
  set(n,n,'Listo ✅');await new Promise(r=>setTimeout(r,700));ov.remove();
  try{await go(start)}catch(e){}
  aviso('Listo: tienes contenido educativo y de planeación descargado. Perfiles, asistencias, calificaciones, resultados y documentos requieren conexión.');
}
const hecho=()=>{try{const t=+localStorage.getItem('aula360_prep_'+uid());return t&&Date.now()-t<12*3600e3}catch(e){return false}};
async function alterna(){
  const u=uid();if(!u)return;
  if(forzado()){ // volver a trabajar con internet
    try{localStorage.removeItem(FK())}catch(e){}
    pinta();botonEstado();
    if(!navigator.onLine){aviso('Cuando vuelva el internet se enviará lo pendiente.');return}
    await sincroniza(true);try{if(typeof go==='function'&&typeof tab!=='undefined')go(tab)}catch(e){}
    return;
  }
  if(navigator.onLine&&!hecho())await preparar();   // con internet: primero descarga lo necesario
  else if(!navigator.onLine&&!hecho())aviso('Aún no descargaste datos: verás solo lo que ya habías abierto.');
  try{localStorage.setItem(FK(),'1')}catch(e){}
  pinta();botonEstado();aviso('Modo sin internet activado. Tu trabajo se guarda aquí y se envía cuando vuelvas a trabajar con internet.');
}
function botonEstado(){const b=document.getElementById('offl-sw');if(!b)return;const f=forzado();b.innerHTML=f?'🌐 Volver a trabajar con internet <small>Enviar lo pendiente</small>':'📴 Trabajar sin internet <small>'+(navigator.onLine?'Descargar y activar':'Activar ahora')+'</small>';b.classList.toggle('on',f)}
/* ---------- instalación ---------- */
function envolver(cliente){
  try{
    if(!cliente||cliente.__offl)return cliente;
    sb=cliente;const real={from:cliente.from.bind(cliente),rpc:cliente.rpc.bind(cliente)};cliente.__real=real;cliente.__offl=true;
    cliente.from=(t)=>constructor_('from',t,[],real);
    cliente.rpc=(n,...a)=>constructor_('rpc',n,a,real);
    // sesión: si no hay internet y el token venció, usar la sesión guardada por el propio navegador (solo para abrir la app sin conexión)
    const gs=cliente.auth.getSession.bind(cliente.auth);
    cliente.auth.getSession=async function(){
      let r;try{r=await gs()}catch(e){r={data:{session:null},error:e}}
      if(r&&r.data&&r.data.session)return r;
      if(!navigator.onLine||(r&&r.error&&RED.test(String(r.error.message||'')))){
        try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k)){const j=JSON.parse(localStorage.getItem(k));if(j&&j.user&&j.access_token)return{data:{session:j},error:null}}}}catch(e){}
      }
      return r;
    };
    const so=cliente.auth.signOut.bind(cliente.auth);
    cliente.auth.signOut=async function(...a){const u=uid();try{await limpiaCache(u)}catch(e){}return so(...a)};
    refresca();
  }catch(e){}
  return cliente;
}
addEventListener('online',()=>{estado.online=true;pinta();botonEstado();setTimeout(()=>sincroniza(false),800)});
addEventListener('offline',()=>{estado.online=false;pinta();botonEstado()});
document.addEventListener('DOMContentLoaded',()=>{pinta();refresca();setInterval(()=>{if(navigator.onLine&&estado.pend)sincroniza(false)},30000);setTimeout(()=>sincroniza(false),3000)});
window.OFFL={alterna,botonEstado,forzado,preparar,wrap:envolver,sync:sincroniza,reintentar,estado:()=>({...estado}),cola:()=>colaTodos(uid()),limpiar:()=>limpiaCache(uid())};
})();
