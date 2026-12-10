/* AULA360 — Modo estudio: tarjetas de repaso, racha diaria y puntos (estudiante) */
window.REP=(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAT=['Matemáticas','Lectura Crítica','Ciencias Naturales','Ciencias Sociales','Inglés','Física','Química','Biología','Filosofía'];
const NIV=[[0,'Aprendiz'],[100,'Explorador'],[300,'Estudioso'],[700,'Experto'],[1500,'Maestro']];
let Z={st:{xp:0,racha:0,mejor:0,hoy:false,tarjetas:0,aciertos:0},mat:'Matemáticas',cards:[],i:0,sel:null,ok:0,vistas:0,fin:false,busy:false};
const nivel=x=>{let n=NIV[0],s=null;NIV.forEach((v,k)=>{if(x>=v[0]){n=v;s=NIV[k+1]||null}});return{n:n[1],sig:s}};
async function load(){const r=await sb.rpc('repaso_estado');if(r.data)Z.st=r.data}
async function empezar(){
  Z.busy=true;render();
  const r=await sb.rpc('repaso_tarjetas',{p_materia:Z.mat,p_n:10});
  Z.busy=false;
  if(r.error){toast('⚠️','No se pudieron cargar las tarjetas',r.error.message);render();return}
  Z.cards=r.data||[];Z.i=0;Z.sel=null;Z.ok=0;Z.vistas=0;Z.fin=false;
  if(!Z.cards.length)toast('ℹ️','Sin tarjetas','No hay preguntas de esa materia todavía');
  render();
}
function elegir(k){
  if(Z.sel!=null)return;
  Z.sel=k;Z.vistas++;if(k===Z.cards[Z.i].correct)Z.ok++;render();
}
async function siguiente(){
  if(Z.i+1<Z.cards.length){Z.i++;Z.sel=null;render();return}
  Z.busy=true;render();
  const r=await sb.rpc('repaso_sumar',{p_vistas:Z.vistas,p_aciertos:Z.ok});
  Z.busy=false;if(r.data)Z.st=r.data;Z.fin=true;render();
}
function salir(){Z.cards=[];Z.fin=false;render()}
function omitir(){ // saltar sin responder
  if(Z.sel!=null)return;
  if(Z.i+1<Z.cards.length){Z.i++;render()}else{siguiente()}
}
function panel(){
  const s=Z.st,nv=nivel(s.xp);
  const falta=nv.sig?nv.sig[0]-s.xp:0;
  const pct=nv.sig?Math.min(100,Math.round((s.xp-(NIV.find(v=>v[1]===nv.n)[0]))/(nv.sig[0]-NIV.find(v=>v[1]===nv.n)[0])*100)):100;
  return`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:14px">
  <div class="aic-card" style="padding:12px;text-align:center"><div style="font-size:26px">🔥</div><b style="font-size:22px">${s.racha}</b><div style="font-size:12px;color:#64748b">día${s.racha===1?'':'s'} seguidos${s.hoy?' · hoy ✅':''}</div></div>
  <div class="aic-card" style="padding:12px;text-align:center"><div style="font-size:26px">⭐</div><b style="font-size:22px">${s.xp}</b><div style="font-size:12px;color:#64748b">puntos</div></div>
  <div class="aic-card" style="padding:12px;text-align:center"><div style="font-size:26px">🏅</div><b style="font-size:18px">${nv.n}</b><div style="height:6px;background:#e2e8f0;border-radius:9px;margin-top:6px"><div style="height:6px;width:${pct}%;background:#4f46e5;border-radius:9px"></div></div><div style="font-size:11px;color:#64748b;margin-top:3px">${nv.sig?'Faltan '+falta+' para '+nv.sig[1]:'Nivel máximo'}</div></div>
  <div class="aic-card" style="padding:12px;text-align:center"><div style="font-size:26px">🎯</div><b style="font-size:22px">${s.tarjetas?Math.round(s.aciertos/s.tarjetas*100):0}%</b><div style="font-size:12px;color:#64748b">aciertos (${s.tarjetas} tarjetas)</div></div></div>`;
}
function view(){
  let h=`<div style="max-width:760px;margin:0 auto"><h2 style="font-weight:800;font-size:20px;margin-bottom:4px">🧠 Modo estudio</h2><p style="font-size:13px;color:#64748b;margin-bottom:12px">Repasa 10 tarjetas al día. Cada día que estudias suma a tu racha 🔥 y ganas puntos ⭐.</p>`+panel();
  if(Z.busy)return h+`<div class="aic-card" style="padding:24px;text-align:center">Cargando…</div></div>`;
  if(Z.fin){
    const p=Z.vistas?Math.round(Z.ok/Z.vistas*100):0;
    return h+`<div class="aic-card" style="padding:22px;text-align:center"><div style="font-size:40px">${p>=70?'🎉':'💪'}</div><h3 style="font-weight:800;font-size:18px">¡Repaso terminado!</h3><p style="margin:6px 0 14px">Acertaste <b>${Z.ok}</b> de <b>${Z.vistas}</b> (${p}%). Ganaste <b>${Z.vistas+2*Z.ok}</b> puntos.</p><button onclick="REP.go()" class="px-4 py-2 rounded-lg text-sm shadow-sm on">Otras 10 tarjetas</button> <button onclick="REP.salir()" class="px-4 py-2 rounded-lg text-sm shadow-sm bg-white">Volver</button></div></div>`;
  }
  if(Z.cards.length){
    const c=Z.cards[Z.i],L='ABCDE',op=Array.isArray(c.options)?c.options:[];
    h+=`<div class="aic-card" style="padding:18px"><div style="display:flex;justify-content:space-between;font-size:12px;color:#64748b;margin-bottom:8px"><span>${e(c.subject)}</span><span>Tarjeta ${Z.i+1} de ${Z.cards.length}</span></div>
    <div style="font-weight:700;margin-bottom:12px;white-space:pre-line">${window.FIGH?FIGH(e(c.body)):e(c.body)}</div>`;
    op.forEach((o,k)=>{
      let st='border:1px solid #d3dbe7;background:#fff';
      if(Z.sel!=null){if(k===c.correct)st='border:2px solid #16a34a;background:#dcfce7';else if(k===Z.sel)st='border:2px solid #dc2626;background:#fee2e2'}
      h+=`<button ${Z.sel!=null?'disabled':''} onclick="REP.pick(${k})" style="display:block;width:100%;text-align:left;padding:10px 12px;border-radius:10px;margin-bottom:8px;font-size:14px;${st}"><b>${L[k]}.</b> ${window.FIGH?FIGH(e(typeof o==='string'?o:(o&&o.text)||'')):e(typeof o==='string'?o:(o&&o.text)||'')}</button>`;
    });
    if(Z.sel!=null){
      const bien=Z.sel===c.correct;
      h+=`<div style="margin-top:8px;padding:10px 12px;border-radius:10px;background:${bien?'#f0fdf4':'#fef2f2'};font-size:13px"><b>${bien?'✅ ¡Correcto! +3 puntos':'❌ La respuesta era la '+L[c.correct]+'. +1 punto por intentarlo'}</b>${c.explanation?`<div style="margin-top:4px;white-space:pre-line">${e(c.explanation)}</div>`:''}</div>
      <button onclick="REP.next()" class="px-4 py-2 rounded-lg text-sm shadow-sm on" style="margin-top:10px">${Z.i+1<Z.cards.length?'Siguiente ➜':'Terminar ✔'}</button>`;
    }else h+=`<button onclick="REP.skip()" style="font-size:12px;color:#64748b;text-decoration:underline;margin-top:4px">Saltar esta tarjeta</button>`;
    return h+`</div></div>`;
  }
  h+=`<div class="aic-card" style="padding:18px"><label style="font-size:13px;font-weight:700">¿Qué materia quieres repasar?</label><div style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 14px">${MAT.map(m=>`<button onclick="REP.mat('${m}')" class="px-3 py-1.5 rounded-lg text-sm shadow-sm ${Z.mat===m?'on':'bg-white'}">${m}</button>`).join('')}</div><button onclick="REP.go()" class="px-4 py-2 rounded-lg text-sm shadow-sm on" style="font-weight:800">▶ Empezar 10 tarjetas</button></div></div>`;
  return h;
}
return{load,view,go:empezar,pick:elegir,next:siguiente,skip:omitir,salir,mat:m=>{Z.mat=m;render()}};
})();
