/* AULA360 — Motor de QUÍMICA ORGÁNICA de mesa (parte 2): punto de fusión/ebullición, destilación, cromatografía,
   extracción líquido-líquido y espectros IR. Modelos didácticos con datos de referencia redondeados. */
(function(){
const P=window.QPR,Q=window.QESTQ,O=window.QORG;if(!P||!Q||!O)throw new Error('Motores base no cargados');
const {e,fm,card,$,vaso,retos,base,vivo,mix,termo}=P;
const {Mm,nz,q,cuaderno,calcBox,B,CSS,stepHtml,xy,pf}=Q;
const ORG=O.modos;
const infoT=el=>t=>{$(el,'#e_in').innerHTML=t};
const XT=`<div id="e_nb"></div><div id="e_calc"></div>`;
const btnS=(a,t,c)=>`<button data-s="${a}" style="padding:7px 10px;border-radius:10px;font-weight:700;font-size:12.5px;border:2px solid #cbd5e1;background:#fff;margin:2px;color:#0f172a">${t}</button>`;
const markS=(el,cur)=>el.querySelectorAll('[data-s]').forEach(b=>{const on=b.dataset.s===cur;b.style.borderColor=on?'#0d9488':'#cbd5e1';b.style.background=on?'#ccfbf1':'#fff'});

/* ======================================================================
   TERMO — punto de fusión (mp), de ebullición (bp) y destilación etanol-agua (dest)
   ====================================================================== */
const VLE=[[0,0],[.05,.33],[.1,.44],[.2,.525],[.3,.576],[.4,.614],[.5,.654],[.6,.699],[.7,.755],[.8,.82],[.894,.894],[1,1]];
const TB=[[0,100],[.02,95.5],[.07,89],[.1,86.7],[.17,84.1],[.23,82.7],[.33,81.5],[.4,80.7],[.51,79.8],[.68,78.7],[.75,78.4],[.894,78.15],[1,78.3]];
const itp=(t,x)=>{if(x<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(x<=t[i][0])return t[i-1][1]+(t[i][1]-t[i-1][1])*(x-t[i-1][0])/(t[i][0]-t[i-1][0]);return t[t.length-1][1]};
const yEq=x=>itp(VLE,x),Tbp=x=>itp(TB,x);
const volF=x=>{const a=x*46.07/.789,b=(1-x)*18.015/.998;return a/(a+b)};
ORG.termo=function(el,cfg,ctx){
  if(cfg.tipo==='mp')return mp(el,cfg,ctx);if(cfg.tipo==='bp')return bp(el,cfg,ctx);return dest(el,cfg,ctx)};

function mp(el,cfg,ctx){
  const M=cfg.muestras,S={sel:M[0].id,T:25,lag:.3,ini:null,fin:null,log:[]};
  const mm=id=>M.find(m=>m.id===(id==='PROB'?cfg.unk:id)),nm=id=>id==='PROB'?'Muestra problema':mm(id).n;
  const left=CSS+`<div style="font-size:12.5px;font-weight:800;margin:4px 0 2px">Muestra en el capilar</div><div class="eq-pa">${M.map(m=>btnS(m.id,m.n)).join('')}${cfg.unk?btnS('PROB','❓ Muestra problema'):''}</div><div class="eq-pa">${B('rap','🔥 Calentar rápido (+10 °C)','#dc2626')}${B('len','🔥 Calentar lento (+1 °C)')}${B('esp','⏱️ Esperar 1 min (equilibrar)','#0ea5e9')}${B('ini','📍 Marcar INICIO de fusión','#16a34a')}${B('fin','📍 Marcar FIN de fusión','#16a34a')}${B('nuevo','↺ Nuevo capilar','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><svg id="e_svg" viewBox="0 0 300 230" style="width:100%;max-width:340px;display:block;margin:0 auto;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px">Calienta despacio cerca del punto de fusión: el termómetro va un poco adelantado a la muestra.</div></div>`,XT);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const st=()=>{const m=mm(S.sel),Ts=S.T-S.lag;return Math.max(0,Math.min(1,(Ts-m.ini)/(m.fin-m.ini)))};
  const draw=()=>{const f=st(),h=70,sh=h*(1-f);$(el,'#e_svg').innerHTML=`<rect x="70" y="30" width="160" height="170" rx="14" fill="#fde68a" fill-opacity=".45" stroke="#a16207" stroke-width="2"/><text x="150" y="22" font-size="11" font-weight="800" text-anchor="middle" fill="#92400e">baño de aceite</text><rect x="140" y="60" width="12" height="110" rx="3" fill="#fff" fill-opacity=".6" stroke="#475569" stroke-width="2"/>${f<1?`<rect x="143" y="${170-sh}" width="6" height="${sh}" fill="${cfg.col||'#f8fafc'}" stroke="#94a3b8"/>`:''}${f>0?`<rect x="143" y="${170-sh-(h*f)}" width="6" height="${h*f}" fill="#bae6fd" opacity=".85"/>`:''}${termo(190,50,S.T,20,Math.max(...M.map(m=>m.fin))+25)}<text x="95" y="120" font-size="12" font-weight="800" fill="#334155">${f<=0?'sólido':f>=1?'líquido':'fundiendo'}</text>`};
  const mv=d=>{S.T=Math.min(400,Math.max(20,S.T+d));S.lag=Math.abs(d)>=5?4:Math.max(.3,S.lag);ctx.act('calienta');info('Termómetro: '+fm(S.T,1)+' °C.');draw()};
  A('rap').onclick=()=>mv(10);A('len').onclick=()=>{S.lag=Math.max(.3,S.lag-.7);mv(1)};
  A('esp').onclick=()=>{S.lag=.3;info('Muestra y termómetro equilibrados.');draw()};
  const mk=k=>{const f=st();if(k==='ini'&&f<=0){info('⚠️ Aún se ve todo sólido: no marques el inicio todavía.');return}if(k==='fin'&&f<1){info('⚠️ Todavía queda sólido: espera a que desaparezca el último cristal.');return}
    S[k]=q(S.T+nz(cfg.n||3,S.log.length+1)*.1,.1);S.log.push(k);NB.set((k==='ini'?'Inicio':'Fin')+' de fusión · '+nm(S.sel),fm(S[k],1),'°C');ctx.act(k);if(S.sel==='PROB')ctx.act('prob');info('Anotado '+fm(S[k],1)+' °C.')};
  A('ini').onclick=()=>mk('ini');A('fin').onclick=()=>mk('fin');
  A('nuevo').onclick=()=>{S.T=25;S.lag=.3;S.ini=S.fin=null;NB.clear();info('Capilar nuevo, termómetro a 25 °C.');draw()};
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sel=b.dataset.s;markS(el,S.sel);A('nuevo').click()});
  const done=()=>S.ini!=null&&S.fin!=null,lit=()=>mm(S.sel).lit;
  const items=[{q:'Rango de fusión observado (fin − inicio).',u:'°C',tol:.05,abs:.3,dec:1,ans:()=>done()?S.fin-S.ini:NaN,pasos:()=>fm(S.fin,1)+' − '+fm(S.ini,1)+' = '+fm(S.fin-S.ini,1)+' °C.'},
   {q:'Punto de fusión informado = promedio del inicio y del fin.',u:'°C',tol:.01,abs:.2,dec:1,ans:()=>done()?(S.ini+S.fin)/2:NaN,pasos:()=>'('+fm(S.ini,1)+' + '+fm(S.fin,1)+')/2 = '+fm((S.ini+S.fin)/2,1)+' °C.'},
   {q:'Error porcentual frente al valor de tabla ('+(cfg.litTxt||'dato de la teoría')+'): |medido − tabla| / tabla × 100 (con la muestra que mediste).',u:'%',tol:.1,abs:.3,dec:1,ans:()=>done()&&lit()?Math.abs((S.ini+S.fin)/2-lit())/lit()*100:NaN,pasos:()=>'|'+fm((S.ini+S.fin)/2,1)+' − '+fm(lit(),1)+'| / '+fm(lit(),1)+' × 100 = '+fm(Math.abs((S.ini+S.fin)/2-lit())/lit()*100,1)+' %.'},
   {q:'Por el rango, ¿la muestra que mediste es pura o impura?',sel:['Pura (rango estrecho, ≈ 1–2 °C)','Impura (rango ancho y punto de fusión más bajo)'],ans:()=>done()?((S.fin-S.ini)<=2.5?0:1):NaN,pasos:()=>'Una sustancia pura funde en un intervalo estrecho; las impurezas bajan y ensanchan el intervalo.'}];
  if(cfg.unk)items.push({q:'Identifica la muestra problema comparando su punto de fusión con la tabla.',sel:M.map(m=>m.n),ans:()=>S.sel==='PROB'&&done()?M.findIndex(m=>m.id===cfg.unk):NaN,pasos:()=>'Su punto de fusión coincide con «'+mm(cfg.unk).n+'». (Mide la muestra problema para responder.)'});
  calcBox(el,items,ctx);
  const RT=retos(el,cfg.retos||[],ctx);markS(el,S.sel);draw();
  return{reset(){A('nuevo').click();RT.reset()},pause(){},async auto(){const ids=M.map(m=>m.id).concat(cfg.unk?['PROB']:[]);for(const id of ids){S.sel=id;A('nuevo').click();const m=mm(id);while(S.T<m.ini-12)A('rap').click();while(st()<=0)A('len').click();A('ini').click();while(st()<1)A('len').click();A('fin').click()}}}}

function bp(el,cfg,ctx){
  const L=cfg.liquidos,Pm=cfg.P||640,S={sel:L[0].id,t:0,pts:[],reg:null};
  const lj=id=>L.find(x=>x.id===(id==='PROB'?cfg.unk:id)),nm=id=>id==='PROB'?'Líquido problema':lj(id).n;
  const loc=l=>l.bp+0*1; /* se calcula abajo */
  const bpL=id=>{const b=lj(id).bp;return b-.00012*(760-Pm)*(273+b)};
  const corr=T=>T+.00012*(760-Pm)*(273+T);
  const left=CSS+`<div style="font-size:12.5px;margin:2px 0"><b>Presión atmosférica del laboratorio:</b> ${fm(Pm,0)} mmHg (ciudad de altura: el agua hierve por debajo de 100 °C).</div><div class="eq-pa">${L.map(m=>btnS(m.id,m.n)).join('')}${cfg.unk?btnS('PROB','❓ Líquido problema'):''}</div><div class="eq-pa">${B('cal','🔥 Calentar 1 minuto')}${B('reg','📍 Registrar temperatura de ebullición','#16a34a')}${B('nuevo','↺ Nuevo ensayo','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">— °C</div><canvas id="e_cv" style="width:100%;height:150px"></canvas><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px">Cuando la temperatura deja de subir (meseta) el líquido está hirviendo.</div></div>`,XT);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const draw=()=>xy($(el,'#e_cv'),S.pts,{xl:'Tiempo (min)',yl:'T (°C)',xmin:0,xmax:Math.max(15,S.t+1),ymin:20,ymax:Math.max(...L.map(l=>l.bp))+15,xd:0,yd:0});
  const Tt=t=>{const b=bpL(S.sel),r=b-(b-24)*Math.exp(-t/2.2);return t>10?b+nz(cfg.n||4,t)*.12:r};
  A('cal').onclick=()=>{S.t++;const T=q(Tt(S.t),.1);S.pts.push([S.t,T]);$(el,'#e_bal').textContent=fm(T,1)+' °C';NB.set(nm(S.sel)+' · minuto '+S.t,fm(T,1),'°C');ctx.act('cal');draw()};
  A('reg').onclick=()=>{const p=S.pts.slice(-3);if(p.length<3||Math.max(...p.map(x=>x[1]))-Math.min(...p.map(x=>x[1]))>.4){info('⚠️ Aún no hay meseta: la temperatura sigue subiendo. Calienta más.');return}S.reg=q(p.reduce((s,x)=>s+x[1],0)/3,.1);NB.set('Temperatura de ebullición registrada ('+nm(S.sel)+')',fm(S.reg,1),'°C');ctx.act('reg');if(S.sel==='PROB')ctx.act('prob');info('Registrado '+fm(S.reg,1)+' °C (promedio de la meseta).')};
  A('nuevo').onclick=()=>{S.t=0;S.pts=[];S.reg=null;NB.clear();$(el,'#e_bal').textContent='— °C';draw()};
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sel=b.dataset.s;markS(el,S.sel);A('nuevo').click()});
  const items=[{q:'Corrección a 760 mmHg: T₇₆₀ = T_obs + 0,00012·(760 − P)·(273 + T_obs).',u:'°C',tol:.01,abs:.7,dec:1,ans:()=>S.reg==null?NaN:corr(S.reg),pasos:()=>'T₇₆₀ = '+fm(S.reg,1)+' + 0,00012 × '+fm(760-Pm,0)+' × (273 + '+fm(S.reg,1)+') = '+fm(corr(S.reg),1)+' °C.'},
   {q:'Diferencia entre la T de ebullición a 760 mmHg y la que mediste aquí.',u:'°C',tol:.1,abs:.5,dec:1,ans:()=>S.reg==null?NaN:corr(S.reg)-S.reg,pasos:()=>fm(corr(S.reg),1)+' − '+fm(S.reg,1)+' = '+fm(corr(S.reg)-S.reg,1)+' °C: a menor presión se hierve a menor temperatura.'}];
  if(cfg.unk)items.push({q:'¿Cuál es el líquido problema? Compara su T₇₆₀ con la tabla de la teoría.',sel:L.map(l=>l.n),ans:()=>S.sel==='PROB'&&S.reg!=null?L.findIndex(l=>l.id===cfg.unk):NaN,pasos:()=>'Su T₇₆₀ corregida coincide con «'+lj(cfg.unk).n+'». (Mide el problema para responder.)'});
  calcBox(el,items,ctx);const RT=retos(el,cfg.retos||[],ctx);markS(el,S.sel);draw();
  return{reset(){A('nuevo').click();RT.reset()},pause(){},async auto(){const ids=L.map(l=>l.id).concat(cfg.unk?['PROB']:[]);for(const id of ids){S.sel=id;A('nuevo').click();for(let i=0;i<14;i++)A('cal').click();A('reg').click()}}}}

function dest(el,cfg,ctx){
  const v0=cfg.v0||.15,Vp=cfg.Vpot||100,N=cfg.platos||4;
  const nE0=v0*Vp*.789/46.07,nW0=(1-v0)*Vp*.998/18.015;
  const S={nE:nE0,nW:nW0,col:cfg.col||'simple',cur:{v:0,e:0,Tmin:null,Tmax:null},fr:[],calent:false,pts:[],V:0,rec:0};
  const dual=!cfg.col||cfg.col==='ambas';
  const left=CSS+`<div style="font-size:12.5px;margin:2px 0"><b>Matraz:</b> ${fm(Vp,0)} mL de mezcla etanol–agua (${fm(v0*100,0)} % v/v).</div>${dual?`<div class="eq-pa">${B('col','🧱 Cambiar columna: SIMPLE ⇄ FRACCIONADA','#7c3aed')}</div>`:''}<div class="eq-pa">${B('cal','🔥 Encender el calentamiento')}${B('dest','💧 Destilar ~10 mL')}${B('frac','🧪 Cambiar receptor (cerrar fracción)','#16a34a')}${B('alc','🌡️ Medir el grado con el alcoholímetro','#0ea5e9')}${B('nuevo','↺ Montar de nuevo','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">Columna: —</div><canvas id="e_cv" style="width:100%;height:150px"></canvas><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div><div id="d_tb"></div></div>`,XT);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const xp=()=>S.nE/(S.nE+S.nW);
  const yHead=()=>{let y=yEq(xp());if(S.col==='frac')for(let i=1;i<N;i++)y=Math.min(.894,yEq(y)>y?yEq(y):y);return Math.min(y,.894+.005)};
  const Thead=()=>Tbp(yHead());
  const lab=()=>{$(el,'#e_bal').textContent='Columna: '+(S.col==='frac'?'fraccionada ('+N+' platos)':'simple')+' · T cabeza: '+(S.calent?fm(Thead(),1)+' °C':'—')};
  const draw=()=>{xy($(el,'#e_cv'),S.pts,{xl:'Destilado acumulado (mL)',yl:'T de cabeza (°C)',xmin:0,xmax:Math.max(40,S.V+5),ymin:76,ymax:101,xd:0,yd:0})};
  const tabla=()=>{$(el,'#d_tb').innerHTML=S.fr.length?`<table style="width:100%;font-size:12px;border-collapse:collapse;margin-top:6px"><tr><th align=left>Fracción</th><th>V (mL)</th><th>T cabeza</th><th>Grado % v/v</th></tr>${S.fr.map((f,i)=>`<tr style="border-top:1px solid #e2e8f0"><td>${i+1}</td><td align=center>${fm(f.v,0)}</td><td align=center>${fm(f.Tmin,1)}–${fm(f.Tmax,1)}</td><td align=center style="font-weight:800">${f.g==null?'sin medir':fm(f.g,1)}</td></tr>`).join('')}</table>`:''};
  A('cal').onclick=()=>{S.calent=true;ctx.act('enciende');info('Calentando: espera a que el termómetro de cabeza se estabilice.');lab()};
  if(dual)A('col').onclick=()=>{if(S.V>0){info('⚠️ Para cambiar de columna monta de nuevo.');return}S.col=S.col==='frac'?'simple':'frac';ctx.act('col');lab()};
  A('dest').onclick=()=>{if(!S.calent){info('Primero enciende el calentamiento.');return}if(S.nE<=1e-4){info('Ya no queda etanol en el matraz.');return}
    const dn=.42,y=yHead(),T=Thead(),dE=Math.min(S.nE,dn*y),dW=Math.min(S.nW,dn-dE);S.nE-=dE;S.nW-=dW;const x=dE/(dE+dW),vol=(dE*46.07/.789+dW*18.015/.998);
    S.cur.v+=vol;S.cur.e+=dE*46.07/.789;S.cur.Tmin=S.cur.Tmin==null?T:Math.min(S.cur.Tmin,T);S.cur.Tmax=S.cur.Tmax==null?T:Math.max(S.cur.Tmax,T);S.V+=vol;S.rec+=dE;S.pts.push([S.V,T]);ctx.act('destila');info('Destilado ≈ '+fm(vol,1)+' mL a '+fm(T,1)+' °C.');lab();draw()};
  const close=()=>{if(S.cur.v<=0)return false;S.fr.push({v:S.cur.v,Tmin:S.cur.Tmin,Tmax:S.cur.Tmax,g:null,real:S.cur.e/S.cur.v*100,sin:true});S.cur={v:0,e:0,Tmin:null,Tmax:null};return true};
  A('frac').onclick=()=>{if(!close()){info('No hay destilado en el receptor.');return}ctx.act('cambia');info('Fracción '+S.fr.length+' cerrada.');tabla()};
  A('alc').onclick=()=>{close();const f=S.fr.find(x=>x.g==null);if(!f){info('Primero destila y cierra una fracción.');return}f.g=q(f.real+nz(cfg.n||5,S.fr.length)*.25,.1);NB.set('Grado alcohólico de la fracción '+(S.fr.indexOf(f)+1),fm(f.g,1),'% v/v');ctx.act('alc');info('Alcoholímetro: '+fm(f.g,1)+' % v/v.');tabla()};
  A('nuevo').onclick=()=>{Object.assign(S,{nE:nE0,nW:nW0,col:cfg.col&&cfg.col!=='ambas'?cfg.col:'simple',cur:{v:0,e:0,Tmin:null,Tmax:null},fr:[],calent:false,pts:[],V:0,rec:0});NB.clear();info('Montaje listo: matraz con '+fm(Vp,0)+' mL de mezcla.');lab();draw();tabla()};
  const f1=()=>S.fr.find(f=>f.g!=null);
  const items=[{q:'Grado alcohólico de la primera fracción medida (lee el cuaderno).',u:'% v/v',tol:.03,abs:.5,dec:1,ans:()=>f1()?f1().g:NaN,pasos:()=>'Dato del alcoholímetro: '+(f1()?fm(f1().g,1):'')+' % v/v.'},
   {q:'Volumen de etanol puro que había al inicio en el matraz (V × % v/v).',u:'mL',tol:.01,dec:1,ans:()=>v0*Vp,pasos:()=>fm(Vp,0)+' mL × '+fm(v0,2)+' = '+fm(v0*Vp,1)+' mL.'},
   {q:'Etanol recuperado en las fracciones que cerraste (suma de V × % v/v / 100).',u:'mL',tol:.06,abs:.4,dec:1,ans:()=>{close();const l=S.fr.filter(f=>f.g!=null);return l.length?l.reduce((s,f)=>s+f.v*f.g/100,0):NaN},pasos:()=>'Suma de volumen × grado de cada fracción medida.'},
   {q:'El destilado de la primera fracción es más rico en etanol que la mezcla del matraz porque…',sel:['el etanol es más volátil (hierve a menor temperatura)','el etanol es más denso','el agua se evapora primero','el vapor no cambia la composición'],ans:()=>S.fr.length?0:NaN,pasos:()=>'Bp etanol 78 °C < bp agua 100 °C: el vapor se enriquece en el componente más volátil.'}];
  if(dual)items.push({q:'Para obtener un destilado más concentrado conviene la columna…',sel:['fraccionada','simple','ninguna: da igual','de vidrio solo'],ans:()=>S.fr.length?0:NaN,pasos:()=>'Cada plato repite el equilibrio líquido–vapor, así que el destilado sube de grado (sin pasar de ≈ 95,6 % v/v por el azeótropo).'});
  calcBox(el,items,ctx);const RT=retos(el,cfg.retos||[],ctx);
  A('nuevo').click();
  return{reset(){A('nuevo').click();RT.reset()},pause(){},async auto(){if(dual)A('col').click();A('cal').click();for(let k=0;k<3;k++){A('dest').click();A('dest').click();A('frac').click();A('alc').click()}}}}

/* ======================================================================
   CROMATO — Rf en papel/TLC y columna con fracciones
   ====================================================================== */
ORG.cromato=function(el,cfg,ctx){if(cfg.tipo==='col')return colum(el,cfg,ctx);return plaq(el,cfg,ctx)};
function plaq(el,cfg,ctx){
  const Sx=cfg.sust,Sv=cfg.solventes,Lf=cfg.L||80,S={sv:Sv[0].id,seeded:false,run:null,t:0,rev:false,med:{}};
  const rf=(s,v)=>s.rf[v]; const nm=id=>Sx.find(s=>s.id===id).n;
  const lanes=()=>Sx.map(s=>({id:s.id,n:s.n,spots:[s]})).concat(cfg.mezcla?[{id:'PROB',n:'Muestra problema',spots:cfg.mezcla.map(id=>Sx.find(s=>s.id===id))}]:[]);
  const left=CSS+`<div style="font-size:12.5px;font-weight:800;margin:4px 0 2px">Fase móvil (eluyente)</div><div class="eq-pa">${Sv.map(v=>btnS(v.id,v.n)).join('')}</div><div class="eq-pa">${B('sie','🖊️ Sembrar las muestras con capilar')}${B('corre','🌊 Correr la placa hasta el frente')}${cfg.rev?B('rev','🔦 '+cfg.rev,'#7c3aed'):''}${B('mide','📏 Medir distancias y Rf','#16a34a')}${B('nuevo','↺ Placa nueva','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><svg id="e_svg" viewBox="0 0 300 250" style="width:100%;max-width:360px;display:block;margin:0 auto;background:#f1f5f9;border-radius:10px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px">Elige el eluyente y siembra las muestras sobre la línea de salida.</div></div>`,XT);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const dist=(s,v)=>Lf*rf(s,v)*(1+nz(cfg.n||5,s.id.length*3+v.length)*.008);
  const draw=()=>{const ln=lanes(),w=240/ln.length,x0=30,yb=215,yt=25,H=yb-yt;let g=`<rect x="20" y="${yt-8}" width="260" height="${H+22}" fill="${cfg.papel?'#fffbeb':'#e2e8f0'}" stroke="#94a3b8"/><line x1="20" y1="${yb}" x2="280" y2="${yb}" stroke="#64748b" stroke-dasharray="3 3"/><text x="24" y="${yb+12}" font-size="9" fill="#64748b">línea de salida</text>`;
    const fr=S.run!=null?Math.min(1,S.t/10):0;if(S.run!=null)g+=`<line x1="20" y1="${yb-H*fr}" x2="280" y2="${yb-H*fr}" stroke="#0ea5e9" stroke-width="1.5"/><text x="24" y="${yb-H*fr-3}" font-size="9" fill="#0369a1">frente del disolvente</text>`;
    ln.forEach((l,i)=>{const cx=x0+w*i+w/2;g+=`<text x="${cx}" y="${yt-12}" font-size="9" font-weight="700" text-anchor="middle" fill="#334155">${l.id==='PROB'?'Problema':l.n.slice(0,9)}</text>`;
      if(S.seeded)l.spots.forEach(s=>{const d=S.run!=null?(S.run.v&&rf(s,S.run.v)*fr):0,visible=S.run==null||!s.inv||S.rev,y=yb-H*d;if(visible)g+=`<ellipse cx="${cx}" cy="${y}" rx="${9}" ry="${5}" fill="${S.run!=null&&s.inv&&S.rev?(s.col2||'#7c3aed'):s.col}" opacity=".8"/>`})});
    $(el,'#e_svg').innerHTML=g};
  const tick=vivo(el,()=>{if(S.run&&S.t<10){S.t+=.5;draw();if(S.t>=10)info('El frente llegó al final: la placa terminó de correr.')}},180);
  A('sie').onclick=()=>{S.seeded=true;S.run=null;S.t=0;S.rev=false;ctx.act('siembra');info('Muestras sembradas. Elige eluyente y corre la placa.');draw()};
  A('corre').onclick=()=>{if(!S.seeded){info('Primero siembra las muestras.');return}S.run={v:S.sv};S.t=0;S.rev=false;ctx.act('corre');info('Corriendo con '+Sv.find(v=>v.id===S.sv).n+'…');draw()};
  if(cfg.rev)A('rev').onclick=()=>{if(!S.run||S.t<10){info('Espera a que la placa termine de correr.');return}S.rev=true;ctx.act('revela');info('Revelado: ya se ven todas las manchas.');draw()};
  A('mide').onclick=()=>{if(!S.run||S.t<10){info('Espera a que la placa termine de correr.');return}if(cfg.rev&&!S.rev){info('Revela primero para ver todas las manchas.');return}const v=S.run.v,ms={};
    lanes().forEach(l=>l.spots.forEach(s=>{const d=q(dist(s,v),.5);ms[s.id+'|'+l.id]=d;NB.set((l.id==='PROB'?'Problema · ':'')+s.n+' · distancia (eluyente '+v+')',fm(d,1),'mm')}));S.med[v]=ms;NB.set('Frente del disolvente',fm(Lf,1),'mm');ctx.act('mide');ctx.act('prob');info('Medido. Rf = distancia de la mancha / distancia del frente.')};
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sv=b.dataset.s;markS(el,S.sv);info('Eluyente elegido. Pulsa «Placa nueva» o «Sembrar» y vuelve a correr.')});
  A('nuevo').onclick=()=>{S.seeded=false;S.run=null;S.t=0;S.rev=false;NB.clear();draw()};
  const meas=(id,v)=>{const m=S.med[v||S.sv];return m&&m[id+'|'+id]!=null?m[id+'|'+id]/Lf:NaN};
  const k=Sx.slice(0,2),items=k.map(s=>({q:'Rf de «'+s.n+'» con el eluyente que usaste (distancia de la mancha / distancia del frente).',u:'',tol:.04,abs:.02,dec:2,ans:()=>{const v=S.run?S.run.v:S.sv;return meas(s.id,v)},pasos:()=>'Rf = d(mancha)/d(frente) = '+fm(meas(s.id,S.run?S.run.v:S.sv),2)+'. (Usa los mm del cuaderno.)'}));
  if(cfg.mezcla)items.push({q:'¿Qué sustancias contiene la muestra problema? (mira qué manchas coinciden en altura con las patrones)',sel:cfg.opMezcla.map(x=>x[0]),ans:()=>Object.keys(S.med).length?cfg.opMezcla.findIndex(x=>x[1]):NaN,pasos:()=>'Las manchas del problema tienen el mismo Rf que: '+cfg.opMezcla.find(x=>x[1])[0]+'.'});
  if(Sv.length>1)items.push({q:'¿Con qué eluyente se separan mejor las manchas? (necesitas haber corrido más de uno)',sel:Sv.map(v=>v.n),ans:()=>Object.keys(S.med).length>=2?Sv.map((v,i)=>[i,Math.min(...Sx.flatMap((a,ia)=>Sx.slice(ia+1).map(b=>Math.abs(rf(a,v.id)-rf(b,v.id)))))]).sort((a,b)=>b[1]-a[1])[0][0]:NaN,pasos:()=>'El mejor eluyente es el que deja más distancia entre los Rf de las sustancias.'});
  items.push({q:'Una sustancia MUY polar sobre sílice (fase estacionaria polar) tiene Rf…',sel:['bajo (casi no sube)','alto (llega al frente)','siempre 1,0','siempre 0,5'],ans:()=>Object.keys(S.med).length?0:NaN,pasos:()=>'La sílice retiene más a las sustancias polares; las apolares viajan con el eluyente.'});
  calcBox(el,items,ctx);const RT=retos(el,cfg.retos||[],ctx);markS(el,S.sv);draw();
  return{reset(){A('nuevo').click();RT.reset()},pause(){clearInterval(tick)},async auto(){for(const v of Sv){S.sv=v.id;A('nuevo').click();A('sie').click();A('corre').click();S.t=10;draw();if(cfg.rev)A('rev').click();A('mide').click()}}}}

function colum(el,cfg,ctx){
  const C=cfg.sust,dv=cfg.dv||5,S={ld:false,eluido:0,fr:[],grad:false};
  const Ve=s=>s.ve*(S.grad?cfg.gf||.7:1);
  const left=CSS+`<div class="eq-pa">${B('carga','⬇️ Cargar la muestra en la columna')}${B('eluye','💧 Eluir '+dv+' mL y recoger una fracción')}${cfg.grad?B('grad','↗ Aumentar la polaridad del eluyente','#7c3aed'):''}${B('nuevo','↺ Empacar columna nueva','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><svg id="e_svg" viewBox="0 0 300 230" style="width:100%;max-width:360px;display:block;margin:0 auto;background:#f1f5f9;border-radius:10px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,XT);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const conc=(s,V)=>Math.exp(-Math.pow((V-Ve(s))/(s.sg||dv*.9),2));
  const colFr=i=>{const V=(i+.5)*dv,t=C.map(s=>[s,conc(s,V)]);const tot=t.reduce((a,x)=>a+x[1],0);if(tot<.08)return null;let c='#f8fafc',acc=0;t.forEach(([s,w])=>{acc+=w;c=mix(c,s.col,w/acc*Math.min(1,tot))});return c};
  const draw=()=>{let g=`<rect x="25" y="20" width="44" height="130" rx="6" fill="#e5e7eb" stroke="#475569" stroke-width="2"/><rect x="25" y="${S.ld?60:20}" width="44" height="${S.ld?90:130}" fill="#d6d3d1" opacity=".6"/>`;
    if(S.ld)C.forEach((s,i)=>{const p=Math.min(1,S.eluido/(Ve(s)+dv*2)),y=62+p*80+i*3;g+=`<rect x="27" y="${y}" width="40" height="8" fill="${s.col}" opacity=".85"/>`});
    for(let i=0;i<8;i++){const x=95+i*24,f=S.fr[i];g+=`<rect x="${x}" y="150" width="18" height="60" rx="5" fill="${f?f.c||'#f8fafc':'#fff'}" fill-opacity="${f?.9:.4}" stroke="#475569" stroke-width="1.5"/><text x="${x+9}" y="224" font-size="10" text-anchor="middle" font-weight="800" fill="#334155">${i+1}</text>`}
    $(el,'#e_svg').innerHTML=g};
  A('carga').onclick=()=>{S.ld=true;ctx.act('carga');info('Muestra cargada en la cabeza de la columna.');draw()};
  A('eluye').onclick=()=>{if(!S.ld){info('Primero carga la muestra.');return}if(S.fr.length>=8){info('Ya llenaste los 8 tubos. Usa «Empacar columna nueva» para repetir.');return}
    const i=S.fr.length,c=colFr(i);S.fr.push({c});S.eluido+=dv;NB.set('Fracción '+(i+1)+' ('+fm(i*dv,0)+'–'+fm((i+1)*dv,0)+' mL)',c?'coloreada':'incolora','');ctx.act('eluye');info('Fracción '+(i+1)+': '+(c?'con color.':'casi incolora.'));draw()};
  if(cfg.grad)A('grad').onclick=()=>{if(S.fr.length){info('⚠️ Cambia el eluyente antes de empezar a eluir (o empaca otra columna).');return}S.grad=true;ctx.act('grad');info('Eluyente más polar: las sustancias saldrán antes.')};
  A('nuevo').onclick=()=>{S.ld=false;S.eluido=0;S.fr=[];S.grad=false;NB.clear();info('');draw()};
  const pk=s=>{let b=-1,bv=0;for(let i=0;i<8;i++){const v=conc(s,(i+.5)*dv);if(v>bv){bv=v;b=i}}return b+1};
  const items=C.map(s=>({q:'¿En qué número de fracción sale con más intensidad «'+s.n+'»? (mira los tubos y el cuaderno)',u:'n.º',tol:.01,abs:.01,dec:0,ans:()=>S.fr.length>=8?pk(s):NaN,pasos:()=>'El tubo más coloreado de ese tono es el '+pk(s)+'.'}));
  items.push({q:'¿Cuál sustancia es la menos retenida (sale primero)?',sel:C.map(s=>s.n),ans:()=>S.fr.length>=8?C.map((s,i)=>[i,Ve(s)]).sort((a,b)=>a[1]-b[1])[0][0]:NaN,pasos:()=>'La menos polar interactúa menos con la sílice y baja primero.'});
  calcBox(el,items,ctx);const RT=retos(el,cfg.retos||[],ctx);draw();
  return{reset(){A('nuevo').click();RT.reset()},pause(){},async auto(){A('carga').click();if(cfg.grad)A('grad').click();for(let i=0;i<8;i++)A('eluye').click()}}}

/* ======================================================================
   EXTRAE — extracción líquido-líquido (ext) y separación ácido-base (ab)
   ====================================================================== */
ORG.extrae=function(el,cfg,ctx){if(cfg.tipo==='ab')return ab(el,cfg,ctx);return ext(el,cfg,ctx)};
function ext(el,cfg,ctx){
  const K=cfg.K,Va=cfg.Vaq,m0=cfg.m0,vs=cfg.vols||[10,15,20,30,50],S={vi:Math.max(0,vs.indexOf(cfg.V0||vs[1])),m:m0,n:0,ex:[],V:[],ok:false,mix:false,tot:0,Vtot:0};
  const f=V=>Va/(Va+K*V);
  const left=CSS+`<div style="font-size:12.5px;margin:2px 0"><b>Fase acuosa:</b> ${fm(Va,0)} mL con ${fm(m0,2)} g de ${e(cfg.soluto)}. <b>Disolvente orgánico:</b> ${e(cfg.disolvente)}.</div><div class="eq-pa">${stepHtml(0,'Volumen de disolvente por extracción (mL)','','')}</div><div class="eq-pa">${B('add','🧴 Agregar el disolvente al embudo')}${B('agita','🫨 Agitar y dejar reposar','#7c3aed')}${B('sep','⬇️ Separar y pesar el extracto','#16a34a')}${B('nuevo','↺ Nuevo embudo','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal">—</div><svg id="e_svg" viewBox="0 0 300 220" style="width:100%;max-width:340px;display:block;margin:6px auto 0;background:linear-gradient(#f8fafc,#eef2f7);border-radius:10px"></svg><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,XT);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const V=()=>vs[S.vi],low=cfg.densOrg>1;
  const draw=()=>{const org=S.added?'#fde68a':null;let g=`<path d="M135 12 L165 12 L165 40 L215 120 L215 150 L160 190 L160 206 L140 206 L140 190 L85 150 L85 120 L135 40 Z" fill="#f8fafc" fill-opacity=".5" stroke="#475569" stroke-width="3"/>`;
    if(S.added){const top=S.mix?'#fde68a':(low?'#bae6fd':'#fde68a'),bot=S.mix?'#fde68a':(low?'#fde68a':'#bae6fd');g+=`<path d="M100 130 L200 130 L200 150 L160 186 L140 186 L100 150 Z" fill="${bot}" opacity=".75"/><path d="M92 95 L208 95 L208 130 L92 130 Z" fill="${top}" opacity=".75"/>`}
    else g+=`<path d="M92 110 L208 110 L208 150 L160 186 L140 186 L92 150 Z" fill="#bae6fd" opacity=".75"/>`;
    g+=`<text x="150" y="30" font-size="10" text-anchor="middle" font-weight="800" fill="#334155">${S.added?(S.mix?'agitando…':'dos fases'):'fase acuosa'}</text>`;$(el,'#e_svg').innerHTML=g};
  const step=d=>{if(S.added){info('⚠️ Termina esta extracción antes de cambiar el volumen.');return}S.vi=Math.max(0,Math.min(vs.length-1,S.vi+d));$(el,'#st0').textContent=fm(V(),0)+' mL'};
  el.querySelector('[data-st="0"][data-d="-1"]').onclick=()=>step(-1);el.querySelector('[data-st="0"][data-d="1"]').onclick=()=>step(1);$(el,'#st0').textContent=fm(V(),0)+' mL';
  A('add').onclick=()=>{if(S.added){info('Ya agregaste disolvente.');return}S.added=true;S.cv=V();ctx.act('add');info('Agregados '+fm(S.cv,0)+' mL de '+cfg.disolvente+'. Tapa y agita.');draw()};
  A('agita').onclick=()=>{if(!S.added){info('Primero agrega el disolvente.');return}S.mix=true;S.sh=true;draw();ctx.act('agita');setTimeout(()=>{S.mix=false;if(document.body.contains(el))draw()},500);info('Agitado (recuerda abrir la llave para dejar salir la presión). Deja reposar y separa.')};
  A('sep').onclick=()=>{if(!S.added||!S.sh){info('Primero agrega y agita.');return}const v=S.cv,fr=f(v),mex=S.m*(1-fr);const meas=q(mex+nz(cfg.n||8,S.n+1)*.004,.001);S.ex.push(meas);S.V.push(v);S.m*=fr;S.tot+=meas;S.Vtot+=v;S.n++;S.added=false;S.sh=false;$(el,'#e_bal').textContent=fm(meas,3)+' g extraídos';NB.set('Extracción '+S.n+' ('+fm(v,0)+' mL): masa en el extracto',fm(meas,3),'g');ctx.act('sep');info('Quedan en el agua '+fm(S.m,3)+' g (dato oculto: calcúlalo).');draw()};
  A('nuevo').onclick=()=>{S.m=m0;S.n=0;S.ex=[];S.V=[];S.added=false;S.sh=false;S.tot=0;S.Vtot=0;NB.clear();$(el,'#e_bal').textContent='—';draw()};
  const i1=()=>S.ex.length>=1;
  const items=[{q:'Coeficiente de reparto K = (masa en orgánico / V orgánico) ÷ (masa en agua / V agua) con tu PRIMERA extracción.',u:'',tol:.12,abs:.2,dec:2,ans:()=>i1()?(S.ex[0]/S.V[0])/((m0-S.ex[0])/Va):NaN,pasos:()=>'K = ('+fm(S.ex[0],3)+'/'+fm(S.V[0],0)+') ÷ ('+fm(m0-S.ex[0],3)+'/'+fm(Va,0)+') = '+fm((S.ex[0]/S.V[0])/((m0-S.ex[0])/Va),2)+'.'},
   {q:'% de soluto extraído en total con las extracciones que hiciste.',u:'%',tol:.03,abs:.5,dec:1,ans:()=>i1()?S.tot/m0*100:NaN,pasos:()=>'Σ masas extraídas / masa inicial × 100 = '+fm(S.tot,3)+' / '+fm(m0,2)+' × 100 = '+fm(S.tot/m0*100,1)+' %.'},
   {q:'Masa teórica que queda en el agua tras una extracción única con '+fm(cfg.cmp||30,0)+' mL: m = m₀·Vaq/(Vaq + K·V).',u:'g',tol:.02,abs:.003,dec:3,ans:()=>m0*f(cfg.cmp||30),pasos:()=>'m = '+fm(m0,2)+' × '+fm(Va,0)+'/('+fm(Va,0)+' + '+fm(K,2)+' × '+fm(cfg.cmp||30,0)+') = '+fm(m0*f(cfg.cmp||30),3)+' g.'},
   {q:'Masa que queda en el agua con 3 extracciones de '+fm((cfg.cmp||30)/3,0)+' mL cada una (misma cantidad total de disolvente).',u:'g',tol:.02,abs:.003,dec:3,ans:()=>m0*Math.pow(f((cfg.cmp||30)/3),3),pasos:()=>'m = m₀·[Vaq/(Vaq + K·V)]³ = '+fm(m0*Math.pow(f((cfg.cmp||30)/3),3),3)+' g.'},
   {q:'Con el mismo volumen total de disolvente, ¿qué es más eficiente?',sel:['varias extracciones pequeñas','una sola extracción grande','es igual','depende solo del color'],ans:()=>0,pasos:()=>'Cada extracción adicional parte de menos soluto en el agua: la suma extrae más.'}];
  calcBox(el,items,ctx);const RT=retos(el,cfg.retos||[],ctx);draw();
  return{reset(){A('nuevo').click();RT.reset()},pause(){},async auto(){const n=cfg.nAuto||3;for(let i=0;i<n;i++){A('add').click();A('agita').click();A('sep').click()}}}}

function ab(el,cfg,ctx){
  const C=cfg.comp,m0=C.map(c=>c.m),S={org:C.map(()=>true),aq:{},got:{},pw:false,evap:false};
  const R=cfg.reactivos; /* {id,n,ext:[índices de componentes que extrae]} */
  const left=CSS+`<div style="font-size:12.5px;margin:2px 0"><b>Mezcla problema</b> (${C.map(c=>e(c.n)+' '+fm(c.m,2)+' g').join(' · ')}) disuelta en ${e(cfg.disolvente||'éter etílico')}.</div><div class="eq-pa">${B('dis','🥣 Disolver la mezcla en el disolvente orgánico')}${R.map(r=>B('r_'+r.id,'🧴 Extraer con '+r.n,'#7c3aed')).join('')}${B('rec','🧂 Recuperar el sólido de la fase acuosa (neutralizar)','#16a34a')}${B('evap','♨️ Evaporar la fase orgánica','#f59e0b')}${B('nuevo','↺ Empezar de nuevo','#64748b')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="a_t"></div><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,XT);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const tb=()=>{$(el,'#a_t').innerHTML=`<table style="width:100%;font-size:12.5px;border-collapse:collapse"><tr><th align=left>Componente</th><th>En orgánica</th><th>En acuosa</th><th>Recuperado</th></tr>${C.map((c,i)=>`<tr style="border-top:1px solid #e2e8f0"><td>${c.n}</td><td align=center>${S.dis?(S.org[i]?'✔':'—'):'·'}</td><td align=center>${S.aq[i]?S.aq[i]:'—'}</td><td align=center style="font-weight:800">${S.got[i]!=null?fm(S.got[i],2)+' g':'—'}</td></tr>`).join('')}</table>`};
  A('dis').onclick=()=>{S.dis=true;ctx.act('dis');info('Mezcla disuelta: todo está en la fase orgánica.');tb()};
  R.forEach(r=>A('r_'+r.id).onclick=()=>{if(!S.dis){info('Primero disuelve la mezcla.');return}let any=false;r.ext.forEach(i=>{if(S.org[i]){S.org[i]=false;S.aq[i]=(S.aq[i]?S.aq[i]+' + ':'')+r.n;any=true}});ctx.act('ext');ctx.act('r_'+r.id);info(any?'Con '+r.n+' pasó a la fase acuosa: '+r.ext.filter(i=>S.aq[i]&&S.aq[i].includes(r.n)).map(i=>C[i].n).join(', ')+'.':'Con '+r.n+' no salió nada nuevo de la fase orgánica.');tb()});
  A('rec').onclick=()=>{if(!S.dis){info('Primero disuelve la mezcla.');return}let n=0;C.forEach((c,i)=>{if(!S.org[i]&&S.got[i]==null){S.got[i]=q(c.m*(c.rec||.92)+nz(cfg.n||9,i+4)*.01,.01);NB.set('Recuperado: '+c.n,fm(S.got[i],2),'g');n++}});if(n)ctx.act('rec');info(n?'Recuperaste '+n+' componente(s) al neutralizar la fase acuosa (precipitan o se separan).':'No hay fase acuosa con componentes por recuperar.');tb()};
  A('evap').onclick=()=>{if(!S.dis){info('Primero disuelve la mezcla.');return}C.forEach((c,i)=>{if(S.org[i]&&S.got[i]==null){S.got[i]=q(c.m*(c.rec||.95)+nz(cfg.n||9,i+8)*.01,.01);NB.set('Recuperado de la fase orgánica: '+c.n,fm(S.got[i],2),'g')}});S.evap=true;ctx.act('evap');info('Disolvente evaporado: queda el residuo neutro.');tb()};
  A('nuevo').onclick=()=>{S.org=C.map(()=>true);S.aq={};S.got={};S.dis=false;NB.clear();info('');tb()};
  const items=C.map((c,i)=>({q:'% de recuperación de «'+c.n+'» (masa recuperada / masa inicial × 100).',u:'%',tol:.03,abs:1,dec:1,ans:()=>S.got[i]!=null?S.got[i]/c.m*100:NaN,pasos:()=>fm(S.got[i],2)+' / '+fm(c.m,2)+' × 100 = '+fm(S.got[i]/c.m*100,1)+' %.'}));
  items.push({q:'¿En qué orden conviene usar los reactivos para separar sin mezclar componentes?',sel:cfg.ordenes.map(o=>o[0]),ans:()=>Object.keys(S.got).length>=C.length?cfg.ordenes.findIndex(o=>o[1]):NaN,pasos:()=>cfg.porque});
  calcBox(el,items,ctx);const RT=retos(el,cfg.retos||[],ctx);tb();
  return{reset(){A('nuevo').click();RT.reset()},pause(){},async auto(){A('dis').click();cfg.autoOrden.forEach(id=>A('r_'+id).click());A('rec').click();A('evap').click()}}}

/* ======================================================================
   ESPECTRO — lectura de espectros IR
   cfg: {espectros:[{id,n,picos:[[cm-1,anchura,fuerza,'grupo']]}], unk, grupos:[..opciones..]}
   ====================================================================== */
ORG.espectro=function(el,cfg,ctx){
  const E=cfg.espectros,S={sel:E[0].id,k:3000,notas:0,vistos:new Set()};
  const sp=id=>E.find(x=>x.id===(id==='PROB'?cfg.unk:id)),nm=id=>id==='PROB'?'Espectro problema':sp(id).n;
  const left=CSS+`<div style="font-size:12.5px;font-weight:800;margin:4px 0 2px">Espectro</div><div class="eq-pa">${E.map(m=>btnS(m.id,m.n)).join('')}${cfg.unk?btnS('PROB','❓ Espectro problema'):''}</div><div class="eq-pa">${B('m50','◀ −100 cm⁻¹','#64748b')}${B('m10','◀ −10','#94a3b8')}${B('p10','+10 ▶','#94a3b8')}${B('p50','+100 cm⁻¹ ▶','#64748b')}${B('nota','📍 Anotar el pico bajo el cursor','#16a34a')}</div>`;
  base(el,ctx,left,`<div style="${card}"><div id="e_bal" class="eq-bal"></div><canvas id="e_cv" style="width:100%;height:170px"></canvas><div id="e_in" style="font-size:13px;margin-top:6px;min-height:36px"></div></div>`,XT);
  const NB=cuaderno(el,ctx),info=infoT(el),A=a=>el.querySelector('[data-a="'+a+'"]');
  const Tr=(s,x)=>{let t=1;s.picos.forEach(([c,w,a])=>{t-=a*Math.exp(-Math.pow((x-c)/w,2))});return Math.max(.03,t)};
  const draw=()=>{const cv=$(el,'#e_cv'),W=cv.width=(cv.clientWidth||320)*2,H=cv.height=340,x=cv.getContext('2d'),s=sp(S.sel);x.clearRect(0,0,W,H);const L=50,Rr=12,T=12,Bb=48,X=v=>L+(4000-v)/3600*(W-L-Rr),Y=t=>T+(H-T-Bb)*(1-t);
    x.fillStyle='#fff';x.fillRect(L,T,W-L-Rr,H-T-Bb);x.strokeStyle='#cbd5e1';x.font='20px sans-serif';x.fillStyle='#475569';x.textAlign='center';for(let v=4000;v>=400;v-=400){x.beginPath();x.moveTo(X(v),T);x.lineTo(X(v),H-Bb);x.stroke();x.fillText(v,X(v),H-26)}x.fillText('Número de onda (cm⁻¹)',W/2,H-4);x.save();x.translate(14,H/2);x.rotate(-Math.PI/2);x.fillText('% transmitancia',0,0);x.restore();
    x.strokeStyle='#0d9488';x.lineWidth=3;x.beginPath();for(let v=4000;v>=400;v-=4){const px=X(v),py=Y(Tr(s,v));v===4000?x.moveTo(px,py):x.lineTo(px,py)}x.stroke();
    x.strokeStyle='#dc2626';x.lineWidth=2;x.setLineDash([6,5]);x.beginPath();x.moveTo(X(S.k),T);x.lineTo(X(S.k),H-Bb);x.stroke();x.setLineDash([]);
    $(el,'#e_bal').textContent=fm(S.k,0)+' cm⁻¹ · transmitancia '+fm(Tr(s,S.k)*100,0)+' %'};
  const mv=d=>{S.k=Math.max(400,Math.min(4000,S.k+d));ctx.act('espec');draw()};
  A('m50').onclick=()=>mv(-100);A('m10').onclick=()=>mv(-10);A('p10').onclick=()=>mv(10);A('p50').onclick=()=>mv(100);
  const near=s=>{let b=null,d=1e9;s.picos.forEach(p=>{const dd=Math.abs(p[0]-S.k);if(dd<d){d=dd;b=p}});return d<=Math.max(30,b[1]*.9)?b:null};
  A('nota').onclick=()=>{const s=sp(S.sel),p=near(s);if(!p){info('Aquí no hay un pico claro: mueve el cursor hasta una «V» hacia abajo.');return}S.vistos.add(S.sel+'|'+p[3]);NB.set(nm(S.sel)+' · pico en '+fm(p[0],0)+' cm⁻¹',p[3],'');ctx.act('nota');if(S.sel==='PROB')ctx.act('prob');info('Pico en ≈ '+fm(p[0],0)+' cm⁻¹: <b>'+e(p[3])+'</b>.')};
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sel=b.dataset.s;markS(el,S.sel);draw()});
  const heard=id=>[...S.vistos].filter(x=>x.startsWith(id+'|')).length;
  const items=(cfg.items||[]).map(it=>({q:it.q,u:it.u||'cm⁻¹',tol:.03,abs:it.abs||30,dec:0,ans:()=>heard(it.sp||'PROB')?it.ans:NaN,pasos:()=>it.why||''}));
  if(cfg.unk)items.push({q:'¿Qué sustancia es el espectro problema?',sel:E.map(x=>x.n),ans:()=>heard('PROB')>=2?E.findIndex(x=>x.id===cfg.unk):NaN,pasos:()=>'Sus picos (anota al menos 2) coinciden con los de «'+sp(cfg.unk).n+'».'});
  items.push({q:cfg.q2||'La banda ancha y fuerte alrededor de 3300 cm⁻¹ indica…',sel:cfg.o2||['un enlace O–H (alcohol o ácido)','un enlace C=O','un enlace C≡C','un anillo aromático'],ans:()=>S.vistos.size?(cfg.k2||0):NaN,pasos:()=>cfg.w2||'El estiramiento O–H aparece ancho por los puentes de hidrógeno.'});
  calcBox(el,items,ctx);const RT=retos(el,cfg.retos||[],ctx);markS(el,S.sel);draw();
  return{reset(){S.vistos=new Set();NB.clear();RT.reset()},pause(){},async auto(){for(const id of E.map(x=>x.id).concat(cfg.unk?['PROB']:[])){S.sel=id;for(const p of sp(id).picos){S.k=p[0];ctx.act('espec');A('nota').click()}}}}};

/* ----- despachador ----- */
const init=()=>{if(!window.QMOT)return false;window.QMOT.org=(el,cfg,ctx)=>{const f=ORG[cfg.modo]||Q.modos[cfg.modo];if(!f)throw new Error('Modo no disponible: '+cfg.modo);const h=f(el,cfg,ctx);window.QORG._h=h;return h};return true};
if(!init()){const t=setInterval(()=>{if(init())clearInterval(t)},50)}
window.QUI_ORG=1;
})();
