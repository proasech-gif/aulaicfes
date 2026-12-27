/* AULA360 — Prácticas de mesa de Química (décimo): hidróxidos, desplazamiento de metales (redox), calorimetría de disolución/neutralización
   y calorimetría de metales. Cada práctica es una mesa virtual con botones de acción (agregar, calentar, sumergir, agitar, medir).
   Datos de referencia redondeados; cada laboratorio declara sus límites. Se registra en QMOT.practica(el,cfg,ctx). */
(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fm=(x,d)=>(d==null?1:d)===0?String(Math.round(x)):Number(x).toFixed(d==null?1:d).replace('.',',');
const $=(el,s)=>el.querySelector(s);
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','+':'⁺','-':'⁻'};
const ion=(s,z)=>s+(z>1?String(z).split('').map(c=>SUP[c]).join(''):'')+'⁺';
const lerp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t));
const hex=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const mix=(c1,c2,t)=>{const a=hex(c1),b=hex(c2);return'rgb('+a.map((x,i)=>Math.round(lerp(x,b[i],t))).join(',')+')'};
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
const card='background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:12px;box-shadow:0 2px 8px rgba(15,23,42,.06)';
const lab=t=>`<div class="lbl" style="font-size:12px;font-weight:800;color:#334155;margin:8px 0 4px">${t}</div>`;
const btn=(id,t,c,x)=>`<button id="${id}" ${x||''} style="background:${c||'#0d9488'};color:#fff;padding:8px 11px;border-radius:10px;font-weight:800;font-size:12.5px;margin:2px 3px 2px 0">${t}</button>`;
const PHC=[[2,'#ef4444'],[3,'#f97316'],[4,'#fb923c'],[5,'#facc15'],[6,'#a3e635'],[7,'#22c55e'],[8,'#14b8a6'],[9,'#3b82f6'],[11,'#6366f1'],[13,'#7c3aed'],[15,'#6d28d9']];
const phCol=p=>(PHC.find(x=>p<x[0])||PHC[PHC.length-1])[1];
const SEED=[...Array(60)].map((_,i)=>{const r=Math.sin(i*12.9898+4.1)*43758.5453;const q=Math.sin(i*78.233+1.7)*12345.678;return[r-Math.floor(r),q-Math.floor(q)]});

/* ----- vaso (SVG) ----- */
function vaso(o){
  const x=o.x||60,y=o.y||60,w=o.w||130,h=o.h||150,lv=o.lv==null?.6:o.lv,ly=y+h*(1-lv),lh=h*lv;
  let s=`<defs><clipPath id="cp${x}"><rect x="${x+3}" y="${y}" width="${w-6}" height="${h}"/></clipPath></defs>`;
  if(lv>0)s+=`<rect x="${x+3}" y="${ly}" width="${w-6}" height="${lh}" fill="${o.col||'#bae6fd'}" opacity="${o.op==null?.6:o.op}"/>`;
  if(o.ppt>0){const n=Math.round(o.ppt*46),th=Math.min(lh-4,o.ppt*34);
    s+=`<g clip-path="url(#cp${x})"><rect x="${x+3}" y="${y+h-th}" width="${w-6}" height="${th}" fill="${o.pc}" opacity=".9"/>`;
    for(let i=0;i<n;i++){const p=SEED[i%60];s+=`<circle cx="${x+8+p[0]*(w-16)}" cy="${ly+6+p[1]*(lh-th-8>0?lh-th-8:2)}" r="${1.6+p[1]*1.8}" fill="${o.pc}" opacity=".7"/>`}s+='</g>'}
  if(o.bub){const t=o.t||0;s+='<g clip-path="url(#cp'+x+')">';for(let i=0;i<Math.min(26,o.bub);i++){const p=SEED[i%60],cy=y+h-((t*5+i*23)%(lh+2));s+=`<circle cx="${x+10+p[0]*(w-20)+Math.sin(t/3+i)*2}" cy="${cy}" r="${1.8+p[1]*2}" fill="#fff" opacity=".8" stroke="#94a3b8" stroke-width=".5"/>`}s+='</g>'}
  s+=`<path d="M${x} ${y} L${x+2} ${y+h} Q${x+2} ${y+h+6} ${x+9} ${y+h+6} L${x+w-9} ${y+h+6} Q${x+w-2} ${y+h+6} ${x+w-2} ${y+h} L${x+w} ${y}" fill="none" stroke="#475569" stroke-width="3"/>`;
  for(let i=1;i<=4;i++)s+=`<line x1="${x+w-2}" x2="${x+w-14}" y1="${y+h-i*h/5}" y2="${y+h-i*h/5}" stroke="#94a3b8" stroke-width="1.5"/>`;
  if(o.label)s+=`<text x="${x+w/2}" y="${y+h+24}" font-size="12" font-weight="700" text-anchor="middle" fill="#334155">${e(o.label)}</text>`;
  return s}
function termo(x,y,T,tmin,tmax){const hh=120,f=Math.max(0,Math.min(1,(T-tmin)/(tmax-tmin)));
  return`<rect x="${x}" y="${y}" width="12" height="${hh}" rx="6" fill="#fff" stroke="#475569" stroke-width="2"/><rect x="${x+3}" y="${y+hh*(1-f)}" width="6" height="${hh*f}" rx="3" fill="#dc2626"/><circle cx="${x+6}" cy="${y+hh+8}" r="9" fill="#dc2626" stroke="#475569" stroke-width="2"/><text x="${x+6}" y="${y+hh+32}" font-size="12" font-weight="800" text-anchor="middle" fill="#0f172a">${fm(T,1)} °C</text>`}

/* ----- retos de opción múltiple (con reintento) ----- */
function retos(el,list,ctx){
  const box=$(el,'#pr_rt');if(!box||!list.length)return{reset(){}};let i=0,fallos=0;
  const draw=()=>{if(i>=list.length){box.innerHTML=`<div style="${card};background:#f0fdf4"><b>🏆 Retos completados.</b> Tuviste ${fallos} intento${fallos===1?'':'s'} fallido${fallos===1?'':'s'}.</div>`;ctx.act('todo_ok');return}
    const r=list[i],ord=r.o.map((_,j)=>j);for(let k=ord.length-1;k>0;k--){const j=(i*7+k*3)%(k+1);[ord[k],ord[j]]=[ord[j],ord[k]]}
    box.innerHTML=`<div style="${card};background:#fffbeb;border-color:#fde68a"><b>Reto ${i+1}/${list.length}:</b> ${r.q}<div style="margin-top:6px">${ord.map(j=>`<button data-j="${j}" style="background:#7c3aed;color:#fff;padding:8px 12px;border-radius:10px;font-weight:800;font-size:13px;margin:3px 4px 3px 0">${r.o[j]}</button>`).join('')}</div><div id="pr_fb" style="margin-top:6px;font-size:13px"></div></div>`;
    box.querySelectorAll('button[data-j]').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,fb=$(box,'#pr_fb');
      if(j===r.ok){ctx.act('reto_ok');fb.innerHTML=`<span style="color:#15803d;font-weight:800">✅ Correcto.</span> ${r.why||''} <button id="pr_nx" style="background:#16a34a;color:#fff;padding:6px 10px;border-radius:9px;font-weight:800;font-size:12.5px">Siguiente ▶</button>`;box.querySelectorAll('button[data-j]').forEach(x=>x.disabled=true);$(box,'#pr_nx').onclick=()=>{i++;draw()}}
      else{fallos++;fb.innerHTML=`<span style="color:#b91c1c;font-weight:800">❌ Todavía no.</span> Vuelve a la mesa, repite la prueba y observa de nuevo.`}})};
  draw();return{reset(){i=0;fallos=0;draw()}}}

/* ----- gráfica simple temperatura–tiempo ----- */
function curva(cv,pts,o){
  const W=cv.width=cv.clientWidth*2||600,H=cv.height=240,x=cv.getContext('2d');x.clearRect(0,0,W,H);x.scale(1,1);
  const L=54,R=14,T=14,B=38;x.fillStyle='#f8fafc';x.fillRect(L,T,W-L-R,H-T-B);x.strokeStyle='#cbd5e1';x.lineWidth=1;x.font='20px sans-serif';x.fillStyle='#475569';
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const xmax=Math.max(o.xmax||60,...xs),ymin=o.ymin,ymax=o.ymax;
  for(let i=0;i<=4;i++){const yy=T+(H-T-B)*i/4;x.beginPath();x.moveTo(L,yy);x.lineTo(W-R,yy);x.stroke();x.textAlign='right';x.fillText((ymax-(ymax-ymin)*i/4).toFixed(0),L-6,yy+6)}
  x.textAlign='center';for(let i=0;i<=4;i++){x.fillText(Math.round(xmax*i/4)+' s',L+(W-L-R)*i/4,H-14)}
  x.save();x.translate(14,H/2);x.rotate(-Math.PI/2);x.fillText('Temperatura (°C)',0,0);x.restore();
  if(pts.length>1){x.strokeStyle=o.color||'#dc2626';x.lineWidth=4;x.beginPath();pts.forEach((p,i)=>{const px=L+(p[0]/xmax)*(W-L-R),py=T+(H-T-B)*(1-(p[1]-ymin)/(ymax-ymin));i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()}}

/* utilidades comunes de práctica */
function base(el,ctx,left,center,extra){
  el.innerHTML=`<style>.pr-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}.pr-g>div{min-width:0}.pr-g #h_pa,.pr-g #c_pa,.pr-g #d_m,.pr-g #d_d,.pr-g #m_k,.pr-g #m_id{display:flex!important;flex-wrap:wrap!important;overflow:visible!important;gap:4px;align-items:flex-start}.pr-g .lbl{flex-basis:100%}.pr-g button{max-width:100%;white-space:normal!important;text-align:left;flex:0 0 auto}</style><div class="pr-g"><div style="${card}"><b>🎛️ Mesa de trabajo</b>${left}</div><div>${center}</div></div>${extra||''}<div id="pr_rt" style="margin-top:12px"></div>`}
function vivo(el,fn,ms){const id=setInterval(()=>{if(!document.body.contains(el)){clearInterval(id);return}fn()},ms||100);return id}

/* =====================================================================
   1) HIDRÓXIDOS: precipitación con NaOH y óxido/metal + agua
   ===================================================================== */
const SOLH={
 cu:{nm:'Sulfato de cobre (II)',f:'CuSO₄',n:2,col:'#38bdf8',pc:'#2563eb',ph0:4.5,h:'Cu(OH)₂',hn:'hidróxido de cobre (II)',pn:'azul, gelatinoso',eq:'CuSO₄ + 2 NaOH → Cu(OH)₂↓ + Na₂SO₄'},
 fe3:{nm:'Cloruro de hierro (III)',f:'FeCl₃',n:3,col:'#d97706',pc:'#9a3412',ph0:2.2,h:'Fe(OH)₃',hn:'hidróxido de hierro (III)',pn:'pardo-rojizo, como la herrumbre',eq:'FeCl₃ + 3 NaOH → Fe(OH)₃↓ + 3 NaCl'},
 fe2:{nm:'Sulfato de hierro (II)',f:'FeSO₄',n:2,col:'#bef264',pc:'#86a98a',ph0:4.0,h:'Fe(OH)₂',hn:'hidróxido de hierro (II)',pn:'verde pálido (al aire se oscurece)',eq:'FeSO₄ + 2 NaOH → Fe(OH)₂↓ + Na₂SO₄',aire:true},
 al:{nm:'Cloruro de aluminio',f:'AlCl₃',n:3,col:'#cbd5e1',pc:'#f8fafc',ph0:3.5,h:'Al(OH)₃',hn:'hidróxido de aluminio',pn:'blanco, gelatinoso',eq:'AlCl₃ + 3 NaOH → Al(OH)₃↓ + 3 NaCl',anf:1,eqx:'Al(OH)₃ + NaOH → Na[Al(OH)₄]  (se redisuelve)'},
 zn:{nm:'Sulfato de zinc',f:'ZnSO₄',n:2,col:'#cbd5e1',pc:'#f1f5f9',ph0:5.5,h:'Zn(OH)₂',hn:'hidróxido de zinc',pn:'blanco',eq:'ZnSO₄ + 2 NaOH → Zn(OH)₂↓ + Na₂SO₄',anf:2,eqx:'Zn(OH)₂ + 2 NaOH → Na₂[Zn(OH)₄]  (se redisuelve)'}};
const phH=(k,v)=>{const s=SOLH[k],veq=10*s.n,exc=0.5*v-5*s.n;
  if(exc<=0){const f=v/veq;return f<.97?s.ph0+(7-s.ph0)*Math.pow(f,.8):7+(f-.97)/.03*0.8}
  const cons=s.anf?Math.min(exc,5*s.anf):0,ex=exc-cons;if(ex<=0.01)return 8.5+Math.min(1.5,(exc/(5*(s.anf||1)))*1.5);
  return Math.min(13.7,14+Math.log10(ex/(50+v)))};
function hidroxidos(el,cfg,ctx){
  const S={tab:'sol',sol:null,v:0,ph:null,air:0,drip:0,t:0,visto:{},ex:false,
    b:{T:22,Tt:22,cao:0,na:0,fe:false,ph:null}};
  const hecho={};
  const left=()=>`<div style="display:flex;gap:6px;margin:8px 0"><button id="h_t1" style="flex:1;padding:8px;border-radius:10px;font-weight:800;font-size:13px">⚗️ Precipitar con NaOH</button><button id="h_t2" style="flex:1;padding:8px;border-radius:10px;font-weight:800;font-size:13px">🔥 Óxido o metal + agua</button></div><div id="h_pa"></div>`;
  base(el,ctx,left(),`<div style="${card}"><svg id="h_svg" viewBox="0 0 420 270" style="width:100%;display:block;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><div id="h_info" style="font-size:13px;margin-top:6px;min-height:38px"></div></div><div id="h_eq" style="${card};margin-top:10px;display:none"></div>`);
  const R=retos(el,cfg.retos||[],ctx);
  const tabs=()=>{['1','2'].forEach(k=>{const b=$(el,'#h_t'+k),on=(k==='1')===(S.tab==='sol');b.style.background=on?'#0d9488':'#e2e8f0';b.style.color=on?'#fff':'#334155'})};
  const panel=()=>{const p=$(el,'#h_pa');
    if(S.tab==='sol'){p.innerHTML=lab('1. Elige la disolución (50 mL · 0,10 M)')+Object.entries(SOLH).map(([k,s])=>`<button data-s="${k}" style="padding:7px 10px;border-radius:10px;font-weight:800;font-size:12.5px;margin:2px 3px 2px 0;border:2px solid ${S.sol===k?'#0d9488':'#cbd5e1'};background:${S.sol===k?'#ccfbf1':'#fff'}">${s.f}<br><small style="font-weight:600">${s.nm}</small></button>`).join('')
      +lab('2. Agrega NaOH 0,50 M (gotero)')+btn('h_a1','+1 mL','#0d9488')+btn('h_a5','+5 mL','#0d9488')+btn('h_a10','+10 mL','#0d9488')
      +lab('3. Observa y mide')+btn('h_ph','🧪 Papel indicador','#7c3aed')+btn('h_air','⏱ Dejar 10 min al aire','#475569')+btn('h_clr','♻ Vaciar y empezar de nuevo','#64748b')
      +`<div style="font-size:12px;color:#64748b;margin-top:8px">NaOH agregado: <b id="h_v">0</b> mL</div>`;
      p.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sol=b.dataset.s;S.v=0;S.ph=null;S.air=0;S.ex=false;ctx.obs('Disolución elegida: '+SOLH[S.sol].f+' ('+SOLH[S.sol].nm+').');panel();pinta()});
      const add=d=>()=>{if(!S.sol){info('⚠️ Primero elige una disolución.');return}if(S.v+d>60){info('⚠️ El vaso ya está casi lleno: vacía y empieza de nuevo.');return}S.v+=d;S.drip=8;S.ph=null;paso();pinta()};
      $(el,'#h_a1').onclick=add(1);$(el,'#h_a5').onclick=add(5);$(el,'#h_a10').onclick=add(10);
      $(el,'#h_ph').onclick=()=>{if(!S.sol){info('⚠️ Elige una disolución.');return}S.ph=phH(S.sol,S.v);ctx.obs('pH de '+SOLH[S.sol].f+' con '+fm(S.v,0)+' mL de NaOH: ≈ '+fm(S.ph,1)+'.');pinta()};
      $(el,'#h_air').onclick=()=>{if(!S.sol)return;const s=SOLH[S.sol];if(!s.aire){info('El precipitado no cambia al dejarlo al aire en este tiempo.');return}if(S.v<10*s.n*.5){info('Primero forma el precipitado de Fe(OH)₂.');return}S.air=1;ctx.obs('Fe(OH)₂ al aire: se oscurece hasta pardo (se oxida a Fe(OH)₃).');ctx.act('aire');pinta()};
      $(el,'#h_clr').onclick=()=>{S.sol=null;S.v=0;S.ph=null;S.air=0;S.ex=false;panel();pinta();info('Vaso limpio. Elige otra disolución.')};
    }else{
      p.innerHTML=lab('Vaso con 100 mL de agua a temperatura ambiente')+btn('h_cao','＋ CaO (1 g de cal viva)','#d97706')+btn('h_na','＋ Sodio (trocito de 0,23 g)','#dc2626')+lab('Indicadores y medidas')+btn('h_fen','💧 Fenolftaleína (2 gotas)','#be185d')+btn('h_phb','🧪 Papel indicador','#7c3aed')+btn('h_clr2','♻ Vaciar','#64748b')
       +`<div style="font-size:12px;color:#64748b;margin-top:8px">En un laboratorio real el sodio solo lo manipula el docente, con gafas y pinzas.</div>`;
      $(el,'#h_cao').onclick=()=>{if(S.b.cao>=4){info('Ya agregaste bastante cal viva.');return}S.b.cao++;S.b.Tt+=2.8;ctx.obs('CaO + H₂O → Ca(OH)₂: el vaso se calienta y la mezcla se enturbia.');info('La cal viva reacciona con el agua y libera calor. Parte del Ca(OH)₂ queda sin disolver (poco soluble).');pinta()};
      $(el,'#h_na').onclick=()=>{if(S.b.na>=3){info('Ya reaccionó bastante sodio.');return}S.b.na++;S.b.Tt+=4.4;ctx.obs('2 Na + 2 H₂O → 2 NaOH + H₂↑: reacción vigorosa con burbujas.');info('El sodio reacciona vigorosamente: se desprende hidrógeno y se forma NaOH (base fuerte).');pinta()};
      $(el,'#h_fen').onclick=()=>{S.b.fe=true;const rosa=phB()>=8.2;ctx.obs('Fenolftaleína: '+(rosa?'rosada (medio básico, pH > 8,2).':'incolora (pH menor que 8,2).'));info(rosa?'La disolución se vuelve rosada: es básica.':'Sigue incolora: todavía no hay base suficiente.');pinta()};
      $(el,'#h_phb').onclick=()=>{S.b.ph=phB();ctx.obs('pH medido con papel: ≈ '+fm(S.b.ph,1)+'.');if(S.b.cao+S.b.na>0&&!hecho.base){hecho.base=1;ctx.act('base')}pinta()};
      $(el,'#h_clr2').onclick=()=>{S.b={T:22,Tt:22,cao:0,na:0,fe:false,ph:null};pinta();info('Vaso con agua limpia.')};
    }};
  const phB=()=>{const oh=S.b.na*0.1+(S.b.cao>0?0.027:0);return oh<=1e-7?7:14+Math.log10(oh)};
  const info=t=>{const i=$(el,'#h_info');if(i)i.innerHTML=t};
  const paso=()=>{const s=SOLH[S.sol],veq=10*s.n;
    if(S.v>=veq-1e-9&&!hecho[S.sol]){hecho[S.sol]=1;ctx.act('precipita',{});ctx.obs(s.f+' + NaOH: se formó '+s.h+' ('+s.pn+') con '+fm(veq,0)+' mL de NaOH.')}
    if(s.anf&&S.v>veq+1){if(!S.ex){S.ex=true;ctx.act('exceso');ctx.obs('Exceso de NaOH sobre '+s.h+': el precipitado se redisuelve (carácter anfótero).')}}
    if(S.v>0&&S.v<veq)info('Aparece un precipitado <b>'+s.pn+'</b>. Sigue agregando NaOH hasta que no aumente más.');
    else if(S.v>=veq&&(!s.anf||S.v<=veq+1))info('<b>Precipitación completa</b> de '+s.h+' ('+s.hn+'), '+s.pn+'. Se usaron '+fm(veq,0)+' mL de NaOH.');
    else if(s.anf)info('Con exceso de NaOH el precipitado se <b>disuelve</b>: el hidróxido es anfótero.');
    const q=$(el,'#h_eq');if(S.v>=veq){q.style.display='block';q.innerHTML='<b>📋 Ecuación de la reacción</b><div style="font-size:15px;margin-top:4px">'+s.eq+'</div>'+(s.anf&&S.ex?'<div style="font-size:14px;margin-top:4px;color:#7c3aed">'+s.eqx+'</div>':'')}};
  const pinta=()=>{const svg=$(el,'#h_svg');if(!svg)return;let s='<rect x="0" y="236" width="420" height="34" fill="#cbd5e1"/>';
    if(S.tab==='sol'){const k=S.sol,sl=k&&SOLH[k],veq=k?10*sl.n:1,p=k?Math.min(1,S.v/veq):0,d=k&&sl.anf?Math.max(0,Math.min(1,(S.v-veq)/(10*sl.anf))):0,vis=p*(1-d);
      const vol=50+S.v,lv=k?Math.min(.9,vol/110):0;
      const col=k?sl.col:'#e2e8f0',op=k?(sl.col==='#cbd5e1'?.35:.65*(1-.8*p)):0;
      let pcc=k?sl.pc:'#fff';if(k&&sl.aire&&S.air)pcc=mix(sl.pc,'#8b5a2b',1);
      s+=vaso({x:140,y:70,w:140,h:160,lv,col,op,ppt:vis,pc:pcc,label:k?sl.f:'(elige una disolución)',t:S.t});
      if(S.drip>0){s+=`<rect x="205" y="8" width="10" height="38" rx="4" fill="#94a3b8"/><path d="M204 46 L216 46 L210 58 Z" fill="#94a3b8"/><circle cx="210" cy="${64+(8-S.drip)*8}" r="4" fill="#38bdf8"/><text x="225" y="30" font-size="11" fill="#475569">NaOH 0,50 M</text>`}
      else s+='<rect x="205" y="8" width="10" height="38" rx="4" fill="#94a3b8"/><path d="M204 46 L216 46 L210 58 Z" fill="#94a3b8"/><text x="225" y="30" font-size="11" fill="#475569">NaOH 0,50 M</text>';
      if(S.ph!=null)s+=`<rect x="310" y="70" width="70" height="26" rx="5" fill="${phCol(S.ph)}" stroke="#475569"/><text x="345" y="112" font-size="14" font-weight="800" text-anchor="middle" fill="#0f172a">pH ≈ ${fm(S.ph,1)}</text><text x="345" y="127" font-size="10" text-anchor="middle" fill="#64748b">papel indicador</text>`;
      const vv=$(el,'#h_v');if(vv)vv.textContent=fm(S.v,0)}
    else{const b=S.b,rosa=b.fe&&phB()>=8.2,turb=b.cao>0;
      s+=vaso({x:140,y:70,w:140,h:160,lv:.62,col:rosa?'#f472b6':turb?'#e2e8f0':'#bae6fd',op:rosa?.7:turb?.8:.5,ppt:b.cao?Math.min(1,b.cao/3):0,pc:'#f8fafc',bub:b.na&&S.t%40<18?20:0,t:S.t,label:'100 mL de agua'});
      s+=termo(300,70,b.T,15,60);
      if(b.ph!=null)s+=`<rect x="40" y="70" width="70" height="26" rx="5" fill="${phCol(b.ph)}" stroke="#475569"/><text x="75" y="112" font-size="14" font-weight="800" text-anchor="middle" fill="#0f172a">pH ≈ ${fm(b.ph,1)}</text>`}
    svg.innerHTML=s};
  const id=vivo(el,()=>{S.t++;if(S.drip>0)S.drip--;const b=S.b;if(Math.abs(b.Tt-b.T)>.05)b.T+=(b.Tt-b.T)*.12;if(S.tab==='base'||S.drip>0||(S.tab==='sol'&&false))pinta();else if(S.tab==='sol'&&S.drip>=0&&S.t%10===0)pinta()},100);
  $(el,'#h_t1').onclick=()=>{S.tab='sol';tabs();panel();pinta();$(el,'#h_eq').style.display=S.sol&&S.v>=10*SOLH[S.sol].n?'block':'none'};
  $(el,'#h_t2').onclick=()=>{S.tab='base';tabs();panel();pinta();$(el,'#h_eq').style.display='block';$(el,'#h_eq').innerHTML='<b>📋 Ecuaciones</b><div style="font-size:15px;margin-top:4px">CaO + H₂O → Ca(OH)₂<br>2 Na + 2 H₂O → 2 NaOH + H₂↑</div>'};
  tabs();panel();pinta();info('Elige una disolución y agrega NaOH poco a poco. Observa el color y la cantidad del precipitado.');
  return{reset(){clearInterval(id);S.tab='sol';S.sol=null;S.v=0;S.ph=null;S.air=0;S.ex=false;S.b={T:22,Tt:22,cao:0,na:0,fe:false,ph:null};Object.keys(hecho).forEach(k=>delete hecho[k]);tabs();panel();pinta();R.reset();el._ri=vivo(el,()=>{S.t++;if(S.drip>0)S.drip--;const b=S.b;if(Math.abs(b.Tt-b.T)>.05)b.T+=(b.Tt-b.T)*.12;if(S.tab==='base'||S.drip>0)pinta()},100)},pause(){clearInterval(id)},_S:S}}

/* =====================================================================
   2) REDOX: desplazamiento de metales (lámina en disolución)
   ===================================================================== */
const MET={Mg:{n:'Magnesio',col:'#d1d5db',rk:6,z:2,v:.07},Zn:{n:'Zinc',col:'#9ca3af',rk:5,z:2,v:.045},Fe:{n:'Hierro',col:'#6b7280',rk:4,z:2,v:.03},Pb:{n:'Plomo',col:'#4b5563',rk:3,z:2,v:.03},Cu:{n:'Cobre',col:'#c2410c',rk:2,z:2,v:.035},Ag:{n:'Plata',col:'#e5e7eb',rk:1,z:1,v:.03}};
const DIS={
 CuSO4:{n:'CuSO₄ (sulfato de cobre II)',cat:'Cu',z:2,col:'#38bdf8',op:.65,f:'Cu²⁺'},
 ZnSO4:{n:'ZnSO₄ (sulfato de zinc)',cat:'Zn',z:2,col:'#e2e8f0',op:.3,f:'Zn²⁺'},
 FeSO4:{n:'FeSO₄ (sulfato de hierro II)',cat:'Fe',z:2,col:'#bbf7d0',op:.55,f:'Fe²⁺'},
 MgSO4:{n:'MgSO₄ (sulfato de magnesio)',cat:'Mg',z:2,col:'#e2e8f0',op:.3,f:'Mg²⁺'},
 PbNO3:{n:'Pb(NO₃)₂ (nitrato de plomo II)',cat:'Pb',z:2,col:'#e2e8f0',op:.3,f:'Pb²⁺'},
 AgNO3:{n:'AgNO₃ (nitrato de plata)',cat:'Ag',z:1,col:'#e2e8f0',op:.3,f:'Ag⁺'},
 HCl:{n:'HCl 1 M (ácido clorhídrico)',cat:'H',z:1,col:'#fef9c3',op:.35,f:'H⁺',rk:2.5}};
const DEP={Cu:'#b45309',Ag:'#f1f5f9',Pb:'#6b7280',Fe:'#374151',Zn:'#9ca3af'};
const ION_COL={Cu:['#38bdf8',.65],Fe:['#bbf7d0',.55]};
function desplaza(el,cfg,ctx){
  const S={m:null,d:null,dentro:false,p:0,run:false,t:0,hist:[],cur:null,visto:{}};
  const rkC=k=>DIS[k].rk||MET[DIS[k].cat].rk;
  const reacciona=(m,d)=>{if(d==='HCl')return['Mg','Zn','Fe'].includes(m);return MET[m].rk>MET[DIS[d].cat].rk&&MET[m].rk>0&&m!==DIS[d].cat};
  const left=`${lab('1. Elige la lámina de metal')}<div id="d_m"></div>${lab('2. Elige la disolución (en un vaso de 50 mL)')}<div id="d_d"></div>${lab('3. Acciones')}${btn('d_in','⬇ Sumergir la lámina','#0d9488')}${btn('d_wait','⏱ Esperar 5 minutos','#d97706')}${btn('d_out','⬆ Sacar y limpiar','#64748b')}<div id="d_msg" style="font-size:13px;margin-top:8px;min-height:34px"></div>`;
  base(el,ctx,left,`<div style="${card}"><svg id="d_svg" viewBox="0 0 420 270" style="width:100%;display:block;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg></div><div id="d_an" style="${card};margin-top:10px;display:none"></div><div style="${card};margin-top:10px"><b>📒 Cuaderno de resultados</b><div id="d_tb" style="font-size:12.5px;margin-top:6px;overflow:auto"></div><div id="d_se" style="font-size:13px;margin-top:8px"></div></div>`);
  const R=retos(el,cfg.retos||[],ctx);
  const msg=t=>{$(el,'#d_msg').innerHTML=t};
  const sel=()=>{$(el,'#d_m').innerHTML=Object.entries(MET).map(([k,m])=>`<button data-m="${k}" style="padding:6px 10px;border-radius:10px;font-weight:800;font-size:12.5px;margin:2px 3px 2px 0;border:2px solid ${S.m===k?'#0d9488':'#cbd5e1'};background:${S.m===k?'#ccfbf1':'#fff'}"><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${m.col};border:1px solid #475569"></span> ${k} · ${m.n}</button>`).join('');
    $(el,'#d_d').innerHTML=Object.entries(DIS).map(([k,d])=>`<button data-d="${k}" style="padding:6px 10px;border-radius:10px;font-weight:800;font-size:12.5px;margin:2px 3px 2px 0;border:2px solid ${S.d===k?'#0d9488':'#cbd5e1'};background:${S.d===k?'#ccfbf1':'#fff'}">${d.n}</button>`).join('');
    el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{S.m=b.dataset.m;limpia();sel();pinta()});el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{S.d=b.dataset.d;limpia();sel();pinta()})};
  const limpia=()=>{S.dentro=false;S.p=0;S.run=false;S.cur=null;$(el,'#d_an').style.display='none';msg('')};
  const res=()=>{const rx=reacciona(S.m,S.d);return rx};
  const pinta=()=>{const svg=$(el,'#d_svg');if(!svg)return;let s='<rect x="0" y="236" width="420" height="34" fill="#cbd5e1"/>';
    const d=S.d&&DIS[S.d],rx=S.m&&S.d&&res(),p=rx&&S.dentro?S.p:0;let col=d?d.col:'#e2e8f0',op=d?d.op:.2;
    if(d&&rx&&S.dentro&&d.cat!=='H'){const nc=ION_COL[S.m]||['#e2e8f0',.3];col=mix(d.col,nc[0],p);op=lerp(d.op,nc[1],p)}
    s+=vaso({x:140,y:80,w:140,h:150,lv:d?.62:0,col,op,bub:(rx&&S.dentro&&(S.d==='HCl'||S.m==='Mg')&&S.p<1)?18:0,t:S.t,label:d?S.d.replace('SO4','SO₄').replace('NO3','NO₃'):'(elige disolución)'});
    if(S.m){const m=MET[S.m],y0=S.dentro?96:20,x=198;s+=`<rect x="${x}" y="${y0}" width="22" height="${S.dentro?110:110}" rx="3" fill="${m.col}" stroke="#475569" stroke-width="1.5"/>`;
      if(S.dentro&&rx&&d.cat!=='H'&&p>0){const dc=DEP[d.cat];for(let i=0;i<Math.round(p*34);i++){const q=SEED[i%60];s+=`<circle cx="${x-3+q[0]*28}" cy="${y0+8+q[1]*(Math.min(1,p*1.3)*90)+ (i%3)*4}" r="${1.2+p*1.8*q[1]+.6}" fill="${dc}" stroke="${d.cat==='Ag'?'#94a3b8':'none'}" stroke-width=".6"/>`}}
      if(S.dentro&&rx&&d.cat==='H'&&p>0)s+=`<text x="${x+30}" y="${y0+10}" font-size="11" fill="#0369a1">H₂↑</text>`;
      s+=`<text x="209" y="${y0-6}" font-size="12" font-weight="800" text-anchor="middle" fill="#334155">${S.m}</text>`}
    svg.innerHTML=s};
  const analisis=()=>{const m=MET[S.m],d=DIS[S.d],rx=res();let h='';
    if(d.cat==='H'){h=S.m==='Pb'?`<b>📋 Reacción casi nula</b><div style="font-size:13.5px;margin-top:4px">El plomo reacciona muy poco con HCl: el PbCl₂ que se forma recubre la lámina y frena la reacción.</div>`:rx?`<b>📋 Análisis redox</b><div style="font-size:13.5px;margin-top:4px">Oxidación: ${S.m} → ${ion(S.m,2)} + 2 e⁻<br>Reducción: 2 H⁺ + 2 e⁻ → H₂<br><b>${S.m} + 2 HCl → ${S.m}Cl₂ + H₂↑</b><br>Agente reductor: <b>${S.m}</b> (se oxida, 0 → +2) · Agente oxidante: <b>H⁺</b> (se reduce, +1 → 0)</div>`:`<b>📋 Sin reacción</b><div style="font-size:13.5px;margin-top:4px">${S.m} no desplaza al hidrógeno del ácido: es menos reactivo que el H₂.</div>`}
    else if(rx){const c=d.cat,zm=m.z,zc=d.z,E=lcm(zm,zc),a=E/zm,b=E/zc;
      h=`<b>📋 Análisis redox</b><div style="font-size:13.5px;margin-top:4px">Oxidación: ${S.m} → ${ion(S.m,zm)} + ${zm} e⁻<br>Reducción: ${ion(c,zc)} + ${zc} e⁻ → ${c}<br><b>${a>1?a+' ':''}${S.m} + ${b>1?b+' ':''}${ion(c,zc)} → ${a>1?a+' ':''}${ion(S.m,zm)} + ${b>1?b+' ':''}${c}</b><br>Agente reductor: <b>${S.m}</b> (0 → +${zm}) · Agente oxidante: <b>${ion(c,zc)}</b> (+${zc} → 0)</div>`}
    else h=`<b>📋 Sin reacción</b><div style="font-size:13.5px;margin-top:4px">${S.m===d.cat?'La lámina es del mismo metal que el catión de la disolución: no hay nada que desplazar.':S.m+' es menos reactivo que '+d.cat+', por eso no puede quitarle sus electrones al catión '+d.f+'.'}</div>`;
    const a=$(el,'#d_an');a.style.display='block';a.innerHTML=h};
  const obsTxt=()=>{const d=DIS[S.d];if(d.cat==='H')return res()?(S.m==='Mg'?'burbujas muy rápidas de H₂, la lámina se consume':S.m==='Zn'?'burbujas de H₂ constantes':'burbujas lentas de H₂'):'ninguna reacción visible';
    if(!res())return'ninguna reacción visible';const c=d.cat;return({Cu:'se deposita cobre rojizo sobre la lámina y el azul se desvanece',Ag:'crecen cristales brillantes de plata'+(S.m==='Cu'?' y la disolución se vuelve azul':''),Pb:'se deposita plomo gris en forma de agujas',Fe:'se deposita hierro gris oscuro y el verde se desvanece',Zn:'se deposita zinc gris'}[c]||'se forma un depósito')+(c==='Cu'&&S.m==='Fe'?' (la disolución pasa de azul a verde pálido)':'')};
  const reg=()=>{const k=S.m+'|'+S.d;if(S.visto[k])return;S.visto[k]=1;const rx=res();S.hist.push({m:S.m,d:S.d,rx,o:obsTxt()});
    ctx.act('rx');if(!rx)ctx.act('norx');ctx.obs(S.m+' + '+DIS[S.d].n.split(' ')[0]+': '+obsTxt()+'.');tabla()};
  const tabla=()=>{const t=$(el,'#d_tb');if(!S.hist.length){t.innerHTML='<span style="color:#64748b">Aún no has hecho pruebas.</span>';$(el,'#d_se').innerHTML='';return}
    t.innerHTML='<table style="width:100%;border-collapse:collapse"><tr style="text-align:left;color:#475569"><th>Metal</th><th>Disolución</th><th>¿Reacciona?</th><th>Observación</th></tr>'+S.hist.map(h=>`<tr style="border-top:1px solid #e2e8f0"><td>${h.m}</td><td>${DIS[h.d].f==='H⁺'?'HCl':DIS[h.d].cat+' (sal)'}</td><td>${h.rx?'✅ Sí':'❌ No'}</td><td>${e(h.o)}</td></tr>`).join('')+'</table>';
    const sc={};Object.keys(MET).forEach(k=>sc[k]=0);let obs=false;
    S.hist.forEach(h=>{const c=DIS[h.d].cat;if(c==='H'){return}if(h.rx){sc[h.m]++;sc[c]--;obs=true}else{sc[h.m]--;sc[c]++;obs=true}});
    const probados=[...new Set(S.hist.filter(h=>DIS[h.d].cat!=='H').flatMap(h=>[h.m,DIS[h.d].cat]))];
    $(el,'#d_se').innerHTML=obs&&probados.length>1?'<b>Serie de reactividad provisional</b> (de más a menos reactivo): '+probados.sort((a,b)=>sc[b]-sc[a]||MET[b].rk-MET[a].rk).join(' › ')+'<div style="font-size:11.5px;color:#64748b">Se arma sola con tus resultados; con más pruebas se afina.</div>':''};
  $(el,'#d_in').onclick=()=>{if(!S.m||!S.d){msg('⚠️ Elige un metal y una disolución.');return}S.dentro=true;S.p=0;S.run=false;msg('La lámina está sumergida. Pulsa «Esperar 5 minutos» y observa.');pinta()};
  $(el,'#d_wait').onclick=()=>{if(!S.dentro){msg('⚠️ Primero sumerge la lámina.');return}if(S.p>=1)return;S.run=true;msg('⏳ Pasa el tiempo…')};
  $(el,'#d_out').onclick=()=>{limpia();S.m=null;sel();pinta();msg('Lámina limpia y guardada. Elige otro metal.')};
  const id=vivo(el,()=>{S.t++;if(S.run){const v=S.m?MET[S.m].v:.03;if(res())S.p=Math.min(1,S.p+v);else S.p=Math.min(1,S.p+.08);if(S.p>=1){S.run=false;msg('✔ Pasaron 5 minutos. '+(res()?'Hubo reacción: <b>'+obsTxt()+'</b>.':'<b>No hubo reacción.</b>'));analisis();reg()}pinta()}else if(S.dentro&&res()&&(S.d==='HCl'||S.m==='Mg')&&S.p>0&&S.p<1)pinta()},100);
  sel();pinta();tabla();msg('Elige un metal y una disolución para empezar.');
  return{reset(){S.m=null;S.d=null;S.hist=[];S.visto={};limpia();sel();pinta();tabla();R.reset()},pause(){S.run=false},_S:S}}

/* =====================================================================
   3) TERMOQUÍMICA: calorimetría de disolución y neutralización
   ===================================================================== */
const SOLU={
 NaOH:{n:'Hidróxido de sodio (NaOH)',M:40.00,dH:-44.5,col:'#e2e8f0'},
 NH4NO3:{n:'Nitrato de amonio (NH₄NO₃)',M:80.04,dH:25.7},
 CaCl2:{n:'Cloruro de calcio (CaCl₂)',M:110.98,dH:-82.8},
 NaCl:{n:'Cloruro de sodio (NaCl)',M:58.44,dH:3.9},
 KNO3:{n:'Nitrato de potasio (KNO₃)',M:101.10,dH:34.9},
 LiCl:{n:'Cloruro de litio (LiCl)',M:42.39,dH:-37.0}};
const CW=4.184,PERD=.96; /* 4 % de calor se pierde al ambiente: el valor experimental difiere un poco del de referencia */
function calorimetro(el,cfg,ctx){
  const S={s:'NaOH',m:4,modo:'sol',T0:23.0,T:23.0,Tt:23.0,t:0,run:false,tau:6,tr:0,pts:[[0,23]],stir:false,fila:null,rows:[],visto:{},cat:{},mn:23,mx:23,midio:false};
  const left=`<div style="display:flex;gap:6px;margin:8px 0"><button id="c_m1" style="flex:1;padding:8px;border-radius:10px;font-weight:800;font-size:12.5px">🧂 Disolver un sólido</button><button id="c_m2" style="flex:1;padding:8px;border-radius:10px;font-weight:800;font-size:12.5px">⚗️ Neutralizar HCl + NaOH</button></div><div id="c_pa"></div>`;
  base(el,ctx,left,`<div style="${card}"><svg id="c_svg" viewBox="0 0 420 250" style="width:100%;display:block;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><canvas id="c_cv" style="width:100%;height:120px;display:block;margin-top:6px"></canvas><div id="c_in" style="font-size:13px;margin-top:6px;min-height:34px"></div></div>`,`<div style="${card};margin-top:12px"><b>📒 Cuaderno de datos</b><div id="c_tb" style="font-size:12.5px;margin-top:6px;overflow:auto"></div></div>`);
  const R=retos(el,cfg.retos||[],ctx);
  const info=t=>{$(el,'#c_in').innerHTML=t};
  const nMol=()=>S.modo==='sol'?S.m/SOLU[S.s].M:.05;
  const dH=()=>S.modo==='sol'?SOLU[S.s].dH:-57.1;
  const masaTot=()=>S.modo==='sol'?100+S.m:100;
  const dTid=()=>-dH()*nMol()*1000/(masaTot()*CW)*PERD;
  const modoTabs=()=>{['1','2'].forEach(k=>{const b=$(el,'#c_m'+k),on=(k==='1')===(S.modo==='sol');b.style.background=on?'#0d9488':'#e2e8f0';b.style.color=on?'#fff':'#334155'})};
  const panel=()=>{const p=$(el,'#c_pa');
    if(S.modo==='sol')p.innerHTML=lab('1. Elige el sólido (sobre la balanza)')+Object.entries(SOLU).map(([k,s])=>`<button data-s="${k}" style="padding:6px 9px;border-radius:10px;font-weight:800;font-size:12.5px;margin:2px 3px 2px 0;border:2px solid ${S.s===k?'#0d9488':'#cbd5e1'};background:${S.s===k?'#ccfbf1':'#fff'}">${s.n.split(' (')[1].replace(')','')}</button>`).join('')+lab('2. Pesa la muestra: <b id="c_mv">'+fm(S.m,1)+' g</b>')+`<input id="c_mr" type="range" min="1" max="10" step="0.5" value="${S.m}" style="width:100%">`+`<div style="background:#0f172a;color:#86efac;font-family:ui-monospace,monospace;font-size:22px;text-align:center;border-radius:10px;padding:6px;margin-top:4px">⚖️ <span id="c_bal">${fm(S.m,2)}</span> g</div>`+lab('3. Calorímetro (100 mL de agua) · acciones')+btn('c_go','➕ Agregar la muestra al agua','#d97706')+btn('c_st','🥄 Agitar','#475569')+btn('c_rg','📝 Registrar datos','#7c3aed')+btn('c_rs','♻ Nuevo ensayo (agua nueva)','#64748b');
    else p.innerHTML=lab('Reactivos: 50 mL de HCl 1,0 M + 50 mL de NaOH 1,0 M (a la misma temperatura)')+btn('c_go','⚗️ Mezclar las dos disoluciones','#d97706')+btn('c_st','🥄 Agitar','#475569')+btn('c_rg','📝 Registrar datos','#7c3aed')+btn('c_rs','♻ Nuevo ensayo','#64748b');
    p.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(S.run){info('⚠️ Espera a que termine el ensayo o pulsa «Nuevo ensayo».');return}S.s=b.dataset.s;panel()});
    const r=$(el,'#c_mr');if(r)r.oninput=()=>{if(S.run)return;S.m=+r.value;$(el,'#c_mv').textContent=fm(S.m,1)+' g';$(el,'#c_bal').textContent=fm(S.m,2)};
    $(el,'#c_go').onclick=go;$(el,'#c_st').onclick=()=>{if(!S.run){info('Agita después de agregar la muestra para que se disuelva y la temperatura se uniforme.');return}S.stir=true;S.tau=1.8;ctx.act('agita');info('Agitando: la mezcla se uniformiza más rápido.')};
    $(el,'#c_rg').onclick=regDatos;$(el,'#c_rs').onclick=nuevo};
  const go=()=>{if(S.run||S.midio){info('⚠️ Ya hiciste este ensayo. Registra tus datos o pulsa «Nuevo ensayo».');return}
    S.T0=S.T;S.Tt=S.T0+dTid();S.run=true;S.t=0;S.tr=0;S.tau=6;S.stir=false;S.pts=[[0,S.T0]];S.mn=S.mx=S.T0;S.midio=true;
    info('Se agregó la muestra. Mira cómo cambia la temperatura y espera a que se estabilice.');};
  const nuevo=()=>{S.run=false;S.midio=false;S.T0=S.T=S.Tt=23;S.pts=[[0,23]];S.t=0;S.stir=false;S.mn=S.mx=23;S.tr=0;pinta();info('Calorímetro con agua nueva a 23,0 °C.')};
  const regDatos=()=>{if(!S.midio){info('⚠️ Haz primero el ensayo.');return}if(S.run&&S.tr<.985){info('⚠️ La temperatura todavía está cambiando. Espera a que se estabilice (agitar ayuda).');return}
    const Tf=S.T,dT=Tf-S.T0,q=masaTot()*CW*dT,n=nMol(),dHx=-q/n/1000,ref=dH(),key=S.modo+':'+(S.modo==='sol'?S.s:'n');
    const row={nom:S.modo==='sol'?SOLU[S.s].f||S.s:'HCl + NaOH',m:S.modo==='sol'?S.m:null,n,Ti:S.T0,Tf,dT,q,dHx,ref,tipo:dHx<0?'Exotérmico':'Endotérmico'};
    if(S.modo==='sol')row.nom=({NaOH:'NaOH',NH4NO3:'NH₄NO₃',CaCl2:'CaCl₂',NaCl:'NaCl',KNO3:'KNO₃',LiCl:'LiCl'})[S.s];
    S.rows.push(row);tabla();
    ctx.obs(row.nom+': T '+fm(row.Ti,1)+' → '+fm(row.Tf,1)+' °C (ΔT = '+fm(dT,1)+'); ΔH ≈ '+fm(dHx,1)+' kJ/mol → '+row.tipo.toLowerCase()+'.');
    if(S.modo==='sol'){if(!S.visto[S.s]){S.visto[S.s]=1;ctx.act('disuelve')}S.cat[dHx<0?'exo':'endo']=1;if(S.cat.exo&&S.cat.endo&&!S.cat.ok){S.cat.ok=1;ctx.act('clasifica')}}
    else if(!S.cat.neu){S.cat.neu=1;ctx.act('neutra')}
    info('✅ Datos registrados. Compara tu ΔH experimental con el de referencia en el cuaderno.')};
  const tabla=()=>{const t=$(el,'#c_tb');if(!S.rows.length){t.innerHTML='<span style="color:#64748b">Aún no has registrado datos.</span>';return}
    t.innerHTML='<table style="width:100%;border-collapse:collapse;min-width:520px"><tr style="text-align:left;color:#475569"><th>Proceso</th><th>m (g)</th><th>n (mol)</th><th>Ti (°C)</th><th>Tf (°C)</th><th>ΔT</th><th>q = m·c·ΔT (J)</th><th>ΔH exp. (kJ/mol)</th><th>ΔH ref.</th><th>Tipo</th></tr>'+S.rows.map(r=>`<tr style="border-top:1px solid #e2e8f0"><td><b>${r.nom}</b></td><td>${r.m==null?'—':fm(r.m,1)}</td><td>${fm(r.n,3)}</td><td>${fm(r.Ti,1)}</td><td>${fm(r.Tf,1)}</td><td>${fm(r.dT,1)}</td><td>${fm(r.q,0)}</td><td><b>${fm(r.dHx,1)}</b></td><td>${fm(r.ref,1)}</td><td style="color:${r.dHx<0?'#b91c1c':'#1d4ed8'};font-weight:800">${r.tipo}</td></tr>`).join('')+'</table><div style="font-size:11.5px;color:#64748b;margin-top:4px">q se calcula con la masa total de la disolución y c = 4,184 J/g·°C. El valor experimental difiere un poco del de referencia porque parte del calor se pierde al ambiente.</div>'};
  const pinta=()=>{const svg=$(el,'#c_svg');if(!svg)return;const dT=S.T-S.T0,fa=S.midio&&S.modo==='sol'&&!S.stir&&S.tr<.9&&S.run;
    let s='<rect x="0" y="216" width="420" height="34" fill="#cbd5e1"/>';
    s+=vaso({x:120,y:70,w:150,h:140,lv:.62,col:S.modo==='neu'?'#e2e8f0':'#bae6fd',op:.55,ppt:(S.modo==='sol'&&S.midio&&S.tr<.5)?Math.max(0,.9-S.tr*1.6):0,pc:'#f8fafc',t:S.t,label:'Calorímetro (vaso de icopor)'});
    s+=`<rect x="108" y="64" width="174" height="8" rx="3" fill="#fde68a" stroke="#a16207"/>`;
    s+=termo(300,58,S.T,10,70);
    if(S.midio){const c=dT>.3?'#dc2626':dT<-.3?'#2563eb':'#64748b';s+=`<text x="330" y="40" font-size="15" font-weight="800" fill="${c}">ΔT = ${dT>=0?'+':''}${fm(dT,1)} °C</text>`}
    s+=`<rect x="18" y="150" width="70" height="56" rx="8" fill="#0f172a"/><text x="53" y="176" font-size="10" fill="#94a3b8" text-anchor="middle">${S.modo==='sol'?'Balanza':'Probetas'}</text><text x="53" y="196" font-size="15" font-weight="800" fill="#86efac" text-anchor="middle">${S.modo==='sol'?fm(S.m,2)+' g':'50+50 mL'}</text>`;
    svg.innerHTML=s;curva($(el,'#c_cv'),S.pts,{ymin:Math.floor(Math.min(S.T0,S.Tt)-3),ymax:Math.ceil(Math.max(S.T0,S.Tt)+3),xmax:80,color:'#dc2626'})};
  const id=vivo(el,()=>{if(!S.run)return;S.t+=1;S.tr=1-Math.exp(-S.t*.1/S.tau);S.T=S.T0+(S.Tt-S.T0)*S.tr;S.pts.push([S.t*.4,+S.T.toFixed(2)]);if(S.tr>.995){S.T=S.Tt;S.run=false}pinta()},100);
  $(el,'#c_m1').onclick=()=>{if(S.run)return;S.modo='sol';modoTabs();panel();pinta()};
  $(el,'#c_m2').onclick=()=>{if(S.run)return;S.modo='neu';modoTabs();panel();pinta()};
  modoTabs();panel();pinta();tabla();info('Elige un sólido, pésalo y agrégalo al agua del calorímetro. Observa el termómetro.');
  return{reset(){S.rows=[];S.visto={};S.cat={};S.modo='sol';S.s='NaOH';S.m=4;nuevo();modoTabs();panel();tabla();R.reset()},pause(){S.run=false},_S:S}}

/* =====================================================================
   4) CALORIMETRÍA DE METALES: calor específico
   ===================================================================== */
const CAL={Cu:{n:'Cobre',c:.385,col:'#c2410c'},Al:{n:'Aluminio',c:.897,col:'#cbd5e1'},Fe:{n:'Hierro',c:.449,col:'#6b7280'},Pb:{n:'Plomo',c:.129,col:'#4b5563'},Zn:{n:'Zinc',c:.388,col:'#9ca3af'}};
function calorMetal(el,cfg,ctx){
  const MIS=cfg.misterios||[];const SM=[...Object.keys(CAL),...MIS.map((m,i)=>'?'+i)];
  const real=k=>k[0]==='?'?MIS[+k.slice(1)].m:k;const nombre=k=>k[0]==='?'?MIS[+k.slice(1)].n:CAL[k].n;
  const S={k:'Cu',mm:60,mw:100,Tw:22,Tm:22,TmT:22,hot:false,fase:0,Tf:null,T:22,t:0,pts:[],rows:[],ids:{},mez:{},sel:null,TwT:22};
  const left=`${lab('1. Elige la muestra de metal')}<div id="m_k"></div>${lab('2. Masa de la muestra: <b id="m_mv"></b>')}<input id="m_mr" type="range" min="40" max="150" step="5" value="${S.mm}" style="width:100%">${lab('Agua del calorímetro: <b id="m_wv"></b>')}<input id="m_wr" type="range" min="80" max="200" step="10" value="${S.mw}" style="width:100%">${lab('3. Procedimiento')}${btn('m_hot','🔥 Calentar la muestra en baño de agua hirviendo','#dc2626')}${btn('m_tr','⬇ Pasar la muestra al calorímetro','#d97706')}${btn('m_rg','📝 Registrar datos y calcular c','#7c3aed')}${btn('m_rs','♻ Nuevo ensayo','#64748b')}<div id="m_msg" style="font-size:13px;margin-top:8px;min-height:34px"></div><div id="m_id" style="margin-top:8px"></div>`;
  base(el,ctx,left,`<div style="${card}"><svg id="m_svg" viewBox="0 0 420 250" style="width:100%;display:block;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><canvas id="m_cv" style="width:100%;height:120px;display:block;margin-top:6px"></canvas></div>`,`<div style="${card};margin-top:12px"><b>📒 Cuaderno de datos</b><div id="m_tb" style="font-size:12.5px;margin-top:6px;overflow:auto"></div></div>`);
  const R=retos(el,cfg.retos||[],ctx);
  const msg=t=>{$(el,'#m_msg').innerHTML=t};
  const r1=x=>Math.round(x*10)/10;
  const refs=()=>'<div style="font-size:12px;color:#475569;margin-top:4px"><b>Calor específico de referencia (J/g·°C):</b> '+Object.entries(CAL).map(([k,v])=>k+' '+fm(v.c,3)).join(' · ')+'</div>';
  const ks=()=>{$(el,'#m_k').innerHTML=SM.map(k=>`<button data-k="${k}" style="padding:6px 10px;border-radius:10px;font-weight:800;font-size:12.5px;margin:2px 3px 2px 0;border:2px solid ${S.k===k?'#0d9488':'#cbd5e1'};background:${S.k===k?'#ccfbf1':'#fff'}">${k[0]==='?'?'❓ '+nombre(k):k+' · '+CAL[k].n}</button>`).join('');
    $(el,'#m_mv').textContent=S.mm+' g';$(el,'#m_wv').textContent=S.mw+' g (a '+fm(S.Tw,1)+' °C)';
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(S.fase===1||S.fase===2){msg('⚠️ Termina o pulsa «Nuevo ensayo» antes de cambiar de muestra.');return}S.k=b.dataset.k;S.fase=0;S.hot=false;S.Tm=22;S.TmT=22;S.T=S.Tw;S.pts=[];ks();pinta()})};
  const c=()=>CAL[real(S.k)].c;
  const idPanel=()=>{const m=S.sel;$(el,'#m_id').innerHTML=S.k[0]==='?'&&S.rows.some(r=>r.k===S.k)?lab('¿Qué metal crees que es '+nombre(S.k)+'?')+Object.keys(CAL).map(k=>`<button data-i="${k}" style="padding:6px 10px;border-radius:10px;font-weight:800;font-size:12.5px;margin:2px 3px 2px 0;background:#fef3c7;border:1.5px solid #f59e0b">${k}</button>`).join('')+'<div id="m_idr" style="font-size:13px;margin-top:6px"></div>':'';
    el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const ok=b.dataset.i===real(S.k),r=$(el,'#m_idr');if(ok){r.innerHTML='<b style="color:#15803d">✅ Correcto: '+nombre(S.k)+' es '+CAL[b.dataset.i].n+'.</b>';if(!S.ids[S.k]){S.ids[S.k]=1;ctx.act('identifica_ok');ctx.obs(nombre(S.k)+' identificada: '+CAL[b.dataset.i].n+'.')}}else r.innerHTML='<b style="color:#b91c1c">❌ No coincide con tu c calculado. Revisa tu cálculo y compara con la tabla de referencia.</b>'})};
  const pinta=()=>{const svg=$(el,'#m_svg');if(!svg)return;const m=CAL[real(S.k)];let s='<rect x="0" y="216" width="420" height="34" fill="#cbd5e1"/>';
    /* baño de agua hirviendo */
    s+=`<g><rect x="14" y="120" width="100" height="90" rx="6" fill="#bae6fd" opacity=".55" stroke="#475569" stroke-width="2.5"/><text x="64" y="232" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">Baño de agua</text>`;
    if(S.hot||S.fase===1)for(let i=0;i<8;i++){const q=SEED[i];s+=`<circle cx="${24+q[0]*80}" cy="${200-((S.t*4+i*17)%80)}" r="2.5" fill="#fff" opacity=".8"/>`}
    s+=`<rect x="62" y="${S.fase>=2?40:150}" width="26" height="36" rx="4" fill="${m.col}" stroke="#475569" stroke-width="1.5"/>`;s+='</g>';
    s+=`<path d="M40 214 Q64 200 88 214" fill="#f97316" opacity="${S.hot&&S.fase<2?.9:.15}"/>`;
    s+=vaso({x:190,y:80,w:120,h:130,lv:.55,col:'#bae6fd',op:.5,t:S.t,label:'Calorímetro'});
    if(S.fase>=2)s+=`<rect x="236" y="168" width="28" height="30" rx="4" fill="${m.col}" stroke="#475569"/>`;
    s+=termo(330,50,S.fase===0?S.Tw:S.fase===1?S.Tm:S.T,10,100);
    s+=`<text x="330" y="196" font-size="10" fill="#64748b" text-anchor="middle">${S.fase===1?'muestra':'agua'}</text>`;
    svg.innerHTML=s;curva($(el,'#m_cv'),S.pts,{ymin:15,ymax:Math.ceil((Math.max(S.Tf||60,S.Tw)+6)/10)*10,xmax:60,color:'#2563eb'})};
  const tabla=()=>{const t=$(el,'#m_tb');if(!S.rows.length){t.innerHTML='<span style="color:#64748b">Aún no has registrado datos.</span>'+refs();return}
    t.innerHTML='<table style="width:100%;border-collapse:collapse;min-width:520px"><tr style="text-align:left;color:#475569"><th>Muestra</th><th>m metal (g)</th><th>T metal (°C)</th><th>m agua (g)</th><th>T agua (°C)</th><th>T final (°C)</th><th>c calculado (J/g·°C)</th></tr>'+S.rows.map(r=>`<tr style="border-top:1px solid #e2e8f0"><td><b>${r.k[0]==='?'?nombre(r.k):r.k}</b></td><td>${r.mm}</td><td>${fm(r.Tm,1)}</td><td>${r.mw}</td><td>${fm(r.Tw,1)}</td><td>${fm(r.Tf,1)}</td><td><b>${fm(r.c,3)}</b></td></tr>`).join('')+'</table><div style="font-size:11.5px;color:#64748b;margin-top:4px">c(metal) = m(agua) · 4,184 · (Tf − T agua) / [ m(metal) · (T metal − Tf) ]</div>'+refs()};
  $(el,'#m_mr').oninput=e1=>{if(S.fase>0)return;S.mm=+e1.target.value;$(el,'#m_mv').textContent=S.mm+' g'};
  $(el,'#m_wr').oninput=e1=>{if(S.fase>0)return;S.mw=+e1.target.value;$(el,'#m_wv').textContent=S.mw+' g (a '+fm(S.Tw,1)+' °C)'};
  $(el,'#m_hot').onclick=()=>{if(S.fase>0){msg('La muestra ya se está calentando o ya está en el calorímetro.');return}S.fase=1;S.hot=true;S.TmT=99.3;S.t=0;msg('🔥 Calentando la muestra en el baño… espera a que el termómetro de la muestra llegue a unos 99 °C.')};
  $(el,'#m_tr').onclick=()=>{if(S.fase!==1){msg('⚠️ Primero calienta la muestra.');return}if(S.Tm<98.2){msg('⚠️ La muestra aún no llegó a la temperatura del baño. Espera un poco más.');return}
    const mc=S.mm*c(),wc=S.mw*4.184,Tm0=r1(S.Tm),Tf=(mc*Tm0+wc*S.Tw)/(mc+wc);S.Tm0=Tm0;S.Tf=Tf;S.fase=2;S.pts=[[0,S.Tw]];S.t=0;S.T=S.Tw;S.tr=0;msg('⬇ La muestra caliente pasó al agua. Mira cómo sube la temperatura del agua y espera a que se estabilice.')};
  $(el,'#m_rg').onclick=()=>{if(S.fase<2){msg('⚠️ Haz primero el ensayo completo.');return}if(S.tr<.98){msg('⚠️ La temperatura aún no se estabiliza.');return}
    const Tf=r1(S.Tf),cx=S.mw*4.184*(Tf-S.Tw)/(S.mm*(S.Tm0-Tf));
    S.rows.push({k:S.k,mm:S.mm,Tm:S.Tm0,mw:S.mw,Tw:S.Tw,Tf,c:cx});tabla();ctx.obs((S.k[0]==='?'?nombre(S.k):S.k)+': Tf = '+fm(Tf,1)+' °C; c calculado = '+fm(cx,3)+' J/g·°C.');
    if(!S.mez[S.k]){S.mez[S.k]=1;ctx.act('mezcla')}msg('✅ Datos registrados. Calculaste c = <b>'+fm(cx,3)+' J/g·°C</b>. Compara con la tabla de referencia.');idPanel()};
  $(el,'#m_rs').onclick=()=>{S.fase=0;S.hot=false;S.Tm=22;S.TmT=22;S.T=S.Tw;S.Tf=null;S.pts=[];S.tr=0;msg('Ensayo reiniciado: muestra a temperatura ambiente y agua a '+fm(S.Tw,1)+' °C.');ks();pinta()};
  const id=vivo(el,()=>{S.t++;
    if(S.fase===1&&S.Tm<S.TmT-.05){S.Tm+=(S.TmT-S.Tm)*.14;if(S.Tm>98.9)S.Tm=99.3}
    if(S.fase===2&&S.tr<1){S.tr=Math.min(1,S.tr+.03);S.T=S.Tw+(S.Tf-S.Tw)*(1-Math.exp(-S.t*.1/2.2));if(S.t%2===0)S.pts.push([S.t/2,+S.T.toFixed(2)]);if(S.t>70){S.tr=1;S.T=S.Tf}}
    if(S.fase>=1)pinta();else if(S.t%10===0)pinta()},100);
  S.tr=0;ks();idPanel();tabla();pinta();msg('Elige una muestra, caliéntala en el baño y pásala al calorímetro con agua.');
  return{reset(){S.rows=[];S.ids={};S.mez={};S.fase=0;S.hot=false;S.Tm=22;S.T=S.Tw;S.pts=[];S.Tf=null;S.k='Cu';ks();idPanel();tabla();pinta();R.reset()},pause(){},_S:S}}

const ESC={hidroxidos,desplaza,calorimetro,calorMetal};
const init=()=>{if(!window.QMOT)return false;window.QMOT.practica=(el,cfg,ctx)=>{const f=ESC[cfg.esc];if(!f)throw new Error('Práctica no disponible: '+cfg.esc);return f(el,cfg,ctx)};return true};
if(!init()){const t=setInterval(()=>{if(init())clearInterval(t)},50)}
window.QPR={vaso,termo,retos,curva,base,vivo,lab,btn,card,fm,e,SEED,mix,lerp,$,phCol};
window.QUI_PRACTICA=1;
})();
