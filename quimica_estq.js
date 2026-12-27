/* AULA360 — Motor de ESTEQUIOMETRÍA de mesa (parte 1): utilidades químicas, cuaderno, cálculos y modos masa / límite / rendimiento / fórmula.
   Todas las ecuaciones se validan solas (balance de átomos y carga) y todas las cantidades salen de la estequiometría: nada está "pegado".
   Modelo didáctico simplificado: cada laboratorio declara sus límites. */
(function(){
const P=window.QPR;if(!P)throw new Error('QPR no cargado');
const {e,fm,card,btn,$,vaso,retos,base,vivo}=P;

/* ---------- química básica ---------- */
const AM={H:1.008,Li:6.94,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Na:22.990,Mg:24.305,Al:26.982,Si:28.086,P:30.974,S:32.06,Cl:35.45,K:39.098,Ca:40.078,Cr:51.996,Mn:54.938,Fe:55.845,Ni:58.693,Cu:63.546,Zn:65.38,Br:79.904,Ag:107.868,Sn:118.71,I:126.904,Ba:137.327,Pb:207.2};
function parseF(s){let ch=0;const m=s.match(/\^(\d*)([+-])$/);if(m){ch=(m[1]?+m[1]:1)*(m[2]==='+'?1:-1);s=s.slice(0,m.index)}
  const tot={};s.split('.').forEach(p=>{let k=1;const q=p.match(/^(\d+)(.*)$/);if(q){k=+q[1];p=q[2]}
    const st=[{}];let i=0;
    while(i<p.length){const c=p[i];
      if(c==='('){st.push({});i++}
      else if(c===')'){i++;let d='';while(/\d/.test(p[i]||''))d+=p[i++];const mu=d?+d:1,top=st.pop(),b=st[st.length-1];for(const a in top)b[a]=(b[a]||0)+top[a]*mu}
      else{const mm=p.slice(i).match(/^([A-Z][a-z]?)(\d*)/);if(!mm)throw new Error('Fórmula inválida: '+s);if(!(mm[1] in AM))throw new Error('Elemento desconocido: '+mm[1]);const n=mm[2]?+mm[2]:1,b=st[st.length-1];b[mm[1]]=(b[mm[1]]||0)+n;i+=mm[0].length}}
    for(const a in st[0])tot[a]=(tot[a]||0)+st[0][a]*k});
  return{el:tot,ch}}
const Mm=f=>{const p=parseF(f);return Object.keys(p.el).reduce((s,a)=>s+AM[a]*p.el[a],0)};
function parseRx(s){const [l,r]=s.split('->');if(!r)throw new Error('Ecuación sin flecha: '+s);
  const T=x=>x.split(' + ').map(t=>{const m=t.trim().match(/^(?:(\d+)\s+)?(.+?)\((s|l|g|ac)\)$/);if(!m)throw new Error('Término inválido: «'+t+'»');return{c:+(m[1]||1),f:m[2],st:m[3]}});
  return{R:T(l),P:T(r)}}
function validar(rx){const r=typeof rx==='string'?parseRx(rx):rx,side=a=>{const t={ch:0};a.forEach(x=>{const p=parseF(x.f);for(const k in p.el)t[k]=(t[k]||0)+p.el[k]*x.c;t.ch+=p.ch*x.c});return t},L=side(r.R),R=side(r.P),keys=new Set([...Object.keys(L),...Object.keys(R)]);
  for(const k of keys)if((L[k]||0)!==(R[k]||0))throw new Error('No balancea '+(k==='ch'?'la carga':k)+': '+(L[k]||0)+' ≠ '+(R[k]||0)+' en '+(typeof rx==='string'?rx:''));return true}
const cof=(r,f)=>{const t=r.R.concat(r.P).find(x=>x.f===f);if(!t)throw new Error('«'+f+'» no está en la ecuación');return t.c};
function est(r,amt){let xi=Infinity,lim=null;r.R.forEach(t=>{if(amt[t.f]!=null){const x=amt[t.f]/t.c;if(x<xi){xi=x;lim=t.f}}});return{xi,lim}}
/* cantidad (mol) de un reactivo según su forma de medir */
const VM=24.0; /* L/mol a ~20 °C y 1 atm (valor didáctico) */
const nOf=(r,v)=>r.kind==='air'?v/1000/VM*.2095:r.m!=null||r.kind==='m'||(!r.M&&!r.kind)?v/Mm(r.f):v*r.M/1000;
const toUnit=(r,n)=>r.kind==='air'?n/.2095*VM*1000:(r.M&&r.kind!=='m')?n/r.M*1000:n*Mm(r.f);
const unitOf=r=>r.kind==='air'?'mL de aire':(r.M&&r.kind!=='m')?'mL':'g';
const sub=f=>String(f).replace(/([A-Za-z)])(\d+)/g,'$1<sub>$2</sub>').replace(/\./g,'·').replace(/\^(\d*[+-])/g,'<sup>$1</sup>');
const pf=f=>sub(e(f));
const prx=r=>{const T=a=>a.map(t=>(t.c>1?t.c+' ':'')+pf(t.f)+'<small>('+t.st+')</small>').join(' + ');return T(r.R)+' → '+T(r.P)};
const nz=(a,b)=>{const r=Math.sin(a*12.9898+b*78.233)*43758.5453;return(r-Math.floor(r))*2-1};
const q=(x,res)=>Math.round(x/res)*res;
const num=s=>{s=String(s).trim().replace(/\s/g,'').replace(',','.');return s===''?NaN:Number(s)};
const Pv={15:12.8,16:13.6,17:14.5,18:15.5,19:16.5,20:17.5,21:18.7,22:19.8,23:21.1,24:22.4,25:23.8,26:25.2,27:26.7,28:28.3,29:30.0,30:31.8}; /* mmHg */

/* ---------- gráfica x–y ---------- */
function xy(cv,pts,o){const W=cv.width=(cv.clientWidth||320)*2,H=cv.height=220,x=cv.getContext('2d');x.clearRect(0,0,W,H);
  const L=62,R=14,T=14,B=54,xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),xmin=o.xmin!=null?o.xmin:Math.min(0,...xs),xmax=o.xmax||Math.max(1,...xs)*1.05,ymin=o.ymin!=null?o.ymin:Math.min(0,...ys),ymax=o.ymax||Math.max(1e-9,...ys)*1.1||1;
  x.fillStyle='#f8fafc';x.fillRect(L,T,W-L-R,H-T-B);x.strokeStyle='#cbd5e1';x.lineWidth=1;x.font='19px sans-serif';x.fillStyle='#475569';
  const X=v=>L+(v-xmin)/(xmax-xmin)*(W-L-R),Y=v=>T+(H-T-B)*(1-(v-ymin)/(ymax-ymin));
  for(let i=0;i<=4;i++){const yy=T+(H-T-B)*i/4;x.beginPath();x.moveTo(L,yy);x.lineTo(W-R,yy);x.stroke();x.textAlign='right';x.fillText((ymax-(ymax-ymin)*i/4).toFixed(o.yd==null?1:o.yd),L-6,yy+6)}
  x.textAlign='center';for(let i=0;i<=4;i++)x.fillText((xmin+(xmax-xmin)*i/4).toFixed(o.xd==null?1:o.xd),L+(W-L-R)*i/4,H-28);
  x.fillText(o.xl||'',L+(W-L-R)/2,H-3);x.save();x.translate(14,H/2);x.rotate(-Math.PI/2);x.fillText(o.yl||'',0,0);x.restore();
  if(o.vline!=null){x.strokeStyle='#16a34a';x.setLineDash([8,6]);x.beginPath();x.moveTo(X(o.vline),T);x.lineTo(X(o.vline),H-B);x.stroke();x.setLineDash([])}
  if(pts.length){x.strokeStyle=o.color||'#0d9488';x.lineWidth=4;if(o.line!==false&&pts.length>1){x.beginPath();pts.forEach((p,i)=>i?x.lineTo(X(p[0]),Y(p[1])):x.moveTo(X(p[0]),Y(p[1])));x.stroke()}
    x.fillStyle=o.color||'#0d9488';pts.forEach(p=>{x.beginPath();x.arc(X(p[0]),Y(p[1]),o.line===false?6:5,0,7);x.fill()})}}

/* ---------- cuaderno de datos ---------- */
function cuaderno(el,ctx){const box=$(el,'#e_nb'),rows=[];
  const draw=()=>{box.innerHTML=`<div style="${card};margin-top:12px"><b>📒 Cuaderno de datos</b>${rows.length?`<table style="width:100%;font-size:12.5px;margin-top:6px;border-collapse:collapse">${rows.map(r=>`<tr style="border-top:1px solid #e2e8f0"><td style="padding:4px 6px">${r[0]}</td><td style="padding:4px 6px;text-align:right;font-weight:800">${r[1]}</td><td style="padding:4px 6px;color:#64748b">${r[2]||''}</td></tr>`).join('')}</table>`:'<div style="font-size:12.5px;color:#64748b;margin-top:4px">Todavía no hay datos. Usa los botones de la mesa y registra lo que mides.</div>'}</div>`};
  draw();
  return{set(k,v,u){const i=rows.findIndex(r=>r[0]===k);if(i>=0)rows[i]=[k,v,u];else rows.push([k,v,u]);draw();ctx.obs(k+': '+v+(u?' '+u:''))},clear(){rows.length=0;draw()},rows}}

/* ---------- caja de cálculos con verificación ---------- */
function calcBox(el,items,ctx){window.QESTQ._items=items;const box=$(el,'#e_calc');if(!items.length){box.innerHTML='';return{items}}
  const ok={},tr={};
  box.innerHTML=`<div style="${card};margin-top:12px;background:#fefce8;border-color:#fde68a"><b>🧮 Cálculos</b><div style="font-size:12.5px;color:#64748b;margin:2px 0 6px">Usa los datos de tu cuaderno y la ecuación balanceada. Escribe el número (puedes usar coma o punto) y pulsa «Comprobar».</div>${items.map((it,i)=>`<div style="padding:8px 0;border-top:1px solid #fde68a"><div style="font-size:13px;font-weight:700">${i+1}. ${it.q}</div><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:4px">${it.sel?`<select data-i="${i}" style="padding:7px;border:1.5px solid #cbd5e1;border-radius:9px;max-width:100%">${it.sel.map((o,j)=>`<option value="${j}">${o}</option>`).join('')}</select>`:`<input data-i="${i}" inputmode="decimal" autocomplete="off" placeholder="resultado" style="padding:7px;border:1.5px solid #cbd5e1;border-radius:9px;width:130px"> <span style="font-size:12.5px;color:#475569">${it.u||''}</span>`}<button data-k="${i}" style="background:#0d9488;color:#fff;padding:7px 11px;border-radius:9px;font-weight:800;font-size:12.5px">Comprobar</button></div><div data-f="${i}" style="font-size:13px;margin-top:4px"></div></div>`).join('')}</div>`;
  const fb=(i,h)=>{$(box,`[data-f="${i}"]`).innerHTML=h};
  box.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{const i=+b.dataset.k,it=items[i],inp=$(box,`[data-i="${i}"]`);let a;try{a=it.ans()}catch(_){a=NaN}
    if(!isFinite(a)){fb(i,'<span style="color:#b45309;font-weight:700">Primero completa la medición en la mesa y regístrala en el cuaderno.</span>');return}
    const v=it.sel?+inp.value:num(inp.value);if(!it.sel&&!isFinite(v)){fb(i,'<span style="color:#b45309;font-weight:700">Escribe un número.</span>');return}
    const good=it.sel?v===a:Math.abs(v-a)<=Math.max(Math.abs(a)*(it.tol||.03),it.abs||0);
    if(good){if(!ok[i]){ok[i]=1;ctx.act('calc_ok');ctx.obs('Cálculo '+(i+1)+' correcto: '+(it.sel?it.sel[a]:fm(a,it.dec==null?3:it.dec)+' '+(it.u||'')))}
      fb(i,`<span style="color:#15803d;font-weight:800">✅ Correcto.</span> ${it.pasos?'<div style="margin-top:4px;color:#334155">'+it.pasos()+'</div>':''}`)}
    else{tr[i]=(tr[i]||0)+1;let h='<span style="color:#b91c1c;font-weight:800">❌ Todavía no.</span> ';
      if(!it.sel){const r=v/a;if(r>0&&Math.abs(Math.log10(r)-Math.round(Math.log10(r)))<.02&&Math.round(Math.log10(r))!==0)h+='Revisa las unidades (¿mL o L? ¿g o mg?). ';else if(Math.abs(r-2)<.05||Math.abs(r-.5)<.03)h+='Revisa los coeficientes de la ecuación. ';else h+='Revisa la fórmula y los datos del cuaderno. '}
      else h+='Piensa qué reactivo se acaba primero. ';
      if(tr[i]>=2&&it.pasos)h+=`<button data-s="${i}" style="background:#475569;color:#fff;padding:5px 9px;border-radius:8px;font-weight:800;font-size:12px">Ver solución</button>`;
      fb(i,h);const sb=$(box,`[data-s="${i}"]`);if(sb)sb.onclick=()=>fb(i,`<div style="color:#334155"><b>Solución:</b> ${it.pasos()}<br><b>Resultado:</b> ${it.sel?it.sel[a]:fm(a,it.dec==null?3:it.dec)+' '+(it.u||'')}</div>`)}});
  return{items,ok}}

/* ---------- retos automáticos ---------- */
const uniq=a=>{const s=new Set(),o=[];a.forEach(x=>{if(!s.has(x)){s.add(x);o.push(x)}});return o};
function optsNum(v,u,d){const f=x=>fm(x,d==null?2:d)+(u?' '+u:'');let c=uniq([f(v),f(v*2),f(v/2),f(v*10),f(v+ (Math.abs(v)>5?5:1))]);return c.slice(0,4)}
const retoMM=f=>({q:`¿Cuál es la masa molar de ${pf(f)}? (usa la tabla periódica)`,o:optsNum(Mm(f),'g/mol',2),ok:0,why:`Se suman las masas atómicas: ${pf(f)} = ${fm(Mm(f),2)} g/mol.`});
function retoRazon(r,fa,fb){const a=cof(r,fa),b=cof(r,fb),g=(x,y)=>y?g(y,x%y):x,d=g(a,b),s=(x,y)=>(x/d)+':'+(y/d);const ok=s(b,a)==='1:1'?'1 : 1':(b/d)+' : '+(a/d);
  const c=uniq([ok,(a/d)+' : '+(b/d),(b+1)+' : '+a,a+' : '+(b+1)]);if(c.length<2)return null;return{q:`En la ecuación balanceada, ¿en qué relación molar se encuentran ${pf(fb)} : ${pf(fa)}?`,o:c.slice(0,4),ok:0,why:`Los coeficientes son ${b} y ${a}, es decir ${(b/d)} mol de ${pf(fb)} por cada ${(a/d)} mol de ${pf(fa)}.`}}

/* ---------- escena genérica con balanza ---------- */
const CSS=`<style>.eq-pa{display:flex!important;flex-wrap:wrap!important;overflow:visible!important;gap:4px;align-items:flex-start}.eq-pa button{max-width:100%;white-space:normal!important;text-align:left;flex:0 0 auto}#pr_rt>div>div:not(#pr_fb){display:flex!important;flex-wrap:wrap!important;overflow:visible!important}#pr_rt button{white-space:normal!important;text-align:left;max-width:100%}.eq-bal{background:#0f2a1d;color:#4ade80;font-family:ui-monospace,monospace;font-weight:800;font-size:26px;text-align:right;padding:6px 12px;border-radius:10px;letter-spacing:1px}.eq-st{display:flex;align-items:center;gap:6px;margin:3px 0;font-size:12.5px;flex-wrap:wrap}.eq-st button.s{background:#e2e8f0;color:#0f172a;border-radius:8px;width:30px;height:30px;font-weight:800}.eq-st b{min-width:70px;text-align:center}</style>`;
const B=(a,t,c)=>`<button data-a="${a}" style="background:${c||'#0d9488'};color:#fff;padding:8px 11px;border-radius:10px;font-weight:800;font-size:12.5px;margin:2px 3px 2px 0">${t}</button>`;
const stepHtml=(i,lbl,val,u)=>`<div class="eq-st"><span style="flex:1 1 100%;font-weight:700">${lbl}</span><button class="s" data-st="${i}" data-d="-1">−</button><b id="st${i}">${val} ${u}</b><button class="s" data-st="${i}" data-d="1">+</button></div>`;
const bal=v=>`${v==null?'0,00':fm(v,2)} g`;

/* ======================================================================
   MODO MASA — leyes ponderales y conservación de la masa
   cfg: {rx, R:[{f,lbl,m|V+M(+rho),step,min,max}], cerr, cm (masa del recipiente), col, pc, gasLbl}
   ====================================================================== */
function masa(el,cfg,ctx){
  const rx=parseRx(cfg.rx),R=cfg.R,S={v:R.map(r=>r.m!=null?r.m:r.V),ph:0,m1:null,m2:null,t:0,gas:0};
  const mass=i=>R[i].m!=null?S.v[i]:S.v[i]*(R[i].rho||1),nm=i=>R[i].m!=null?S.v[i]/Mm(R[i].f):S.v[i]*R[i].M/1000,cm=cfg.cm||112.4;
  const amt=()=>{const a={};R.forEach((r,i)=>{if(r.f)a[r.f]=nm(i)});return a};
  const ex=()=>est(rx,amt()),xi=()=>ex().xi;
  const dmT=()=>{if(cfg.cerr)return 0;let d=0;const a=amt();rx.R.forEach(t=>{if(t.st==='g'&&a[t.f]==null)d+=xi()*t.c*Mm(t.f)});rx.P.forEach(t=>{if(t.st==='g')d-=xi()*t.c*Mm(t.f)});return d};
  const mR=()=>rx.R.reduce((s,t)=>s+xi()*t.c*Mm(t.f),0),mP=()=>rx.P.reduce((s,t)=>s+xi()*t.c*Mm(t.f),0);
  const left=CSS+`<div class="eq-pa">${R.map((r,i)=>r.adj===false?'':stepHtml(i,r.lbl,'','')).join('')}</div><div class="eq-pa" id="e_pa">${B('antes','⚖️ Pesar el sistema ANTES')}${B('reac','▶ '+(cfg.accion||'Mezclar y dejar reaccionar'),'#7c3aed')}${B('desp','⚖️ Pesar el sistema DESPUÉS')}${B('reg','📒 Registrar resultados','#16a34a')}${B('nuevo','↺ Nuevo ensayo','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">0,00 g</div><svg id="e_svg" viewBox="0 0 420 230" style="width:100%;display:block;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px;margin-top:6px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const NB=cuaderno(el,ctx),info=t=>{$(el,'#e_in').innerHTML=t};
  const stRefresh=()=>{R.forEach((r,i)=>{const b=$(el,'#st'+i);if(b)b.textContent=fm(S.v[i],r.m!=null?(r.step<.1?2:1):(r.step<1?1:0))+' '+(r.m!=null?'g':'mL')})};
  const draw=()=>{const lv=.28+.3*Math.min(1,S.ph>=2?.6:1);let g=vaso({x:70,y:44,w:130,h:140,lv,col:cfg.col||'#bae6fd',op:.55,ppt:S.ph>=2&&cfg.pc?.9:0,pc:cfg.pc||'#94a3b8',bub:S.ph===1.5?24:0,t:S.t});
    if(cfg.cerr&&cfg.globo!==false){const r=10+Math.min(34,S.gas*34);g+=`<rect x="124" y="30" width="22" height="16" fill="#64748b"/><ellipse cx="135" cy="${28-r*.7}" rx="${r}" ry="${r*1.1}" fill="#f43f5e" opacity=".75" stroke="#be123c" stroke-width="2"/>`}
    g+=`<rect x="40" y="196" width="230" height="12" rx="4" fill="#94a3b8"/><rect x="30" y="206" width="250" height="14" rx="5" fill="#475569"/><text x="300" y="120" font-size="13" font-weight="800" fill="#334155">${cfg.cerr?'Sistema CERRADO':'Sistema ABIERTO'}</text><text x="300" y="140" font-size="12" fill="#64748b">${cfg.cerr?'(nada entra ni sale)':'(el gas puede escapar)'}</text>`;
    $(el,'#e_svg').innerHTML=g};
  const reset=()=>{S.ph=0;S.m1=S.m2=null;S.gas=0;$(el,'#e_bal').textContent=bal();info('Puedes cambiar las cantidades con − y +. Luego pesa el sistema completo antes de mezclar.');draw();stRefresh()};
  el.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{if(S.ph!==0){info('⚠️ Para cambiar las cantidades pulsa «Nuevo ensayo».');return}const i=+b.dataset.st,r=R[i];S.v[i]=Math.max(r.min==null?r.step:r.min,Math.min(r.max||1e9,+(S.v[i]+ +b.dataset.d*r.step).toFixed(3)));stRefresh();ctx.act('ajusta')});
  const tick=vivo(el,()=>{if(S.ph===1.5){S.t++;S.gas=Math.min(1,S.gas+.04);if(S.gas>=1||S.t>34){S.ph=2;S.gas=1;info('La reacción terminó. Ahora pesa el sistema otra vez.')}draw()}},110);
  el.querySelector('[data-a="antes"]').onclick=()=>{if(S.ph!==0){info('Ya pesaste antes. Continúa con la reacción o pulsa «Nuevo ensayo».');return}
    S.m1=q(cm+R.reduce((s,_,i)=>s+mass(i),0)+nz(cfg.n||1,1)*.004,.01);S.ph=1;$(el,'#e_bal').textContent=bal(S.m1);info('⚖️ Masa ANTES = '+fm(S.m1,2)+' g (recipiente + reactivos'+(cfg.cerr?' + globo/tapón':'')+').');ctx.act('antes')};
  el.querySelector('[data-a="reac"]').onclick=()=>{if(S.ph<1){info('Primero pesa el sistema ANTES.');return}if(S.ph!==1){info('La reacción ya ocurrió.');return}S.ph=1.5;S.t=0;S.gas=0;info('⚗️ Reaccionando… observa '+(cfg.obs||'los cambios en el matraz')+'.');ctx.act('reac')};
  el.querySelector('[data-a="desp"]').onclick=()=>{if(S.ph<2){info(S.ph===1.5?'Espera a que termine la reacción.':'Primero pesa ANTES y deja reaccionar.');return}if(S.ph===3){info('Ya pesaste después.');return}
    S.m2=q(S.m1+dmT()+nz(cfg.n||1,2)*.004,.01);S.ph=3;$(el,'#e_bal').textContent=bal(S.m2);info('⚖️ Masa DESPUÉS = '+fm(S.m2,2)+' g.');ctx.act('desp')};
  el.querySelector('[data-a="reg"]').onclick=()=>{if(S.ph!==3){info('Necesitas las dos pesadas (antes y después).');return}
    NB.set('Masa antes (m₁)',fm(S.m1,2),'g');NB.set('Masa después (m₂)',fm(S.m2,2),'g');NB.set('Δm = m₂ − m₁',fm(S.m2-S.m1,2),'g');
    info(Math.abs(S.m2-S.m1)<=.02?'✅ La masa se conservó (dentro del error de la balanza ±0,01 g).':(S.m2<S.m1?'📉 La balanza marca MENOS: sale un gas del sistema abierto.':'📈 La balanza marca MÁS: se incorpora un gas del aire (p. ej. O₂).'));ctx.act('reg')};
  el.querySelector('[data-a="nuevo"]').onclick=()=>{reset();ctx.act('nuevo')};
  const gasN=rx.P.filter(t=>t.st==='g').map(t=>pf(t.f)).join(', ');
  const items=[
    {q:'Variación de masa Δm = m₂ − m₁ (usa tus dos pesadas).',u:'g',abs:.021,tol:0,dec:2,ans:()=>S.m2==null?NaN:S.m2-S.m1,pasos:()=>'Δm = '+(S.m2==null?'':fm(S.m2,2)+' − '+fm(S.m1,2))+' g.'},
    {q:'Masa total de REACTIVOS que se consumen (suma de n·M·coeficiente de cada reactivo).',u:'g',tol:.03,dec:2,ans:()=>S.m1==null?NaN:mR(),pasos:()=>'Reactivo limitante → ξ = '+fm(xi(),4)+' mol de «reacción»; m = Σ ξ·c·M = '+fm(mR(),2)+' g.'},
    {q:'Masa total de PRODUCTOS que se forman (incluye los gases'+(gasN?': '+gasN:'')+').',u:'g',tol:.03,dec:2,ans:()=>S.m1==null?NaN:mP(),pasos:()=>'m = Σ ξ·c·M de los productos = '+fm(mP(),2)+' g. ¡Es igual a la masa de reactivos consumidos! (Ley de Lavoisier).'}
  ];
  if(!cfg.cerr&&Math.abs(dmT())>0)items.splice(1,0,{q:`Masa teórica ${dmT()<0?'del gas que escapa':'del gas que se incorpora'} (valor absoluto del cambio esperado).`,u:'g',tol:.05,abs:.02,dec:2,ans:()=>S.m1==null?NaN:Math.abs(dmT()),pasos:()=>'Se calcula con los moles del reactivo limitante y la masa molar del gas: '+fm(Math.abs(dmT()),2)+' g.'});
  calcBox(el,items,ctx);
  const rl=[];
  const k=dmT0(cfg,rx,R);
  rl.push(cfg.cerr?{q:'En este sistema CERRADO, ¿qué pasa con la masa total durante la reacción?',o:['Permanece constante','Disminuye porque se forma un gas','Aumenta porque aparecen productos','Se anula'],ok:0,why:'Nada entra ni sale: la masa total se conserva (Lavoisier).'}:
    k<0?{q:'La balanza marcó MENOS después de la reacción (sistema abierto). ¿Por qué?',o:['Un gas producido escapó: la masa no se destruyó, salió del sistema','La masa de los átomos desapareció','Los reactivos se convirtieron en energía','La balanza se descalibró'],ok:0,why:'Si recoges el gas (sistema cerrado), la masa total vuelve a ser igual.'}:
    {q:'La balanza marcó MÁS después de la reacción. ¿Por qué?',o:['Se combinó un gas del aire (O₂) con la sustancia: ese gas aporta masa','Se creó masa nueva','La temperatura aumentó la masa','Los productos son más pesados por definición'],ok:0,why:'La masa ganada es exactamente la del O₂ que reaccionó.'});
  rl.push(retoMM(rx.P.concat(rx.R).find(t=>t.st!=='g').f));
  const lastT=rx.P[rx.P.length-1],rr=retoRazon(rx,rx.R[0].f,lastT.f);if(rr)rl.push(rr);
  const RT=retos(el,rl,ctx);reset();
  return{reset(){reset();NB.clear();RT.reset()},pause(){clearInterval(tick)}}}
function dmT0(cfg,rx,R){if(cfg.cerr)return 0;const a={};R.forEach(r=>{if(r.f)a[r.f]=r.m!=null?r.m/Mm(r.f):r.V*r.M/1000});const x=est(rx,a).xi;let d=0;rx.R.forEach(t=>{if(t.st==='g'&&a[t.f]==null)d+=x*t.c*Mm(t.f)});rx.P.forEach(t=>{if(t.st==='g')d-=x*t.c*Mm(t.f)});return d}

/* ======================================================================
   MODO LÍMITE — serie de matraces con cantidad creciente de un reactivo
   cfg: {rx, V:{f,lbl,vals[],M?|kind}, F:{f,lbl,v,M?}, prod, med:{lbl,u,dec,kind:'masa'|'gas'|'k',k}, col, pc}
   ====================================================================== */
function limite(el,cfg,ctx){
  const rx=parseRx(cfg.rx),V=cfg.V,F=cfg.F,vals=V.vals,N=vals.length,cp=cof(rx,cfg.prod),cv=cof(rx,V.f),pseudo=F.xi!=null,cf=pseudo?1:cof(rx,F.f),Mp=Mm(cfg.prod),job=cfg.job;
  const nv=v=>nOf(V,v),nfv=v=>pseudo?F.xi:job?nOf(F,job-v):nOf(F,F.v),nf=nfv(vals[0]),xi=v=>Math.min(nv(v)/cv,nfv(v)/cf);
  const md=cfg.med,mval=(x,i)=>md.kind==='masa'?x*cp*Mp:md.kind==='gas'?x*cp*VM*1000:md.kind==='exc'?Math.max(0,nv(vals[i])-cv*x)*1000*(md.k||1):x*1000*(md.k||1);
  const meas=(i)=>mval(xi(vals[i]),i)*(1+(md.kind==='exc'?0:.012)*nz(cfg.n||3,i+1));
  const S={prep:0,done:false,med:null};
  const dv=v=>fm(v,V.M||V.kind==='air'?0:2),fixTxt=pseudo?(F.show||F.lbl):job?'Suma de volúmenes constante: '+job+' mL (cada matraz: '+V.lbl+' + '+F.lbl+')':F.lbl+': '+fm(F.v,F.M?0:2)+' '+unitOf(F)+' en cada matraz';
  const left=CSS+`<div style="font-size:12.5px;margin-bottom:4px"><b>Fijo:</b> ${e(fixTxt)}.<br><b>Variable:</b> ${e(V.lbl)} (${vals.map(dv).join(' · ')} ${unitOf(V)}).</div><div class="eq-pa">${B('prep','➕ Preparar el siguiente matraz')}${B('reac','▶ Reaccionar todos los matraces','#7c3aed')}${B('medir','📏 Medir cada matraz','#16a34a')}${B('nuevo','↺ Repetir la serie','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><svg id="e_svg" viewBox="0 0 440 210" style="width:100%;display:block;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><canvas id="e_cv" style="width:100%;height:110px;display:block;margin-top:6px"></canvas><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const NB=cuaderno(el,ctx),info=t=>{$(el,'#e_in').innerHTML=t};
  const mx=Math.max(...vals.map((_,i)=>meas(i)),1e-9);
  const draw=()=>{let g='';const w=60,gap=(440-N*w)/(N+1);for(let i=0;i<N;i++){const x=gap+i*(w+gap);
      if(i<S.prep){g+=vaso({x,y:30,w,h:110,lv:.45,col:cfg.col||'#bae6fd',op:.5,ppt:S.med&&md.kind!=='exc'?Math.max(.03,meas(i)/mx):0,pc:cfg.pc||'#94a3b8',bub:S.done&&!S.med&&md.kind==='gas'?10:0,t:Date.now()/90%100})+`<text x="${x+w/2}" y="178" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">${dv(vals[i])} ${V.kind==='air'||V.M?'mL':'g'}</text>`+(S.med?`<text x="${x+w/2}" y="194" font-size="11" font-weight="800" text-anchor="middle" fill="#0f766e">${fm(meas(i),md.dec)} ${md.u}</text>`:'')}
      else g+=`<path d="M${x} 30 L${x+2} 140 L${x+w-2} 140 L${x+w} 30" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 4"/><text x="${x+w/2}" y="178" font-size="11" text-anchor="middle" fill="#94a3b8">Matraz ${i+1}</text>`}
    $(el,'#e_svg').innerHTML=g;
    const pts=S.med?S.med.map((m,i)=>[vals[i],m]):[];xy($(el,'#e_cv'),pts,{xl:V.lbl.split(' 0')[0]+' ('+unitOf(V)+')',yl:md.u,xmax:Math.max(...vals)*1.05,ymax:mx*1.15,yd:md.dec>1?1:md.dec,xd:V.M||V.kind==='air'?0:1,line:true})};
  const reset=()=>{S.prep=0;S.done=false;S.med=null;NB.clear();info('Prepara los matraces uno por uno: cada uno recibe una cantidad distinta del reactivo variable.');draw()};
  const A=a=>el.querySelector('[data-a="'+a+'"]');
  A('prep').onclick=()=>{if(S.prep>=N){info('Ya preparaste los '+N+' matraces. Pulsa «Reaccionar».');return}S.prep++;ctx.act('prep');info('Matraz '+S.prep+': '+dv(vals[S.prep-1])+' '+unitOf(V)+' de '+V.lbl+(job?' + '+fm(job-vals[S.prep-1],0)+' mL de '+F.lbl:pseudo?' + '+F.lbl:' + '+F.lbl)+'.');draw()};
  A('reac').onclick=()=>{if(S.prep<N){info('Primero prepara los '+N+' matraces ('+S.prep+'/'+N+').');return}S.done=true;ctx.act('reac');info('⚗️ Todos los matraces reaccionaron. Ahora mide cada uno.');draw()};
  A('medir').onclick=()=>{if(!S.done){info('Primero deja reaccionar los matraces.');return}S.med=vals.map((_,i)=>meas(i));S.med.forEach((m,i)=>NB.set('Matraz '+(i+1)+' ('+dv(vals[i])+' '+unitOf(V)+')',fm(m,md.dec),md.u));ctx.act('medir');info('📈 Observa la gráfica de «'+md.lbl+'» contra la cantidad variable. ¿Dónde cambia?');draw()};
  A('nuevo').onclick=()=>reset();
  const kA=Math.min(1,N-1),kB=Math.max(N-2,0),lef=i=>{const x=xi(vals[i]);return{v:nv(vals[i])-cv*x,f:nfv(vals[i])-cf*x}};
  const limName=i=>nv(vals[i])/cv<nfv(vals[i])/cf?0:1;
  const stoV=()=>{if(job){const a=nOf(V,1),b=nOf(F,1);return job*(b/cf)/(a/cv+b/cf)}return toUnit(V,nf*cv/cf)};
  const items=[
    {q:job?`Volumen de ${V.lbl} (de los ${job} mL totales) para el cual los reactivos están en proporción estequiométrica.`:`Cantidad EXACTA de ${V.lbl} que reacciona completamente con ${pseudo?'la levadura (su capacidad máxima)':fm(F.v,F.M?0:2)+' '+unitOf(F)+' de '+F.lbl} (proporción estequiométrica).`,u:unitOf(V),tol:.04,dec:2,ans:()=>stoV(),pasos:()=>job?'Se iguala n(V)/c(V) = n(F)/c(F) con V + V\' = '+job+' mL: V = '+fm(stoV(),2)+' mL.':`n(fijo) = ${fm(nf,4)} (mol${pseudo?' de reacción':''}) → n(variable) = ${fm(nf,4)}·${cv}/${cf} = ${fm(nf*cv/cf,4)} mol → ${fm(stoV(),2)} ${unitOf(V)}.`},
    {q:`En el matraz ${kA+1} (${dv(vals[kA])} ${unitOf(V)} de ${V.lbl}) ¿cuál es el reactivo LIMITANTE?`,sel:[V.lbl,F.lbl],ans:()=>S.med?limName(kA):NaN,pasos:()=>`Se compara n/coeficiente de cada reactivo: ${fm(nv(vals[kA])/cv,5)} (variable) y ${fm(nfv(vals[kA])/cf,5)} (fijo). El menor se agota primero.`},
    {q:`En el matraz ${kB+1} sobra reactivo. ¿Cuántos moles del reactivo en EXCESO quedan sin reaccionar${pseudo&&limName(kB)===1?' (de glucosa)':''}?`,u:'mol',tol:.04,abs:.0002,dec:4,ans:()=>{if(!S.med)return NaN;const l=lef(kB);return pseudo?l.v:Math.max(l.v,l.f)},pasos:()=>`sobra = inicial − gastado = ${fm(pseudo?lef(kB).v:Math.max(lef(kB).v,lef(kB).f),4)} mol.`},
    md.kind==='exc'?{q:`Valor teórico de «${md.lbl}» en el matraz ${N} (${dv(vals[N-1])} ${unitOf(V)}), sin error de medición.`,u:md.u,tol:.05,dec:md.dec,ans:()=>S.med?mval(xi(vals[N-1]),N-1):NaN,pasos:()=>'Exceso de I₂ = inicial − gastado; la señal es proporcional a ese exceso: '+fm(mval(xi(vals[N-1]),N-1),md.dec)+' '+md.u+'.'}:
    {q:`${job?'Valor MÁXIMO que alcanza':'Valor de la MESETA de'} «${md.lbl}» (${md.u}) según la estequiometría.`,u:md.u,tol:.05,dec:md.dec,ans:()=>S.med?mval(job?nOf(V,stoV())/cv:nf/cf,0):NaN,pasos:()=>'El reactivo limitante fija el máximo: ξ = '+fm(job?nOf(V,stoV())/cv:nf/cf,4)+' mol → '+fm(mval(job?nOf(V,stoV())/cv:nf/cf,0),md.dec)+' '+md.u+'.'}];
  calcBox(el,items,ctx);
  const rl=[job?{q:'En el método de Job el precipitado (o el color) es máximo cuando…',o:['Los reactivos están en proporción estequiométrica','Hay más cantidad del primer reactivo','Hay más cantidad del segundo reactivo','Los dos volúmenes son iguales siempre'],ok:0,why:'En ese punto no sobra ninguno de los dos reactivos.'}:{q:'Cuando el reactivo variable ya está en exceso, al agregar más de él la medida…',o:['Se mantiene constante: el otro reactivo es el limitante','Sigue aumentando sin límite','Disminuye siempre','Se vuelve cero'],ok:0,why:'La cantidad de producto la fija el reactivo limitante.'},{q:job?'En un matraz con exceso de uno de los reactivos, el producto…':'En la parte creciente de la gráfica el reactivo limitante es…',o:job?['Está limitado por el reactivo que se agota primero','Es mayor que en la proporción estequiométrica','No se forma','Es siempre igual']:['El que estamos aumentando (el variable)','El que mantenemos fijo','Siempre el más barato','Ninguno'],ok:0,why:'El reactivo que se agota primero determina la cantidad de producto.'},retoMM(cfg.prod)];
  if(!pseudo){const rr=retoRazon(rx,V.f,F.f);if(rr)rl.splice(2,0,rr)}
  const RT=retos(el,rl,ctx);reset();
  return{reset(){reset();RT.reset()},pause(){}}}

/* ======================================================================
   MODO RENDIMIENTO / PUREZA
   cfg: {rx, tipo:'rend'|'pureza', meas:'prod'|'loss', R:[{f,lbl,m|V+M,step,pur?}], prod, eta, pur, secar:'Secar'|'Calentar', col, pc, ex:[...]}
   R[0] es la muestra pesada por el estudiante (con pureza oculta si tipo=pureza).
   ====================================================================== */
function rend(el,cfg,ctx){
  const rx=parseRx(cfg.rx),R=cfg.R,pureza=cfg.tipo==='pureza',cant=cfg.tipo==='cant',loss=cfg.meas==='loss',eta=(pureza||cant)?1:(cfg.eta||.8),pur=pureza?cfg.pur:1,Mp=cfg.prod?Mm(cfg.prod):0;
  const S={v:R[0].m,ph:0,k:0,w:[],msamp:null,reg:null,tared:false};
  const nm=(r,i)=>i===0?S.v*pur/Mm(r.f):(r.m!=null?r.m/Mm(r.f):r.V*r.M/1000);
  const amt=()=>{const a={};R.forEach((r,i)=>{a[r.f]=nm(r,i)});(cfg.hid||[]).forEach(h=>{a[h.f]=h.n});return a};
  const XI=()=>est(rx,amt()),xi=()=>XI().xi,nlim=()=>amt()[XI().lim];
  const mTeo=()=>xi()*cof(rx,cfg.prod)*Mp,dTot=()=>rx.P.filter(t=>t.st==='g').reduce((s,t)=>s+xi()*t.c*Mm(t.f),0);
  const wet=[.3,.12,.04,.012,0],fr=[0,.8,.96,.995,1];
  const wt=()=>loss?S.msamp-dTot()*fr[Math.min(S.k,4)]:mTeo()*eta*(1+wet[Math.min(S.k,4)]);
  const verbo=cfg.secar||(loss?'Calentar':'Secar'),lbl0=R[0].lbl;
  const left=CSS+`<div class="eq-pa">${stepHtml(0,lbl0,'','')}</div><div style="font-size:12.5px;margin:2px 0">${R.slice(1).map(r=>'<b>'+r.lbl+':</b> '+fm(r.m!=null?r.m:r.V,r.m!=null?2:0)+(r.m!=null?' g':' mL')).join(' · ')}</div><div class="eq-pa">${B('tara','⚖️ Tarar el recipiente')}${B('pesa','⚖️ Pesar la muestra')}${B('reac','▶ '+(cfg.accion||(loss?'Calentar la muestra (1.ª vez)':'Mezclar y dejar reaccionar')),'#7c3aed')}${loss?'':B('sep','🧫 '+(cfg.sepLbl||'Filtrar y recoger el sólido'),'#0ea5e9')}${B('sec',(loss?'🔥 ':'🌬️ ')+verbo+' (10 min más)','#f59e0b')}${B('pesaP','⚖️ Pesar '+(loss?'el residuo':'el producto'))}${B('reg','📒 Registrar masa constante','#16a34a')}${B('nuevo','↺ Nuevo ensayo','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">0,00 g</div><svg id="e_svg" viewBox="0 0 420 220" style="width:100%;display:block;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px;margin-top:6px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const NB=cuaderno(el,ctx),info=t=>{$(el,'#e_in').innerHTML=t};
  const stR=()=>{const b=$(el,'#st0');if(b)b.textContent=fm(S.v,R[0].step<.1?2:1)+' g'};
  const draw=()=>{let g='';const t=Date.now()/90%100;
    g+=vaso({x:50,y:40,w:120,h:130,lv:S.ph>=1?.5:.15,col:cfg.col||'#bae6fd',op:.5,ppt:S.ph>=2&&S.ph<3&&!loss?.7:0,pc:cfg.pc||'#94a3b8',bub:S.ph===1.5?20:0,t});
    if(S.ph>=3||(loss&&S.ph>=2))g+=`<ellipse cx="290" cy="170" rx="${45+(S.k<4?8:0)}" ry="10" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><ellipse cx="290" cy="${164}" rx="${34}" ry="${7}" fill="${cfg.pc||'#94a3b8'}" opacity="${loss?.95:Math.max(.55,1-wet[Math.min(S.k,4)]*1.6)}"/><text x="290" y="200" font-size="12" font-weight="800" text-anchor="middle" fill="#334155">${loss?'Residuo':'Sólido '+(S.k?'seco':'húmedo')}</text>`;
    g+=`<rect x="20" y="188" width="170" height="14" rx="5" fill="#475569"/>`;$(el,'#e_svg').innerHTML=g};
  const reset=()=>{S.ph=0;S.k=0;S.w=[];S.msamp=null;S.reg=null;S.tared=false;S.v=R[0].m;$(el,'#e_bal').textContent=bal();stR();info('Pasos: tarar → pesar la muestra → reaccionar → '+(loss?'pesar el residuo y repetir hasta masa constante':'filtrar → secar y pesar hasta masa constante')+'.');draw()};
  el.querySelector('[data-st="0"]').onclick=()=>{if(S.ph){info('⚠️ Para cambiar la cantidad pulsa «Nuevo ensayo».');return}S.v=Math.max(R[0].min||R[0].step,Math.min(R[0].max||1e9,+(S.v-R[0].step).toFixed(3)));stR()};
  el.querySelector('[data-st="0"][data-d="1"]').onclick=()=>{if(S.ph){info('⚠️ Para cambiar la cantidad pulsa «Nuevo ensayo».');return}S.v=Math.max(R[0].min||R[0].step,Math.min(R[0].max||1e9,+(S.v+R[0].step).toFixed(3)));stR()};
  const A=a=>el.querySelector('[data-a="'+a+'"]');
  A('tara').onclick=()=>{S.tared=true;$(el,'#e_bal').textContent=bal(0);info('Balanza en cero con el recipiente encima (tara).');ctx.act('tara')};
  A('pesa').onclick=()=>{if(!S.tared){info('Primero tara el recipiente para pesar solo la muestra.');return}if(S.ph){info('La muestra ya está pesada.');return}S.msamp=q(S.v+nz(cfg.n||2,1)*.004,.01);S.ph=1;$(el,'#e_bal').textContent=bal(S.msamp);NB.set('Masa de la muestra',fm(S.msamp,2),'g');info('Muestra pesada: '+fm(S.msamp,2)+' g.');ctx.act('pesa');draw()};
  A('reac').onclick=()=>{if(S.ph!==1){info(S.ph===0?'Primero pesa la muestra.':'La reacción ya ocurrió.');return}S.ph=1.5;ctx.act('reac');info('⚗️ Reaccionando…');setTimeout(()=>{if(!document.body.contains(el))return;S.ph=loss?2:2;S.k=loss?1:0;info(loss?'Se calentó la muestra. Pésala; luego calienta otra vez y vuelve a pesar hasta que la masa deje de cambiar.':'Se formó el producto. Fíltralo y recoge el sólido.');draw()},1200);draw();const t0=setInterval(()=>{if(!document.body.contains(el)||S.ph!==1.5){clearInterval(t0);return}draw()},120)};
  if(!loss)A('sep').onclick=()=>{if(S.ph!==2){info(S.ph<2?'Espera a que termine la reacción.':'Ya filtraste.');return}S.ph=3;S.k=0;ctx.act('sep');info('Sólido recogido (todavía húmedo). Pésalo y sécalo varias veces.');draw()};
  A('sec').onclick=()=>{if(S.ph<(loss?2:3)){info(loss?'Primero calienta la muestra.':'Primero filtra el sólido.');return}if(S.k>=4){info('La masa ya es constante.');return}S.k++;ctx.act('sec');info((loss?'Calentaste':'Secaste')+' 10 minutos más ('+S.k+'.ª vez). Pesa de nuevo.');draw()};
  A('pesaP').onclick=()=>{if(S.ph<(loss?2:3)){info('Todavía no hay '+(loss?'residuo':'producto')+' para pesar.');return}const w=q(wt()+nz(cfg.n||2,10+S.k)*.004,.01);S.w.push(w);$(el,'#e_bal').textContent=bal(w);NB.set('Pesada '+S.w.length+' ('+(loss?'calentado ':'seco ')+S.k+'×)',fm(w,2),'g');const n=S.w.length;
    if(n>=2&&Math.abs(S.w[n-1]-S.w[n-2])<=.015)info('✅ Dos pesadas seguidas iguales: masa constante = '+fm(w,2)+' g. Ya puedes registrarla.');else info('Pesada '+n+': '+fm(w,2)+' g. Si cambió, repite '+(loss?'el calentamiento':'el secado')+' y vuelve a pesar.');ctx.act('pesaP')};
  A('reg').onclick=()=>{const n=S.w.length;if(n<2||Math.abs(S.w[n-1]-S.w[n-2])>.015){info('⚠️ Aún no hay masa constante: necesitas dos pesadas seguidas iguales.');return}S.reg=S.w[n-1];NB.set(loss?'Masa del residuo (constante)':'Masa del producto seco (constante)',fm(S.reg,2),'g');ctx.act('reg')};
  A('nuevo').onclick=()=>{reset();NB.clear()};
  const tick=vivo(el,()=>{if(S.ph===1.5)draw()},150);
  const Mmain=Mm(R[0].f),cmain=cof(rx,R[0].f),gasSum=()=>rx.P.filter(t=>t.st==='g').reduce((s,t)=>s+t.c*Mm(t.f),0);
  let items;
  if(cant)items=[
    {q:'Moles de '+pf(cfg.prod)+' obtenidos (masa seca / masa molar).',u:'mol',tol:.03,dec:5,ans:()=>S.reg==null?NaN:S.reg/Mp,pasos:()=>fm(S.reg,3)+' g / '+fm(Mp,2)+' g/mol = '+fm(S.reg/Mp,5)+' mol.'},
    {q:'Moles de '+pf(cfg.cant.f)+' que había en el aire exhalado (relación de coeficientes con el producto).',u:'mol',tol:.03,dec:5,ans:()=>S.reg==null?NaN:S.reg/Mp*cof(rx,cfg.cant.f)/cof(rx,cfg.prod),pasos:()=>'n(gas) = n(producto)·c(gas)/c(producto) = '+fm(S.reg/Mp*cof(rx,cfg.cant.f)/cof(rx,cfg.prod),5)+' mol.'},
    {q:'Masa de '+pf(cfg.cant.f)+' capturado.',u:'g',tol:.03,dec:3,ans:()=>S.reg==null?NaN:S.reg/Mp*cof(rx,cfg.cant.f)/cof(rx,cfg.prod)*Mm(cfg.cant.f),pasos:()=>'m = n·M = '+fm(S.reg/Mp*cof(rx,cfg.cant.f)/cof(rx,cfg.prod)*Mm(cfg.cant.f),3)+' g.'},
    {q:'Volumen que ocupaba ese gas a '+cfg.cant.T+' °C y '+cfg.cant.P+' mmHg (V = nRT/P).',u:'mL',tol:.04,dec:1,ans:()=>S.reg==null?NaN:S.reg/Mp*cof(rx,cfg.cant.f)/cof(rx,cfg.prod)*.082057*(cfg.cant.T+273.15)/(cfg.cant.P/760)*1000,pasos:()=>'V = nRT/P = '+fm(S.reg/Mp*cof(rx,cfg.cant.f)/cof(rx,cfg.prod)*.082057*(cfg.cant.T+273.15)/(cfg.cant.P/760)*1000,1)+' mL.'}];
  else if(!pureza)items=[
    {q:'Moles del reactivo limitante.',u:'mol',tol:.03,dec:4,ans:()=>S.msamp==null?NaN:nlim(),pasos:()=>'Reactivo limitante: '+XI().lim+' → n = '+fm(nlim(),4)+' mol (masa/M o V·M).'},
    {q:'Masa TEÓRICA de '+pf(cfg.prod)+' (si el rendimiento fuera 100 %).',u:'g',tol:.03,dec:2,ans:()=>S.msamp==null?NaN:mTeo(),pasos:()=>'n(producto) = n(lim)·c(prod)/c(lim) = '+fm(xi()*cof(rx,cfg.prod),4)+' mol × '+fm(Mp,2)+' g/mol = '+fm(mTeo(),2)+' g.'},
    {q:'PORCENTAJE DE RENDIMIENTO = masa real / masa teórica × 100.',u:'%',tol:.025,dec:1,ans:()=>S.reg==null?NaN:S.reg/mTeo()*100,pasos:()=>fm(S.reg,2)+' g / '+fm(mTeo(),2)+' g × 100 = '+fm(S.reg/mTeo()*100,1)+' %.'}];
  else if(loss)items=[
    {q:'Masa perdida al calentar (masa inicial − masa de residuo constante).',u:'g',abs:.02,tol:0,dec:2,ans:()=>S.reg==null?NaN:S.msamp-S.reg,pasos:()=>fm(S.msamp,2)+' − '+fm(S.reg,2)+' = '+fm(S.msamp-S.reg,2)+' g (son los gases que salieron).'},
    {q:'Masa de la sustancia PURA ('+pf(R[0].f)+') que había en la muestra.',u:'g',tol:.03,dec:3,ans:()=>S.reg==null?NaN:(S.msamp-S.reg)*cmain*Mmain/gasSum(),pasos:()=>'m(pura) = Δm × (c·M de la sustancia)/(Σ c·M de los gases) = '+fm((S.msamp-S.reg)*cmain*Mmain/gasSum(),3)+' g.'},
    {q:'PORCENTAJE DE PUREZA de la muestra.',u:'%',tol:.025,dec:1,ans:()=>S.reg==null?NaN:(S.msamp-S.reg)*cmain*Mmain/gasSum()/S.msamp*100,pasos:()=>'pureza = m(pura)/m(muestra) × 100 = '+fm((S.msamp-S.reg)*cmain*Mmain/gasSum()/S.msamp*100,1)+' %.'}];
  else items=[
    {q:'Moles de '+pf(cfg.prod)+' obtenidos (masa seca / masa molar).',u:'mol',tol:.03,dec:4,ans:()=>S.reg==null?NaN:S.reg/Mp,pasos:()=>fm(S.reg,2)+' g / '+fm(Mp,2)+' g/mol = '+fm(S.reg/Mp,4)+' mol.'},
    {q:'Masa de la sustancia PURA ('+pf(R[0].f)+') que reaccionó (supón conversión completa).',u:'g',tol:.03,dec:3,ans:()=>S.reg==null?NaN:S.reg/Mp*cmain/cof(rx,cfg.prod)*Mmain,pasos:()=>'n(pura) = n(prod)·c(sustancia)/c(prod); m = n·M = '+fm(S.reg/Mp*cmain/cof(rx,cfg.prod)*Mmain,3)+' g.'},
    {q:'PORCENTAJE DE PUREZA de la muestra.',u:'%',tol:.025,dec:1,ans:()=>S.reg==null?NaN:S.reg/Mp*cmain/cof(rx,cfg.prod)*Mmain/S.msamp*100,pasos:()=>'pureza = m(pura)/m(muestra) × 100 = '+fm(S.reg/Mp*cmain/cof(rx,cfg.prod)*Mmain/S.msamp*100,1)+' %.'}];
  (cfg.ex||[]).forEach(x=>items.push({q:x.q,u:x.u,tol:x.tol||.04,abs:x.abs,dec:x.dec==null?3:x.dec,ans:()=>S.reg==null?NaN:x.f({W:S.reg,Mp,xi:xi(),n:S.reg/Mp,cp:cof(rx,cfg.prod),m:S.msamp}),pasos:()=>x.p}));
  calcBox(el,items,ctx);
  const rl=cant?[{q:'¿Por qué el agua de cal se enturbia al burbujear el aire exhalado?',o:['El CO₂ forma CaCO₃, un sólido blanco insoluble','El agua se evapora','El oxígeno reacciona con el agua','Se forma hidrógeno'],ok:0,why:'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O.'}]:pureza?[{q:'Una muestra impura contiene…',o:['Sustancia pura + impurezas que no reaccionan (o no producen el producto medido)','Solo sustancia pura','Solo impurezas','Una mezcla de productos'],ok:0,why:'Por eso el producto obtenido es menor que si la muestra fuera 100 % pura.'}]:[{q:'¿Por qué el rendimiento real casi siempre es MENOR que el teórico?',o:['Hay pérdidas (reacción incompleta, transferencias, solubilidad) y reacciones secundarias','Porque la ley de conservación de la masa falla','Porque la balanza suma de menos','Porque el teórico se calcula mal'],ok:0,why:'El teórico es un máximo ideal; el real se mide en el laboratorio.'}];
  if(cfg.prod)rl.push(retoMM(cfg.prod));
  if(cfg.prod){const rr=retoRazon(rx,R[0].f,cfg.prod);if(rr)rl.push(rr)}
  const RT=retos(el,rl,ctx);reset();
  return{reset(){reset();NB.clear();RT.reset()},pause(){clearInterval(tick)}}}

/* ======================================================================
   MODO FÓRMULA — calentar y pesar hasta masa constante (hidratos, óxidos, sulfuros…)
   cfg: {rx, S:{f,lbl,m,step}, fin:'f'|['f',..], tipo:'hidrato'|'gana'|'pierde'|'residuo', A:{f,lbl}, B:{f,lbl,g?}, res:'fórmula', crisol}
   ====================================================================== */
function formula(el,cfg,ctx){
  const rx=parseRx(cfg.rx),Sm=cfg.S,fins=[].concat(cfg.fin),tipo=cfg.tipo;
  const S={v:Sm.m,ph:0,k:0,w:[],mi:null,reg:null,tared:false};
  const n0=()=>S.v/Mm(Sm.f),mfT=()=>fins.reduce((s,f)=>s+n0()*cof(rx,f)/cof(rx,Sm.f)*Mm(f),0);
  const fr=[0,.82,.97,.998,1],wt=()=>{const f=fr[Math.min(S.k,4)];return S.mi+(mfT()-S.v)*f};
  const left=CSS+`<div class="eq-pa">${stepHtml(0,Sm.lbl,'','')}</div><div class="eq-pa">${B('tara','⚖️ Tarar el crisol vacío')}${B('pesa','⚖️ Pesar la muestra en el crisol')}${B('cal','🔥 Calentar 5 min','#f59e0b')}${B('enf','❄️ Dejar enfriar en el desecador','#0ea5e9')}${B('pesaF','⚖️ Pesar el crisol frío','#7c3aed')}${B('reg','📒 Registrar masa constante','#16a34a')}${B('nuevo','↺ Nuevo ensayo','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">0,00 g</div><svg id="e_svg" viewBox="0 0 420 210" style="width:100%;display:block;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px;margin-top:6px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,`<div id="e_nb"></div><div id="e_calc"></div>`);
  const NB=cuaderno(el,ctx),info=t=>{$(el,'#e_in').innerHTML=t},A=a=>el.querySelector('[data-a="'+a+'"]');
  const col0=cfg.c0||'#1d4ed8',col1=cfg.c1||'#e5e7eb';
  const draw=()=>{const f=fr[Math.min(S.k,4)],hot=S.hot;let g=`<path d="M120 120 Q120 170 210 170 Q300 170 300 120 Z" fill="#e7e5e4" stroke="#78716c" stroke-width="3"/>`;
    if(S.ph>=1)g+=`<ellipse cx="210" cy="122" rx="62" ry="12" fill="${P.mix(col0,col1,f)}" stroke="#44403c"/>`;
    if(S.hot)g+=`<g opacity=".85"><path d="M170 200 q10 -26 0 -40 q22 12 8 40 z M215 200 q12 -30 0 -48 q26 14 10 48 z M255 200 q8 -22 0 -34 q18 10 6 34 z" fill="#f97316"/></g>`;
    if(S.hot&&fins.length&&rx.P.some(t=>t.st==='g'))g+=`<g fill="none" stroke="#94a3b8" stroke-width="2" opacity=".7"><path d="M190 100 q8 -14 0 -26 q-8 -12 0 -24"/><path d="M230 100 q8 -14 0 -26 q-8 -12 0 -24"/></g>`;
    $(el,'#e_svg').innerHTML=g+`<text x="210" y="198" font-size="12" font-weight="800" text-anchor="middle" fill="#334155">${S.k?'Calentado '+S.k+' × 5 min':'Sin calentar'}</text>`};
  const stR=()=>{const b=$(el,'#st0');if(b)b.textContent=fm(S.v,2)+' g'};
  const reset=()=>{S.ph=0;S.k=0;S.w=[];S.mi=S.reg=null;S.tared=false;S.v=Sm.m;S.hot=false;$(el,'#e_bal').textContent=bal();stR();info('Pasos: tarar el crisol → pesar la muestra → calentar → enfriar → pesar. Repite hasta masa constante.');draw()};
  const stp=(d)=>{if(S.ph){info('⚠️ Para cambiar la cantidad pulsa «Nuevo ensayo».');return}S.v=Math.max(Sm.min||Sm.step,Math.min(Sm.max||1e9,+(S.v+d*Sm.step).toFixed(3)));stR()};
  el.querySelector('[data-st="0"][data-d="-1"]').onclick=()=>stp(-1);el.querySelector('[data-st="0"][data-d="1"]').onclick=()=>stp(1);
  A('tara').onclick=()=>{S.tared=true;$(el,'#e_bal').textContent=bal(0);info('Crisol tarado (balanza en 0,00 g).');ctx.act('tara')};
  A('pesa').onclick=()=>{if(!S.tared){info('Primero tara el crisol vacío.');return}if(S.ph){info('La muestra ya está pesada.');return}S.mi=q(S.v+nz(cfg.n||5,1)*.004,.01);S.ph=1;$(el,'#e_bal').textContent=bal(S.mi);NB.set('Masa inicial de la muestra (mᵢ)',fm(S.mi,2),'g');info('Muestra: '+fm(S.mi,2)+' g.');ctx.act('pesa');draw()};
  A('cal').onclick=()=>{if(S.ph<1){info('Primero pesa la muestra.');return}if(S.k>=4){info('La masa ya no cambia: está constante.');return}S.k++;S.hot=true;S.ph=2;S.fr=false;ctx.act('cal');info('🔥 Calentaste 5 minutos ('+S.k+'.ª vez). Deja enfriar antes de pesar.');draw();setTimeout(()=>{S.hot=false;if(document.body.contains(el))draw()},900)};
  A('enf').onclick=()=>{if(S.ph<2){info('Primero calienta la muestra.');return}S.fr=true;ctx.act('enf');info('❄️ El crisol está frío y seco: ya puedes pesarlo (pesar caliente da lecturas falsas).')};
  A('pesaF').onclick=()=>{if(S.ph<2){info('Primero calienta la muestra.');return}if(!S.fr){info('⚠️ Deja enfriar el crisol en el desecador antes de pesar.');return}const w=q(wt()+nz(cfg.n||5,10+S.k)*.004,.01);S.w.push(w);S.fr=false;$(el,'#e_bal').textContent=bal(w);NB.set('Pesada '+S.w.length+' (calentado '+S.k+' ×)',fm(w,2),'g');const n=S.w.length;
    info(n>=2&&Math.abs(S.w[n-1]-S.w[n-2])<=.015?'✅ Dos pesadas iguales: masa constante = '+fm(w,2)+' g. Regístrala.':'Pesada '+n+': '+fm(w,2)+' g. Si cambió respecto a la anterior, calienta otra vez.');ctx.act('pesaF')};
  A('reg').onclick=()=>{const n=S.w.length;if(n<2||Math.abs(S.w[n-1]-S.w[n-2])>.015){info('⚠️ Aún no hay masa constante.');return}S.reg=S.w[n-1];NB.set('Masa final constante (m_f)',fm(S.reg,2),'g');ctx.act('reg')};
  A('nuevo').onclick=()=>{reset();NB.clear()};
  const dm=()=>S.mi-S.reg;let items=[];
  if(tipo==='hidrato')items=[
    {q:'Masa de agua perdida (mᵢ − m_f).',u:'g',abs:.02,tol:0,dec:2,ans:()=>S.reg==null?NaN:dm(),pasos:()=>fm(S.mi,2)+' − '+fm(S.reg,2)+' = '+fm(dm(),2)+' g de H₂O.'},
    {q:'Moles de agua perdidos (masa/18,015).',u:'mol',tol:.03,dec:4,ans:()=>S.reg==null?NaN:dm()/Mm('H2O'),pasos:()=>fm(dm(),2)+' g / 18,015 g/mol = '+fm(dm()/Mm('H2O'),4)+' mol.'},
    {q:'Moles de sal ANHIDRA que quedan ('+pf(cfg.A.f)+').',u:'mol',tol:.03,dec:4,ans:()=>S.reg==null?NaN:S.reg/Mm(cfg.A.f),pasos:()=>fm(S.reg,2)+' g / '+fm(Mm(cfg.A.f),2)+' g/mol = '+fm(S.reg/Mm(cfg.A.f),4)+' mol.'},
    {q:'Valor de x en '+pf(cfg.A.f)+'·xH₂O (moles de agua por mol de sal). Redondea a un entero para la fórmula.',u:'',tol:.06,dec:2,ans:()=>S.reg==null?NaN:dm()/Mm('H2O')/(S.reg/Mm(cfg.A.f)),pasos:()=>'x = n(H₂O)/n(sal) = '+fm(dm()/Mm('H2O')/(S.reg/Mm(cfg.A.f)),2)+' ≈ '+Math.round(dm()/Mm('H2O')/(S.reg/Mm(cfg.A.f)))+'.'}];
  else if(tipo==='gana')items=[
    {q:'Moles del elemento '+pf(cfg.A.f)+' en la muestra (mᵢ / masa atómica).',u:'mol',tol:.03,dec:4,ans:()=>S.reg==null?NaN:S.mi/Mm(cfg.A.f),pasos:()=>fm(S.mi,2)+' / '+fm(Mm(cfg.A.f),3)+' = '+fm(S.mi/Mm(cfg.A.f),4)+' mol.'},
    {q:'Moles de '+pf(cfg.B.f)+' que se combinaron ((m_f − mᵢ) / masa atómica).',u:'mol',tol:.04,dec:4,ans:()=>S.reg==null?NaN:(S.reg-S.mi)/Mm(cfg.B.f),pasos:()=>'('+fm(S.reg,2)+' − '+fm(S.mi,2)+') / '+fm(Mm(cfg.B.f),3)+' = '+fm((S.reg-S.mi)/Mm(cfg.B.f),4)+' mol.'},
    {q:'Razón molar '+pf(cfg.B.f)+' / '+pf(cfg.A.f)+' (átomos de '+pf(cfg.B.f)+' por átomo de '+pf(cfg.A.f)+').',u:'',tol:.05,dec:2,ans:()=>S.reg==null?NaN:((S.reg-S.mi)/Mm(cfg.B.f))/(S.mi/Mm(cfg.A.f)),pasos:()=>'Razón = '+fm(((S.reg-S.mi)/Mm(cfg.B.f))/(S.mi/Mm(cfg.A.f)),2)+'. Se redondea a la relación de enteros más sencilla.'}];
  else if(tipo==='pierde')items=[
    {q:'Moles de '+pf(cfg.A.f)+' que quedan (m_f / masa atómica).',u:'mol',tol:.03,dec:4,ans:()=>S.reg==null?NaN:S.reg/Mm(cfg.A.f),pasos:()=>fm(S.reg,2)+' / '+fm(Mm(cfg.A.f),3)+' = '+fm(S.reg/Mm(cfg.A.f),4)+' mol.'},
    {q:'Moles de '+pf(cfg.B.f)+' que se perdieron ((mᵢ − m_f) / masa atómica).',u:'mol',tol:.04,dec:4,ans:()=>S.reg==null?NaN:dm()/Mm(cfg.B.f),pasos:()=>'('+fm(S.mi,2)+' − '+fm(S.reg,2)+') / '+fm(Mm(cfg.B.f),3)+' = '+fm(dm()/Mm(cfg.B.f),4)+' mol.'},
    {q:'Razón molar '+pf(cfg.B.f)+' / '+pf(cfg.A.f)+'.',u:'',tol:.05,dec:2,ans:()=>S.reg==null?NaN:(dm()/Mm(cfg.B.f))/(S.reg/Mm(cfg.A.f)),pasos:()=>'Razón = '+fm((dm()/Mm(cfg.B.f))/(S.reg/Mm(cfg.A.f)),2)+'.'}];
  else items=[
    {q:'Moles de '+pf(Sm.f)+' que se calentaron (mᵢ / M).',u:'mol',tol:.03,dec:4,ans:()=>S.reg==null?NaN:S.mi/Mm(Sm.f),pasos:()=>fm(S.mi,2)+' / '+fm(Mm(Sm.f),2)+' = '+fm(S.mi/Mm(Sm.f),4)+' mol.'},
    {q:'Masa del residuo sólido POR CADA MOL de '+pf(Sm.f)+' (m_f / n).',u:'g/mol',tol:.04,dec:1,ans:()=>S.reg==null?NaN:S.reg/(S.mi/Mm(Sm.f)),pasos:()=>fm(S.reg,2)+' g / '+fm(S.mi/Mm(Sm.f),4)+' mol = '+fm(S.reg/(S.mi/Mm(Sm.f)),1)+' g/mol.'},
    {q:'Masa teórica del residuo si el producto sólido es '+fins.map(pf).join(' + ')+'.',u:'g',tol:.03,dec:2,ans:()=>S.reg==null?NaN:mfT(),pasos:()=>'Con la ecuación: m = n·(c productos/c reactivo)·M = '+fm(mfT(),2)+' g.'},
    {q:'Masa del gas liberado (mᵢ − m_f).',u:'g',abs:.02,tol:0,dec:2,ans:()=>S.reg==null?NaN:dm(),pasos:()=>fm(S.mi,2)+' − '+fm(S.reg,2)+' = '+fm(dm(),2)+' g.'}];
  calcBox(el,items,ctx);
  const rl=[{q:'¿Por qué hay que repetir el calentamiento hasta tener masa constante?',o:['Para asegurar que la reacción terminó por completo','Para que el crisol se oxide','Porque la balanza se calienta','Para aumentar la masa final'],ok:0,why:'Si la masa sigue cambiando, la reacción aún no terminó.'}];
  if(cfg.res)rl.push({q:'Con tus resultados, ¿cuál es la fórmula (o producto) más probable?',o:uniq([cfg.res].concat(cfg.malas||[])).concat(['ninguna de las anteriores']).slice(0,4),ok:0,why:'La razón molar entera más sencilla da la fórmula.'});
  rl.push(retoMM(cfg.A?cfg.A.f:Sm.f));
  const RT=retos(el,rl,ctx);reset();
  return{reset(){reset();NB.clear();RT.reset()},pause(){}}}

window.QESTQ={AM,parseF,Mm,parseRx,validar,cof,est,nOf,toUnit,unitOf,pf,sub,prx,nz,q,num,Pv,VM,xy,cuaderno,calcBox,retoMM,retoRazon,optsNum,uniq,B,CSS,stepHtml,bal,modos:{masa,limite,rend,formula},dmT0};
})();
