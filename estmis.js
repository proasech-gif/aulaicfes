/* AULA360 — Estudiante: mis asistencias y mis notas (se ven y se descargan) */
window.EMI=(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fF=d=>d?new Date(d).toLocaleString('es-CO',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'';
let Z={asis:[],notas:[],tab:'asis',ok:false};
async function load(){const [a,n]=await Promise.all([sb.rpc('mis_asistencias'),sb.rpc('mis_notas')]);Z.asis=a.data||[];Z.notas=n.data||[];Z.ok=true}
const btn=c=>`style="background:${c};color:#fff;padding:9px 14px;border-radius:10px;font-weight:800;font-size:13px"`;

const num=t=>{const m=String(t==null?'':t).replace(',','.').match(/^\s*(\d+(?:\.\d+)?)/);return m?Math.min(+m[1],5):null};
const col=n=>n>=4?'#16a34a':n>=3?'#f59e0b':'#dc2626';
const f1=n=>(Math.round(n*10)/10).toFixed(1).replace('.',',');
function rendimiento(){
  const L=Z.notas.map(x=>({f:new Date(x.fecha),a:x.asignatura||(x.tipo==='Taller / trabajo'?'Trabajos y talleres':'Otras'),n:num(x.nota),t:x.titulo,tipo:x.tipo})).filter(x=>x.n!=null).sort((a,b)=>a.f-b.f);
  if(!L.length)return'<p style="font-size:14px;color:#64748b">Todavía no tienes notas calificadas. Cuando presentes exámenes o te califiquen trabajos, aquí verás tu promedio y cómo vas mejorando.</p>';
  const prom=L.reduce((s,x)=>s+x.n,0)/L.length;
  const por={};L.forEach(x=>(por[x.a]=por[x.a]||[]).push(x.n));
  const as=Object.entries(por).map(([k,v])=>[k,v.reduce((a,b)=>a+b,0)/v.length,v.length]).sort((a,b)=>a[1]-b[1]);
  const W=560,H=150,P=24,n=L.length,X=i=>n===1?W/2:P+i*(W-2*P)/(n-1),Y=v=>H-P-(v/5)*(H-2*P);
  const pts=L.map((x,i)=>X(i)+','+Y(x.n)).join(' ');
  const mejor=as[as.length-1],peor=as[0];
  const mitad=Math.floor(n/2),tend=n>=4?(L.slice(mitad).reduce((s,x)=>s+x.n,0)/(n-mitad))-(L.slice(0,mitad).reduce((s,x)=>s+x.n,0)/mitad):null;
  return`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px">
   <div class="aic-card" style="padding:12px;text-align:center"><b style="font-size:26px;color:${col(prom)}">${f1(prom)}</b><div style="font-size:12px;color:#64748b">promedio general (0 a 5)</div></div>
   <div class="aic-card" style="padding:12px;text-align:center"><b style="font-size:20px">${L.length}</b><div style="font-size:12px;color:#64748b">notas calificadas</div></div>
   ${as.length>1?`<div class="aic-card" style="padding:12px;text-align:center"><b style="font-size:14px">💪 ${e(mejor[0])}</b><div style="font-size:12px;color:#64748b">tu mejor (${f1(mejor[1])})</div></div><div class="aic-card" style="padding:12px;text-align:center"><b style="font-size:14px">📌 ${e(peor[0])}</b><div style="font-size:12px;color:#64748b">a reforzar (${f1(peor[1])})</div></div>`:''}</div>
  ${tend!=null?`<p style="font-size:13px;margin-bottom:10px">${tend>0.2?'📈 Tus notas más recientes son mejores que las primeras. ¡Sigue así!':tend<-0.2?'📉 Tus notas más recientes bajaron frente a las primeras. Vale la pena repasar.':'➡️ Tus notas se mantienen parecidas.'}</p>`:''}
  <div class="ac-sub" style="font-weight:800;margin:8px 0 6px">Promedio por asignatura</div>
  ${as.map(([k,v,c])=>`<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><div style="width:150px;font-size:12.5px">${e(k)} <small style="color:#64748b">(${c})</small></div><div style="flex:1;background:#e2e8f0;border-radius:8px;height:16px"><div style="width:${Math.round(v/5*100)}%;background:${col(v)};height:16px;border-radius:8px"></div></div><b style="width:34px;font-size:13px;text-align:right">${f1(v)}</b></div>`).join('')}
  <div class="ac-sub" style="font-weight:800;margin:16px 0 6px">Cómo van tus notas en el tiempo</div>
  <svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:640px;background:#f8fafc;border-radius:10px"><line x1="${P}" x2="${W-P}" y1="${Y(3)}" y2="${Y(3)}" stroke="#f59e0b" stroke-dasharray="4 4"/><text x="${W-P}" y="${Y(3)-4}" font-size="10" fill="#b45309" text-anchor="end">3,0 aprueba</text>${[0,5].map(v=>`<text x="4" y="${Y(v)+3}" font-size="10" fill="#64748b">${v}</text>`).join('')}<polyline points="${pts}" fill="none" stroke="#4f46e5" stroke-width="2.5"/>${L.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(x.n)}" r="4" fill="${col(x.n)}"><title>${e(x.t)}: ${f1(x.n)}</title></circle>`).join('')}</svg>
  <p style="font-size:11.5px;color:#64748b;margin-top:6px">Se calcula con las notas ya calificadas que ves en "Mis notas". Pasa el cursor sobre un punto para ver la actividad.</p>`;
}
function tabla(){
  if(Z.tab==='asis')return Z.asis.length?`<div class="aic-table-wrap"><table style="min-width:520px"><thead><tr><th>FECHA</th><th>ASIGNATURA</th><th>DOCENTE</th><th>ASISTENCIA</th></tr></thead><tbody>${Z.asis.map(x=>`<tr><td>${fF(x.fecha)}</td><td>${e(x.asignatura||'')}</td><td>${e(x.docente||'')}</td><td>${x.estado==='Asistió'?'✅ Asistió':x.estado==='No asistió'?'<span style="color:#b91c1c">❌ No asistió</span>':'—'}</td></tr>`).join('')}</tbody></table></div>`:'<p style="color:#64748b;font-size:14px">Aún no hay clases registradas.</p>';
  return Z.notas.length?`<div class="aic-table-wrap"><table style="min-width:520px"><thead><tr><th>FECHA</th><th>TIPO</th><th>ACTIVIDAD</th><th>ASIGNATURA</th><th>NOTA</th></tr></thead><tbody>${Z.notas.map(x=>`<tr><td>${fF(x.fecha)}</td><td>${e(x.tipo)}</td><td>${e(x.titulo)}</td><td>${e(x.asignatura||'')}</td><td><b>${e(x.nota)}</b></td></tr>`).join('')}</tbody></table></div>`:'<p style="color:#64748b;font-size:14px">Aún no tienes notas registradas.</p>';
}
function view(){
  const b=(k,l)=>`<button onclick="EMI.tab('${k}')" style="padding:9px 14px;border-radius:10px;font-weight:800;border:1.5px solid ${Z.tab===k?'#1e63e9':'#cbd5e1'};background:${Z.tab===k?'#e8f1ff':'#fff'}">${l}</button>`;
  return`<div class="aic-card" style="padding:18px"><h2 style="font-weight:800;font-size:20px">📋 Mis asistencias y notas</h2>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${b('asis','✋ Mis asistencias')}${b('notas','📊 Mis notas')}${b('res','📈 Mi rendimiento')}</div>
  ${Z.tab==='res'?rendimiento():`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><button onclick="EMI.pdf()" ${btn('#16a34a')}>🖨️ Descargar PDF</button><button onclick="EMI.csv()" ${btn('#246be0')}>⬇ Descargar Excel</button></div>${tabla()}`}</div>`}
const titulo=()=>(Z.tab==='asis'?'Mis asistencias':'Mis notas')+' · '+(M.full_name||'');
const filas=()=>Z.tab==='asis'?[['Fecha','Asignatura','Docente','Asistencia'],...Z.asis.map(x=>[fF(x.fecha),x.asignatura||'',x.docente||'',x.estado])]:[['Fecha','Tipo','Actividad','Asignatura','Nota'],...Z.notas.map(x=>[fF(x.fecha),x.tipo,x.titulo,x.asignatura||'',x.nota])];
return{load,view,
  tab(t){Z.tab=t;render()},
  pdf(){const f=filas();doPrint(`<div style="font-family:Arial,sans-serif"><h2>${e(titulo())}</h2><table style="width:100%;border-collapse:collapse;font-size:11px" border="1">${f.map((r,i)=>`<tr>${r.map(c=>i?`<td style="padding:4px">${e(c)}</td>`:`<th style="padding:4px;background:#e2e8f0">${e(c)}</th>`).join('')}</tr>`).join('')}</table></div>`,{tipo:'ASI',titulo:titulo(),sinCodigo:true})},
  csv(){const t='﻿'+filas().map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(';')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv;charset=utf-8'}));a.download=(Z.tab==='asis'?'mis_asistencias':'mis_notas')+'.csv';a.click()}}})();
