/* AULA360 — Mesa de laboratorio de NOMENCLATURA ORGÁNICA («nomlab»).
   Práctica con tubos de ensayo: mezclas muestras con reactivos, observas (color, precipitado, burbujas, capas), clasificas la familia,
   lees la ficha del proveedor y pones al frasco su nombre IUPAC. Los resultados de cada ensayo se CALCULAN a partir de la estructura
   (grupos funcionales) y los nombres con el motor de reglas IUPAC (quimica_nom.js). Es una simulación didáctica con datos cualitativos. */
(function(){
const N=window.QNOM,Q2=window.QNOM2,P=window.QPR;if(!N||!Q2||!P)throw new Error('Motores no cargados');
const {SUB,nameOf,semi,svg,RC,rng,ri,pick,shuf}=N;const {T,PS,gen,buildUI,btn,FS,dists,place,nm}=Q2;const {card,$,base}=P;
const cl=o=>JSON.parse(JSON.stringify(o));
/* ---------- análisis de la estructura ---------- */
const HAL=['F','Cl','Br','I'];
const nb=(S,i)=>{let c=(i>1?1:0)+(i<S.n?1:0);(S.s[i]||[]).forEach(x=>{if(SUB[x].at&&SUB[x].at.C&&!['OMe','OEt'].includes(x))c++});return c};
function nC(S){const sum=a=>a.reduce((x,c)=>x+(RC[c]||0),0);switch(S.t){case'ether':return sum(S.r);case'amine':return sum(S.r);case'ester':return S.ac.n+RC[S.r];case'anhid':return S.a+S.b;case'amidaN':return S.n+sum(S.nr||[]);case'anil':return 6+sum(S.nr||[])+Object.values(S.s).reduce((a,c)=>a+((SUB[c].at||{}).C||0),0);case'sal':return S.n}
  return N.atomsOf(S).C}
function flagsOf(S){const f={C:nC(S),db:0,tb:0,tterm:false,ar:false,alc:[],phen:false,cho:false,ket:false,acid:false,ester:false,ether:false,hal:[],am:false,aniline:false,amide:false,nitrile:false,thiol:false,salt:false,acyl:false,anh:false,nitro:false};
  const sub=(code,cls)=>{if(code==='OH'){if(S.t==='benz')f.phen=true;else f.alc.push(cls)}else if(HAL.includes(code))f.hal.push(code);else if(code==='NH2'){if(S.t==='benz')f.aniline=true;else f.am=true}else if(code==='SH')f.thiol=true;else if(code==='oxo')f.ket=true;else if(code==='NO2')f.nitro=true;else if(code==='COOH')f.acid=true;else if(code==='CHO')f.cho=true;else if(code==='CN')f.nitrile=true};
  if(S.t==='chain'){Object.keys(S.b).forEach(i=>{if(S.b[i]===2)f.db++;else if(S.b[i]===3){f.tb++;if(+i===1||+i===S.n-1)f.tterm=true}});
    Object.keys(S.s).forEach(p=>S.s[p].forEach(c=>sub(c,Math.min(3,nb(S,+p)))));[S.e1,S.e2].forEach(e=>{if(e==='CHO')f.cho=true;else if(e==='COOH')f.acid=true;else if(e==='CONH2')f.amide=true;else if(e==='CN')f.nitrile=true;else if(e==='COCl')f.acyl=true})}
  else if(S.t==='ring'){f.db=(S.d||[]).length;f.tb=(S.tt||[]).length;Object.keys(S.s||{}).forEach(p=>S.s[p].forEach(c=>sub(c,2)))}
  else if(S.t==='benz'){f.ar=true;Object.keys(S.s).forEach(p=>sub(S.s[p],0))}
  else if(S.t==='ether')f.ether=true;else if(S.t==='amine'){f.am=true;if(S.r.includes('Ph'))f.aniline=true}else if(S.t==='ester')f.ester=true;else if(S.t==='anhid')f.anh=true;else if(S.t==='amidaN')f.amide=true;
  else if(S.t==='anil'){f.ar=true;f.aniline=true;Object.keys(S.s).forEach(p=>sub(S.s[p],0))}else if(S.t==='sal'){f.salt=true;f.acid=false}
  if(S.t==='ether'&&S.r.includes('Ph'))f.ar=true;
  const polar=f.salt||f.acid||f.alc.length||f.phen||f.cho||f.ket||f.am||f.aniline||f.amide||f.ether||f.ester||f.nitrile;
  f.sol=!!(f.salt||(polar&&f.C<=(f.ester||f.ether?3:f.amide||f.acid?5:4)));
  f.dense=f.hal.some(h=>h==='Br'||h==='I')||f.hal.filter(h=>h==='Cl').length>=2||(f.nitro&&f.ar);
  return f}
const GR=['Hidrocarburo saturado','Hidrocarburo con doble enlace','Hidrocarburo con triple enlace','Hidrocarburo insaturado (doble y triple)','Hidrocarburo aromático','Haluro de alquilo','Alcohol','Fenol','Éter','Aldehído','Cetona','Ácido carboxílico','Éster','Anhídrido o haluro de acilo','Amina','Amida','Nitrilo','Tiol','Nitrocompuesto','Sal de ácido carboxílico'];
function grpOf(f){if(f.salt)return'Sal de ácido carboxílico';if(f.acid)return'Ácido carboxílico';if(f.acyl||f.anh)return'Anhídrido o haluro de acilo';if(f.ester)return'Éster';if(f.amide)return'Amida';if(f.nitrile)return'Nitrilo';if(f.cho)return'Aldehído';if(f.ket)return'Cetona';if(f.alc.length)return'Alcohol';if(f.phen)return'Fenol';if(f.am||f.aniline)return'Amina';if(f.thiol)return'Tiol';if(f.ether)return'Éter';if(f.nitro)return'Nitrocompuesto';if(f.hal.length&&!f.ar)return'Haluro de alquilo';if(f.ar)return'Hidrocarburo aromático';if(f.db&&f.tb)return'Hidrocarburo insaturado (doble y triple)';if(f.db)return'Hidrocarburo con doble enlace';if(f.tb)return'Hidrocarburo con triple enlace';return'Hidrocarburo saturado'}
/* ---------- reactivos y resultados ---------- */
const unsat=f=>f.db||f.tb;
const dis=(f,t)=>f.sol?{t:'Se mezcla por completo con el agua: queda una sola fase.'}:{t:'No se mezcla: forma dos capas ('+(f.dense?'la muestra queda ABAJO, es más densa que el agua':'la muestra queda ARRIBA, es menos densa que el agua')+').'};
const RG={
 agua:{nm:'Agua destilada',col:'#bae6fd',res:f=>dis(f)},
 br2:{nm:'Agua de bromo (naranja)',col:'#fb923c',res:f=>unsat(f)?{t:'El naranja se DECOLORA enseguida: el bromo se adiciona al enlace múltiple.',c:'#f1f5f9'}:(f.phen||f.aniline)?{t:'Se decolora y aparece un precipitado BLANCO (derivado tribromado).',c:'#f1f5f9',p:'#ffffff'}:{t:'Sigue NARANJA: no reacciona en frío.'}},
 kmno4:{nm:'KMnO₄ diluido (violeta)',col:'#7e22ce',res:f=>(unsat(f)||f.cho||f.alc.some(c=>c<3)||f.phen||f.thiol||f.aniline)?{t:'El violeta desaparece y se forma un precipitado PARDO (MnO₂): la muestra se oxidó.',c:'#fde68a',p:'#78350f'}:{t:'Sigue VIOLETA: no hay reacción.'}},
 nahco3:{nm:'Bicarbonato de sodio (NaHCO₃)',col:'#e0f2fe',res:f=>(f.acid||f.acyl)?{t:'Hay EFERVESCENCIA: burbujas de CO₂.',g:true}:dis(f)},
 naoh5:{nm:'NaOH 5 %',col:'#e0f2fe',res:f=>(f.acid||f.phen||f.salt)?{t:'La muestra se DISUELVE: forma una sal soluble.',mix:true}:dis(f)},
 hcl5:{nm:'HCl 5 %',col:'#e0f2fe',res:f=>(f.am||f.aniline)?{t:'La muestra se DISUELVE: forma una sal de amonio soluble.',mix:true}:dis(f)},
 h2so4:{nm:'H₂SO₄ concentrado (en frío)',col:'#f1f5f9',res:f=>(unsat(f)||f.alc.length||f.phen||f.ether||f.cho||f.ket||f.acid||f.ester||f.am||f.aniline||f.amide||f.nitrile||f.salt||f.nitro||f.acyl||f.anh)?{t:'Se DISUELVE (o reacciona) y el tubo se calienta y oscurece un poco.',mix:true,c:'#e7e5e4'}:{t:'NO se disuelve: dos capas, sin cambio de color.'}},
 fecl3:{nm:'Cloruro férrico FeCl₃ 1 %',col:'#fde68a',res:f=>f.phen?{t:'Aparece un color VIOLETA intenso.',c:'#7c3aed'}:{t:'Sigue amarillo pálido: sin cambio.'}},
 tollens:{nm:'Reactivo de Tollens (AgNO₃ amoniacal)',col:'#f1f5f9',heat:1,res:(f,s)=>f.cho?(s.heat?{t:'Se forma un ESPEJO DE PLATA en la pared del tubo.',mirror:true}:{t:'Sin cambio todavía: este ensayo necesita calentar en baño maría.'}):f.tterm?{t:'Precipitado BLANCO-grisáceo (acetiluro de plata): alquino terminal.',p:'#e2e8f0'}:{t:'Sin cambio: sigue transparente.'}},
 dnfh:{nm:'2,4-dinitrofenilhidrazina',col:'#fed7aa',res:f=>(f.cho||f.ket)?{t:'Precipitado AMARILLO-NARANJA (hidrazona).',p:'#f59e0b'}:{t:'Sigue naranja claro: sin precipitado.'}},
 lucas:{nm:'Reactivo de Lucas (ZnCl₂/HCl)',col:'#f1f5f9',wait:1,res:(f,s)=>{if(!f.alc.length)return{t:'Sin cambio.'};const c=Math.max.apply(null,f.alc);return c===3?{t:'Se ENTURBIA al instante: alcohol terciario.',turb:true}:c===2?(s.wait?{t:'Se enturbia después de varios minutos: alcohol secundario.',turb:true}:{t:'Transparente por ahora… (espera unos minutos).'}):(s.wait?{t:'Sigue transparente aun esperando: alcohol primario.'}:{t:'Transparente por ahora… (espera unos minutos).'})}},
 agno3:{nm:'AgNO₃ en etanol',col:'#f1f5f9',heat:1,res:(f,s)=>{if(f.ar&&f.hal.length&&!f.alc.length&&!f.nitro&&!f.aniline&&!f.phen)return{t:'Sin precipitado: el halógeno unido al anillo no reacciona.'};const h=f.hal.includes('I')?'I':f.hal.includes('Br')?'Br':f.hal.includes('Cl')?'Cl':f.hal.includes('F')?'F':null;
   return h==='I'?{t:'Precipitado AMARILLO inmediato (AgI).',p:'#fde047'}:h==='Br'?{t:'Precipitado CREMA en pocos segundos (AgBr).',p:'#fef3c7'}:h==='Cl'?(s.heat?{t:'Precipitado BLANCO al calentar (AgCl).',p:'#ffffff'}:{t:'Sin cambio en frío: prueba a calentar en baño maría.'}):h==='F'?{t:'Sin precipitado: el fluoruro de plata es soluble.'}:{t:'Sin precipitado: no hay halógeno que reaccione.'}}},
 dicr:{nm:'K₂Cr₂O₇ + H₂SO₄ (naranja)',col:'#f97316',heat:1,res:(f,s)=>(f.alc.some(c=>c<3)||f.cho)?(s.heat?{t:'El naranja cambia a VERDE (Cr³⁺): la muestra se oxidó.',c:'#22c55e'}:{t:'Sigue naranja: falta calentar en baño maría.'}):{t:'Sigue NARANJA: no se oxida.'}},
 naohc:{nm:'NaOH 10 % (con calor)',col:'#e0f2fe',heat:1,res:(f,s)=>{if(f.amide||f.nitrile)return s.heat?{t:'Se desprende NH₃: un papel tornasol rojo en la boca del tubo se pone AZUL.',g:true}:{t:'Sin cambio aparente: falta calentar.'};if(f.ester)return s.heat?{t:'La capa de la muestra DESAPARECE y se pierde el olor frutal (saponificación).',mix:true}:{t:'Sin cambio aparente: falta calentar.'};return dis(f)}}};
const DIR={llama:'🔥 Ensayo de llama',olor:'👃 Olor (abanicando)'};
function llama(f){if(f.salt)return'No arde bien: deja un residuo blanco (carbonato de sodio).';if(f.hal.length&&!f.ar&&f.hal.some(h=>h!=='F'))return'Llama con borde VERDE y humo (prueba de Beilstein: hay halógeno).';if(f.ar||f.tb)return'Llama amarilla muy HOLLINOSA (humo negro).';if(f.db)return'Llama amarilla con algo de humo.';if(f.am||f.aniline||f.nitrile||f.amide)return'Llama amarilla algo humeante.';if(f.nitro)return'Arde con humo oscuro.';if(f.thiol)return'Llama azul con olor a azufre quemado.';if(f.acid||f.anh||f.acyl)return'Arde con dificultad, llama azul pálida.';if(f.alc.length||f.ether||f.cho||f.ket||f.ester||f.phen)return'Llama azul pálida, limpia.';return'Llama azulada casi sin humo (arde limpio).'}
function olor(f){if(f.thiol)return'Olor FUERTE y desagradable (ajo / huevo podrido / gas de cocina).';if(f.am||f.aniline)return'Olor a PESCADO (amoniacal).';if(f.acid||f.acyl||f.anh)return'Olor penetrante y agrio (tipo vinagre o rancio).';if(f.ester)return'Olor FRUTAL dulce (como esencia de fruta).';if(f.cho)return'Olor penetrante, a veces como manzana verde.';if(f.ket)return'Olor dulce, como quitaesmalte.';if(f.ether)return'Olor dulce y ligero (etéreo).';if(f.phen)return'Olor medicinal, como desinfectante.';if(f.alc.length)return'Olor alcohólico.';if(f.nitrile)return'Olor a almendras amargas.';if(f.nitro)return'Olor dulzón a almendras.';if(f.salt)return'Casi sin olor.';if(f.hal.length)return'Olor dulzón y pesado.';if(f.ar)return'Olor aromático, dulzón.';return'Olor a gasolina o parafina, suave.'}
const SETS=[['agua','br2','kmno4','h2so4'],['agua','br2','kmno4','h2so4','tollens'],['agua','br2','kmno4','h2so4','tollens'],['agua','br2','kmno4','h2so4'],['agua','agno3','lucas','dicr','kmno4','fecl3'],['agua','tollens','dnfh','dicr','kmno4','h2so4'],['agua','nahco3','naoh5','naohc','h2so4','fecl3'],['agua','hcl5','naohc','kmno4','nahco3','h2so4'],['agua','nahco3','kmno4','tollens','dnfh','hcl5','br2']];
const AXR=[15,30,42,52,64,76,88,95,100];const AX=n=>AXR.findIndex(r=>n<=r);
const DEF=[['c_sub','c_sub2','e1','r_sub'],['e1','e2','c_sub','a1'],['a1','a2','e1','c_sub'],['b1','b2','e1','c_sub'],['hal1','ol','ol_s','c_sub'],['al','ona','ol','c_sub'],['aco','aco2','ol','al'],['am','amd','nit','ol'],['aminoac','acoh','ol','al']];
/* ---------- productos de reacción (para nombrar) ---------- */
function prodOf(S,r){try{const f=flagsOf(S);const O=nm(S);
  if(S.t==='chain'&&f.db===1&&!f.tb&&!f.alc.length&&!f.cho&&!f.acid&&!f.amide&&!f.nitrile&&!f.ket&&!f.am&&!f.thiol){const i=+Object.keys(S.b).find(k=>S.b[k]===2),S2=cl(S);delete S2.b[i];(S2.s[i]=S2.s[i]||[]).push('Br');(S2.s[i+1]=S2.s[i+1]||[]).push('Br');if(N.carbonFree(S2,i)<0||N.carbonFree(S2,i+1)<0)return null;return{rg:'br2',lab:'La muestra decoloró el agua de bromo. ¿Cómo se llama el producto de la adición de Br₂?',S2}}
  if(S.t==='ring'&&f.db===1&&(S.d||[]).length===1&&!f.alc.length&&!f.ket&&!f.am&&!f.thiol){const S2=cl(S),i=S.d[0];S2.d=[];(S2.s[i]=S2.s[i]||[]).push('Br');(S2.s[i%S.n+1]=S2.s[i%S.n+1]||[]).push('Br');return{rg:'br2',lab:'La muestra decoloró el agua de bromo. ¿Cómo se llama el producto de la adición de Br₂?',S2}}
  if(S.t==='chain'&&f.alc.length===1&&!unsat(f)&&!f.acid&&!f.cho&&!f.ket&&!f.hal.length){const p=+Object.keys(S.s).find(k=>S.s[k].includes('OH')),c=nb(S,p);
    if(c===2&&p>1&&p<S.n){const S2=cl(S);S2.s[p]=['oxo'];return{rg:'dicr',lab:'El dicromato pasó de naranja a verde: el alcohol se oxidó. ¿Cómo se llama el producto de esa oxidación suave?',S2}}
    if(c===1&&!S.e1&&!S.e2&&(p===1||p===S.n)){const S2=cl(S);delete S2.s[p];if(p===1)S2.e1='CHO';else S2.e2='CHO';return{rg:'dicr',lab:'El dicromato pasó de naranja a verde: el alcohol se oxidó. ¿Cómo se llama el producto de la oxidación suave de un alcohol primario?',S2}}}
  if(S.t==='chain'&&f.cho&&!f.alc.length&&!unsat(f)&&!f.hal.length&&(S.e1==='CHO'||S.e2==='CHO')&&!(S.e1==='CHO'&&S.e2==='CHO')){const S2=cl(S);if(S.e1==='CHO')S2.e1='COOH';else S2.e2='COOH';return{rg:'tollens',lab:'El reactivo de Tollens formó un espejo de plata: el aldehído se oxidó. ¿Cómo se llama el ácido que se forma?',S2}}
  if(S.t==='chain'&&f.acid&&!f.hal.length&&!unsat(f)&&!f.alc.length&&!f.ket&&!f.am&&!(S.e1&&S.e2)){return{rg:'nahco3',lab:'Con bicarbonato hubo burbujas: el ácido se neutralizó. ¿Cómo se llama la sal de sodio que se forma?',salt:O}}
  return null}catch(e){return null}}
function prodItem(r,S,pr){let c,orig=nm(S);if(pr.salt){const base=pr.salt.replace(/^ácido /,'').replace(/oico$/,'oato');c=base+' de sodio';const d=[pr.salt,base+' de calcio',base.replace(/oato$/,'ano')+'ol'];const pl=place(r,c,d);return{q:pr.lab,o:pl.o,ok:pl.ok,why:'«-oico» → «-oato» + «de sodio»: '+c+'.'}}
  c=nm(pr.S2);const d=dists(pr.S2,r,c,null,(T,w)=>nm(T,{worst:!!w}));if(d.indexOf(orig)<0&&orig!==c)d.unshift(orig);const d3=Array.from(new Set(d.filter(x=>x!==c))).slice(0,3);if(d3.length<3)return null;const pl=place(r,c,d3);return{q:pr.lab,o:pl.o,ok:pl.ok,why:'Producto: «'+c+'» (se parte de «'+orig+'»).'}}
/* ---------- dibujo de un tubo ---------- */
function tubeSvg(tb,res,smp,k){const f=smp.f,aq=res.c||RG[tb.rg].col;const mix=res.mix!=null?res.mix:(f.sol||tb.rg==='dicr'||false);const sub=tb.rg;let L;
  if(mix||['agno3','lucas','dicr','tollens','dnfh','fecl3','kmno4','br2'].includes(sub)&&f.sol)L=[{c:aq,h:64}];
  else{const org={c:'#fde68a',h:24},aqu={c:aq,h:48};L=f.dense?[org,aqu]:[aqu,org]}
  let y=140,g='';L.forEach(l=>{y-=l.h;g+=`<rect x="10" y="${y}" width="44" height="${l.h}" fill="${l.c}"/>`});
  if(res.turb)g+=`<rect x="10" y="${140-64}" width="44" height="64" fill="#fff" opacity=".6"/>`;
  if(res.p)g+=`<ellipse cx="32" cy="136" rx="17" ry="5" fill="${res.p}" stroke="#cbd5e1" stroke-width=".6"/>`;
  if(res.mirror)g+=`<path d="M12 86 V132" stroke="#e2e8f0" stroke-width="5" opacity=".95"/><path d="M52 86 V132" stroke="#cbd5e1" stroke-width="3"/>`;
  if(res.g)for(let i=0;i<6;i++)g+=`<circle cx="${18+i*6}" cy="130" r="2.4" fill="#fff" stroke="#64748b" stroke-width=".7"><animate attributeName="cy" values="130;80;130" dur="${(1.1+i*.17).toFixed(2)}s" repeatCount="indefinite"/></circle>`;
  return`<svg viewBox="0 0 64 178" width="64" height="178" style="width:64px!important;height:178px!important;max-width:64px!important;display:block;margin:0 auto"><defs><clipPath id="tc${tb.id}"><path d="M10 14 V132 a22 22 0 0 0 44 0 V14 Z"/></clipPath></defs><g clip-path="url(#tc${tb.id})">${g}</g><path d="M10 12 V132 a22 22 0 0 0 44 0 V12" fill="none" stroke="#64748b" stroke-width="3"/><rect x="6" y="8" width="52" height="5" rx="2" fill="#94a3b8"/><text x="32" y="172" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">${smp.L}·${k}</text></svg>`}
const RSH={agua:'H₂O',br2:'Br₂',kmno4:'KMnO₄',nahco3:'NaHCO₃',naoh5:'NaOH',hcl5:'HCl',h2so4:'H₂SO₄',fecl3:'FeCl₃',tollens:'Tollens',dnfh:'DNFH',lucas:'Lucas',agno3:'AgNO₃',dicr:'Cr₂O₇',naohc:'NaOH+Δ'};
/* ---------- secuencia de ejercicios finales ---------- */
function seq(box,its,ctx,onEnd){let k=0,res=[];const draw=()=>{if(k>=its.length){const g=res.filter(Boolean).length;box.innerHTML=`<div style="${card};background:#f0fdf4"><b>✅ Análisis final terminado: ${g} de ${its.length} aciertos.</b></div>`;onEnd(g);return}
  const it=its[k];const head=`<div style="${card}"><div style="font-size:12px;font-weight:800;color:#7c3aed">Análisis final · ${k+1} de ${its.length}</div><div style="font-size:14px;margin:6px 0;font-weight:700">${it.q}</div>${it.fig}`;
  const nxt=ok=>{res[k]=ok;ctx.act('ejer');if(ok)ctx.act('item_ok');const w=box.querySelector('#sq_nx_w');w.innerHTML=`<div style="font-size:13px;margin:6px 0">${it.why}</div><button id="sq_nx" style="${btn};background:#16a34a">${k+1>=its.length?'Terminar ▶':'Siguiente ▶'}</button>`;box.querySelector('#sq_nx').onclick=()=>{k++;draw()}};
  if(it.build){box.innerHTML=head+`<div id="sq_bd"></div><div id="sq_nx_w"></div></div>`;buildUI(box.querySelector('#sq_bd'),it,nxt);box._b=box.querySelector('#sq_bd');return}
  box.innerHTML=head+`<div style="margin-top:6px">${it.o.map((o,j)=>`<button data-j="${j}" style="${btn}">${o}</button>`).join(' ')}</div><div id="sq_nx_w"></div></div>`;
  box.querySelectorAll('button[data-j]').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,ok=j===it.ok;box.querySelectorAll('button[data-j]').forEach(x=>{x.disabled=true;if(+x.dataset.j===it.ok)x.style.background='#16a34a';else if(x===b)x.style.background='#dc2626'});box.querySelector('#sq_nx_w').insertAdjacentHTML('beforebegin',`<div style="margin-top:6px;font-weight:800;color:${ok?'#15803d':'#b91c1c'}">${ok?'✅ Correcto.':'❌ No es esa.'}</div>`);nxt(ok)})};
  draw();return{auto(){let g=0;while(k<its.length&&g++<40){const it=its[k];if(it.build){box._b._set(it.S);box.querySelector('#b_ck').click()}else box.querySelector('button[data-j="'+it.ok+'"]').click();box.querySelector('#sq_nx').click()}}}}
/* ---------- mesa ---------- */
const nomlab=(el,cfg,ctx)=>{const ax=AX(cfg.n),keys=SETS[ax],descs=cfg.items;let ST;
  const build=off=>{const r0=n=>rng((cfg.n*1009+n*53+off*7919+5)>>>0);const smp=[],used=new Set(),rest=[];let si=0;
    const tryAdd=(d,preset)=>{if(smp.length>=4)return false;try{const r=r0(si++);let it,S;if(d&&d[0]==='S'){it=T.S(r,d[1],d[2]);S=it.S}else{it=T.N(r,preset,(d&&d[2])||undefined);S=it.S}
      const key=it.o[it.ok];if(used.has(key)||!S||!['chain','ring','benz','ether','amine','ester','anhid','amidaN','anil','sal'].includes(S.t))return false;used.add(key);smp.push({L:'ABCD'[smp.length],S,item:it,f:flagsOf(S),g:null});return true}catch(e){return false}};
    descs.forEach(d=>{const k=d[0];if(['N','CL','MF','INS','AL','DI','F'].includes(k)&&typeof d[1]==='string'&&PS[d[1]]&&smp.length<4&&tryAdd(d,d[1]))return;if(k==='S'&&smp.length<4&&tryAdd(d,null))return;rest.push(d)});
    let g=0;while(smp.length<4&&g++<12)tryAdd(null,DEF[ax][(smp.length+g)%DEF[ax].length]);
    smp.forEach(s=>{s.g=grpOf(s.f);s.prod=null;const pr=prodOf(s.S,r0(90+smp.indexOf(s)));if(pr)try{s.prod=prodItem(r0(95+smp.indexOf(s)),s.S,pr);s.prodRg=pr.rg}catch(e){s.prod=null}});
    const restItems=Q2.genItems(rest,cfg.n,off);return{smp,restItems}};
  ST={off:0,...build(0),sel:0,tubes:[],tid:0,book:{},tests:{},cls:[],lab:[],pr:[],fin:false,seq:null};
  base(el,ctx,`<div style="font-size:13px;line-height:1.5;margin-top:4px">${cfg.intro||'Trabaja como en el laboratorio: mezcla cada muestra con reactivos en tubos de ensayo, anota lo que ves, clasifica la familia y pon el nombre IUPAC al frasco.'}</div><div id="nl_state" style="margin-top:8px;font-size:12.5px;font-weight:700"></div><div style="font-size:11.5px;color:#475569;margin-top:6px">Simulación didáctica con resultados cualitativos. En un laboratorio real se usan gafas, guantes, bata y campana.</div>`,`<div id="nl_bench"></div><div id="nl_fin"></div>`,'');
  const box=$(el,'#nl_bench'),stt=$(el,'#nl_state');
  const resOf=tb=>RG[tb.rg].res(ST.smp[tb.s].f,{heat:tb.heat,wait:tb.wait});
  const upState=()=>{const n=ST.smp.length;stt.innerHTML=`Muestras clasificadas: ${ST.cls.filter(Boolean).length}/${n} · frascos etiquetados: ${ST.lab.filter(Boolean).length}/${n}`};
  let built=false;
  const draw=()=>{const A=ST.smp;
    if(!built){built=true;
      const smpB=A.map((s,i)=>`<button data-s="${i}" style="${btn};text-align:center"></button>`).join(' ');
      const rgB=keys.map(k=>`<button data-r="${k}" style="${btn};background:#7c3aed">🧪 ${RG[k].nm}</button>`).join(' ');
      box.innerHTML=`<style>#nl_bench .ac-row{display:flex!important;flex-wrap:wrap!important;overflow:visible!important;gap:6px}#nl_bench .ac-row>button{flex:0 0 auto;max-width:100%;white-space:normal}</style><div style="${card};display:block"><b>1) Elige la muestra</b><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(105px,1fr));gap:6px;overflow:visible;margin:4px 0">${smpB}</div><b>2) Añade un reactivo (se prepara un tubo nuevo con 2 mL de la muestra)</b><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px;overflow:visible;margin:4px 0">${rgB}</div><div style="margin-top:4px"><button data-d="llama" style="${btn};background:#ea580c">${DIR.llama}</button> <button data-d="olor" style="${btn};background:#ea580c">${DIR.olor}</button></div></div>
       <div style="${card};display:block"><b>Gradilla</b><div style="margin:4px 0"><button id="nl_heat" style="${btn};background:#dc2626">♨️ Calentar en baño maría</button> <button id="nl_wait" style="${btn};background:#0284c7">⏱️ Esperar 5 min</button> <button id="nl_wash" style="${btn};background:#64748b">🧽 Lavar la gradilla</button></div><div id="nl_tubes" style="width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin-top:6px;overflow:visible"></div></div>
       <div style="${card};display:block"><b>📒 Cuaderno de observaciones</b><div id="nl_book"></div></div>
       <div id="nl_cls" style="${card};display:block"></div>`;
      box.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ST.sel=+b.dataset.s;draw()});
      box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>mix(ST.sel,b.dataset.r));
      box.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>direct(ST.sel,b.dataset.d));
      $(el,'#nl_heat').onclick=heat;$(el,'#nl_wait').onclick=wait;$(el,'#nl_wash').onclick=()=>{ST.tubes=[];draw()}}
    box.querySelectorAll('[data-s]').forEach(b=>{const i=+b.dataset.s,s=A[i];b.style.background=i===ST.sel?'#0f766e':'#475569';const h=`🧴 Muestra ${s.L}<br><small style="font-weight:600">${s.f.salt?'sólido blanco':'líquido incoloro'}${ST.lab[i]?' · 🏷️ '+s.item.o[s.item.ok]:ST.cls[i]?' · clasificada':''}</small>`;if(b.innerHTML!==h)b.innerHTML=h});
    $(el,'#nl_tubes').innerHTML=ST.tubes.slice(-8).map(tb=>{const rs=resOf(tb);return`<div style="text-align:center;font-size:11px">${tubeSvg(tb,rs,A[tb.s],RSH[tb.rg])}<div style="max-width:110px;color:#334155">${rs.t.replace(/\.$/,'').slice(0,90)}</div></div>`}).join('')||'<div style="font-size:13px;color:#64748b">La gradilla está vacía: elige una muestra y luego un reactivo.</div>';
    const book=Object.keys(ST.book).map(k=>{const [si,rg]=k.split('|');return`<tr><td style="padding:3px 6px;font-weight:800">${A[si].L}</td><td style="padding:3px 6px">${DIR[rg]||RG[rg].nm}</td><td style="padding:3px 6px">${ST.book[k]}</td></tr>`}).join('');
    $(el,'#nl_book').innerHTML=book?`<table style="font-size:12.5px;border-collapse:collapse;width:100%">${book}</table>`:'<div style="font-size:13px;color:#64748b">Aún no hay observaciones.</div>';
    drawCls();upState()};
  const note=(si,rg,txt)=>{const k=si+'|'+rg;const first=!ST.book[k];ST.book[k]=txt;(ST.tests[si]=ST.tests[si]||new Set()).add(rg);if(first){ctx.act('mezcla');ctx.obs('Muestra '+ST.smp[si].L+' + '+(DIR[rg]||RG[rg].nm)+': '+txt)}};
  const mix=(si,rg)=>{const tb={id:++ST.tid,s:si,rg,heat:false,wait:false};ST.tubes.push(tb);note(si,rg,resOf(tb).t);draw()};
  const direct=(si,d)=>{const f=ST.smp[si].f;note(si,d,d==='llama'?llama(f):olor(f));draw()};
  const upd=()=>{ST.tubes.forEach(tb=>{if(!(tb.s in ST.smp))return;note(tb.s,tb.rg,resOf(tb).t)})};
  const heat=()=>{ST.tubes.forEach(tb=>tb.heat=true);upd();draw()};const wait=()=>{ST.tubes.forEach(tb=>tb.wait=true);upd();draw()};
  const drawCls=()=>{const i=ST.sel,s=ST.smp[i],c=$(el,'#nl_cls');const nt=(ST.tests[i]||new Set()).size;
    if(!ST.cls[i]){c.innerHTML=`<b>3) ¿Qué familia es la muestra ${s.L}?</b> <span style="font-size:12px;color:#475569">(haz al menos 2 ensayos distintos con ella; ahora: ${nt})</span><div style="margin-top:6px"><select id="cl_s" style="padding:7px;border:1.5px solid #cbd5e1;border-radius:8px;max-width:100%">${GR.map(g=>`<option>${g}</option>`).join('')}</select> <button id="cl_b" style="${btn};background:#0d9488">Clasificar</button></div><div id="cl_fb" style="font-size:13px;margin-top:6px"></div>`;$(el,'#cl_b').onclick=()=>classify(i,$(el,'#cl_s').value)}
    else if(!ST.lab[i]){const it=s.item;c.innerHTML=`<b>✅ Muestra ${s.L}: ${s.g}.</b><div style="font-size:13px;margin:4px 0">📄 <b>Ficha técnica del proveedor</b> (estructura):</div>${Q2.figOf(s.S,0)||`<div style="${FS}">${it.txt}</div>`}<div style="margin:6px 0;font-weight:800">4) Etiqueta el frasco con su nombre IUPAC:</div>${it.o.map((o,j)=>`<button data-l="${j}" style="${btn}">🏷️ ${o}</button>`).join(' ')}<div id="lb_fb" style="font-size:13px;margin-top:6px"></div>`;
      c.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const j=+b.dataset.l;if(j===it.ok){ST.lab[i]=true;ctx.act('etiq_ok');ctx.obs('Frasco '+s.L+' etiquetado: '+it.o[it.ok]);draw();checkAll()}else{$(el,'#lb_fb').innerHTML='<span style="color:#b91c1c;font-weight:800">❌ Esa etiqueta no corresponde.</span> Cuenta los carbonos de la cadena, revisa la numeración y el orden alfabético.'}})}
    else{const pr=s.prod;c.innerHTML=`<b>🏷️ Frasco ${s.L} etiquetado: ${s.item.o[s.item.ok]}</b><div style="font-size:12.5px;margin-top:4px;color:#475569">${it0(s)}</div>`+(pr&&!ST.pr[i]?`<div style="margin-top:8px;font-weight:800">Bonus · ${pr.q}</div>${pr.o.map((o,j)=>`<button data-p="${j}" style="${btn};background:#0f766e">${o}</button>`).join(' ')}<div id="pr_fb" style="font-size:13px;margin-top:6px"></div>`:pr?`<div style="margin-top:6px;color:#15803d;font-weight:800">✅ Producto correcto.</div>`:'');
      c.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const j=+b.dataset.p;if(j===pr.ok){ST.pr[i]=true;ctx.act('prod_ok');drawCls()}else $(el,'#pr_fb').innerHTML='<span style="color:#b91c1c;font-weight:800">❌ No.</span> '+pr.why})}};
  const it0=s=>s.item.why;
  const classify=(i,g)=>{const s=ST.smp[i];const nt=(ST.tests[i]||new Set()).size;const fb=$(el,'#cl_fb');if(nt<2){fb.innerHTML='<span style="color:#b45309;font-weight:800">Primero haz al menos 2 ensayos distintos con la muestra '+s.L+'.</span>';return}
    if(g===s.g){ST.cls[i]=true;ctx.act('clasif_ok');ctx.obs('Muestra '+s.L+' clasificada: '+g);draw()}else fb.innerHTML='<span style="color:#b91c1c;font-weight:800">❌ Esa no es.</span> Relee el cuaderno: ¿qué ensayos dieron positivo y cuáles negativo? Piensa qué grupo funcional los explica.'};
  const checkAll=()=>{if(ST.fin||!ST.lab.every(Boolean)||ST.lab.length<ST.smp.length)return;ST.fin=true;const f=$(el,'#nl_fin');
    if(!ST.restItems.length){ctx.act('todo_ok');f.innerHTML=`<div style="${card};background:#f0fdf4"><b>🏆 ¡Todos los frascos están etiquetados!</b></div>`;return}
    f.innerHTML=`<div style="${card};background:#faf5ff"><b>Análisis final</b> — con lo que aprendiste en la mesa:</div><div id="sq"></div>`;ST.seq=seq($(el,'#sq'),ST.restItems,ctx,g=>{ctx.act('todo_ok');ctx.obs('Análisis final: '+g+'/'+ST.restItems.length)})};
  draw();upd();
  return{reset(){ST={off:0,...build(0),sel:0,tubes:[],tid:0,book:{},tests:{},cls:[],lab:[],pr:[],fin:false,seq:null};{const f=$(el,'#nl_fin');if(f)f.innerHTML=''}built=false;draw()},pause(){},
   async auto(){for(let i=0;i<ST.smp.length;i++){ST.sel=i;const ks=keys.filter(k=>RG[k]).slice(0,2);ks.forEach(k=>mix(i,k));if(i===0){heat();wait()}draw();$(el,'#cl_s').value=ST.smp[i].g;$(el,'#cl_b').click();el.querySelector('[data-l="'+ST.smp[i].item.ok+'"]').click();
     if(ST.smp[i].prod){ST.sel=i;draw();const pb=el.querySelector('[data-p="'+ST.smp[i].prod.ok+'"]');if(pb)pb.click()}}
    if(ST.seq)ST.seq.auto()}}};
window.QNOMLAB={flagsOf,grpOf,RG,SETS,GR,prodOf,llama,olor};
const init=()=>{if(!window.QMOT)return false;window.QMOT.nomlab=(el,cfg,ctx)=>{const h=nomlab(el,cfg,ctx);window.QNOM._h=h;return h};return true};
if(!init()){const t=setInterval(()=>{if(init())clearInterval(t)},50)}
window.QUI_NOMLAB=1;
})();
