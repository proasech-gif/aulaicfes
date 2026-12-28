/* AULA360 — Motor de NOMENCLATURA ORGÁNICA (parte 1): modelo de estructuras (cadena, anillo, benceno, éter, éster, amina, amida, anhídrido),
   generador de nombres IUPAC en español, fórmulas semidesarrolladas/moleculares, dibujo esquelético y generador de ejercicios con semilla.
   Todos los nombres «correctos» se CALCULAN con las reglas IUPAC (grupo principal > enlaces múltiples > sustituyentes > orden alfabético). */
(function(){
const STEM=['','met','et','prop','but','pent','hex','hept','oct','non','dec','undec','dodec'];
const MULT=['','','di','tri','tetra','penta','hexa'];
const ALQ=['','metil','etil','propil','butil','pentil','hexil'];
const A=(C,H,o)=>Object.assign({C,H},o||{});
/* sustituyentes: nm=nombre prefijo, f=fórmula, at=átomos, k=longitud del brazo (para validar cadena principal), val=valencias que usa */
const SUB={
 Me:{nm:'metil',f:'CH3',at:A(1,3),k:1},Et:{nm:'etil',f:'CH2CH3',at:A(2,5),k:2},Pr:{nm:'propil',f:'CH2CH2CH3',at:A(3,7),k:3},
 iPr:{nm:'isopropil',f:'CH(CH3)2',at:A(3,7),k:2},Bu:{nm:'butil',f:'CH2CH2CH2CH3',at:A(4,9),k:4},iBu:{nm:'isobutil',f:'CH2CH(CH3)2',at:A(4,9),k:3},
 sBu:{nm:'sec-butil',f:'CH(CH3)CH2CH3',at:A(4,9),k:3},tBu:{nm:'ter-butil',f:'C(CH3)3',at:A(4,9),k:2},
 F:{nm:'fluoro',f:'F',at:{F:1}},Cl:{nm:'cloro',f:'Cl',at:{Cl:1}},Br:{nm:'bromo',f:'Br',at:{Br:1}},I:{nm:'yodo',f:'I',at:{I:1}},
 NO2:{nm:'nitro',f:'NO2',at:{N:1,O:2}},OMe:{nm:'metoxi',f:'OCH3',at:A(1,3,{O:1})},OEt:{nm:'etoxi',f:'OCH2CH3',at:A(2,5,{O:1})},
 Ph:{nm:'fenil',f:'C6H5',at:A(6,5),k:0},Vin:{nm:'etenil',f:'CH=CH2',at:A(2,3),k:2,alt:'vinil'},All:{nm:'prop-2-enil',f:'CH2CH=CH2',at:A(3,5),k:3,alt:'alil'},
 Eti:{nm:'etinil',f:'C≡CH',at:A(2,1),k:2},Prg:{nm:'prop-2-inil',f:'CH2C≡CH',at:A(3,3),k:3,alt:'propargil'},Bn:{nm:'bencil',f:'CH2C6H5',at:A(7,7),k:0},
 cPr:{nm:'ciclopropil',f:'C3H5',at:A(3,5),k:0},cBu:{nm:'ciclobutil',f:'C4H7',at:A(4,7),k:0},cPe:{nm:'ciclopentil',f:'C5H9',at:A(5,9),k:0},cHx:{nm:'ciclohexil',f:'C6H11',at:A(6,11),k:0},
 OH:{nm:'hidroxi',f:'OH',at:{O:1,H:1}},NH2:{nm:'amino',f:'NH2',at:{N:1,H:2}},SH:{nm:'mercapto',f:'SH',at:{S:1,H:1}},oxo:{nm:'oxo',f:'=O',at:{O:1},val:2},
 CHO:{nm:'formil',f:'CHO',at:{C:1,H:1,O:1}},COOH:{nm:'carboxi',f:'COOH',at:{C:1,H:1,O:2}},CN:{nm:'ciano',f:'C≡N',at:{C:1,N:1}},SO3H:{nm:'sulfo',f:'SO3H',at:{S:1,O:3,H:1}}};
const ALKYL=['Me','Et','Pr','iPr','Bu','iBu','sBu','tBu'];
/* grupos característicos: p = prioridad (menor = más importante), suf = sufijo, term = va en un extremo de la cadena */
const GRP={COOH:{p:1,suf:'oico',term:1,fn:'ácido carboxílico'},COCl:{p:2,suf:'oílo',term:1,fn:'haluro de acilo'},CONH2:{p:3,suf:'amida',term:1,fn:'amida'},CN:{p:4,suf:'nitrilo',term:1,fn:'nitrilo'},CHO:{p:5,suf:'al',term:1,fn:'aldehído'},
 oxo:{p:6,suf:'ona',fn:'cetona'},OH:{p:7,suf:'ol',fn:'alcohol'},SH:{p:8,suf:'tiol',fn:'tiol'},NH2:{p:9,suf:'amina',fn:'amina'},SO3H:{p:0.5,suf:'sulfónico',fn:'ácido sulfónico'}};
const ENDA={CHO:{C:1,H:1,O:1,f:'CHO'},COOH:{C:1,H:1,O:2,f:'COOH'},CONH2:{C:1,H:2,O:1,N:1,f:'CONH2'},CN:{C:1,N:1,f:'C≡N'},COCl:{C:1,O:1,Cl:1,f:'COCl'}};
const PREF={CHO:'oxo',COOH:'carboxi',CONH2:'carbamoil',CN:'ciano',COCl:'cloroformil'};
function rng(seed){let a=(seed*2654435761)>>>0||1;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const keyOf=nm=>nm.replace(/^(sec-|ter-)/,'');
const cmpL=(a,b)=>{for(let i=0;i<Math.max(a.length,b.length);i++){if(a[i]==null)return-1;if(b[i]==null)return 1;if(a[i]!==b[i])return a[i]-b[i]}return 0};
const srt=a=>a.slice().sort((x,y)=>x-y);

/* ---------- ensamblado del nombre ---------- */
function prefixTxt(pre,rev){const g={};pre.forEach(([nm,loc])=>{(g[nm]=g[nm]||[]).push(loc)});
  return Object.keys(g).sort((a,b)=>(rev?-1:1)*keyOf(a).localeCompare(keyOf(b),'es')).map(nm=>{const L=srt(g[nm]);return L.join(',')+'-'+(L.length>1?MULT[L.length]:'')+nm}).join('-')}
function assemble(o){ /* o:{stem,D,T,sf:{type,L,cnt},pre,ring,n,noLoc} */
  const dc=o.D.length,tc=o.T.length,segs=[];if(dc)segs.push([o.D,'en']);if(tc)segs.push([o.T,'in']);
  let core,hasSf=!!o.sf;
  if(!segs.length)core=o.stem+'an';
  else{const addA=segs[0][0].length>1;const omit=(!hasSf&&((o.ring&&o.n>=3&&dc+tc===1)||(!o.ring&&o.n<=3&&dc+tc===1)));
    core=o.stem+(addA?'a':'')+(omit?'':segs.map(([L,t])=>'-'+L.join(',')+'-'+(L.length>1?MULT[L.length]:'')+t).join(''));
    if(omit)core=o.stem+segs[0][1]}
  let nm;
  if(!hasSf)nm=core+'o';
  else{const s=GRP[o.sf.type],c=o.sf.L.length,vow=/^[aeiouáéíóú]/.test(s.suf);
    if(s.term){const sfx=s.suf==='oico'?'oico':s.suf;nm=(c>1?core+'o'+MULT[c]+sfx:(vow?core+sfx:core+'o'+sfx))}
    else if(o.sf.omitLoc)nm=vow&&c===1?core+s.suf:core+'o'+(c>1?MULT[c]:'')+s.suf;
    else if(c===1)nm=vow?core+'-'+o.sf.L[0]+'-'+s.suf:core+'o-'+o.sf.L[0]+'-'+s.suf;
    else nm=core+'o-'+o.sf.L.join(',')+'-'+MULT[c]+s.suf}
  let pt=prefixTxt(o.pre);assemble.last={pt,rv:prefixTxt(o.pre,true)};
  if(!hasSf&&!o.D.length&&!o.T.length&&o.pre.length===1&&(o.ring||o.n<=2))pt=o.pre[0][0];
  if(hasSf&&o.sf.type==='COOH')return'ácido '+pt+nm;
  if(hasSf&&o.sf.type==='COCl')return'cloruro de '+pt+nm;
  return pt+nm}

/* ---------- cadena acíclica ---------- */
/* S = {n, s:{pos:[códigos]}, b:{i:orden} (enlace i–i+1), e1, e2 (grupo terminal)} */
function chainFeatures(S){const g=[],pre=[];
  const add=(pos,t,nmPref)=>{if(GRP[t])g.push({pos,t});else pre.push({pos,nm:nmPref||SUB[t].nm})};
  if(S.e1)g.push({pos:1,t:S.e1,end:1});if(S.e2)g.push({pos:S.n,t:S.e2,end:1});
  Object.keys(S.s||{}).forEach(p=>(S.s[p]||[]).forEach(c=>{if(GRP[c]&&c!=='SO3H'||c==='SO3H')g.push({pos:+p,t:c});else pre.push({pos:+p,nm:SUB[c].nm,code:c})}));
  return{g,pre}}
function nameChain(S,opt){opt=opt||{};const n=S.n,F=chainFeatures(S);
  let pg=null;F.g.forEach(x=>{if(!pg||GRP[x.t].p<GRP[pg].p)pg=x.t});
  const cand=[];for(const dir of(n>1?[1,-1]:[1])){const m=p=>dir===1?p:n+1-p,mb=i=>dir===1?i:n-i;
    const P=srt(F.g.filter(x=>x.t===pg).map(x=>m(x.pos))),
      D=[],T=[];Object.keys(S.b||{}).forEach(i=>{(S.b[i]===2?D:T).push(mb(+i))});
    const pre=F.pre.map(x=>[x.nm,m(x.pos)]).concat(F.g.filter(x=>x.t!==pg).map(x=>[(x.end?PREF[x.t]:SUB[x.t].nm),m(x.pos)]));
    const al=pre.slice().sort((a,b)=>keyOf(a[0]).localeCompare(keyOf(b[0]),'es')||a[1]-b[1]).map(x=>x[1]);
    cand.push({dir,P,D:srt(D),T:srt(T),pre,M:srt(D.concat(T)),preL:srt(pre.map(x=>x[1])),al})}
  const keys=['P','M','D','preL','al'],stages=['el grupo principal','los enlaces múltiples','los enlaces dobles','los sustituyentes (todos juntos)','el primer sustituyente en orden alfabético'];
  let best=cand[0],why='';
  if(cand.length>1){const a=cand[0],b=cand[1];let dec=-1;for(let k=0;k<keys.length;k++){const c=cmpL(a[keys[k]],b[keys[k]]);if(c!==0){dec=k;best=c<0?a:b;break}}why=dec<0?'La molécula es simétrica: cualquier extremo da lo mismo.':'Se numera por el extremo que da el menor localizador a '+stages[dec]+'.'}
  if(opt.worst&&cand.length>1)best=cand[0]===best?cand[1]:cand[0];
  const sf=pg?{type:pg,L:best.P}:null;
  if(sf){const s=GRP[pg];sf.omitLoc=!s.term&&((pg==='OH'||pg==='NH2'||pg==='SH')&&n<=2||(pg==='oxo'&&n<=3&&!best.M.length&&best.P.length===1))}
  if(sf&&GRP[pg].term)sf.L=best.P;
  const name=assemble({stem:STEM[n],D:best.D,T:best.T,sf,pre:best.pre,n});const L_=assemble.last;
  const wn=cand.length>1?(()=>{const w=cand[0]===best?cand[1]:cand[0];const sf2=pg?{type:pg,L:w.P,omitLoc:sf&&sf.omitLoc}:null;return assemble({stem:STEM[n],D:w.D,T:w.T,sf:sf2,pre:w.pre,n})})():null;
  return{name,worst:wn,alf:(L_.pt!==L_.rv&&name.includes(L_.pt))?name.replace(L_.pt,L_.rv):null,why,pg,fn:pg?GRP[pg].fn:(best.D.length&&best.T.length?'eno-ino':best.D.length?'alqueno':best.T.length?'alquino':'alcano'),dir:best.dir}}

/* ---------- anillo ---------- */
/* S = {n, s:{pos:[códigos]}, d:[i...] (enlace i–i+1 doble), t:[...]} */
function nameRing(S,opt){opt=opt||{};const n=S.n,pre0=[],g0=[];
  Object.keys(S.s||{}).forEach(p=>(S.s[p]||[]).forEach(c=>{if(c==='OH'||c==='oxo'||c==='NH2'||c==='SH')g0.push({pos:+p,t:c});else pre0.push({pos:+p,nm:SUB[c].nm})}));
  let pg=null;g0.forEach(x=>{if(!pg||GRP[x.t].p<GRP[pg].p)pg=x.t});
  const cand=[];for(let st=1;st<=n;st++)for(const dir of[1,-1]){const m=p=>(((p-st)*dir)%n+n)%n+1,
    bl=i=>{const a=m(i),b=m(i%n+1);return Math.abs(a-b)===1?Math.min(a,b):n};
    const P=srt(g0.filter(x=>x.t===pg).map(x=>m(x.pos))),D=srt((S.d||[]).map(bl)),T=srt((S.tt||[]).map(bl));
    const pre=pre0.map(x=>[x.nm,m(x.pos)]).concat(g0.filter(x=>x.t!==pg).map(x=>[SUB[x.t].nm,m(x.pos)]));
    const al=pre.slice().sort((a,b)=>keyOf(a[0]).localeCompare(keyOf(b[0]),'es')||a[1]-b[1]).map(x=>x[1]);
    cand.push({st,dir,P,D,T,pre,M:srt(D.concat(T)),preL:srt(pre.map(x=>x[1])),al})}
  const keys=['P','M','D','preL','al'];let best=cand[0];const stages=['el grupo principal','los enlaces múltiples','los enlaces dobles','los sustituyentes','el primer sustituyente en orden alfabético'];let why='',dec=-1;
  cand.forEach(c=>{if(c===best)return;for(let k=0;k<keys.length;k++){const r=cmpL(c[keys[k]],best[keys[k]]);if(r<0){best=c;break}if(r>0)break}});
  const alt=cand.filter(c=>c!==best&&keys.every(k=>cmpL(c[k],best[k])===0)).length;
  if(opt.worst){let w=cand[0];cand.forEach(c=>{for(let k=0;k<keys.length;k++){const r=cmpL(c[keys[k]],w[keys[k]]);if(r>0){w=c;break}if(r<0)break}});best=w}
  const sf=pg?{type:pg,L:best.P}:null;const nsub=best.pre.length;
  if(sf)sf.omitLoc=best.P.length===1&&nsub===0&&!best.M.length;
  const stem='ciclo'+STEM[n],nmo=assemble({stem,D:best.D,T:best.T,sf,pre:best.pre,n,ring:true});
  const mm=p=>(((p-best.st)*best.dir)%n+n)%n+1;const std={t:'ring',n,s:{},d:best.D.slice()};Object.keys(S.s||{}).forEach(p=>{std.s[mm(+p)]=S.s[p].slice()});
  return{name:nmo,std,why:'Se numera el anillo para dar el menor localizador a '+(pg?'el grupo principal, luego a ':'')+'los enlaces múltiples y a los sustituyentes; en empate, al primero alfabéticamente.',pg,fn:pg?GRP[pg].fn:(best.D.length?'cicloalqueno':best.T.length?'cicloalquino':'cicloalcano')}}

/* ---------- benceno ---------- */
const BPAR={COOH:['ácido benzoico','ácido benceno-1,2-dicarboxílico'],CN:['benzonitrilo'],CHO:['benzaldehído'],OH:['fenol','benceno-diol'],NH2:['anilina','benceno-diamina']};
const BTRIV={Me:'tolueno',iPr:'cumeno',Vin:'estireno',OMe:'anisol',OEt:'fenetol'};
function nameBenz(S,opt){opt=opt||{};const pos=Object.keys(S.s).map(Number).sort((a,b)=>a-b),n=6,code=p=>S.s[p];
  let pg=null;pos.forEach(p=>{const c=code(p);if(BPAR[c]&&(!pg||GRP[c].p<GRP[pg].p))pg=c});
  const cand=[];for(let st=1;st<=n;st++)for(const dir of[1,-1]){const m=p=>(((p-st)*dir)%n+n)%n+1;
    const P=pg?srt(pos.filter(p=>code(p)===pg).map(m)):[];const pre=pos.filter(p=>code(p)!==pg).map(p=>[SUB[code(p)]?SUB[code(p)].nm:PREF[code(p)]||code(p),m(p)]);
    const al=pre.slice().sort((a,b)=>keyOf(a[0]).localeCompare(keyOf(b[0]),'es')||a[1]-b[1]).map(x=>x[1]);
    const all=srt(pos.map(m));cand.push({P,pre,preL:srt(pre.map(x=>x[1])),al,all,st,dir})}
  const keys=pg?['P','preL','al']:['all','al'];let best=cand[0];
  cand.forEach(c=>{for(const k of keys){const r=cmpL(c[k],best[k]);if(r<0){best=c;break}if(r>0)break}});
  if(opt.worst){let w=cand[0];cand.forEach(c=>{for(const k of keys){const r=cmpL(c[k],w[k]);if(r>0){w=c;break}if(r<0)break}});best=w}
  const cnt=pg?best.P.length:0;let nm,tr='';
  if(pos.length===1&&!pg){nm=SUB[code(pos[0])].nm+'benceno';if(BTRIV[code(pos[0])])tr=BTRIV[code(pos[0])]}
  else if(pg&&cnt===1){const par=BPAR[pg][0];const pt=prefixTxt(best.pre);nm=pg==='COOH'?'ácido '+pt+'benzoico':pt+par.replace(/^ácido /,'')}
  else if(pg&&cnt>1){const base={OH:'diol',NH2:'diamina',COOH:'dicarboxílico'}[pg];const pt=prefixTxt(best.pre);nm=(pg==='COOH'?'ácido ':'')+pt+'benceno-'+best.P.join(',')+'-'+MULT[cnt]+(pg==='COOH'?'carboxílico':base.replace(/^di/,''))}
  else{const pt=prefixTxt(best.pre);nm=pt+'benceno'}
  let omp='';if(opt.omp&&!pg&&pos.length===2){const d=Math.abs(pos[0]-pos[1]),k=Math.min(d,6-d);const gg={};best.pre.forEach(x=>gg[x[0]]=(gg[x[0]]||0)+1);omp=(k===1?'o-':k===2?'m-':'p-')+Object.keys(gg).sort((a,b)=>keyOf(a).localeCompare(keyOf(b),'es')).map(x=>(gg[x]>1?MULT[gg[x]]:'')+x).join('')+'benceno'}
  const mb=p=>(((p-best.st)*best.dir)%6+6)%6+1;const std={t:'benz',s:{}};pos.forEach(p=>{std.s[mb(p)]=S.s[p]});
  return{name:omp||nm,std,triv:tr,pg,why:'Se numera el anillo para dar los menores localizadores'+(pg?' al grupo principal (posición 1) y luego a los sustituyentes':' a todos los sustituyentes')+'; si hay empate, al primero en orden alfabético.',fn:pg?GRP[pg].fn:'aromático'}}

/* ---------- compuestos especiales ---------- */
const RN={Me:'metil',Et:'etil',Pr:'propil',iPr:'isopropil',Bu:'butil',iBu:'isobutil',sBu:'sec-butil',tBu:'ter-butil',Ph:'fenil'};
const RC={Me:1,Et:2,Pr:3,iPr:3,Bu:4,iBu:4,sBu:4,tBu:4,Ph:6};
const RPAR={Me:['metano',''],Et:['etano',''],Pr:['propano','1-'],iPr:['propano','2-'],Bu:['butano','1-'],iBu:['propano','1-','2-metil'],sBu:['butano','2-'],tBu:['propano','2-','2-metil'],Ph:['benceno','']};
const RALK={Me:'metoxi',Et:'etoxi',Pr:'propoxi',iPr:'isopropoxi',Bu:'butoxi',iBu:'isobutoxi',sBu:'sec-butoxi',tBu:'ter-butoxi',Ph:'fenoxi'};
function nameEther(S){const [a,b]=S.r;let big=a,sm=b;if(RC[b]>RC[a]||(RC[b]===RC[a]&&b==='Ph'))[big,sm]=[b,a];
  let nm;
  if(big==='Ph')nm=RALK[sm]+'benceno';
  else if(big==='iBu')nm='1-'+RALK[sm]+'-2-metilpropano';
  else if(big==='tBu')nm='2-'+RALK[sm]+'-2-metilpropano';
  else if(big==='sBu')nm='2-'+RALK[sm]+'butano';
  else if(big==='iPr')nm='2-'+RALK[sm]+'propano';
  else if(big==='Pr'||big==='Bu')nm='1-'+RALK[sm]+RPAR[big][0];
  else nm=RALK[sm]+RPAR[big][0];
  const sym=a===b,cm=sym?'éter di'+RN[a].replace(/il$/,'ílico'):[RN[a],RN[b]].sort((u,v)=>keyOf(u).localeCompare(keyOf(v),'es')).join(' ')+' éter';
  return{name:nm,common:cm,fn:'éter'}}
const BR=c=>['iPr','sBu','iBu','tBu'].includes(c)?1:0;
function amineParts(S){const R=S.r.slice();R.sort((a,b)=>RC[b]-RC[a]||BR(a)-BR(b));const par=R[0],rest=R.slice(1);return{par,rest}}
const APAR={Me:'metanamina',Et:'etanamina',Pr:'propan-1-amina',iPr:'propan-2-amina',Bu:'butan-1-amina',iBu:'2-metilpropan-1-amina',sBu:'butan-2-amina',tBu:'2-metilpropan-2-amina'};
function nameAmine(S){const {par,rest}=amineParts(S);let nm;
  if(!rest.length)nm=APAR[par];else{const g={};rest.forEach(c=>{g[RN[c]]=(g[RN[c]]||0)+1});const ks=Object.keys(g).sort((a,b)=>keyOf(a).localeCompare(keyOf(b),'es'));
    nm=ks.map(k=>g[k]>1?'N,N-'+MULT[g[k]]+k:'N-'+k).join('-')+APAR[par].replace(/^2-metil/,m=>m)}
  const g2={};S.r.forEach(c=>{g2[RN[c]]=(g2[RN[c]]||0)+1});const ks2=Object.keys(g2).sort((a,b)=>keyOf(a).localeCompare(keyOf(b),'es'));
  const common=ks2.map(k=>(g2[k]>1?MULT[g2[k]]:'')+k).join('')+'amina';
  return{name:nm,common,fn:S.r.length===1?'amina primaria':S.r.length===2?'amina secundaria':'amina terciaria'}}
const NAMEAMIDE_N=(S)=>{const par=nameChain({n:S.n,s:{},b:{},e2:'CONH2'}).name,g={};(S.nr||[]).forEach(c=>{g[RN[c]]=(g[RN[c]]||0)+1});const ks=Object.keys(g).sort((a,b)=>keyOf(a).localeCompare(keyOf(b),'es'));
  return{name:ks.map(k=>g[k]>1?'N,N-'+MULT[g[k]]+k:'N-'+k).join('-')+par,fn:'amida'}};
function nameEster(S){const ac=nameChain(S.ac).name.replace(/^ácido /,'').replace(/oico$/,'oato'),R=RN[S.r];return{name:ac+' de '+R.replace(/il$/,'ilo'),fn:'éster'}}
function nameAnhid(S){const a=nameChain({n:S.a,s:{},b:{},e2:'COOH'}).name.replace(/^ácido /,''),b=nameChain({n:S.b,s:{},b:{},e2:'COOH'}).name.replace(/^ácido /,'');return{name:a===b?'anhídrido '+a:'anhídrido '+[a,b].sort().join(' '),fn:'anhídrido'}}
function nameAnil(S){const pos=Object.keys(S.s).map(Number),n=6;const g={};(S.nr||[]).forEach(c=>{g[RN[c]]=(g[RN[c]]||0)+1});const ks=Object.keys(g).sort((a,b)=>keyOf(a).localeCompare(keyOf(b),'es'));
  const sub=Object.assign({},S.s);const nn=nameBenz({s:Object.assign({1:'NH2'},sub)});const base=nn.name.replace(/anilina$/,'');
  const nt=ks.map(k=>g[k]>1?'N,N-'+MULT[g[k]]+k:'N-'+k).join('-');return{name:(nt?nt+'-':'')+base+'anilina',fn:'amina aromática'}}

function nameOf(S,opt){switch(S.t){case'chain':return nameChain(S,opt);case'ring':return nameRing(S,opt);case'benz':return nameBenz(S,opt);case'ether':return nameEther(S);case'amine':return nameAmine(S);
  case'amidaN':return NAMEAMIDE_N(S);case'ester':return nameEster(S);case'anhid':return nameAnhid(S);case'anil':return nameAnil(S);case'ringchain':return nameRingChain(S);case'sal':return nameSal(S)}return{name:'?'}}
/* anillo + cadena lineal (regla escolar: es la cadena principal la parte con más carbonos) */
function nameRingChain(S){const r=S.rn,m=S.m;if(r>m)return{name:ALQ[m]+'ciclo'+STEM[r]+'ano',fn:'cicloalcano',why:'El anillo ('+r+' C) tiene más carbonos que la cadena ('+m+' C): el anillo es el compuesto principal y la cadena es el sustituyente.'};
  return{name:'ciclo'+STEM[r]+'il'+STEM[m]+'ano',fn:'alcano',why:'La cadena ('+m+' C) tiene más carbonos que el anillo ('+r+' C): la cadena es la principal y el anillo es un sustituyente (ciclo'+STEM[r]+'il).'}}
function nameSal(S){const ac=nameChain({n:S.n,s:{},b:{},e2:'COOH'}).name.replace(/^ácido /,'').replace(/oico$/,'oato');return{name:ac+' de '+({Na:'sodio',K:'potasio',Ca:'calcio',Li:'litio'})[S.m],fn:'sal de ácido carboxílico'}}

/* ---------- fórmula semidesarrollada ---------- */
const BOND=['','–','=','≡'];
function semiChain(S){const n=S.n,out=[];for(let i=1;i<=n;i++){const subs=(S.s[i]||[]),eg=i===1?S.e1:i===n?S.e2:null;let t;
    if(eg){t=ENDA[eg].f}
    else{let used=0;if(i>1)used+=(S.b[i-1]||1);if(i<n)used+=(S.b[i]||1);subs.forEach(c=>used+=(SUB[c].val||1));const h=4-used;
      const gl={};subs.forEach(c=>{gl[c]=(gl[c]||0)+1});
      const term=(i===1||i===n);
      const sx=Object.keys(gl).map(c=>{const f=SUB[c].f,k=gl[c];if(c==='oxo')return'(=O)';if(term)return(SUB[c].at.C&&c!=='OH'&&c!=='NH2'?'':'')+f+(k>1?'':'');return'('+f+')'+(k>1?k:'')}).join('');
      t='C'+(h>0?'H'+(h>1?h:''):'')+(term?subs.map(c=>SUB[c].f).join(''):sx)}
    out.push(t)}
  return out.map((t,i)=>t+(i<n-1?BOND[S.b[i+1]||1]:'')).join('')}
function semiRing(S){const n=S.n,sb=Object.keys(S.s||{}).map(p=>(S.s[p]||[]).map(c=>c+'@'+p)).flat();return'anillo de '+n+' C'+(sb.length?' con '+Object.keys(S.s).map(p=>S.s[p].map(c=>(c==='oxo'?'=O':SUB[c].f)+' en C'+p).join(', ')).join('; '):'')+((S.d||[]).length?' y doble enlace entre C'+S.d[0]+' y C'+(S.d[0]%n+1):'')}
function semi(S){switch(S.t){case'chain':return semiChain(S);
  case'ring':return semiRing(S);
  case'benz':return'C₆H₅'.replace('C₆H₅','anillo bencénico')+' ('+Object.keys(S.s).sort().map(p=>(SUB[S.s[p]]?SUB[S.s[p]].f:S.s[p])+' en C'+p).join(', ')+')';
  case'ether':return(S.r[0]==='Ph'?'C6H5':SUB[S.r[0]].f)+'–O–'+(S.r[1]==='Ph'?'C6H5':SUB[S.r[1]].f);
  case'amine':{const F=c=>SUB[c].f,r=S.r;return r.length===1?F(r[0])+'NH2':r.length===2?F(r[0])+'NH'+F(r[1]):'N('+r.map(F).join(')(')+')'}
  case'ester':{const a=semiChain(Object.assign({},S.ac,{e2:undefined}));const f=a+'COO'+SUB[S.r].f.replace(/^C(H3)$/,'CH3');return f}
  case'anhid':{const a=n=>(n>1?'CH3'+'CH2'.repeat(n-2):'')+'CO';return a(S.a)+'–O–'+a(S.b)}
  case'amidaN':{const c=(S.n>1?'CH3'+'CH2'.repeat(S.n-2):'')+'CO'+'N';return c+(S.nr&&S.nr.length?'('+S.nr.map(x=>SUB[x].f).join(')('):'H2')+(S.nr&&S.nr.length?')':'')}
  case'anil':return'C₆H₅NH₂ (anilina) con '+Object.keys(S.s).map(p=>SUB[S.s[p]].f+' en C'+p).join(', ')+((S.nr||[]).length?'; N-sustituida con '+S.nr.map(x=>SUB[x].f).join(', '):'');
  case'ringchain':return'Anillo de '+S.rn+' C unido a una cadena lineal de '+S.m+' C';case'sal':return(S.n===1?'H':'CH3'+'CH2'.repeat(Math.max(0,S.n-2)))+'COO⁻ '+S.m+(S.m==='Ca'?'²⁺ (×2)':'⁺')}return''}

/* ---------- fórmula molecular ---------- */
function atomsChain(S){const t={C:S.n,H:0};const add=(o,k)=>Object.keys(o).forEach(x=>{if(x!=='f'&&x!=='k')t[x]=(t[x]||0)+o[x]*(k||1)});
  for(let i=1;i<=S.n;i++){const eg=i===1?S.e1:i===S.n?S.e2:null;if(eg){const e=ENDA[eg];t.H+=e.H||0;['O','N','Cl'].forEach(x=>{if(e[x])t[x]=(t[x]||0)+e[x]});continue}
    let used=0;if(i>1)used+=(S.b[i-1]||1);if(i<S.n)used+=(S.b[i]||1);(S.s[i]||[]).forEach(c=>{used+=(SUB[c].val||1);add(SUB[c].at)});t.H+=4-used}
  return t}
function atomsOf(S){if(S.t==='chain')return atomsChain(S);
  if(S.t==='benz'){const t={C:6,H:6-Object.keys(S.s).length};Object.keys(S.s).forEach(p=>{const c=S.s[p],a=SUB[c]?SUB[c].at:(ENDA[c]?{C:ENDA[c].C-0,H:ENDA[c].H,O:ENDA[c].O,N:ENDA[c].N}:{});Object.keys(a).forEach(x=>t[x]=(t[x]||0)+a[x])});return t}
  if(S.t==='ring'){const n=S.n,t={C:n,H:2*n};const ndb=(S.d||[]).length,ntb=(S.tt||[]).length;t.H-=2*ndb+4*ntb;Object.keys(S.s||{}).forEach(p=>S.s[p].forEach(c=>{const a=SUB[c].at,v=SUB[c].val||1;t.H-=v;Object.keys(a).forEach(x=>t[x]=(t[x]||0)+a[x])}));return t}
  return null}
function formulaTxt(t){if(!t)return'';const ord=['C','H','Br','Cl','F','I','N','O','P','S'];return ord.filter(x=>t[x]).map(x=>x+(t[x]>1?String(t[x]).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]):'')).join('')}
function insat(t){if(!t)return NaN;const x=(t.F||0)+(t.Cl||0)+(t.Br||0)+(t.I||0);return(2*t.C+2+(t.N||0)-t.H-x)/2}

/* ---------- dibujo esquelético (SVG) ---------- */
function svgChain(S,hi){const n=S.n,dx=44,dy=18,x0=30,y0=86;const P=i=>[x0+(i-1)*dx,y0+(i%2?0:-dy*1.6)];let g='';
  const line=(a,b,c)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c||'#1e293b'}" stroke-width="2.2" stroke-linecap="round"/>`;
  const txt=(p,t,anch)=>`<text x="${p[0]}" y="${p[1]+5}" font-size="14" font-weight="800" text-anchor="${anch||'middle'}" fill="#0f172a">${t}</text>`;
  const off=(a,b,k)=>{const dx_=b[0]-a[0],dy_=b[1]-a[1],L=Math.hypot(dx_,dy_),nx=-dy_/L*k,ny=dx_/L*k;return[[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny]]};
  for(let i=1;i<n;i++){const a=P(i),b=P(i+1),o=S.b[i]||1;if(o===1)g+=line(a,b);else if(o===2){const[c,d]=off(a,b,3.5),[e,f]=off(a,b,-3.5);g+=line(c,d)+line(e,f)}else{g+=line(a,b);const[c,d]=off(a,b,5),[e,f]=off(a,b,-5);g+=line(c,d)+line(e,f)}}
  const up=i=>!(i%2);const arm=(i)=>up(i)?-1:1;const branch=(p,dir,code,lenOver)=>{const q=[p[0],p[1]+dir*34];
    if(code==='oxo'){const[a,b]=off(p,[p[0],p[1]+dir*34],3.5),[c,d]=off(p,[p[0],p[1]+dir*34],-3.5);return line(a,b)+line(c,d)+txt([q[0],q[1]+dir*8],'O')}
    const k=SUB[code].k||0;if(k>=1&&['Me','Et','Pr','Bu'].includes(code)){let s='',cur=p,d=dir;for(let j=0;j<k;j++){const nx=[cur[0]+(j%2?-1:1)*(j?22:0)*(j?1:0)+ (j===0?0:0),cur[1]+d*(j%2?-16:30)];const nq=j===0?[p[0],p[1]+dir*30]:[cur[0]+22,cur[1]+(j%2? 16*dir:-16*dir)];s+=line(cur,nq);cur=nq}return s}
    return line(p,q)+txt([q[0],q[1]+dir*9],SUB[code].f.length>4?SUB[code].f:SUB[code].f)};
  for(let i=1;i<=n;i++){const p=P(i),eg=i===1?S.e1:i===n?S.e2:null;
    if(eg){const dir=up(i)?-1:1;if(eg==='CHO'){const[a,b]=off(p,[p[0],p[1]+dir*34],3.5),[c,d]=off(p,[p[0],p[1]+dir*34],-3.5);g+=line(a,b)+line(c,d)+txt([p[0],p[1]+dir*42],'O')}
      else if(eg==='COOH'){const q=[p[0]-22,p[1]+dir*30],r=[p[0]+22,p[1]+dir*30];g+=line(p,q)+line(p,r)+txt([q[0],q[1]+dir*9],'O')+txt([r[0],r[1]+dir*9],'OH')}
      else if(eg==='CONH2'){g+=line(p,[p[0]-22,p[1]+dir*30])+line(p,[p[0]+22,p[1]+dir*30])+txt([p[0]-22,p[1]+dir*39],'O')+txt([p[0]+22,p[1]+dir*39],'NH₂')}
      else if(eg==='CN'){g+=line(p,[p[0],p[1]+dir*30])+txt([p[0],p[1]+dir*39],'N')}
      else if(eg==='COCl'){g+=line(p,[p[0]-22,p[1]+dir*30])+line(p,[p[0]+22,p[1]+dir*30])+txt([p[0]-22,p[1]+dir*39],'O')+txt([p[0]+22,p[1]+dir*39],'Cl')}}
    (S.s[i]||[]).forEach((c,j)=>{const dir=up(i)?-1:1;const pp=j?[p[0]+(j%2?-1:1)*0,p[1]]:p;g+=branch(pp,dir*(j?-1:1)*(1),c)});
    if(hi===i)g+=`<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="none" stroke="#dc2626" stroke-width="2.4"/>`}
  return`<svg viewBox="0 0 ${Math.max(200,x0*2+(n-1)*dx)} 150" style="width:100%;max-width:${Math.max(240,60+n*48)}px;display:block;margin:4px auto;background:#fff;border-radius:10px;border:1px solid #e2e8f0">${g}</svg>`}
function hexPts(cx,cy,r,off){const a=[];for(let i=0;i<6;i++){const t=Math.PI/3*i+(off||Math.PI/6);a.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return a}
function svgPoly(n,subs,arom,db){const cx=100,cy=96,r=n===3?34:n===4?36:n===5?38:n===6?40:46,pts=[];for(let i=0;i<n;i++){const t=-Math.PI/2+2*Math.PI*i/n;pts.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}
  let g='';for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#1e293b" stroke-width="2.2"/>`;
    if(arom&&i%2===0||(db||[]).includes(i+1)){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dxx=cx-mx,dyy=cy-my,L=Math.hypot(dxx,dyy),k=5/L;g+=`<line x1="${a[0]+dxx*k+(b[0]-a[0])*.12}" y1="${a[1]+dyy*k+(b[1]-a[1])*.12}" x2="${b[0]+dxx*k-(b[0]-a[0])*.12}" y2="${b[1]+dyy*k-(b[1]-a[1])*.12}" stroke="#1e293b" stroke-width="2"/>`}}
  Object.keys(subs||{}).forEach(p=>{const i=p-1,a=pts[i],dxx=a[0]-cx,dyy=a[1]-cy,L=Math.hypot(dxx,dyy);(subs[p]||[]).forEach((c,j)=>{const e=[a[0]+dxx/L*(30+j*0),a[1]+dyy/L*30];g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${e[0]}" y2="${e[1]}" stroke="#1e293b" stroke-width="2.2"/>`;if(c!=='Me')g+=`<text x="${e[0]+dxx/L*9}" y="${e[1]+dyy/L*9+5}" font-size="13" font-weight="800" text-anchor="middle" fill="#0f172a">${c==='oxo'?'O':(SUB[c]?SUB[c].f:ENDA[c]?ENDA[c].f:c)}</text>`})});
  return`<svg viewBox="0 0 200 190" style="width:100%;max-width:230px;display:block;margin:4px auto;background:#fff;border-radius:10px;border:1px solid #e2e8f0">${g}</svg>`}
function svg(S,hi){if(S.t==='chain')return svgChain(S,hi);if(S.t==='ring')return svgPoly(S.n,S.s,false,S.d);if(S.t==='benz')return svgPoly(6,Object.fromEntries(Object.keys(S.s).map(p=>[p,[S.s[p]]])),true);return''}
function flip(S){if(S.t!=='chain')return S;const n=S.n,o={t:'chain',n,s:{},b:{},e1:S.e2,e2:S.e1};Object.keys(S.s).forEach(p=>o.s[n+1-p]=S.s[p]);Object.keys(S.b).forEach(i=>o.b[n-i]=S.b[i]);return o}

/* ---------- generador de estructuras ---------- */
function okAlkyl(S,pos,code){const k=SUB[code].k;if(!k)return true;const n=S.n,a=pos-1,b=n-pos;if(k>Math.min(a,b))return false;
  if(k===a||k===b){const lo=k===a?[1,pos-1]:[pos+1,n];for(let q=lo[0];q<=lo[1];q++)if((S.s[q]||[]).length)return false;
    const bl=k===a?[1,pos-1]:[pos,n-1];for(let i=bl[0];i<=bl[1];i++)if((S.b[i]||1)>1)return false;if(k===a&&S.e1)return false;if(k===b&&S.e2)return false}
  return true}
function pathOK(S){const n=S.n,d=[];for(let i=1;i<=n;i++){let m=0;(S.s[i]||[]).forEach(c=>{m=Math.max(m,SUB[c].k||0)});d[i]=m}
  for(let p=1;p<=n;p++)for(let q=p+1;q<=n;q++)if(d[p]&&d[q]&&d[p]+(q-p+1)+d[q]>n)return false;return true}
function carbonFree(S,i){let used=0;if(i>1)used+=(S.b[i-1]||1);if(i<S.n)used+=(S.b[i]||1);(S.s[i]||[]).forEach(c=>used+=(SUB[c].val||1));return 4-used}
/* p: {n:[a,b], nsub:[a,b], pool:[códigos], dbl:[a,b], tpl:[a,b], g:[[código,[a,b]],...], ends:[...], noEnd:bool, allowEq:bool} */
function genChain(r,p){for(let tries=0;tries<200;tries++){const n=ri(r,p.n[0],p.n[1]),S={t:'chain',n,s:{},b:{}};
    const nd=p.dbl?ri(r,p.dbl[0],p.dbl[1]):0,nt=p.tpl?ri(r,p.tpl[0],p.tpl[1]):0;let ok=true;
    const used=new Set();
    const bondsTry=(order,cnt)=>{for(let k=0;k<cnt;k++){let ps=shuf(r,Array.from({length:n-1},(_,i)=>i+1)).filter(i=>!S.b[i]);let done=false;
        for(const i of ps){const need=order-1;const lo=carbonFree(S,i),hi=carbonFree(S,i+1);if(lo<need+0&&false)continue;
          const t=Object.assign({},S.b);t[i]=order;const T2=Object.assign({},S,{b:t});
          if(carbonFree(T2,i)<0||carbonFree(T2,i+1)<0)continue;
          if(!p.eq){const neigh=(t[i-1]||0)>1||(t[i+1]||0)>1;if(neigh&&!p.eq)continue;if(p.sep&&(t[i-1]||t[i+1]))continue}
          if(p.conj&&k>0){}
          S.b=t;done=true;break}
        if(!done)return false}return true};
    if(p.conj&&nd===2){const i=ri(r,1,Math.max(1,n-3));S.b[i]=2;S.b[i+2]=2;if(n-1<i+2){continue}}
    else if(p.acum&&nd===2){const i=ri(r,1,n-2);S.b[i]=2;S.b[i+1]=2}
    else if(p.aisl&&nd===2){const i=ri(r,1,n-4>0?n-4:1),j=i+ri(r,3,Math.max(3,n-1-i));if(j>n-1)continue;S.b[i]=2;S.b[j]=2}
    else{if(!bondsTry(2,nd))continue;if(!bondsTry(3,nt))continue}
    if(p.tripleAt1){}
    const ends=p.ends&&p.ends.length&&r()<(p.endProb==null?1:p.endProb)?pick(r,p.ends):null;
    if(ends){const e=ends.split('+');S.e1=e[0];if(e[1])S.e2=e[1];else if(p.endBoth)S.e2=e[0]; if(S.e2&&n<2)continue;
      if(S.e1&&S.b[1]){delete S.e1;continue}if(S.e2&&S.b[n-1]&&false){}}
    if(S.e1&&S.e1!==S.e1.toUpperCase&&false){}
    /* grupos */
    let gok=true;(p.g||[]).forEach(([code,rg])=>{const c=ri(r,rg[0],rg[1]);for(let k=0;k<c;k++){let pos=shuf(r,Array.from({length:n},(_,i)=>i+1)).filter(q=>!((q===1&&S.e1)||(q===n&&S.e2)));let put=false;
        for(const q of pos){if(code==='oxo'&&(q===1||q===n))continue;if(code!=='oxo'&&((S.b[q]||1)>1||(S.b[q-1]||1)>1))continue;if(carbonFree(S,q)<(SUB[code].val||1))continue;if((S.s[q]||[]).length&&!p.stack&&code!=='oxo'){}
          if(code!=='oxo'&&(S.s[q]||[]).includes(code))continue;(S.s[q]=S.s[q]||[]).push(code);put=true;break}
        if(!put)gok=false}});
    if(!gok)continue;
    const ns=ri(r,p.nsub[0],p.nsub[1]);let placed=0,guard=0;
    while(placed<ns&&guard++<60){const code=pick(r,p.pool),q=ri(r,1,n);if((q===1&&S.e1)||(q===n&&S.e2))continue;
      if(carbonFree(S,q)<1)continue;
      if(SUB[code].k!=null&&!okAlkyl(S,q,code))continue;
      if(!p.same&&placed>0&&Math.random()<0){}
      if((S.s[q]||[]).length>=2)continue;
      if((S.s[q]||[]).length===1&&!p.gem)continue;
      if((S.s[q]||[]).length===1&&SUB[S.s[q][0]].k===undefined&&code!==S.s[q][0])continue;
      (S.s[q]=S.s[q]||[]).push(code);placed++}
    if(placed<p.nsub[0])continue;
    for(let i=1;i<=n;i++)if(carbonFree(S,i)<0){ok=false;break}if(!ok)continue;
    /* extremos que quedarían como CH2 sin sustituyente no hay; los extremos con 2 hidrógenos OK. Validar que arms alquilo sigan válidos tras todo */
    let valid=true;for(let q=1;q<=n;q++)(S.s[q]||[]).forEach(c=>{if(SUB[c].k&&!okAlkyl(Object.assign({},S,{s:Object.assign({},S.s,{[q]:(S.s[q]||[]).filter(x=>x!==c)})}),q,c))valid=false});if(!valid)continue;
    if(!pathOK(S))continue;
    if(p.minGroupsOk&&!p.minGroupsOk(S))continue;
    return r()<.5?flip(S):S}
  return{t:'chain',n:4,s:{2:['Me']},b:{},e1:null}}
function genRing(r,p){for(let tries=0;tries<200;tries++){const n=ri(r,p.n[0],p.n[1]),S={t:'ring',n,s:{},d:[]};const nd=p.dbl?ri(r,p.dbl[0],p.dbl[1]):0;
    for(let k=0;k<nd;k++){const i=ri(r,1,n);if(S.d.includes(i)||S.d.includes(i%n+1)||S.d.includes((i+n-2)%n+1))continue;S.d.push(i)}
    if(S.d.length!==nd)continue;if(p.tpl&&n>=8)S.tt=[ri(r,1,n)];
    const free=q=>{let used=2;if(S.d.includes(q)||S.d.includes((q+n-2)%n+1))used+=1;if((S.tt||[]).includes(q)||(S.tt||[]).includes((q+n-2)%n+1))used+=2;(S.s[q]||[]).forEach(c=>used+=(SUB[c].val||1));return 4-used};
    let ok=true;(p.g||[]).forEach(([code,rg])=>{const c=ri(r,rg[0],rg[1]);for(let k=0;k<c;k++){const q=ri(r,1,n);if(free(q)<(SUB[code].val||1)||(S.s[q]||[]).length){ok=false;return}(S.s[q]=S.s[q]||[]).push(code)}});if(!ok)continue;
    const ns=ri(r,p.nsub[0],p.nsub[1]);let placed=0,guard=0;while(placed<ns&&guard++<40){const code=pick(r,p.pool),q=ri(r,1,n);if(free(q)<1||(S.s[q]||[]).length)continue;(S.s[q]=S.s[q]||[]).push(code);placed++}
    if(placed<p.nsub[0])continue;
    return S}
  return{t:'ring',n:6,s:{},d:[]}}
function genBenz(r,p){for(let tries=0;tries<100;tries++){const ns=ri(r,p.nsub[0],p.nsub[1]),S={t:'benz',s:{}};const ps=shuf(r,[1,2,3,4,5,6]).slice(0,ns);
    const codes=p.codes?p.codes.slice():[];ps.forEach((q,i)=>{S.s[q]=codes[i]||pick(r,p.pool)});
    if(p.par&&!Object.values(S.s).includes(p.par))continue;
    if(p.pos2&&ns===2){const d=Math.abs(ps[0]-ps[1]),k=Math.min(d,6-d);if(k!==p.pos2)continue}
    return S}return{t:'benz',s:{1:'Me'}}}

function symChain(r,p){for(let t=0;t<100;t++){const n=ri(r,p.n[0],p.n[1]),S={t:'chain',n,s:{},b:{}};const h=Math.floor(n/2);const c=ri(r,1,p.nh||2);const ps=shuf(r,Array.from({length:h-1},(_,i)=>i+2)).slice(0,c);let ok=true;ps.forEach(q=>{const code=pick(r,p.pool);if(!okAlkyl(S,q,code)||!okAlkyl(S,n+1-q,code)){ok=false;return}S.s[q]=[code];S.s[n+1-q]=[code]});if(ok&&Object.keys(S.s).length&&pathOK(S)){const A=nameChain(S);if(S.n%2===1&&ps.includes((n+1)/2))continue;return S}}return{t:'chain',n:6,s:{2:['Me'],5:['Me']},b:{}}}
function tieChain(r,p){for(let t=0;t<50;t++){const n=ri(r,p.n[0],p.n[1]),i=ri(r,1,2);if(i>=n-i)continue;const S={t:'chain',n,s:{},b:{}};S.b[i]=2;S.b[n-i]=3;return S}return{t:'chain',n:6,s:{},b:{1:2,5:3}}}
window.QNOM={symChain,tieChain,nameSal,STEM,MULT,SUB,GRP,ENDA,ALKYL,RN,RC,rng,pick,ri,shuf,nameOf,nameChain,nameRing,nameBenz,semi,svg,atomsOf,formulaTxt,insat,flip,genChain,genRing,genBenz,carbonFree,okAlkyl,pathOK,BTRIV,keyOf,prefixTxt,cmpL,APAR,RALK};
})();
