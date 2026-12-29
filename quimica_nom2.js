/* AULA360 — Motor de NOMENCLATURA ORGÁNICA (parte 2): generador de ejercicios y mesa interactiva «QMOT.nom».
   Cada ejercicio se genera con semilla (siempre igual en cada laboratorio) y su respuesta correcta la CALCULA el motor de reglas IUPAC (quimica_nom.js). */
(function(){
const N=window.QNOM,P=window.QPR;if(!N||!P)throw new Error('Motores no cargados');
const {card,$,base}=P;const {SUB,GRP,ENDA,rng,pick,ri,shuf,nameOf,semi,svg,atomsOf,formulaTxt,insat,RN,RC}=N;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const cl=o=>JSON.parse(JSON.stringify(o));
/* ---------- presets de familias de estructuras ---------- */
const PS={
 c_sub:{k:'chain',n:[5,8],nsub:[1,1],pool:['Me','Et']},c_sub2:{k:'chain',n:[6,9],nsub:[2,3],pool:['Me','Et']},c_poli:{k:'chain',n:[8,11],nsub:[3,4],pool:['Me','Et','Pr']},
 c_me:{k:'chain',n:[5,8],nsub:[1,3],pool:['Me']},c_gem:{k:'chain',n:[5,8],nsub:[2,3],pool:['Me'],gem:1},c_rad:{k:'chain',n:[9,12],nsub:[1,2],pool:['iPr','iBu','sBu','tBu']},
 e1:{k:'chain',n:[4,8],nsub:[0,0],pool:['Me'],dbl:[1,1]},e2:{k:'chain',n:[5,9],nsub:[1,2],pool:['Me','Et'],dbl:[1,1]},
 e_di:{k:'chain',n:[6,9],nsub:[0,1],pool:['Me'],dbl:[2,2],eq:1},e_tri:{k:'chain',n:[8,11],nsub:[0,0],pool:['Me'],dbl:[3,4],eq:1},
 e_hal:{k:'chain',n:[4,7],nsub:[1,2],pool:['Cl','Br','Me'],dbl:[1,1]},
 dconj:{k:'chain',n:[5,8],nsub:[0,1],pool:['Me'],dbl:[2,2],conj:1},dacum:{k:'chain',n:[4,7],nsub:[0,1],pool:['Me'],dbl:[2,2],acum:1},daisl:{k:'chain',n:[7,9],nsub:[0,1],pool:['Me'],dbl:[2,2],aisl:1},
 a1:{k:'chain',n:[4,8],nsub:[0,0],pool:['Me'],tpl:[1,1]},a2:{k:'chain',n:[6,9],nsub:[1,2],pool:['Me','Et'],tpl:[1,1]},a_di:{k:'chain',n:[6,9],nsub:[0,0],pool:['Me'],tpl:[2,2],eq:1},
 a_hal:{k:'chain',n:[5,8],nsub:[1,2],pool:['Cl','Br','F','Me'],tpl:[1,1]},
 en:{k:'chain',n:[5,9],nsub:[0,1],pool:['Me'],dbl:[1,1],tpl:[1,1],eq:1},en2:{k:'chain',n:[6,10],nsub:[1,2],pool:['Me','Et'],dbl:[1,1],tpl:[1,1],eq:1},
 hal:{k:'chain',n:[3,7],nsub:[1,3],pool:['Cl','Br','F','I','Me']},hal1:{k:'chain',n:[3,6],nsub:[1,1],pool:['Cl','Br','F','I']},hal2:{k:'chain',n:[4,7],nsub:[2,3],pool:['Cl','Br','F','Me','Et']},
 ol:{k:'chain',n:[3,8],nsub:[0,1],pool:['Me'],g:[['OH',[1,1]]]},ol2:{k:'chain',n:[4,8],nsub:[1,2],pool:['Me','Et','Cl'],g:[['OH',[1,1]]]},olen:{k:'chain',n:[4,8],nsub:[0,1],pool:['Me'],dbl:[1,1],g:[['OH',[1,1]]]},
 olin:{k:'chain',n:[4,8],nsub:[0,1],pool:['Me'],tpl:[1,1],g:[['OH',[1,1]]]},diol:{k:'chain',n:[3,7],nsub:[0,1],pool:['Me'],g:[['OH',[2,2]]]},triol:{k:'chain',n:[3,3],nsub:[0,0],pool:['Me'],g:[['OH',[3,3]]]},
 ol_s:{k:'chain',n:[4,8],nsub:[0,2],pool:['Me','Et'],g:[['OH',[1,1]]]},
 al:{k:'chain',n:[2,8],nsub:[0,2],pool:['Me','Et'],ends:['CHO'],endProb:1},al2:{k:'chain',n:[4,8],nsub:[1,2],pool:['Me','Et','Cl'],ends:['CHO']},dial:{k:'chain',n:[3,7],nsub:[0,1],pool:['Me'],ends:['CHO+CHO']},alen:{k:'chain',n:[3,7],nsub:[0,1],pool:['Me'],dbl:[1,1],ends:['CHO']},
 ona:{k:'chain',n:[4,8],nsub:[0,2],pool:['Me','Et'],g:[['oxo',[1,1]]]},ona2:{k:'chain',n:[5,9],nsub:[1,2],pool:['Me','Cl','Br'],g:[['oxo',[1,1]]]},dona:{k:'chain',n:[5,8],nsub:[0,1],pool:['Me'],g:[['oxo',[2,2]]]},onaen:{k:'chain',n:[5,8],nsub:[0,1],pool:['Me'],dbl:[1,1],g:[['oxo',[1,1]]]},
 aco:{k:'chain',n:[2,8],nsub:[0,2],pool:['Me','Et'],ends:['COOH']},aco2:{k:'chain',n:[3,8],nsub:[1,2],pool:['Me','Cl','Br','Et'],ends:['COOH']},diaco:{k:'chain',n:[3,7],nsub:[0,0],pool:['Me'],ends:['COOH+COOH']},acoen:{k:'chain',n:[3,7],nsub:[0,1],pool:['Me'],dbl:[1,1],ends:['COOH']},
 acoh:{k:'chain',n:[3,6],nsub:[0,0],pool:['Me'],g:[['OH',[1,1]]],ends:['COOH']},acox:{k:'chain',n:[4,7],nsub:[0,0],pool:['Me'],g:[['oxo',[1,1]]],ends:['COOH']},
 amd:{k:'chain',n:[2,8],nsub:[0,2],pool:['Me','Et'],ends:['CONH2']},nit:{k:'chain',n:[3,8],nsub:[0,2],pool:['Me','Et'],ends:['CN']},cloac:{k:'chain',n:[2,7],nsub:[0,2],pool:['Me','Et'],ends:['COCl']},
 am:{k:'chain',n:[3,8],nsub:[0,2],pool:['Me','Et'],g:[['NH2',[1,1]]]},diam:{k:'chain',n:[3,7],nsub:[0,0],pool:['Me'],g:[['NH2',[2,2]]]},
 tiol:{k:'chain',n:[3,7],nsub:[0,1],pool:['Me'],g:[['SH',[1,1]]]},
 nitro:{k:'chain',n:[3,7],nsub:[0,1],pool:['Me'],g:[['NO2',[1,1]]]},
 hidroxial:{k:'chain',n:[3,6],nsub:[0,1],pool:['Me'],g:[['OH',[1,1]]],ends:['CHO']},oxoal:{k:'chain',n:[4,7],nsub:[0,0],pool:['Me'],g:[['oxo',[1,1]]],ends:['CHO']},
 aminoac:{k:'chain',n:[3,6],nsub:[0,1],pool:['Me'],g:[['NH2',[1,1]]],ends:['COOH']},
 r_sub:{k:'ring',n:[3,6],nsub:[1,1],pool:['Me','Et','Cl','Br']},r_di:{k:'ring',n:[5,7],nsub:[2,2],pool:['Me','Et','Cl']},r_tri:{k:'ring',n:[6,6],nsub:[3,3],pool:['Me','Et','Cl']},
 r_ene:{k:'ring',n:[5,8],nsub:[0,0],pool:['Me'],dbl:[1,1]},r_ene2:{k:'ring',n:[5,7],nsub:[1,2],pool:['Me','Cl','Br'],dbl:[1,1]},r_dien:{k:'ring',n:[6,8],nsub:[0,1],pool:['Me'],dbl:[2,2],conj:1},
 r_ol:{k:'ring',n:[5,7],nsub:[0,2],pool:['Me','Et'],g:[['OH',[1,1]]]},r_ona:{k:'ring',n:[5,7],nsub:[0,2],pool:['Me'],g:[['oxo',[1,1]]]},r_diol:{k:'ring',n:[6,6],nsub:[0,0],pool:['Me'],g:[['OH',[2,2]]]},
r_am:{k:'ring',n:[5,6],nsub:[0,1],pool:['Me'],g:[['NH2',[1,1]]]},
 c_lin:{k:'chain',n:[2,10],nsub:[0,0],pool:['Me']},c_rad2:{k:'chain',n:[8,10],nsub:[1,2],pool:['Me','Et','Pr','iPr']},c_sim:{k:'sym',n:[6,10],pool:['Me','Et'],nh:2},tie:{k:'tie',n:[5,9]},
 c_ph:{k:'chain',n:[7,9],nsub:[1,1],pool:['Ph']},b_ald:{k:'benz',nsub:[2,3],pool:['OH','OMe','NO2','Cl'],codes:['CHO']},
 b1:{k:'benz',nsub:[1,1],pool:['Cl','Br','F','I','NO2','Et','Me','OH','NH2'],codes:[]},b2:{k:'benz',nsub:[2,2],pool:['Cl','Br','F','NO2','Me','Et','OH'],codes:[]},b3:{k:'benz',nsub:[3,3],pool:['Cl','Br','NO2','Me','Et'],codes:[]},
 b_o:{k:'benz',nsub:[2,2],pool:['Cl','Br','NO2','Me','Et','F'],pos2:1},b_m:{k:'benz',nsub:[2,2],pool:['Cl','Br','NO2','Me','Et','F'],pos2:2},b_p:{k:'benz',nsub:[2,2],pool:['Cl','Br','NO2','Me','Et','F'],pos2:3},
 b_ph:{k:'benz',nsub:[2,3],pool:['Cl','Br','NO2','Me','Et'],codes:[]},b_fenol:{k:'benz',nsub:[1,3],pool:['Cl','Br','NO2','Me'],codes:['OH']},b_acid:{k:'benz',nsub:[1,3],pool:['Cl','Br','NO2','Me'],codes:['COOH']},
 b_anil:{k:'benz',nsub:[1,3],pool:['Cl','Br','NO2','Me'],codes:['NH2']},b_triv:{k:'benz',nsub:[1,1],pool:['Me','iPr','Vin','OMe']},b_hal:{k:'benz',nsub:[2,4],pool:['Cl','Br','NO2'],codes:[]}};
/* ---------- generación de estructuras ---------- */
function gen(r,key){const p=typeof key==='string'?PS[key]:key;if(!p)throw new Error('preset '+key);if(p.k==='sym')return N.symChain(r,p);if(p.k==='tie')return N.tieChain(r,p);
  if(p.k==='ring')return N.genRing(r,p);if(p.k==='benz')return N.genBenz(r,p);return N.genChain(r,p)}
const nm=(S,o)=>nameOf(S,o).name;
function muts(S,r,pool){const out=[],n=S.n;
  if(S.t==='chain'){Object.keys(S.s).forEach(p=>{p=+p;const c=S.s[p][0];[-1,1,2,-2].forEach(d=>{const q=p+d;if(q<1||q>n)return;const T=cl(S);T.s[p].shift();if(!T.s[p].length)delete T.s[p];(T.s[q]=T.s[q]||[]).push(c);out.push(T)});
      const alt=N.ALKYL.concat(['Cl','Br','OH']).filter(x=>x!==c&&(SUB[x].k!=null)===(SUB[c].k!=null));alt.slice(0,3).forEach(x=>{const T=cl(S);T.s[p][0]=x;out.push(T)})});
    Object.keys(S.b).forEach(i=>{i=+i;[-1,1].forEach(d=>{const j=i+d;if(j<1||j>=n||S.b[j])return;const T=cl(S);T.b[j]=T.b[i];delete T.b[i];out.push(T)})});
    if(n>3){const T=cl(S);T.n=n-1;Object.keys(T.s).forEach(p=>{if(+p>T.n)delete T.s[p]});Object.keys(T.b).forEach(i=>{if(+i>=T.n)delete T.b[i]});out.push(T)}
    {const T=cl(S);T.n=n+1;out.push(T)}}
  else if(S.t==='ring'){Object.keys(S.s).forEach(p=>{p=+p;[1,-1,2,-2].forEach(d=>{const q=((p-1+d+n*2)%n)+1;if(q===p)return;const T=cl(S);const c=T.s[p].shift();if(!T.s[p].length)delete T.s[p];(T.s[q]=T.s[q]||[]).push(c);out.push(T)})});
    (S.d||[]).forEach((i,ix)=>{[1,-1].forEach(d=>{const T=cl(S);T.d[ix]=((i-1+d+n)%n)+1;out.push(T)})});
    {const T=cl(S);T.n=n+1;out.push(T)}if(n>4){const T=cl(S);T.n=n-1;Object.keys(T.s).forEach(p=>{if(+p>T.n)delete T.s[p]});out.push(T)}}
  else if(S.t==='benz'){const used=Object.keys(S.s).map(Number);used.forEach(p=>{[1,2,3,4,5,6].filter(q=>!used.includes(q)).forEach(q=>{const T=cl(S);T.s[q]=T.s[p];delete T.s[p];out.push(T)});
      const alt={Cl:'Br',Br:'Cl',Me:'Et',Et:'Me',NO2:'NH2',OH:'NH2',NH2:'OH',F:'Cl',I:'Br',COOH:'CHO',iPr:'Et',Vin:'Et',OMe:'OEt'}[S.s[p]];if(alt){const T=cl(S);T.s[p]=alt;out.push(T)}})}
  return out}
function dists(S,r,correct,preset,fn,wantN){const set=new Map();const add=v=>{if(v&&v!==correct&&!set.has(v))set.set(v,1)};
  if(['chain','ring','benz'].includes(S.t)){try{add(fn(S,true))}catch(e){}}
  shuf(r,muts(S,r)).forEach(T=>{try{add(fn(T))}catch(e){}});
  let g=0;while(set.size<3&&g++<60&&preset){try{add(fn(gen(r,preset)))}catch(e){}}
  return Array.from(set.keys()).slice(0,wantN||3)}
const place=(r,c,d)=>{const o=d.slice();const i=ri(r,0,o.length);o.splice(i,0,c);return{o,ok:i}};
/* ---------- figura ---------- */
const FS='font-family:ui-monospace,Consolas,monospace;font-size:15px;font-weight:800;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;overflow-x:auto;white-space:nowrap;text-align:center;color:#0f172a';
function desc(S0){let S=S0;if(S0.t==='ring'||S0.t==='benz'){try{S=nameOf(S0).std||S0}catch(e){}}if(S.t==='ring'){const sb=Object.keys(S.s).sort((a,b)=>a-b).map(p=>S.s[p].map(c=>(SUB[c].f.replace(/^=/,'=')+' en C'+p)).join(' y ')).join('; ');return'Anillo de '+S.n+' C'+((S.d||[]).length?' con doble enlace C'+S.d.map(i=>i+'=C'+(i%S.n+1)).join(' y ')+(S.tt?'':''):'')+(sb?' · '+sb:'')}
  if(S.t==='benz'){return'Benceno con '+Object.keys(S.s).sort((a,b)=>a-b).map(p=>{const c=S.s[p];return(SUB[c]?SUB[c].f:ENDA[c].f)+' en C'+p}).join(', ')}return semi(S)}
function figOf(S,hi,only){if(S.t==='chain')return(only==='svg'?'':`<div style="${FS}">${semi(S)}</div>`)+(only==='semi'?'':svg(S,hi));return svg(S,hi)}
/* ---------- constructores de ejercicios ---------- */
const FAM={alcano:'Alcano',alqueno:'Alqueno',alquino:'Alquino','eno-ino':'Enino (doble y triple enlace)','alcohol':'Alcohol','aldehído':'Aldehído','cetona':'Cetona','ácido carboxílico':'Ácido carboxílico','amina':'Amina','amida':'Amida','nitrilo':'Nitrilo','haluro de acilo':'Haluro de acilo','tiol':'Tiol','cicloalcano':'Cicloalcano','cicloalqueno':'Cicloalqueno','cicloalquino':'Cicloalquino','aromático':'Hidrocarburo aromático','éter':'Éter','éster':'Éster','anhídrido':'Anhídrido','amina primaria':'Amina primaria','amina secundaria':'Amina secundaria','amina terciaria':'Amina terciaria','amina aromática':'Amina aromática'};
const FAMS=['Alcano','Alqueno','Alquino','Enino (doble y triple enlace)','Alcohol','Aldehído','Cetona','Ácido carboxílico','Amina','Amida','Nitrilo','Haluro de alquilo','Éter','Éster','Cicloalcano','Cicloalqueno','Hidrocarburo aromático','Fenol','Tiol','Haluro de acilo'];
function famOf(S){const R=nameOf(S);let f=FAM[R.fn]||cap(R.fn);
  if(S.t==='chain'&&!R.pg&&!(R.fn==='alqueno'||R.fn==='alquino'||R.fn==='eno-ino')){const h=Object.values(S.s).flat().some(c=>['F','Cl','Br','I'].includes(c));if(h)f='Haluro de alquilo'}
  if(S.t==='benz'&&R.pg==='OH')f='Fenol';if(S.t==='benz'&&R.pg==='COOH')f='Ácido carboxílico';if(S.t==='benz'&&R.pg==='NH2')f='Amina aromática';if(S.t==='benz'&&!R.pg)f='Hidrocarburo aromático';return f}
const nbr=(S,i)=>{let c=(i>1?1:0)+(i<S.n?1:0);(S.s[i]||[]).forEach(x=>{if(SUB[x].at&&SUB[x].at.C&&!['OMe','OEt'].includes(x))c++});return c};
const KL=['Primario (1°)','Secundario (2°)','Terciario (3°)','Cuaternario (4°)'];
const W={I:53,Br:35,Cl:17,F:9,OH:8,CH3:6,H:1};
function sEZ(a,b,c,d,hi){const cx=[110,190],cy=70;const line=(x1,y1,x2,y2,w)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1e293b" stroke-width="${w||2.4}" stroke-linecap="round"/>`;
  const t=(x,y,s)=>`<text x="${x}" y="${y+5}" font-size="15" font-weight="800" text-anchor="middle" fill="#0f172a">${s}</text>`;
  return`<svg viewBox="0 0 300 140" style="width:100%;max-width:300px;display:block;margin:4px auto;background:#fff;border-radius:10px;border:1px solid #e2e8f0">${line(110,70,190,70)}${line(110,64,190,64)}${line(110,70,70,34)}${line(110,70,70,106)}${line(190,70,230,34)}${line(190,70,230,106)}${t(52,26,a)}${t(52,118,b)}${t(248,26,c)}${t(248,118,d)}</svg>`}
const EZSET=['H','CH3','Cl','Br','F','OH','I'];
const MIX_NAMES={nombra:'Nombra el compuesto',formula:'Escribe la fórmula',carbono:'Clasifica el carbono',mf:'Fórmula molecular',ins:'Insaturaciones',clase:'Familia o grupo funcional',corrige:'Detecta el error',ez:'Isomería geométrica',dieno:'Tipo de dieno',isom:'Isomería funcional',prio:'Prioridad de grupos',mc:'Concepto',esp:'Nombra el compuesto',build:'Construye la molécula',alc:'Clase de alcohol',am:'Clase de amina',par:'Nombre común ↔ IUPAC',ester:'Ácido y alcohol de origen',am:'Clase de amina'};
const T={};
const item=(kind,q,fig,o,ok,why,extra)=>Object.assign({kind,q,fig:fig||'',o,ok,why},extra||{});
T.N=(r,a,x)=>{const S=gen(r,a),R=nameOf(S,x&&x.omp?{omp:true}:undefined),c=R.name;const d=dists(S,r,c,a,(T,w)=>nm(T,{worst:!!w,omp:!!(x&&x.omp)}));const pl=place(r,c,d);
  let why=R.why||'';if(R.triv)why+=(why?' ':'')+'Nombre común aceptado: «'+R.triv+'».';return item('nombra',x&&x.q||'¿Cuál es el nombre IUPAC de este compuesto?',figOf(S,0,x&&x.only),pl.o,pl.ok,'Se llama «'+c+'». '+why,{S,txt:semi(S)})};
T.F=(r,a)=>{const S=gen(r,a),c=nm(S);const co=desc(S);const set=new Set([co]);const d=[];const okT=T=>{try{return nm(T)!==c}catch(e){return false}};shuf(r,muts(S,r)).forEach(T=>{const v=desc(T);if(okT(T)&&!set.has(v)&&d.length<3){set.add(v);d.push(v)}});let g=0;while(d.length<3&&g++<40){const T=gen(r,a),v=desc(T);if(okT(T)&&!set.has(v)){set.add(v);d.push(v)}}
  const pl=place(r,co,d);return item('formula','¿Cuál es la estructura de «'+c+'»?','',pl.o,pl.ok,'«'+c+'» corresponde a: '+co+'.',{txt:c})};
T.K=(r,a)=>{const S=gen(r,a);const i=ri(r,1,S.n),k=Math.min(4,nbr(S,i))-1;const o=KL.slice();return item('carbono','El carbono marcado con el círculo rojo es…',figOf(S,i),o,Math.max(0,k),'Ese carbono está unido a '+nbr(S,i)+' átomo'+(nbr(S,i)===1?'':'s')+' de carbono, por eso es '+KL[Math.max(0,k)].toLowerCase()+'.',{txt:semi(S),fixed:1})};
T.MF=(r,a)=>{const S=gen(r,a),t=atomsOf(S),c=formulaTxt(t);const d=new Set();[['H',2],['H',-2],['C',1],['C',-1],['H',4],['O',1]].forEach(([e,k])=>{const u=Object.assign({},t);u[e]=Math.max(0,(u[e]||0)+k);const v=formulaTxt(u);if(v!==c)d.add(v)});const pl=place(r,c,shuf(r,Array.from(d)).slice(0,3));
  return item('mf','¿Cuál es la fórmula molecular de «'+nm(S)+'»?',figOf(S),pl.o,pl.ok,'Se cuentan los átomos de la estructura: '+c+'.',{S})};
T.INS=(r,a)=>{const S=gen(r,a),t=atomsOf(S),v=insat(t);const c=String(v);const pl=place(r,c,[v+1,Math.max(0,v-1),v+2].filter(x=>x!==v).map(String).slice(0,3).concat(v===0?['3']:[]).slice(0,3));
  return item('ins','¿Cuántas insaturaciones (dobles enlaces, triples ×2 y anillos) tiene '+formulaTxt(t)+'?',figOf(S),pl.o,pl.ok,'Insaturaciones = (2C + 2 + N − H − X)/2 = '+v+'.',{S})};
T.CL=(r,a)=>{const S=gen(r,a),f=famOf(S);const d=shuf(r,FAMS.filter(x=>x!==f)).slice(0,3);const pl=place(r,f,d);return item('clase','¿A qué familia orgánica pertenece este compuesto?',figOf(S),pl.o,pl.ok,'Es '+f.toLowerCase()+': '+nm(S)+'.',{S})};
T.COR=(r,a,x)=>{const S=gen(r,a),R=nameOf(S),c=R.name;const OP=['Numeró desde el extremo equivocado','Ordenó mal los sustituyentes (no es alfabético)','Olvidó el prefijo multiplicador (di-, tri-…)','El nombre es correcto'];let err=3,shown=c;const mul=/(\d(?:,\d)+)-(di|tri|tetra|penta)(?=[a-zñ])/;
  const want=x&&x.err!=null?x.err:ri(r,0,3);const tries=[want,0,1,2,3];for(const t of tries){if(t===0&&R.worst&&R.worst!==c){err=0;shown=R.worst;break}if(t===1&&R.alf){err=1;shown=R.alf;break}if(t===2&&mul.test(c)){err=2;shown=c.replace(mul,'$1-');break}if(t===3){err=3;shown=c;break}}
  const w=['Se numera por el extremo que da los menores localizadores al grupo principal, enlaces múltiples y sustituyentes: el nombre correcto es «'+c+'».','Los sustituyentes se citan en orden alfabético (sin contar di-, tri-, ni sec-/ter-): el nombre correcto es «'+c+'».','Cuando un sustituyente se repite se usa di-, tri-, tetra-…: el nombre correcto es «'+c+'».','Está bien escrito: cumple numeración, orden alfabético y multiplicadores.'][err];
  return item('corrige','Un compañero nombró este compuesto «'+shown+'». ¿Qué error cometió?',figOf(S),OP,err,w,{S,fixed:1})};
T.EZ=(r,a)=>{const m=a==='ct'?'ct':'ez';let A,B,C,D;
  if(m==='ez'){do{[A,B,C,D]=[pick(r,EZSET),pick(r,EZSET),pick(r,EZSET),pick(r,EZSET)]}while(A===B||C===D);const hiL=W[A]>W[B]?'T':'B',hiR=W[C]>W[D]?'T':'B',z=hiL===hiR;const o=['Z','E','R','S'];
    return item('ez','Según las prioridades de Cahn–Ingold–Prelog (mayor número atómico), el isómero mostrado es…',sEZ(A,B,C,D),o,z?0:1,'En cada carbono el sustituyente de mayor número atómico es '+(W[A]>W[B]?A:B)+' (izquierda) y '+(W[C]>W[D]?C:D)+' (derecha); están '+(z?'del mismo lado → Z (zusammen)':'en lados opuestos → E (entgegen)')+'.',{fixed:1})}
  const X=pick(r,['CH3','Cl','Br']);const iso=r()<.7;if(iso){const same=r()<.5;[A,B,C,D]=[X,'H',same?X:'H',same?'H':X];const cis=same;return item('ez','Los dos grupos «'+X+'» están '+(cis?'del mismo lado':'en lados opuestos')+' del doble enlace. Es el isómero…',sEZ(A,B,C,D),['cis','trans','No presenta isomería cis/trans','Es un alcano'],cis?0:1,cis?'Mismo lado del doble enlace: cis.':'Lados opuestos: trans.',{fixed:1})}
  [A,B,C,D]=[X,X,X,'H'];return item('ez','¿Qué tipo de isomería geométrica presenta este alqueno?',sEZ(A,B,C,D),['cis','trans','No presenta isomería cis/trans','Es un alcano'],2,'Uno de los carbonos del doble enlace tiene dos sustituyentes iguales (' +X+' y '+X+'): no puede haber isomería cis/trans.',{fixed:1})};
T.DI=(r,a)=>{const S=gen(r,a),ks=Object.keys(S.b).filter(i=>S.b[i]===2).map(Number).sort((x,y)=>x-y);const dd=ks[1]-ks[0],t=dd===1?1:dd===2?0:2;const o=['Conjugado','Acumulado','Aislado','No es un dieno'];
  return item('dieno','Los dos dobles enlaces de «'+nm(S)+'» están…',figOf(S),o,t,['Separados por un solo enlace sencillo: conjugados.','Compartiendo un carbono (C=C=C): acumulados.','Separados por dos o más enlaces sencillos: aislados.'][t]+' Dobles enlaces en C'+ks[0]+' y C'+ks[1]+'.',{S,fixed:1})};
T.ISO=(r,a)=>{const n=a||ri(r,3,6);const ald=nm({t:'chain',n,s:{},b:{},e2:'CHO'}),ket=n===3?'propanona':nm({t:'chain',n,s:{[n>4?3:2]:['oxo']},b:{}});const alc=nm({t:'chain',n,s:{2:['OH']},b:{}});
  const d=[alc,nm({t:'chain',n:n+1,s:{},b:{},e2:'CHO'}),nm({t:'chain',n,s:{},b:{},e2:'COOH'})];const pl=place(r,ket,d);
  return item('isom','¿Cuál de estos compuestos es isómero funcional de «'+ald+'»?',`<div style="${FS}">${semi({t:'chain',n,s:{},b:{},e2:'CHO'})}</div>`,pl.o,pl.ok,'Los aldehídos y las cetonas con igual número de carbonos tienen la misma fórmula (C'+n+'H'+2*n+'O): '+ald+' y '+ket+' son isómeros.')};
T.PRI=(r,a)=>{const L=shuf(r,a.slice()).slice(0,2);const hi=GRP[L[0]].p<GRP[L[1]].p?L[0]:L[1];const NM={COOH:'ácido carboxílico',COCl:'haluro de acilo',CONH2:'amida',CN:'nitrilo',CHO:'aldehído',oxo:'cetona',OH:'alcohol',SH:'tiol',NH2:'amina'};const pl=place(r,NM[hi],[NM[L[0]===hi?L[1]:L[0]],'Ninguno: se elige por orden alfabético','Los dos por igual'].slice(0,3));
  return item('prio','En una molécula con un grupo '+NM[L[0]]+' y un grupo '+NM[L[1]]+', ¿cuál se nombra como grupo principal (sufijo)?','',pl.o,pl.ok,'La prioridad decrece: ácido > éster/haluro de acilo > amida > nitrilo > aldehído > cetona > alcohol > amina. Gana el '+NM[hi]+'.')};
T.AL=(r,a,x)=>{const S=gen(r,a||'ol_s');x=x||{};const is=c=>x.code==='X'?['F','Cl','Br','I'].includes(c):c===(x.code||'OH');const p=+Object.keys(S.s).find(q=>(S.s[q]||[]).some(is));const k=nbr(S,p);const w=x.code==='X'?'haluro':'alcohol';
  const o=x.code==='X'?['Primario','Secundario','Terciario','Es un alcohol']:['Primario','Secundario','Terciario','No es un alcohol'];return item('alc','Este '+w+', según el carbono que lleva el '+(x.code==='X'?'halógeno':'–OH')+', es…',figOf(S),o,Math.min(3,k)-1,'El carbono que lleva el '+(x.code==='X'?'halógeno':'–OH')+' está enlazado a '+k+' carbono(s): '+w+' '+['primario','secundario','terciario'][Math.min(3,k)-1]+'. Nombre: '+nm(S)+'.',{S,fixed:1})};
T.AM=(r)=>{const n=ri(r,1,3),S=SP.amine(r,n);return item('am','Según el número de grupos unidos al nitrógeno, esta amina es…',`<div style="${FS}">${amSemi(S)}</div>`,['Primaria','Secundaria','Terciaria','Un amoníaco'],n-1,'Amina primaria = 1 grupo orgánico en N; secundaria = 2; terciaria = 3. Aquí hay '+n+': '+['primaria','secundaria','terciaria'][n-1]+' ('+nameOf(S).name+').',{txt:amSemi(S),fixed:1})};
T.RC=(r)=>{let rn,m;do{rn=ri(r,3,6);m=ri(r,1,8)}while(rn===m);const S={t:'ringchain',rn,m},R=nameOf(S),c=R.name;const set=new Set([c]),d=[];const alt=nameOf({t:'ringchain',rn:m<=8&&m>=3?m:rn,m:rn}).name;[alt,nameOf({t:'ringchain',rn,m:rn===m?m+1:(m>rn?rn-1||1:rn+1)}).name,nameOf({t:'ringchain',rn:Math.min(6,rn+1),m}).name,nameOf({t:'ringchain',rn,m:Math.max(1,m+1)}).name,nameOf({t:'ringchain',rn:Math.max(3,rn-1),m}).name].forEach(v=>{if(!set.has(v)&&d.length<3){set.add(v);d.push(v)}});
  const pl=place(r,c,d);return item('nombra','Regla escolar: es compuesto principal la parte con MÁS carbonos. ¿Cómo se llama?',`<div style="${FS}">${semi(S)}</div>`,pl.o,pl.ok,'«'+c+'». '+R.why,{txt:semi(S)})};
const AMK={Me:'CH3',Et:'CH2CH3',Pr:'CH2CH2CH3',iPr:'CH(CH3)2',Bu:'CH2CH2CH2CH3',tBu:'C(CH3)3',Ph:'C6H5'};
const SP={ether:r=>{const p=['Me','Et','Pr','iPr','Bu','tBu','Ph'];const a=pick(r,p);let b=pick(r,p);if(a==='Ph'&&b==='Ph')b='Me';return{t:'ether',r:[a,b]}},
 amine:(r,k)=>{const p=['Me','Et','Pr','iPr','Bu'];const n=k||ri(r,1,3);const o=[];for(let i=0;i<n;i++)o.push(pick(r,p));return{t:'amine',r:o}},
 ester:r=>({t:'ester',ac:{t:'chain',n:ri(r,1,5),s:{},b:{},e2:'COOH'},r:pick(r,['Me','Et','Pr','iPr','Bu'])}),
 anhid:r=>({t:'anhid',a:ri(r,2,5),b:r()<.5?0:ri(r,2,5)}),
 amidaN:r=>({t:'amidaN',n:ri(r,2,6),nr:Array.from({length:ri(r,1,2)},()=>pick(r,['Me','Et']))}),
 sal:r=>({t:'sal',n:ri(r,1,6),m:pick(r,['Na','K','Ca','Li'])}),
 anil:r=>({t:'anil',s:{[ri(r,2,6)]:pick(r,['Me','Cl','Br','NO2'])},nr:r()<.5?[pick(r,['Me','Et'])]:[]})};
function fixSp(S){if(S.t==='anhid'&&!S.b)S.b=S.a;return S}
const spSemi=S=>{if(S.t==='ester'){const a=semi(Object.assign({},S.ac,{e2:undefined}));return(S.ac.n>1?a.replace(/CH3$/,'CH3'):'')+'';}return semi(S)};
function esterSemi(S){const n=S.ac.n;const ac=n===1?'H':'CH3'+'CH2'.repeat(Math.max(0,n-2));const R={Me:'CH3',Et:'CH2CH3',Pr:'CH2CH2CH3',iPr:'CH(CH3)2',Bu:'CH2CH2CH2CH3'}[S.r];return(n===1?'H':ac)+'COO–'+R}
function amSemi(S){const R=c=>AMK[c];const r=S.r;return r.length===1?R(r[0])+'–NH2':r.length===2?R(r[0])+'–NH–'+R(r[1]):'N('+r.map(R).join(')(')+')'}
function amidSemi(S){const c='CH3'+'CH2'.repeat(Math.max(0,S.n-2))+'C(=O)';const rs=S.nr.map(x=>AMK[x]);return c+'–N'+(rs.length===1?'H–'+rs[0]:'('+rs[0]+')'+(rs[1]?'('+rs[1]+')':'(H)')).replace('N(','N(')}
function anhSemi(S){const a=n=>'CH3'+'CH2'.repeat(n-2)+'CO';return a(S.a)+'–O–'+a(S.b)}
function etherSemi(S){const R=c=>c==='Ph'?'C6H5':AMK[c];return R(S.r[0])+'–O–'+R(S.r[1])}
const SEMIS={ether:etherSemi,amine:amSemi,ester:esterSemi,anhid:anhSemi,amidaN:amidSemi,sal:S=>N.semi(S),anil:S=>'C6H5NH2 (anilina) con '+Object.keys(S.s).map(p=>SUB[S.s[p]].f+' en C'+p).join(', ')+(S.nr.length?'; N–'+SUB[S.nr[0]].f:'')};
T.S=(r,a,x)=>{const k=typeof a==='string'?a:a.k;const mk=()=>{const S=fixSp(SP[k](r,x&&x.n));return S};const S=mk();const R=nameOf(S);const common=x&&x.common&&R.common;const c=common?R.common:R.name;
  const set=new Set([c]);const d=[];let g=0;while(d.length<3&&g++<80){const V=mk();const v=common?nameOf(V).common:nameOf(V).name;if(v&&!set.has(v)){set.add(v);d.push(v)}}
  const pl=place(r,c,d);const sem=SEMIS[k](S);return item('esp',x&&x.q||(common?'¿Cuál es el nombre común (radical + función) de este compuesto?':'¿Cuál es el nombre IUPAC de este compuesto?'),`<div style="${FS}">${sem}</div>`,pl.o,pl.ok,'Nombre '+(common?'común':'IUPAC')+': «'+c+'»'+(k==='amine'&&R.fn?' ('+R.fn+')':'')+'.',{txt:sem,S})};
T.RET=(r,a)=>{const S=SP.ester(r);const ac=nameOf(S.ac).name,alc=({Me:'metanol',Et:'etanol',Pr:'propan-1-ol',iPr:'propan-2-ol',Bu:'butan-1-ol'})[S.r];const c=ac+' + '+alc;const set=new Set([c]),d=[];let g=0;while(d.length<3&&g++<60){const V=SP.ester(r);const v=nameOf(V.ac).name+' + '+({Me:'metanol',Et:'etanol',Pr:'propan-1-ol',iPr:'propan-2-ol',Bu:'butan-1-ol'})[V.r];if(!set.has(v)){set.add(v);d.push(v)}}
  const pl=place(r,c,d);return item('ester','Al hidrolizar el éster «'+nameOf(S).name+'» se obtienen…',`<div style="${FS}">${esterSemi(S)}</div>`,pl.o,pl.ok,'Éster + agua → ácido + alcohol: '+c+'.')};
T.MC=(r,q,o,why)=>{const c=o[0],pl=place(r,c,o.slice(1));return item('mc',q,'',pl.o,pl.ok,why||'')};
T.PAR=(r,pairs)=>{const pr=pick(r,pairs),dir=r()<.5;const q=dir?'El nombre sistemático (IUPAC) de «'+pr[0]+'» es…':'El nombre común aceptado de «'+pr[1]+'» es…';const c=dir?pr[1]:pr[0];const d=shuf(r,pairs.filter(x=>x!==pr)).slice(0,3).map(x=>dir?x[1]:x[0]);const pl=place(r,c,d);return item('par',q,'',pl.o,pl.ok,'«'+pr[0]+'» es el nombre común de «'+pr[1]+'».')};
T.B=(r,a,x)=>{const S=gen(r,a),R=nameOf(S);return item('build','Construye la molécula llamada «'+R.name+'».','',[],0,'La estructura es: '+(S.t==='chain'?semi(S):desc(S))+'.',{build:1,S,target:R.name,pre:typeof a==='string'?PS[a]:a,txt:desc(S)})};
function mkItem(r,d){const [k,a,x]=d;if(!T[k])throw new Error('Tipo de ejercicio '+k);
  return T[k](r,d[1],d[2],d[3])}
function genItems(descs,n,off){return descs.map((d,i)=>{const r=rng((n*1009+i*37+(off||0)*7919+13)>>>0);let it=null,g=0;while(!it&&g++<5){try{it=mkItem(r,d);if(it&&!it.build&&(it.o.length<2||new Set(it.o).size!==it.o.length))it=null}catch(e){it=null}}
  if(it){if(it.S&&!it.txt)it.txt=it.S.t==='chain'?semi(it.S):desc(it.S)}
  if(!it)throw new Error('No se pudo generar el ejercicio '+(i+1)+' del laboratorio '+n+' ('+d[0]+','+JSON.stringify(d[1])+')');return it})}
/* ---------- el motor de mesa ---------- */
const btn='background:#7c3aed;color:#fff;padding:9px 12px;border-radius:10px;font-weight:800;font-size:13.5px;margin:3px 4px 3px 0;text-align:left';
const sel='padding:5px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:12.5px;max-width:100%';
const CODES=(p)=>{const L=[];(p.pool||[]).forEach(c=>L.push(c));(p.g||[]).forEach(([c])=>{if(!L.includes(c))L.push(c)});(p.codes||[]).forEach(c=>{if(!L.includes(c))L.push(c)});return L};
function buildUI(box,it,done){const p=it.pre,k=p.k||'chain';let n=k==='ring'?6:4,tries=0;const ends=(p.ends||[]).join('+').split('+').filter((x,i,a)=>x&&a.indexOf(x)===i);const codes=CODES(p).filter(c=>!['Me'].includes(c)||true);
  const opt=(list,cur)=>list.map(v=>`<option value="${v[0]}"${v[0]===cur?' selected':''}>${v[1]}</option>`).join('');
  const SUBO=[['','—']].concat(codes.map(c=>[c,SUB[c].f+' ('+SUB[c].nm+')']));
  const S2=()=>{if(k==='chain'){const S={t:'chain',n,s:{},b:{}};for(let i=1;i<=n;i++){[0,1].forEach(j=>{const v=box.querySelector(`[data-s="${i}-${j}"]`);if(v&&v.value){if(v.value.startsWith('e:')){if(i===1)S.e1=v.value.slice(2);else S.e2=v.value.slice(2)}else(S.s[i]=S.s[i]||[]).push(v.value)}});if(i<n){const b=box.querySelector(`[data-b="${i}"]`);if(b&&+b.value>1)S.b[i]=+b.value}}return S}
    if(k==='ring'){const S={t:'ring',n,s:{},d:[]};for(let i=1;i<=n;i++){const v=box.querySelector(`[data-s="${i}-0"]`);if(v&&v.value)(S.s[i]=S.s[i]||[]).push(v.value);const b=box.querySelector(`[data-d="${i}"]`);if(b&&b.checked)S.d.push(i)}return S}
    const S={t:'benz',s:{}};for(let i=1;i<=6;i++){const v=box.querySelector(`[data-s="${i}-0"]`);if(v&&v.value)S.s[i]=v.value}return S};
  const draw=()=>{const cols=[];for(let i=1;i<=(k==='benz'?6:n);i++){const opts=SUBO.concat(k==='chain'&&(i===1||i===n)?ends.map(e=>['e:'+e,'extremo: '+ENDA[e].f]):[]);
      cols.push(`<div style="display:flex;flex-direction:column;gap:3px;align-items:center;font-size:11px;color:#475569"><b>C${i}</b><select data-s="${i}-0" style="${sel}">${opt(opts)}</select>${k==='chain'&&p.gem?`<select data-s="${i}-1" style="${sel}">${opt(SUBO)}</select>`:''}${k==='chain'&&i<n&&(p.dbl||p.tpl)?`<select data-b="${i}" style="${sel}"><option value="1">C–C</option>${p.dbl?'<option value="2">C=C</option>':''}${p.tpl?'<option value="3">C≡C</option>':''}</select>`:''}${k==='ring'&&p.dbl?`<label style="font-size:11px"><input type="checkbox" data-d="${i}"> =C${i%n+1}</label>`:''}</div>`)}
    box.innerHTML=`<div style="font-size:13px;margin-bottom:6px">${k==='benz'?'':'Número de carbonos: <select id="b_n" style="'+sel+'">'+Array.from({length:k==='ring'?6:11},(_,i)=>i+(k==='ring'?3:2)).map(v=>`<option value="${v}"${v===n?' selected':''}>${v}</option>`).join('')+'</select>'}</div><div style="display:flex;flex-wrap:wrap;gap:8px">${cols.join('')}</div><div id="b_pv" style="margin-top:6px"></div><div style="margin-top:8px"><button id="b_ck" style="${btn};background:#0d9488">Comprobar mi estructura</button><button id="b_sol" style="${btn};background:#64748b">Rendirme y ver la solución</button></div><div id="b_fb" style="margin-top:6px;font-size:13px"></div>`;
    const nsel=box.querySelector('#b_n');if(nsel)nsel.onchange=()=>{n=+nsel.value;draw()};
    const pv=()=>{const S=S2();box.querySelector('#b_pv').innerHTML=S.t==='chain'?`<div style="${FS}">${semi(S)}</div>`+svg(S):svg(S)};box.querySelectorAll('select,input').forEach(x=>x.addEventListener('change',pv));pv();
    box.querySelector('#b_ck').onclick=()=>{const S=S2();const fb=box.querySelector('#b_fb');if(S.t==='chain'){for(let i=1;i<=S.n;i++)if(N.carbonFree(S,i)<0){fb.innerHTML='<span style="color:#b91c1c;font-weight:800">❌ El carbono C'+i+' tiene más de 4 enlaces. Quita un grupo o cambia el enlace.</span>';return}}
      tries++;let got;try{got=nameOf(S).name}catch(e){got='?'}if(got===it.target){fb.innerHTML='<span style="color:#15803d;font-weight:800">✅ ¡Correcto!</span> Tu estructura se llama «'+got+'».';box.querySelectorAll('select,input').forEach(x=>x.disabled=true);done(tries<=2)}else{fb.innerHTML='<span style="color:#b91c1c;font-weight:800">❌ Todavía no.</span> Tu estructura se llama «'+got+'»; debe llamarse «'+it.target+'». Revisa posiciones y cantidades.'}};
    box.querySelector('#b_sol').onclick=()=>{box.querySelector('#b_fb').innerHTML='<span style="color:#b91c1c;font-weight:800">Solución:</span> '+it.txt;box.querySelectorAll('select,input,#b_ck').forEach(x=>x.disabled=true);done(false)};
    box._set=T2=>{if(k!=='benz'&&(T2.n!==n)){n=T2.n;draw()}for(let i=1;i<=(k==='benz'?6:n);i++){const a=k==='benz'?(T2.s[i]?[T2.s[i]]:[]):(T2.s[i]||[]);const e1=k==='chain'&&i===1&&T2.e1?'e:'+T2.e1:null,e2=k==='chain'&&i===T2.n&&T2.e2?'e:'+T2.e2:null;const vals=[e1||e2||a[0]||'',a[1]||''];[0,1].forEach(j=>{const v=box.querySelector(`[data-s="${i}-${j}"]`);if(v){v.value=vals[j]}});if(k==='chain'&&i<T2.n){const b=box.querySelector(`[data-b="${i}"]`);if(b)b.value=T2.b[i]||1}if(k==='ring'){const b=box.querySelector(`[data-d="${i}"]`);if(b)b.checked=(T2.d||[]).includes(i)}}pv()};};
  draw();return box}
const nomen=(el,cfg,ctx)=>{const descs=cfg.items;let S={k:0,res:[],off:0,items:genItems(descs,cfg.n,0),fin:false,t0:Date.now()};
  base(el,ctx,`<div style="font-size:13px;margin-top:6px;line-height:1.5">${cfg.intro||'Resuelve cada ejercicio del taller. Cada respuesta se corrige al instante y explica la regla usada.'}</div><div id="nm_prog" style="margin-top:8px;display:flex;flex-wrap:wrap;gap:4px"></div><div id="nm_sc" style="margin-top:8px;font-size:13px;font-weight:800"></div>`,`<div id="nm_card"></div>`,'');
  const card_=$(el,'#nm_card'),prog=$(el,'#nm_prog'),sc=$(el,'#nm_sc');
  const upd=()=>{prog.innerHTML=S.items.map((_,i)=>`<span style="width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#fff;background:${S.res[i]===true?'#16a34a':S.res[i]===false?'#dc2626':i===S.k?'#7c3aed':'#94a3b8'}">${i+1}</span>`).join('');const g=S.res.filter(x=>x===true).length;sc.textContent='Aciertos: '+g+' de '+S.res.length+' respondidos'};
  const finish=()=>{S.fin=true;const g=S.res.filter(x=>x===true).length,t=S.items.length;const bad=S.items.map((it,i)=>S.res[i]?null:`<li style="margin-top:4px"><b>${i+1}.</b> ${it.build?it.target:it.o[it.ok]} — <span style="color:#475569">${it.why}</span></li>`).filter(Boolean);
    card_.innerHTML=`<div style="${card};background:${g>=Math.ceil(t*.6)?'#f0fdf4':'#fffbeb'}"><b>🏆 Taller terminado: ${g} de ${t} aciertos (${Math.round(g/t*100)} %).</b>${cfg.timer?` <span style="font-size:13px">⏱️ Tiempo: ${Math.round((Date.now()-S.t0)/1000)} s</span>`:''}<div style="font-size:13px;margin-top:6px">${g===t?'¡Perfecto! Dominas esta regla.':g>=Math.ceil(t*.6)?'Buen resultado. Repasa los ejercicios que fallaste:':'Todavía te falta práctica. Repasa las reglas y pulsa «Otra serie» para volver a intentarlo con ejercicios nuevos:'}</div>${bad.length?`<ul style="font-size:12.5px;padding-left:18px;margin:6px 0">${bad.join('')}</ul>`:''}<button id="nm_otra" style="${btn};background:#0d9488">🔁 Otra serie de ejercicios</button></div>`;
    ctx.act('todo_ok');ctx.obs('Taller: '+g+'/'+t+' aciertos');$(el,'#nm_otra').onclick=()=>{S.off++;S.items=genItems(descs,cfg.n,S.off);S.k=0;S.res=[];S.fin=false;S.t0=Date.now();ctx.act('serie');draw()};upd()};
  const answer=(ok,short)=>{S.res[S.k]=ok;ctx.act('ejer');if(ok)ctx.act('item_ok');ctx.obs('Ejercicio '+(S.k+1)+': '+(ok?'✔':'✘')+' '+short);upd()};
  const draw=()=>{if(S.k>=S.items.length){finish();return}const it=S.items[S.k];upd();
    const head=`<div style="${card}"><div style="font-size:12px;font-weight:800;color:#7c3aed">Ejercicio ${S.k+1} de ${S.items.length} · ${MIX_NAMES[it.kind]||''}</div><div style="font-size:14px;margin:6px 0;font-weight:700">${it.q}</div>${it.fig}`;
    if(it.build){card_.innerHTML=head+`<div id="nm_bd" style="margin-top:6px"></div><div id="nm_nx_w" style="margin-top:6px"></div></div>`;const bx=$(el,'#nm_bd');buildUI(bx,it,ok=>{answer(ok,'construye «'+it.target+'»');$(el,'#nm_nx_w').innerHTML=`<div style="font-size:13px;margin-bottom:6px">${it.why}</div><button id="nm_nx" style="${btn};background:#16a34a">${S.k+1>=S.items.length?'Ver resultado ▶':'Siguiente ▶'}</button>`;$(el,'#nm_nx').onclick=()=>{S.k++;draw()}});S.bx=bx;return}
    card_.innerHTML=head+`<div style="margin-top:6px">${it.o.map((o,j)=>`<button data-j="${j}" style="${btn}">${o}</button>`).join(' ')}</div><div id="nm_fb" style="margin-top:6px;font-size:13px;line-height:1.5"></div></div>`;
    card_.querySelectorAll('button[data-j]').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,ok=j===it.ok;card_.querySelectorAll('button[data-j]').forEach(x=>{x.disabled=true;if(+x.dataset.j===it.ok)x.style.background='#16a34a';else if(x===b)x.style.background='#dc2626'});
      $(el,'#nm_fb').innerHTML=`<span style="color:${ok?'#15803d':'#b91c1c'};font-weight:800">${ok?'✅ Correcto.':'❌ No es esa.'}</span> ${it.why} <button id="nm_nx" style="${btn};background:#16a34a">${S.k+1>=S.items.length?'Ver resultado ▶':'Siguiente ▶'}</button>`;answer(ok,it.o[j]);$(el,'#nm_nx').onclick=()=>{S.k++;draw()}})};
  draw();
  return{reset(){S={k:0,res:[],off:0,items:genItems(descs,cfg.n,0),fin:false,t0:Date.now()};draw()},pause(){},async auto(){let g=0;while(!S.fin&&g++<50){const it=S.items[S.k];if(!it){break}if(it.build){S.bx._set(it.S);$(el,'#b_ck').click()}else card_.querySelector(`button[data-j="${it.ok}"]`).click();$(el,'#nm_nx').click()}}}};
window.QNOM2={PS,T,gen,genItems,mkItem,nomen,famOf,desc,buildUI,btn,FS,dists,place,nm,figOf,nbr,SP};
const init=()=>{if(!window.QMOT)return false;window.QMOT.nom=(el,cfg,ctx)=>{const h=nomen(el,cfg,ctx);window.QNOM._h=h;return h};return true};
if(!init()){const t=setInterval(()=>{if(init())clearInterval(t)},50)}
window.QUI_NOM=1;
})();
