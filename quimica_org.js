/* AULA360 — Motor de QUÍMICA ORGÁNICA de mesa (parte 1): pruebas cualitativas, clasificación/orden, lectura de instrumentos,
   densidad, soluciones patrón, gravimetría y química verde. Reutiliza helpers de quimica_practica.js (QPR) y de estequiometría (QESTQ).
   Modelo didáctico: resultados tabulados con valores de referencia redondeados; cada laboratorio declara sus límites. */
(function(){
const P=window.QPR,Q=window.QESTQ;if(!P||!Q)throw new Error('Motores base no cargados');
const {e,fm,card,$,vaso,retos,base,vivo,mix}=P;
const {Mm,parseRx,cof,nz,q,cuaderno,calcBox,retoMM,B,CSS,stepHtml,bal,xy,uniq,pf}=Q;
const ORG={};
const shell=(el,ctx,left,center)=>base(el,ctx,CSS+left,center,'<div id="e_nb"></div><div id="e_calc"></div>');
const infoT=el=>t=>{$(el,'#e_in').innerHTML=t};
const sub=Q.sub;

/* ======================================================================
   PRUEBA — banco de ensayos cualitativos con muestra problema
   cfg: {tests:[[id,nombre]], samp:[[id,nombre]], res:{testId:{sampId|'*':'texto|+|#líquido|#precipitado|flags'}}, unk, minP, q:[{q,o,ok,why}], tubo:'tubo'}
   flags: g = burbujas · f:#color = llama · m = espejo de plata · l2:#color = 2.ª capa
   ====================================================================== */
ORG.prueba=function(el,cfg,ctx){
  const T=cfg.tests,M=cfg.samp,unk=cfg.unk,minP=cfg.minP||2;
  const S={sel:null,done:{},prob:new Set(),mat:{},last:null,t:0};
  const parse=s=>{const p=s.split('|'),fl=(p[4]||'').split(',');const o={t:p[0],pos:p[1]==='+',c:p[2]||'#e0f2fe',p:p[3]||'',g:fl.includes('g'),m:fl.includes('m'),f:(fl.find(x=>x.startsWith('f:'))||'').slice(2),l2:(fl.find(x=>x.startsWith('l2:'))||'').slice(2)};return o};
  const R=(tid,sid)=>{const t=cfg.res[tid];return parse(t[sid]||t['*']||'Sin cambio visible|-')};
  const real=sid=>sid==='PROB'?unk:sid;
  const sampBtn=([id,n])=>`<button data-s="${id}" style="padding:7px 10px;border-radius:10px;font-weight:700;font-size:12.5px;border:2px solid #cbd5e1;background:#fff;color:#0f172a;margin:2px">${n}</button>`;
  const left=CSS+`<div style="font-size:12.5px;font-weight:800;margin:4px 0 2px">1. Elige la muestra</div><div class="eq-pa">${M.map(sampBtn).join('')}${sampBtn(['PROB','❓ Muestra problema'])}</div><div style="font-size:12.5px;font-weight:800;margin:8px 0 2px">2. Aplica una prueba</div><div class="eq-pa">${T.map(([id,n])=>`<button data-t="${id}" style="background:#0d9488;color:#fff;padding:8px 10px;border-radius:10px;font-weight:800;font-size:12.5px;margin:2px">🧪 ${n}</button>`).join('')}</div><div class="eq-pa" style="margin-top:6px">${B('nuevo','↺ Limpiar el cuaderno','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_sel" style="font-weight:800;font-size:13px;color:#0f766e;min-height:20px">Elige una muestra y una prueba.</div><svg id="e_svg" viewBox="0 0 300 230" style="width:100%;max-width:360px;display:block;margin:0 auto;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:40px"></div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const name=sid=>sid==='PROB'?'Muestra problema':(M.find(x=>x[0]===sid)||[])[1];
  const draw=()=>{const r=S.last;let g='';const col=r?r.c:'#f1f5f9';
    g+=vaso({x:100,y:40,w:100,h:150,lv:r?.5:.0,col:r?col:'#e0f2fe',op:.7,ppt:r&&r.p?1:0,pc:r?r.p:'#94a3b8',bub:r&&r.g?22:0,t:S.t});
    if(r&&r.l2)g+=`<rect x="103" y="${40+150*.5}" width="94" height="${150*.2}" fill="${r.l2}" opacity=".7"/>`;
    if(r&&r.m)g+=`<path d="M103 100 L102 185 L112 190 L112 100 Z M188 100 L188 190 L198 185 L197 100 Z" fill="#e2e8f0" stroke="#94a3b8"/>`;
    if(r&&r.f)g+=`<path d="M150 40 q-22 -26 0 -46 q10 14 6 24 q14 -8 10 -22 q22 24 -16 44 z" fill="${r.f}" opacity=".9" transform="translate(0,18)"/>`;
    $(el,'#e_svg').innerHTML=g};
  const mat=()=>{const nb=$(el,'#e_nb');nb.innerHTML=`<div style="${card};margin-top:12px;overflow:auto"><b>📒 Cuaderno de ensayos</b><table style="border-collapse:collapse;font-size:12px;margin-top:6px;width:100%"><tr><th style="text-align:left;padding:3px 6px">Muestra</th>${T.map(t=>`<th style="padding:3px 6px;text-align:center">${t[1]}</th>`).join('')}</tr>${M.concat([['PROB','❓ Problema']]).map(([id,n])=>`<tr style="border-top:1px solid #e2e8f0"><td style="padding:3px 6px;font-weight:700">${n}</td>${T.map(t=>{const v=(S.mat[id]||{})[t[0]];return`<td style="text-align:center;padding:3px 6px;font-weight:800;color:${v==='+'?'#16a34a':v==='−'?'#dc2626':'#cbd5e1'}">${v||'·'}</td>`}).join('')}</tr>`).join('')}</table><div style="font-size:11.5px;color:#64748b;margin-top:4px">+ = positiva (se observa el cambio característico) · − = negativa</div></div>`};
  const selMark=()=>{el.querySelectorAll('[data-s]').forEach(b=>{const on=b.dataset.s===S.sel;b.style.borderColor=on?'#0d9488':'#cbd5e1';b.style.background=on?'#ccfbf1':'#fff'});$(el,'#e_sel').textContent=S.sel?'Muestra elegida: '+name(S.sel):'Elige una muestra y una prueba.'};
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sel=b.dataset.s;selMark()});
  const run=(sid,tid)=>{if(!sid){info('Primero elige una muestra.');return}
    const r=R(tid,real(sid)),k=sid+'|'+tid;S.last=r;S.t=0;(S.mat[sid]=S.mat[sid]||{})[tid]=r.pos?'+':'−';
    if(!S.done[k]){S.done[k]=1;ctx.act('prueba');if(sid==='PROB'){S.prob.add(tid);ctx.act('prob')}}
    info('<b>'+name(sid)+' · '+T.find(t=>t[0]===tid)[1]+':</b> '+e(r.t));ctx.obs(name(sid)+' / '+T.find(t=>t[0]===tid)[1]+': '+r.t);mat();draw()};
  el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>run(S.sel,b.dataset.t));
  A('nuevo').onclick=()=>{S.done={};S.prob=new Set();S.mat={};S.last=null;info('Cuaderno limpio.');mat();draw()};
  const tick=vivo(el,()=>{if(S.last&&S.last.g){S.t++;draw()}},120);
  const ready=()=>S.prob.size>=minP,readyAll=()=>Object.keys(S.done).length>=(cfg.minAll||4);
  const items=[{q:'Con tus pruebas, ¿qué sustancia es la MUESTRA PROBLEMA?'+(ready()?'':' (haz al menos '+minP+' pruebas distintas sobre la muestra problema)'),sel:M.map(x=>x[1]),ans:()=>ready()?M.findIndex(x=>x[0]===unk):NaN,pasos:()=>'Compara las columnas de la muestra problema con las de cada muestra conocida: coincide con «'+name(unk)+'».'}]
    .concat((cfg.q||[]).map(x=>({q:x.q,sel:x.o,ans:()=>readyAll()?x.ok:NaN,pasos:()=>x.why||''})));
  calcBox(el,items,ctx);
  const rl=[];for(let k=0;k<3;k++){const sid=M[(cfg.n*3+k*5)%M.length][0],tid=T[(cfg.n+k*7)%T.length][0],r=R(tid,sid);rl.push({q:`¿La muestra «${name(sid)}» dio resultado POSITIVO en la prueba «${T.find(t=>t[0]===tid)[1]}»?`,o:r.pos?['Sí, positivo','No, negativo','No se puede saber','Solo si se calienta']:['No, negativo','Sí, positivo','No se puede saber','Solo si se calienta'],ok:0,why:e(r.t)})}
  (cfg.retos||[]).forEach(x=>rl.push(x));
  const RT=retos(el,rl,ctx);mat();draw();selMark();
  const h={reset(){A('nuevo').click();RT.reset()},pause(){clearInterval(tick)},
   async auto(){for(const t of T)for(const m of M){S.sel=m[0];run(m[0],t[0])}S.sel='PROB';T.forEach(t=>run('PROB',t[0]))}};
  return h};

/* ======================================================================
   ASIGNA — clasificar elementos en categorías y ordenar pasos
   cfg: {secs:[{tipo:'clasif'|'orden',t,items:[{n,ok(índice),why}],opts:[..]} | {tipo:'orden',t,pasos:[..en orden correcto..]}], retos}
   ====================================================================== */
ORG.asigna=function(el,cfg,ctx){
  const secs=cfg.secs,S=secs.map(s=>s.tipo==='orden'?{ord:s.pasos.map((_,i)=>i).sort((a,b)=>((a*7+3)%s.pasos.length)-((b*7+3)%s.pasos.length)||a-b),ok:false}:{ok:false});
  secs.forEach((s,k)=>{if(s.tipo==='orden'){const n=s.pasos.length;let o=s.pasos.map((_,i)=>i);for(let i=n-1;i>0;i--){const j=(i*5+k*3+1)%(i+1);[o[i],o[j]]=[o[j],o[i]]}if(o.every((v,i)=>v===i))o.reverse();S[k].ord=o}});
  base(el,ctx,CSS+`<div style="font-size:13px">${cfg.intro||'Completa cada actividad y pulsa «Comprobar».'}</div>`,`<div id="a_box"></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const box=$(el,'#a_box');
  const draw=()=>{box.innerHTML=secs.map((s,k)=>{if(s.tipo==='clasif')return`<div style="${card};margin-bottom:10px"><b>${k+1}. ${s.t}</b>${s.items.map((it,i)=>`<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px;font-size:13px"><span style="flex:1 1 180px">${it.n}</span><select data-k="${k}" data-i="${i}" style="padding:6px;border:1.5px solid #cbd5e1;border-radius:9px;max-width:100%"><option value="-1">— elige —</option>${s.opts.map((o,j)=>`<option value="${j}">${o}</option>`).join('')}</select><span data-f="${k}-${i}" style="font-size:12px"></span></div>`).join('')}<div style="margin-top:8px"><button data-c="${k}" style="background:#0d9488;color:#fff;padding:7px 12px;border-radius:9px;font-weight:800;font-size:12.5px">Comprobar</button> <span data-r="${k}" style="font-weight:800;font-size:13px"></span></div></div>`;
      return`<div style="${card};margin-bottom:10px"><b>${k+1}. ${s.t}</b>${S[k].ord.map((p,pos)=>`<div style="display:flex;gap:6px;align-items:center;margin-top:5px;font-size:13px"><span style="font-weight:800;color:#64748b;min-width:18px">${pos+1}</span><span style="flex:1">${s.pasos[p]}</span><button data-u="${k}-${pos}" style="background:#e2e8f0;border-radius:7px;width:28px;height:28px;font-weight:800">↑</button><button data-d="${k}-${pos}" style="background:#e2e8f0;border-radius:7px;width:28px;height:28px;font-weight:800">↓</button></div>`).join('')}<div style="margin-top:8px"><button data-c="${k}" style="background:#0d9488;color:#fff;padding:7px 12px;border-radius:9px;font-weight:800;font-size:12.5px">Comprobar el orden</button> <span data-r="${k}" style="font-weight:800;font-size:13px"></span></div></div>`}).join('');
    box.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const[k,p]=b.dataset.u.split('-').map(Number);if(p>0){const o=S[k].ord;[o[p-1],o[p]]=[o[p],o[p-1]];draw()}});
    box.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const[k,p]=b.dataset.d.split('-').map(Number),o=S[k].ord;if(p<o.length-1){[o[p+1],o[p]]=[o[p],o[p+1]];draw()}});
    box.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>check(+b.dataset.c))};
  const check=k=>{const s=secs[k],r=box.querySelector('[data-r="'+k+'"]');let good=true;
    if(s.tipo==='clasif'){s.items.forEach((it,i)=>{const v=+box.querySelector(`select[data-k="${k}"][data-i="${i}"]`).value,f=box.querySelector(`[data-f="${k}-${i}"]`);if(v===it.ok)f.innerHTML='<span style="color:#15803d;font-weight:800">✅</span>';else{good=false;f.innerHTML='<span style="color:#b91c1c">'+(v<0?'elige una opción':'❌ '+(it.why||'Revisa su peligrosidad'))+'</span>'}})}
    else{const bad=S[k].ord.findIndex((p,i)=>p!==i);good=bad<0;if(!good)r.dataset.h=bad}
    r.style.color=good?'#15803d':'#b91c1c';r.textContent=good?'✅ Correcto':(s.tipo==='orden'?'❌ El paso '+(+r.dataset.h+1)+' no va ahí. Piensa qué debe ocurrir primero.':'❌ Corrige las marcadas.');
    if(good&&!S[k].ok){S[k].ok=true;ctx.act('sec_ok');ctx.obs('Actividad '+(k+1)+' completada')}};
  draw();
  const RT=retos(el,cfg.retos||[],ctx);
  return{reset(){secs.forEach((_,k)=>S[k].ok=false);draw();RT.reset()},pause(){},
   async auto(){secs.forEach((s,k)=>{if(s.tipo==='clasif')s.items.forEach((it,i)=>{box.querySelector(`select[data-k="${k}"][data-i="${i}"]`).value=String(it.ok)});else S[k].ord=s.pasos.map((_,i)=>i)});draw();secs.forEach((s,k)=>{if(s.tipo==='clasif')s.items.forEach((it,i)=>{box.querySelector(`select[data-k="${k}"][data-i="${i}"]`).value=String(it.ok)});box.querySelector(`[data-c="${k}"]`).click()})}}};

/* ======================================================================
   LECTURA — instrumento con muestras (y una variable de control opcional)
   cfg: {prop:{n,u,dec}, ctl:{n,u,min,max,step,v,dec}, muestras:[{id,n,...}], fn:(m,c)=>valor, unk, items:(H)=>[...], res, noise}
   ====================================================================== */
ORG.lectura=function(el,cfg,ctx){
  const M=cfg.muestras,pr=cfg.prop,ct=cfg.ctl,S={sel:M[0].id,c:ct?ct.v:null,R:[],nb:0};
  const left=CSS+`<div style="font-size:12.5px;font-weight:800;margin:4px 0 2px">Muestra</div><div class="eq-pa">${M.map(m=>`<button data-s="${m.id}" style="padding:7px 10px;border-radius:10px;font-weight:700;font-size:12.5px;border:2px solid #cbd5e1;background:#fff;margin:2px">${m.n}</button>`).join('')}${cfg.unk?`<button data-s="PROB" style="padding:7px 10px;border-radius:10px;font-weight:700;font-size:12.5px;border:2px solid #cbd5e1;background:#fff;margin:2px">❓ Muestra problema</button>`:''}</div>${ct?`<div class="eq-pa">${stepHtml(0,ct.n+' ('+ct.u+')','','')}</div>`:''}<div class="eq-pa">${B('lee','📟 Leer el instrumento')}${B('borra','↺ Borrar lecturas','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">—</div>${ct?'<canvas id="e_cv" style="width:100%;height:120px;margin-top:6px"></canvas>':''}<div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px">${e(cfg.ayuda||'Elige una muestra y pulsa «Leer el instrumento».')}</div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const mm=id=>M.find(m=>m.id===(id==='PROB'?cfg.unk:id)),nm=id=>id==='PROB'?'Muestra problema':mm(id).n,dec=pr.dec==null?2:pr.dec;
  const mark=()=>el.querySelectorAll('[data-s]').forEach(b=>{const on=b.dataset.s===S.sel;b.style.borderColor=on?'#0d9488':'#cbd5e1';b.style.background=on?'#ccfbf1':'#fff'});
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sel=b.dataset.s;mark();draw()});
  const stR=()=>{const b=$(el,'#st0');if(b)b.textContent=fm(S.c,ct.dec==null?1:ct.dec)};
  if(ct){const stp=d=>{S.c=Math.max(ct.min,Math.min(ct.max,+(S.c+d*ct.step).toFixed(4)));stR()};el.querySelector('[data-st="0"][data-d="-1"]').onclick=()=>stp(-1);el.querySelector('[data-st="0"][data-d="1"]').onclick=()=>stp(1);stR()}
  const val=(id,c)=>{const v=cfg.fn(mm(id),c);return q(v*(1+(cfg.noise==null?.003:cfg.noise)*nz(cfg.n||5,S.nb*3+1)),cfg.res||Math.pow(10,-dec))};
  const draw=()=>{const cv=$(el,'#e_cv');if(!cv)return;const pts=S.R.filter(r=>r.s===S.sel).map(r=>[r.c,r.v]).sort((a,b)=>a[0]-b[0]);xy(cv,pts,{xl:ct.n+' ('+ct.u+')',yl:pr.u,xmin:ct.min,xmax:ct.max,xd:ct.dec==null?1:ct.dec,yd:dec>2?2:dec,line:true})};
  A('lee').onclick=()=>{const c=S.c;S.nb++;const v=val(S.sel,c);S.R.push({s:S.sel,c,v});$(el,'#e_bal').textContent=fm(v,dec)+' '+pr.u;NB.set(nm(S.sel)+(ct?' ('+ct.n+' '+fm(c,ct.dec==null?1:ct.dec)+' '+ct.u+')':'')+' · lectura '+S.nb,fm(v,dec),pr.u);ctx.act('lee');if(S.sel==='PROB')ctx.act('prob');draw()};
  A('borra').onclick=()=>{S.R=[];S.nb=0;NB.clear();$(el,'#e_bal').textContent='—';draw()};
  const H={R:()=>S.R,last:id=>{const r=S.R.filter(x=>x.s===id);return r.length?r[r.length-1].v:NaN},all:id=>S.R.filter(x=>x.s===id).map(x=>x.v),pts:id=>S.R.filter(x=>x.s===id),true:(id,c)=>cfg.fn(mm(id),c),M,unk:cfg.unk,nm};
  calcBox(el,cfg.items(H),ctx);
  const rl=cfg.retos||[];const RT=retos(el,rl,ctx);mark();draw();
  return{reset(){A('borra').click();RT.reset()},pause(){},
   async auto(){const ids=M.map(m=>m.id).concat(cfg.unk?['PROB']:[]);for(const id of ids){S.sel=id;if(ct){const n=cfg.sweep||Math.round((ct.max-ct.min)/ct.step)+1;for(let i=0;i<n;i++){S.c=Math.min(ct.max,+(ct.min+i*ct.step).toFixed(4));A('lee').click()}}else A('lee').click()}}}};

/* ======================================================================
   DENSIDAD — picnómetro
   cfg: {liquidos:[{id,n,rho}], unk, V:25, tabla:[[%v/v,ρ]] (opcional, para grado alcohólico), T:22}
   ====================================================================== */
const RHOW={15:.99910,16:.99894,17:.99878,18:.99860,19:.99841,20:.99820,21:.99799,22:.99777,23:.99754,24:.99730,25:.99705,26:.99679,27:.99652,28:.99624,29:.99595,30:.99565};
ORG.densidad=function(el,cfg,ctx){
  const L=cfg.liquidos,Vp=cfg.V||25,T0=cfg.T||22,S={sel:L[0].id,m0:null,mw:null,ml:{},T:null,st:0};
  const rw=()=>RHOW[Math.round(T0)],mEmpty=cfg.m0||21.3452;
  const rho=id=>L.find(x=>x.id===(id==='PROB'?cfg.unk:id)).rho;
  const left=CSS+`<div style="font-size:12.5px;font-weight:800;margin:4px 0 2px">Líquido a medir</div><div class="eq-pa">${L.map(m=>`<button data-s="${m.id}" style="padding:7px 10px;border-radius:10px;font-weight:700;font-size:12.5px;border:2px solid #cbd5e1;background:#fff;margin:2px">${m.n}</button>`).join('')}${cfg.unk?`<button data-s="PROB" style="padding:7px 10px;border-radius:10px;font-weight:700;font-size:12.5px;border:2px solid #cbd5e1;background:#fff;margin:2px">❓ Líquido problema</button>`:''}</div><div class="eq-pa">${B('tp','🌡️ Medir la temperatura del agua')}${B('vacio','⚖️ Pesar el picnómetro VACÍO Y SECO')}${B('agua','💧 Llenar con agua destilada y pesar')}${B('liq','🧴 Vaciar, secar, llenar con el líquido y pesar','#7c3aed')}${B('nuevo','↺ Borrar datos','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">0,0000 g</div><svg id="e_svg" viewBox="0 0 300 200" style="width:100%;max-width:340px;display:block;margin:6px auto 0;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const mark=()=>el.querySelectorAll('[data-s]').forEach(b=>{const on=b.dataset.s===S.sel;b.style.borderColor=on?'#0d9488':'#cbd5e1';b.style.background=on?'#ccfbf1':'#fff'});
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sel=b.dataset.s;mark();draw()});
  const draw=()=>{const lv=S.st===0?0:.9,col=S.st===2?'#fde68a':'#bae6fd';$(el,'#e_svg').innerHTML=`<path d="M135 20 L165 20 L165 50 Q215 80 215 130 Q215 180 150 180 Q85 180 85 130 Q85 80 135 50 Z" fill="${lv?col:'#f8fafc'}" fill-opacity="${lv?.7:.3}" stroke="#475569" stroke-width="3"/><rect x="138" y="8" width="24" height="16" rx="3" fill="#94a3b8" stroke="#475569"/><text x="150" y="130" font-size="12" font-weight="800" text-anchor="middle" fill="#334155">${Vp} mL</text>`};
  const w=(v,k)=>q(v+nz(cfg.n||6,k)*.0004,.0001);
  A('tp').onclick=()=>{S.T=q(T0+nz(cfg.n||6,9)*.1,.1);NB.set('Temperatura del agua',fm(S.T,1),'°C');ctx.act('tp');info('T = '+fm(S.T,1)+' °C · densidad del agua a esa T ≈ '+fm(rw(),5)+' g/mL (tabla).')};
  A('vacio').onclick=()=>{S.m0=w(mEmpty,1);S.st=0;$(el,'#e_bal').textContent=fm(S.m0,4)+' g';NB.set('Picnómetro vacío (m₀)',fm(S.m0,4),'g');ctx.act('vacio');draw()};
  A('agua').onclick=()=>{if(S.m0==null){info('Primero pesa el picnómetro vacío.');return}S.mw=w(mEmpty+Vp*rw(),2);S.st=1;$(el,'#e_bal').textContent=fm(S.mw,4)+' g';NB.set('Picnómetro con agua (m_w)',fm(S.mw,4),'g');ctx.act('agua');draw()};
  A('liq').onclick=()=>{if(S.mw==null){info('Primero pesa el picnómetro con agua.');return}const id=S.sel;S.ml[id]=w(mEmpty+Vp*rho(id),3+(id.length));S.st=2;$(el,'#e_bal').textContent=fm(S.ml[id],4)+' g';NB.set('Picnómetro con '+(id==='PROB'?'líquido problema':L.find(x=>x.id===id).n)+' (m_l)',fm(S.ml[id],4),'g');ctx.act('liq');if(id==='PROB')ctx.act('prob');draw()};
  A('nuevo').onclick=()=>{S.m0=S.mw=S.T=null;S.ml={};S.st=0;NB.clear();$(el,'#e_bal').textContent='0,0000 g';draw()};
  const rhoM=id=>S.ml[id]==null?NaN:(S.ml[id]-S.m0)/(S.mw-S.m0)*rw();
  const items=[
    {q:'Masa de agua que cabe en el picnómetro (m_w − m₀).',u:'g',tol:.003,dec:4,ans:()=>S.mw==null?NaN:S.mw-S.m0,pasos:()=>fm(S.mw,4)+' − '+fm(S.m0,4)+' = '+fm(S.mw-S.m0,4)+' g.'},
    {q:'Volumen real del picnómetro: V = masa de agua / densidad del agua a tu temperatura.',u:'mL',tol:.004,dec:3,ans:()=>S.mw==null?NaN:(S.mw-S.m0)/rw(),pasos:()=>'V = '+fm(S.mw-S.m0,4)+' g / '+fm(rw(),5)+' g/mL = '+fm((S.mw-S.m0)/rw(),3)+' mL.'},
    {q:'Densidad del líquido que mediste: ρ = (m_l − m₀)/V.',u:'g/mL',tol:.01,dec:4,ans:()=>{const id=Object.keys(S.ml).filter(k=>k!=='PROB')[0]||'PROB';return S.ml[id]==null?NaN:rhoM(id)},pasos:()=>'ρ = (m_l − m₀) / V = '+fm(rhoM(Object.keys(S.ml).filter(k=>k!=='PROB')[0]||'PROB'),4)+' g/mL.'}];
  if(cfg.unk)items.push({q:'¿Qué líquido es el problema? (compara su densidad con la tabla de la teoría)',sel:L.map(x=>x.n),ans:()=>S.ml.PROB==null?NaN:L.findIndex(x=>x.id===cfg.unk),pasos:()=>'Su densidad medida ('+(S.ml.PROB==null?'':fm(rhoM('PROB'),3))+' g/mL) coincide con «'+L.find(x=>x.id===cfg.unk).n+'».'});
  if(cfg.tabla)items.push({q:'Grado alcohólico (% v/v) de la muestra problema: interpola su densidad en la tabla de la teoría.',u:'% v/v',tol:.04,abs:.7,dec:1,ans:()=>{if(S.ml.PROB==null)return NaN;const r=rhoM('PROB'),t=cfg.tabla;for(let i=0;i<t.length-1;i++){if(r<=t[i][1]&&r>=t[i+1][1])return t[i][0]+(t[i+1][0]-t[i][0])*(t[i][1]-r)/(t[i][1]-t[i+1][1])}return NaN},pasos:()=>'Interpolación lineal entre los dos valores de la tabla que encierran '+(S.ml.PROB==null?'':fm(rhoM('PROB'),4))+' g/mL.'});
  calcBox(el,items,ctx);
  const RT=retos(el,cfg.retos||[],ctx);mark();draw();
  return{reset(){A('nuevo').click();RT.reset()},pause(){},async auto(){A('tp').click();A('vacio').click();A('agua').click();for(const m of L.map(x=>x.id).slice(0,1).concat(cfg.unk?['PROB']:[])){S.sel=m;A('liq').click()}}}};

/* ======================================================================
   SOLUCIONES PATRÓN — pesar, disolver, aforar y diluir
   cfg: {sol:{f,n,lbl}, disolvente, meta:{C,V}, dil:{C2,V2}}
   ====================================================================== */
ORG.sol=function(el,cfg,ctx){
  const M=Mm(cfg.sol.f),vols=cfg.vols||[25,50,100,250],S={m:cfg.meta.m0||0,vi:Math.max(vols.indexOf(cfg.meta.V),0),ph:0,mw:null,ok:false,dil:cfg.dil.Vst||0};
  const mt=()=>cfg.meta.C*cfg.meta.V/1000*M,step=cfg.step||.01;
  S.m=+(mt()*1.2).toFixed(2);
  const left=CSS+`<div style="font-size:12.5px;margin:2px 0"><b>Meta:</b> ${fm(cfg.meta.V,0)} mL de ${pf(cfg.sol.f)} ${fm(cfg.meta.C,3)} M en ${e(cfg.disolvente)}.</div><div class="eq-pa">${stepHtml(0,'Masa de soluto a pesar (g)','','')}${stepHtml(1,'Matraz aforado (mL)','','')}</div><div class="eq-pa">${B('tara','⚖️ Tarar el vidrio de reloj')}${B('pesa','⚖️ Pesar el soluto')}${B('disuelve','🥄 Disolver con poco disolvente')}${B('afora','📏 Pasar al matraz y aforar','#7c3aed')}${B('dil','🧪 Preparar la dilución (alícuota con pipeta)','#0ea5e9')}${B('nuevo','↺ Empezar de nuevo','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">0,000 g</div><svg id="e_svg" viewBox="0 0 300 210" style="width:100%;max-width:340px;display:block;margin:6px auto 0;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const V=()=>vols[S.vi];
  const show=()=>{$(el,'#st0').textContent=fm(S.m,2)+' g';$(el,'#st1').textContent=fm(V(),0)+' mL'};
  const draw=()=>{const lv=S.ph>=3?.78:S.ph===2?.25:0;$(el,'#e_svg').innerHTML=`<path d="M135 20 L165 20 L165 60 Q225 90 225 150 Q225 195 150 195 Q75 195 75 150 Q75 90 135 60 Z" fill="${lv?'#bae6fd':'#f8fafc'}" fill-opacity=".5" stroke="#475569" stroke-width="3"/>${lv?`<rect x="${S.ph>=3?118:95}" y="${S.ph>=3?60:150}" width="${S.ph>=3?64:110}" height="${S.ph>=3?0:0}" fill="none"/>`:''}<text x="150" y="150" font-size="12" font-weight="800" text-anchor="middle" fill="#334155">${S.ph>=3?fm(V(),0)+' mL aforado':S.ph===2?'soluto disuelto':''}</text>`};
  const adj=(k,d)=>{if(S.ph){info('⚠️ Para cambiar la masa o el matraz pulsa «Empezar de nuevo».');return}if(k===0)S.m=Math.max(step,+(S.m+d*step*(cfg.big||1)).toFixed(3));else S.vi=Math.max(0,Math.min(vols.length-1,S.vi+d));show()};
  [0,1].forEach(k=>[-1,1].forEach(d=>el.querySelector('[data-st="'+k+'"][data-d="'+d+'"]').onclick=()=>adj(k,d)));
  A('tara').onclick=()=>{S.t=1;$(el,'#e_bal').textContent='0,000 g';info('Balanza en cero con el vidrio de reloj.');ctx.act('tara')};
  A('pesa').onclick=()=>{if(!S.t){info('Primero tara el vidrio de reloj.');return}if(S.ph){info('Ya pesaste.');return}S.mw=q(S.m+nz(cfg.n||12,1)*.0004,.001);S.ph=1;$(el,'#e_bal').textContent=fm(S.mw,3)+' g';NB.set('Masa pesada de '+cfg.sol.n,fm(S.mw,3),'g');NB.set('Volumen del matraz aforado',fm(V(),0),'mL');ctx.act('pesa');draw()};
  A('disuelve').onclick=()=>{if(S.ph!==1){info(S.ph<1?'Primero pesa el soluto.':'Ya está disuelto.');return}S.ph=2;ctx.act('disuelve');info('Soluto disuelto en un poco de '+cfg.disolvente+'.');draw()};
  A('afora').onclick=()=>{if(S.ph!==2){info(S.ph<2?'Primero disuelve el soluto.':'Ya aforaste.');return}S.ph=3;ctx.act('afora');info('Aforado a '+fm(V(),0)+' mL. Concentración real = ver cálculos.');draw()};
  A('dil').onclick=()=>{if(S.ph<3){info('Primero prepara la solución patrón.');return}S.dilOk=true;ctx.act('dil');NB.set('Alícuota para la dilución',fm(cfg.dil.Vst,2),'mL');info('Alícuota de '+fm(cfg.dil.Vst,2)+' mL pasada a un matraz de '+fm(cfg.dil.V2,0)+' mL y aforada.')};
  A('nuevo').onclick=()=>{S.ph=0;S.t=0;S.mw=null;S.dilOk=false;S.m=+(mt()*1.2).toFixed(2);NB.clear();$(el,'#e_bal').textContent='0,000 g';show();draw()};
  const Cr=()=>S.mw/M/(V()/1000);
  const items=[
    {q:'Masa de '+pf(cfg.sol.f)+' necesaria para la meta ('+fm(cfg.meta.V,0)+' mL de '+fm(cfg.meta.C,3)+' M). M = '+fm(M,2)+' g/mol.',u:'g',tol:.01,dec:3,ans:()=>mt(),pasos:()=>'m = C·V·M = '+fm(cfg.meta.C,3)+' × '+fm(cfg.meta.V/1000,4)+' × '+fm(M,2)+' = '+fm(mt(),3)+' g. Pesa cerca de ese valor (sube/baja con − y +).'},
    {q:'Concentración REAL de tu solución con la masa que pesaste: C = m / (M·V).',u:'mol/L',tol:.01,dec:4,ans:()=>S.ph>=3?Cr():NaN,pasos:()=>'C = '+fm(S.mw,3)+' g / ('+fm(M,2)+' g/mol × '+fm(V()/1000,4)+' L) = '+fm(Cr(),4)+' mol/L.'},
    {q:'Concentración en % m/v (g de soluto por 100 mL de solución).',u:'% m/v',tol:.01,dec:3,ans:()=>S.ph>=3?S.mw/V()*100:NaN,pasos:()=>fm(S.mw,3)+' g / '+fm(V(),0)+' mL × 100 = '+fm(S.mw/V()*100,3)+' % m/v.'},
    {q:'Dilución: ¿qué volumen de tu solución hay que tomar para preparar '+fm(cfg.dil.V2,0)+' mL de '+fm(cfg.dil.C2,4)+' M? (C₁V₁ = C₂V₂ con tu C real)',u:'mL',tol:.015,dec:2,ans:()=>S.ph>=3?cfg.dil.C2*cfg.dil.V2/Cr():NaN,pasos:()=>'V₁ = C₂V₂/C₁ = '+fm(cfg.dil.C2,4)+' × '+fm(cfg.dil.V2,0)+' / '+fm(Cr(),4)+' = '+fm(cfg.dil.C2*cfg.dil.V2/Cr(),2)+' mL.'}];
  calcBox(el,items,ctx);cfg._Vst=()=>cfg.dil.C2*cfg.dil.V2/Cr();
  const RT=retos(el,cfg.retos||[],ctx);show();draw();
  return{reset(){A('nuevo').click();RT.reset()},pause(){},async auto(){S.m=+mt().toFixed(3);show();A('tara').click();A('pesa').click();A('disuelve').click();A('afora').click();A('dil').click()}}};

/* ======================================================================
   GRAVIMETRÍA — humedad, cenizas, aceites esenciales (masa constante)
   cfg: {muestra:{n,m,step,min,max}, etapas:[{k,lbl,verbo,tipo:'pierde'|'recoge',frac,base:'fresca'|'seca'}]}
   ====================================================================== */
ORG.gravi=function(el,cfg,ctx){
  const E=cfg.etapas,mu=cfg.muestra,S={v:mu.m,e:0,ph:0,k:0,w:[],mi:null,m0:null,res:[],tared:false,fr:false};
  const fr=[0,.72,.94,.99,1];
  const mFresh=()=>S.m0!=null?S.m0:S.mi;
  const target=()=>{const et=E[S.e];return et.tipo==='recoge'?S.m0*et.frac:(et.base==='seca'?S.mi*et.frac:S.mi-S.m0*et.frac)}; /* masa final esperada */
  const wt=()=>{const et=E[S.e],f=fr[Math.min(S.k,4)];if(et.tipo==='recoge')return S.m0*et.frac*f;const fin=et.base==='seca'?S.mi*et.frac:S.mi-S.m0*et.frac;return S.mi+(fin-S.mi)*f};
  const left=CSS+`<div class="eq-pa">${stepHtml(0,mu.lbl,'','')}</div><div class="eq-pa">${B('tara','⚖️ Tarar el recipiente')}${B('pesa','⚖️ Pesar la muestra')}${B('cal','🔥 '+'<span id="g_v"></span>','#f59e0b')}${B('enf','❄️ Enfriar en el desecador')}${B('pesaF','⚖️ Pesar de nuevo','#7c3aed')}${B('reg','📒 Registrar masa constante','#16a34a')}${B('sig','▶ Siguiente determinación','#0ea5e9')}${B('nuevo','↺ Nuevo ensayo','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">0,000 g</div><div id="g_et" style="font-weight:800;font-size:13px;margin-top:6px;color:#0f766e"></div><svg id="e_svg" viewBox="0 0 300 180" style="width:100%;max-width:340px;display:block;margin:6px auto 0;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const hdr=()=>{$(el,'#g_et').textContent='Determinación '+(S.e+1)+'/'+E.length+': '+E[S.e].lbl;$(el,'#g_v').textContent=E[S.e].verbo};
  const draw=()=>{const f=fr[Math.min(S.k,4)],col=S.e===0?mix('#65a30d','#a16207',f):mix('#44403c','#9ca3af',f);$(el,'#e_svg').innerHTML=`<path d="M85 90 Q85 150 150 150 Q215 150 215 90 Z" fill="#e7e5e4" stroke="#78716c" stroke-width="3"/>${S.ph>=1?`<ellipse cx="150" cy="92" rx="58" ry="10" fill="${E[S.e].tipo==='recoge'?'#bfdbfe':col}" stroke="#44403c"/>`:''}${S.hot?'<path d="M120 170 q8 -22 0 -34 q18 10 6 34 z M165 170 q10 -26 0 -40 q22 12 8 40 z" fill="#f97316" opacity=".85"/>':''}<text x="150" y="26" font-size="12" font-weight="800" text-anchor="middle" fill="#334155">${S.k?'Tratamiento '+S.k+'×':''}</text>`};
  const stR=()=>{const b=$(el,'#st0');if(b)b.textContent=fm(S.v,2)+' g'};
  const reset=()=>{S.e=0;S.ph=0;S.k=0;S.w=[];S.mi=S.m0=null;S.res=[];S.tared=false;S.fr=false;S.v=mu.m;$(el,'#e_bal').textContent=bal(0);stR();hdr();info('Pasos: tarar → pesar la muestra → tratar (calentar/destilar) → enfriar → pesar, hasta masa constante.');draw()};
  const stp=d=>{if(S.ph){info('⚠️ Para cambiar la masa pulsa «Nuevo ensayo».');return}S.v=Math.max(mu.min,Math.min(mu.max,+(S.v+d*mu.step).toFixed(3)));stR()};
  el.querySelector('[data-st="0"][data-d="-1"]').onclick=()=>stp(-1);el.querySelector('[data-st="0"][data-d="1"]').onclick=()=>stp(1);
  A('tara').onclick=()=>{S.tared=true;$(el,'#e_bal').textContent=bal(0);ctx.act('tara');info('Recipiente tarado.')};
  A('pesa').onclick=()=>{if(!S.tared){info('Primero tara el recipiente.');return}if(S.ph){info('Ya pesaste la muestra.');return}S.m0=q(S.v+nz(cfg.n||10,1)*.002,.001);S.mi=S.m0;S.ph=1;$(el,'#e_bal').textContent=fm(S.m0,3)+' g';NB.set('Masa de la muestra (m₀)',fm(S.m0,3),'g');ctx.act('pesa');draw()};
  A('cal').onclick=()=>{if(S.ph<1){info('Primero pesa la muestra.');return}if(S.k>=4){info('La masa ya no cambia.');return}S.k++;S.ph=2;S.hot=true;S.fr=false;ctx.act('cal');info(E[S.e].verbo+' ('+S.k+'.ª vez). Deja enfriar antes de pesar.');draw();setTimeout(()=>{S.hot=false;if(document.body.contains(el))draw()},700)};
  A('enf').onclick=()=>{if(S.ph<2){info('Primero trata la muestra.');return}S.fr=true;ctx.act('enf');info('Frío y seco: ya puedes pesar.')};
  A('pesaF').onclick=()=>{if(S.ph<2){info('Primero trata la muestra.');return}if(!S.fr){info('⚠️ Deja enfriar en el desecador antes de pesar.');return}const w=q(wt()+nz(cfg.n||10,10+S.k+S.e*7)*.002,.001);S.w.push(w);S.fr=false;$(el,'#e_bal').textContent=fm(w,3)+' g';NB.set('Pesada '+S.w.length+' (determinación '+(S.e+1)+', '+S.k+'×)',fm(w,3),'g');const n=S.w.length;info(n>=2&&Math.abs(S.w[n-1]-S.w[n-2])<=.006?'✅ Masa constante: '+fm(w,3)+' g. Regístrala.':'Pesada '+n+': '+fm(w,3)+' g. Si cambió, trata otra vez.');ctx.act('pesaF')};
  A('reg').onclick=()=>{const n=S.w.length;if(n<2||Math.abs(S.w[n-1]-S.w[n-2])>.006){info('⚠️ Aún no hay masa constante.');return}S.res[S.e]=S.w[n-1];NB.set('Masa constante de la determinación '+(S.e+1),fm(S.w[n-1],3),'g');ctx.act('reg');info('📒 Registrado.'+(S.e<E.length-1?' Pulsa «Siguiente determinación».':''))};
  A('sig').onclick=()=>{if(S.res[S.e]==null){info('Primero registra la masa constante.');return}if(S.e>=E.length-1){info('Era la última determinación.');return}S.mi=S.res[S.e];S.e++;S.k=0;S.w=[];S.fr=false;S.ph=1;hdr();ctx.act('sig');info('Sigue con la muestra resultante: '+E[S.e].lbl+'.');draw()};
  A('nuevo').onclick=()=>{reset();NB.clear()};
  const items=[];E.forEach((et,i)=>{
    if(et.tipo==='recoge')items.push({q:'% (m/m) de '+et.res+' = masa recogida / masa de la muestra × 100.',u:'%',tol:.04,abs:.01,dec:2,ans:()=>S.res[i]==null?NaN:S.res[i]/S.m0*100,pasos:()=>fm(S.res[i],3)+' g / '+fm(S.m0,3)+' g × 100 = '+fm(S.res[i]/S.m0*100,2)+' %.'});
    else if(et.base==='seca')items.push({q:'% de '+et.res+' (base fresca) = masa final / masa inicial de la muestra fresca × 100.',u:'%',tol:.05,abs:.03,dec:2,ans:()=>S.res[i]==null?NaN:S.res[i]/S.m0*100,pasos:()=>fm(S.res[i],3)+' g / '+fm(S.m0,3)+' g × 100 = '+fm(S.res[i]/S.m0*100,2)+' %.'});
    else items.push({q:'% de '+et.res+' = (masa inicial − masa final) / masa inicial × 100.',u:'%',tol:.03,abs:.05,dec:2,ans:()=>S.res[i]==null?NaN:((i?S.res[i-1]:S.m0)-S.res[i])/(i?S.res[i-1]:S.m0)*100,pasos:()=>'('+fm(i?S.res[i-1]:S.m0,3)+' − '+fm(S.res[i],3)+') / '+fm(i?S.res[i-1]:S.m0,3)+' × 100 = '+fm(((i?S.res[i-1]:S.m0)-S.res[i])/(i?S.res[i-1]:S.m0)*100,2)+' %.'})});
  if(E.length>1)items.push({q:'% de materia seca de la muestra fresca (masa tras el 1.er secado / masa fresca × 100).',u:'%',tol:.02,dec:2,ans:()=>S.res[0]==null?NaN:S.res[0]/S.m0*100,pasos:()=>fm(S.res[0],3)+' / '+fm(S.m0,3)+' × 100 = '+fm(S.res[0]/S.m0*100,2)+' %.'});
  calcBox(el,items,ctx);
  const RT=retos(el,cfg.retos||[],ctx);reset();
  return{reset(){reset();NB.clear();RT.reset()},pause(){},async auto(){for(let e=0;e<E.length;e++){if(e===0){A('tara').click();A('pesa').click()}for(let i=0;i<4;i++)A('cal').click();A('enf').click();A('pesaF').click();A('enf').click();A('pesaF').click();A('reg').click();if(e<E.length-1)A('sig').click()}}}};

/* ======================================================================
   QUÍMICA VERDE — economía atómica y factor E de rutas de síntesis
   cfg: {rutas:[{n,rx,prod,resid(kg/kg),pasos,notas}], elige}
   ====================================================================== */
ORG.verde=function(el,cfg,ctx){
  const Rt=cfg.rutas.map(r=>({...r,rx:parseRx(r.rx)})),S={ver:0,calc:false};
  const ae=r=>{const p=r.rx.P.find(t=>t.f===r.prod);return p.c*Mm(r.prod)/r.rx.R.reduce((s,t)=>s+t.c*Mm(t.f),0)*100};
  const left=CSS+`<div class="eq-pa">${Rt.map((r,i)=>B('ver'+i,'👁️ Ver '+e(r.n),'#0d9488')).join('')}</div><div class="eq-pa">${B('balance','⚖️ Hacer el balance de masas de ambas rutas','#7c3aed')}${B('nuevo','↺ Reiniciar','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="v_r"></div><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const show=()=>{const r=Rt[S.ver];$(el,'#v_r').innerHTML=`<b>${e(r.n)}</b><div style="font-size:14px;margin:6px 0">${Q.prx(r.rx)}</div><div style="font-size:12.5px;color:#475569">${r.notas||''}</div><div style="font-size:12.5px;margin-top:4px"><b>Producto deseado:</b> ${pf(r.prod)} · <b>Residuos reportados:</b> ${fm(r.resid,2)} kg por kg de producto · <b>Pasos:</b> ${r.pasos}</div>`};
  Rt.forEach((r,i)=>A('ver'+i).onclick=()=>{S.ver=i;ctx.act('ver');show()});
  A('balance').onclick=()=>{if(!(ctx.acts&&0)){}S.calc=true;ctx.act('balance');Rt.forEach((r,i)=>{NB.set(r.n+' · ΣM reactivos',fm(r.rx.R.reduce((s,t)=>s+t.c*Mm(t.f),0),1),'g/mol');NB.set(r.n+' · M del producto',fm(r.rx.P.find(t=>t.f===r.prod).c*Mm(r.prod),1),'g/mol')});info('Balance hecho: usa estos datos en los cálculos.')};
  A('nuevo').onclick=()=>{S.calc=false;NB.clear();info('');show()};
  const items=Rt.map((r,i)=>({q:'Economía atómica de la '+e(r.n)+' = (M del producto deseado × coeficiente) / Σ(M de reactivos × coeficientes) × 100.',u:'%',tol:.02,dec:1,ans:()=>S.calc?ae(r):NaN,pasos:()=>'EA = '+fm(r.rx.P.find(t=>t.f===r.prod).c*Mm(r.prod),1)+' / '+fm(r.rx.R.reduce((s,t)=>s+t.c*Mm(t.f),0),1)+' × 100 = '+fm(ae(r),1)+' %.'}));
  items.push({q:'Factor E de la '+e(Rt[0].n)+' (kg de residuo por kg de producto, dato de la ruta).',u:'kg/kg',tol:.01,dec:2,ans:()=>S.calc?Rt[0].resid:NaN,pasos:()=>'Dato de la ruta: '+fm(Rt[0].resid,2)+' kg/kg.'});
  items.push({q:'¿Qué ruta es más verde según la economía atómica y el factor E?',sel:Rt.map(r=>r.n),ans:()=>S.calc?Rt.map((r,i)=>[i,ae(r)-r.resid*2]).sort((a,b)=>b[1]-a[1])[0][0]:NaN,pasos:()=>'Mayor economía atómica y menor factor E = menos residuos por kg de producto.'});
  calcBox(el,items,ctx);
  const RT=retos(el,cfg.retos||[],ctx);show();
  return{reset(){A('nuevo').click();RT.reset()},pause(){},async auto(){Rt.forEach((_,i)=>A('ver'+i).click());A('balance').click()}}};

/* ======================================================================
   BLANCO — valoración por retroceso con blanco (índice de saponificación, de yodo, hidrólisis de ésteres)
   cfg: {muestra:{lbl,m,step,min,max}, reag:'texto', tit:{n,M}, Vb:(mL del blanco), R:(valor verdadero del resultado), F:(factor de cálculo), ru:'unidad', fnom, c1,c2 (colores antes/después del viraje), q:[..]}
   Resultado = (Vb − Vm)·M·F / m
   ====================================================================== */
ORG.blanco=function(el,cfg,ctx){
  const mu=cfg.muestra,S={m:mu.m,ph:0,run:'B',v:0,reg:{},mw:null};

  const btnS=(a,t)=>`<button data-s="${a}" style="padding:7px 10px;border-radius:10px;font-weight:700;font-size:12.5px;border:2px solid #cbd5e1;background:#fff;margin:2px;color:#0f172a">${t}</button>`;
  const Vm=()=>cfg.Vb-cfg.R*S.mw/(cfg.tit.M*cfg.F);
  const left=CSS+`<div class="eq-pa">${stepHtml(0,mu.lbl,'','')}</div><div class="eq-pa">${B('pesa','⚖️ Pesar la muestra')}${B('reag','🧴 Agregar el reactivo en exceso medido')}${B('refl','♨️ Calentar a reflujo y enfriar')}${B('nuevo','↺ Nuevo ensayo','#64748b')}</div><div style="font-size:12.5px;font-weight:800;margin:8px 0 2px">Valoración con ${e(cfg.tit.n)}</div><div class="eq-pa">${btnS('B','Valorar el BLANCO')}${btnS('M','Valorar la MUESTRA')}</div><div class="eq-pa">${stepHtml(1,'Volumen gastado (mL)','','')}${B('gran','＋1 mL','#94a3b8')}${B('col','👁️ Mirar el color de la solución','#7c3aed')}${B('regv','📍 Registrar el volumen del viraje','#16a34a')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">0,000 g</div><svg id="e_svg" viewBox="0 0 300 190" style="width:100%;max-width:340px;display:block;margin:6px auto 0;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const trueV=()=>S.run==='B'?cfg.Vb:Vm();
  const colored=()=>S.v<trueV()-1e-9;
  const mark=()=>el.querySelectorAll('[data-s]').forEach(b=>{const on=b.dataset.s===S.run;b.style.borderColor=on?'#0d9488':'#cbd5e1';b.style.background=on?'#ccfbf1':'#fff'});
  const draw=()=>{const c=colored()?cfg.c1:cfg.c2;$(el,'#e_svg').innerHTML=`<path d="M105 30 L135 30 L135 70 L185 150 Q190 170 150 170 Q110 170 115 150 L105 70 Z M135 30 L165 30" fill="${c}" fill-opacity=".75" stroke="#475569" stroke-width="3"/><rect x="215" y="20" width="12" height="150" fill="#fff" stroke="#475569"/><rect x="217" y="${20+150*(1-Math.min(1,S.v/(cfg.Vb*1.2)))}" width="8" height="${150*Math.min(1,S.v/(cfg.Vb*1.2))}" fill="#93c5fd"/><text x="150" y="186" font-size="11" text-anchor="middle" fill="#334155" font-weight="800">${S.run==='B'?'Blanco':'Muestra'} · ${fm(S.v,2)} mL</text>`};
  const stR=()=>{$(el,'#st0').textContent=fm(S.m,2)+' g';$(el,'#st1').textContent=fm(S.v,2)+' mL'};
  el.querySelector('[data-st="0"][data-d="-1"]').onclick=()=>{if(S.ph){info('⚠️ Para cambiar la masa pulsa «Nuevo ensayo».');return}S.m=Math.max(mu.min,+(S.m-mu.step).toFixed(3));stR()};
  el.querySelector('[data-st="0"][data-d="1"]').onclick=()=>{if(S.ph){info('⚠️ Para cambiar la masa pulsa «Nuevo ensayo».');return}S.m=Math.min(mu.max,+(S.m+mu.step).toFixed(3));stR()};
  const mvv=d=>{S.v=Math.max(0,Math.min(cfg.Vb*1.3,+(S.v+d).toFixed(2)));stR();draw()};
  el.querySelector('[data-st="1"][data-d="-1"]').onclick=()=>mvv(-.1);el.querySelector('[data-st="1"][data-d="1"]').onclick=()=>mvv(.1);A('gran').onclick=()=>mvv(1);
  A('pesa').onclick=()=>{if(S.ph){info('Ya pesaste.');return}S.mw=q(S.m+nz(cfg.n||7,1)*.0004,.001);S.ph=1;$(el,'#e_bal').textContent=fm(S.mw,3)+' g';NB.set('Masa de la muestra',fm(S.mw,3),'g');ctx.act('pesa')};
  A('reag').onclick=()=>{if(S.ph<1){info('Primero pesa la muestra.');return}S.ph=Math.max(S.ph,2);ctx.act('reag');info('Reactivo en exceso agregado ('+e(cfg.reag)+').')};
  A('refl').onclick=()=>{if(S.ph<2){info('Primero agrega el reactivo.');return}S.ph=3;ctx.act('refl');info('Reflujo terminado: la muestra reaccionó. Ahora valora el exceso.')};
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.run=b.dataset.s;S.v=0;mark();stR();draw();info(S.run==='B'?'Blanco: mismo reactivo, sin muestra.':'Muestra: valora el exceso que quedó tras el reflujo.')});
  A('col').onclick=()=>{ctx.act('mira');info(colored()?'Color: <b>'+e(cfg.n1||'antes del viraje')+'</b>. Falta titulante.':'Color: <b>'+e(cfg.n2||'pasó el viraje')+'</b>. Ya llegaste (o te pasaste): regresa unas décimas.')};
  A('regv').onclick=()=>{if(S.run==='M'&&S.ph<3){info('⚠️ Primero haz reaccionar la muestra (peso → reactivo → reflujo).');return}const tv=trueV();if(S.v<tv-1e-9||S.v-tv>.2){info(S.v<tv?'⚠️ Todavía se ve el color de antes del viraje.':'⚠️ Te pasaste del viraje: baja unas décimas.');return}S.reg[S.run]=S.v;NB.set('Volumen de '+cfg.tit.n+' · '+(S.run==='B'?'blanco':'muestra'),fm(S.v,2),'mL');ctx.act('tit_'+S.run);info('Registrado '+fm(S.v,2)+' mL.')};
  A('nuevo').onclick=()=>{S.ph=0;S.mw=null;S.v=0;S.reg={};S.m=mu.m;NB.clear();$(el,'#e_bal').textContent='0,000 g';stR();draw();mark()};
  const both=()=>S.reg.B!=null&&S.reg.M!=null,dV=()=>S.reg.B-S.reg.M;
  const items=[{q:'Diferencia de volúmenes (blanco − muestra).',u:'mL',tol:.02,abs:.05,dec:2,ans:()=>both()?dV():NaN,pasos:()=>fm(S.reg.B,2)+' − '+fm(S.reg.M,2)+' = '+fm(dV(),2)+' mL.'},
   {q:'Milimoles de titulante equivalentes a lo que reaccionó: (V_blanco − V_muestra) × M.',u:'mmol',tol:.02,abs:.003,dec:3,ans:()=>both()?dV()*cfg.tit.M:NaN,pasos:()=>fm(dV(),2)+' mL × '+fm(cfg.tit.M,3)+' mol/L = '+fm(dV()*cfg.tit.M,3)+' mmol.'},
   {q:cfg.rq||'Resultado = (V_blanco − V_muestra) × M × '+fm(cfg.F,2)+' / m.',u:cfg.ru,tol:.04,abs:cfg.R*.01,dec:1,ans:()=>both()&&S.mw?dV()*cfg.tit.M*cfg.F/S.mw:NaN,pasos:()=>'('+fm(dV(),2)+' × '+fm(cfg.tit.M,3)+' × '+fm(cfg.F,2)+') / '+fm(S.mw,3)+' = '+fm(dV()*cfg.tit.M*cfg.F/S.mw,1)+' '+cfg.ru+'.'}]
   .concat((cfg.q||[]).map(x=>({q:x.q,sel:x.o,ans:()=>both()?x.ok:NaN,pasos:()=>x.why||''})));
  calcBox(el,items,ctx);const RT=retos(el,cfg.retos||[],ctx);stR();draw();mark();
  return{reset(){A('nuevo').click();RT.reset()},pause(){},async auto(){A('pesa').click();A('reag').click();A('refl').click();for(const r of['B','M']){el.querySelector('[data-s="'+r+'"]').click();S.v=+(trueV()+.05).toFixed(2);stR();draw();A('regv').click()}}}};

window.QORG={modos:ORG,RHOW};
})();
