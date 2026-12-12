/* AULA360 — Calendario: trabajos, exámenes y simulacros con fecha (estudiante y docente) */
window.CALD=(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const TIPO={trabajo:['📎','Trabajo','#1e63e9'],examen:['📝','Examen','#dc2626'],simulacro:['🎯','Simulacro','#7c3aed']};
const hoy=()=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Bogota'}));return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dia=iso=>key(new Date(new Date(iso).toLocaleString('en-US',{timeZone:'America/Bogota'})));
const hora=iso=>new Date(iso).toLocaleTimeString('es-CO',{hour:'2-digit',minute:'2-digit',timeZone:'America/Bogota'});
let Z={y:hoy().getFullYear(),m:hoy().getMonth(),ev:[],sel:key(hoy()),ok:false,err:''};
async function load(){
  const d1=new Date(Z.y,Z.m,1),d2=new Date(Z.y,Z.m+1,0);
  const r=await sb.rpc('mi_calendario',{p_desde:key(d1),p_hasta:key(d2)});
  Z.err=r.error?r.error.message:'';Z.ev=r.data||[];Z.ok=true;
}
async function mover(n){const d=new Date(Z.y,Z.m+n,1);Z.y=d.getFullYear();Z.m=d.getMonth();Z.sel=null;Z.ok=false;render();await load();render()}
async function irHoy(){const h=hoy();Z.y=h.getFullYear();Z.m=h.getMonth();Z.sel=key(h);Z.ok=false;render();await load();render()}
function elegir(k){Z.sel=k;render()}
function view(){
  const por={};Z.ev.forEach(x=>{(por[dia(x.inicio)]=por[dia(x.inicio)]||[]).push(x)});
  const prim=new Date(Z.y,Z.m,1),off=(prim.getDay()+6)%7,nd=new Date(Z.y,Z.m+1,0).getDate(),h=key(hoy());
  let g='';for(let i=0;i<off;i++)g+='<div></div>';
  for(let d=1;d<=nd;d++){
    const k=Z.y+'-'+String(Z.m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'),ev=por[k]||[];
    g+=`<button onclick="CALD.pick('${k}')" style="min-height:62px;text-align:left;padding:4px 5px;border-radius:9px;border:${Z.sel===k?'2px solid #4f46e5':'1px solid #e2e8f0'};background:${k===h?'#eef2ff':'#fff'};font-size:12px"><b>${d}</b><div style="display:flex;flex-wrap:wrap;gap:2px;margin-top:3px">${ev.slice(0,4).map(x=>`<span style="width:8px;height:8px;border-radius:50%;background:${(TIPO[x.tipo]||TIPO.trabajo)[2]}"></span>`).join('')}${ev.length>4?`<small>+${ev.length-4}</small>`:''}</div></button>`;
  }
  const ls=Z.sel?(por[Z.sel]||[]):[];
  const prox=Z.ev.filter(x=>dia(x.inicio)>=h).slice(0,5);
  return`<div style="max-width:820px;margin:0 auto"><h2 style="font-weight:800;font-size:20px;margin-bottom:4px">📅 Calendario</h2>
  <p style="font-size:13px;color:#64748b;margin-bottom:10px">Aquí ves las fechas de trabajos, exámenes y simulacros de tus clases.</p>
  <div class="aic-card" style="padding:14px">
   <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><button onclick="CALD.mover(-1)" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white">◀</button><b style="font-size:16px">${MES[Z.m]} ${Z.y}</b><div><button onclick="CALD.hoy()" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white">Hoy</button> <button onclick="CALD.mover(1)" class="px-3 py-1.5 rounded-lg text-sm shadow-sm bg-white">▶</button></div></div>
   <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;font-size:11px;font-weight:700;color:#64748b;text-align:center;margin-bottom:4px">${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(x=>`<div>${x}</div>`).join('')}</div>
   <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;${Z.ok?'':'opacity:.5'}">${g}</div>
   <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:12px;margin-top:10px">${Object.values(TIPO).map(t=>`<span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${t[2]}"></span> ${t[1]}</span>`).join('')}</div>
   ${Z.err?`<p style="color:#b91c1c;font-size:12.5px;margin-top:8px">No se pudo cargar: ${e(Z.err)}</p>`:''}</div>
  ${Z.sel?`<div class="aic-card" style="padding:14px;margin-top:12px"><b style="font-size:14px">${Z.sel.split('-').reverse().join('/')}</b>${ls.length?ls.map(lista).join(''):'<p style="font-size:13px;color:#64748b;margin-top:6px">No hay nada con fecha este día.</p>'}</div>`:''}
  ${prox.length?`<div class="aic-card" style="padding:14px;margin-top:12px"><b style="font-size:14px">Lo que viene</b>${prox.map(lista).join('')}</div>`:''}</div>`;
}
function lista(x){const t=TIPO[x.tipo]||TIPO.trabajo;
  return`<div style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid #f1f5f9"><span style="font-size:18px">${t[0]}</span><div style="flex:1"><div style="font-weight:700;font-size:13.5px">${e(x.titulo)}</div><div style="font-size:12px;color:#64748b">${t[1]}${x.detalle?' · '+e(x.detalle):''} · ${dia(x.inicio).split('-').reverse().join('/')} ${hora(x.inicio)}${x.fin&&x.fin!==x.inicio?' → '+hora(x.fin):''}</div></div></div>`}
return{load,view,mover,hoy:irHoy,pick:elegir};
})();
