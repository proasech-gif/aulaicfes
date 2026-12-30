/* AULA360 · Módulo Primaria (Preescolar a 5°) — niño y docente */
(function(){
const Z={v:'home',g:null,area:null,act:null,items:[],i:0,ok:0,lock:0,tm:null,prog:{},voz:true,cargado:0,rows:null,gsel:1};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GL=['Preescolar','Primero','Segundo','Tercero','Cuarto','Quinto'];
const AREAS={mat:['🔢','Matemáticas','#2563eb'],len:['📖','Lenguaje','#dc2626'],cie:['🔬','Ciencias naturales','#16a34a'],ing:['🔤','Inglés','#7c3aed'],soc:['🏘️','Sociales','#ea580c'],art:['🎨','Artística','#db2777'],mus:['🎵','Música','#0891b2'],dan:['💃','Danza y baile','#c026d3'],tea:['🎭','Teatro','#b45309'],efi:['⚽','Educación física','#65a30d'],tec:['💻','Tecnología e informática','#475569']};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const OBJ=['🍎','⭐','🐟','🎈','🚗','🌸','🐥','⚽','🍓','🦋'];
const NW=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte'];
const isEst=()=>M&&M.role==='est';
const D=()=>(window.PRIM_D&&PRIM_D.acts)||[];
const grado=()=>Z.g;

/* ── Generadores de preguntas ── */
function mk(q,ok,bad,o){o=o||{};const opts=shuf([ok].concat(bad.filter((x,i,a)=>String(x)!==String(ok)&&a.indexOf(x)===i).slice(0,2)).map(String));return Object.assign({q,opts,ok:opts.indexOf(String(ok))},o)}
function cerca(n,max){const c=[n+10,n-10,n+1,n-1,n+100,n-100].filter(x=>x>=0&&x!==n);return shuf(c)}
function malos(n,min,max,k){const s=new Set();let t=0;while(s.size<k&&t++<60){const x=n+R(-3,3);if(x!==n&&x>=min&&x<=max)s.add(x)}let x=min;while(s.size<k){if(x!==n)s.add(x);x++}return[...s]}
const GEN={
 contar(p){const n=R(p.min||1,p.max),o=pick(OBJ);return mk('¿Cuántos hay?',n,malos(n,0,p.max+2,2),{big:Array(n).fill(o).join(' '),say:'¿Cuántos hay?',num:1})},
 numeral(p){const n=R(0,p.max);return mk('Toca el número '+NW[n],n,malos(n,0,p.max,2),{big:'',say:'Toca el número '+NW[n],num:1,qq:'¿Cuál es el número '+n+'?',showq:'Toca el número '+NW[n]})},
 masmenos(p){const a=R(1,p.max);let b=R(1,p.max);if(b===a)b=a%p.max+1;const o=pick(OBJ),mas=Math.random()<.6,A=Array(a).fill(o).join(''),B=Array(b).fill(o).join(''),ok=mas?(a>b?A:B):(a<b?A:B);return Object.assign(mk(mas?'¿Dónde hay MÁS?':'¿Dónde hay MENOS?',ok,[a>b?B:A]),{emoOpts:1,say:mas?'¿Dónde hay más?':'¿Dónde hay menos?'})},
 patron(){const e=shuf(['🔴','🔵','🟡','🟢','⭐','🌙','🍎','🐟']),a=e[0],b=e[1],c=e[2],t=pick(['AB','AB','ABB','AAB']);const m={A:a,B:b},s=t.split('').map(x=>m[x]),L=s.length,seq=[];for(let i=0;i<L*3-1;i++)seq.push(s[i%L]);const ok=s[(L*3-1)%L];return Object.assign(mk('¿Qué sigue?',ok,[a,b,c].filter(x=>x!==ok)),{big:seq.join(' ')+' ❓',emoOpts:1,say:'¿Qué sigue?'})},
 sumar(p){const a=R(1,p.max-1),b=R(1,p.max-a),o=pick(OBJ),vis=p.vis&&a+b<=10;return mk(a+' + '+b+' = ?',a+b,malos(a+b,0,p.max+1,2),{big:vis?Array(a).fill(o).join('')+' ➕ '+Array(b).fill(o).join(''):'',say:NW[a]+' más '+NW[b]+'. ¿Cuánto es?',num:1})},
 restar(p){const a=R(2,p.max),b=R(1,a-1),o=pick(OBJ),vis=p.vis&&a<=10;return mk(a+' − '+b+' = ?',a-b,malos(a-b,0,p.max,2),{big:vis?Array(a-b).fill(o).join('')+Array(b).fill('❌').join(''):'',say:NW[a]+' menos '+NW[b]+'. ¿Cuánto es?',num:1})},
 vecinos(p){const t=pick(['d','a','e']),n=R(2,p.max-1);if(t==='d')return mk('¿Qué número va DESPUÉS del '+n+'?',n+1,malos(n+1,0,p.max+1,2),{num:1,say:'¿Qué número va después del '+n+'?'});if(t==='a')return mk('¿Qué número va ANTES del '+n+'?',n-1,malos(n-1,0,p.max,2),{num:1,say:'¿Qué número va antes del '+n+'?'});return mk('¿Qué número va ENTRE el '+(n-1)+' y el '+(n+1)+'?',n,malos(n,0,p.max+1,2),{num:1,say:'¿Qué número va entre el '+(n-1)+' y el '+(n+1)+'?'})},
 mayor(p){const s=new Set();while(s.size<3)s.add(R(1,p.max));const v=[...s],may=Math.random()<.5;const ok=may?Math.max(...v):Math.min(...v);return mk(may?'¿Cuál es el número MAYOR?':'¿Cuál es el número MENOR?',ok,v.filter(x=>x!==ok),{num:1,say:may?'¿Cuál es el número mayor?':'¿Cuál es el número menor?'})},
 decenas(p){const n=R(11,p.max),d=Math.floor(n/10),u=n%10,dec=Math.random()<.5;return mk(dec?'¿Cuántas DECENAS tiene el '+n+'?':'¿Cuántas UNIDADES tiene el '+n+'?',dec?d:u,dec?[u,d+1,d>1?d-1:d+2]:[d,u+1,u>1?u-1:u+2],{big:String(n),num:1,say:dec?'¿Cuántas decenas tiene el '+n+'?':'¿Cuántas unidades tiene el '+n+'?'})},
 sumagr(p){const a=R(p.min,p.max),b=R(p.min,p.max),n=a+b;return mk(a+' + '+b+' = ?',n,cerca(n,p.max*2),{num:1,say:a+' más '+b+'. ¿Cuánto es?'})},
 restagr(p){let a=R(p.min,p.max),b=R(p.min,p.max);if(b>a)[a,b]=[b,a];const n=a-b;return mk(a+' − '+b+' = ?',n,cerca(n,p.max),{num:1,say:a+' menos '+b+'. ¿Cuánto es?'})},
 mult(p){const a=R(p.a[0],p.a[1]),b=R(2,p.b),n=a*b;return mk(a+' × '+b+' = ?',n,[n+a,n-a,n+b,n+1].filter(x=>x>0),{num:1,say:a+' por '+b+'. ¿Cuánto es?'})},
 dividir(p){const b=R(2,p.b),r=R(2,p.q),a=b*r;return mk(a+' ÷ '+b+' = ?',r,[r+1,r-1,r+2,b].filter(x=>x>0&&x!==r),{num:1,say:a+' dividido entre '+b+'. ¿Cuánto es?'})},
 valor(p){const n=R(p.min,p.max),d=String(n),pos=[['unidades',1],['decenas',2],['centenas',3],['unidades de mil',4]].filter(x=>x[1]<=d.length),w=pick(pos),dg=+d[d.length-w[1]];return mk('En el número '+n+', ¿qué cifra está en el lugar de las '+w[0].toUpperCase()+'?',dg,[0,1,2,3,4,5,6,7,8,9].filter(x=>x!==dg).sort(()=>Math.random()-.5),{big:String(n),num:1,say:'En el número '+n+', ¿qué cifra está en el lugar de las '+w[0]+'?'})},
 redondeo(p){const n=R(p.min,p.max),c=pick([10,100]),ok=Math.round(n/c)*c;return mk('Redondea '+n+' a la '+(c===10?'decena más cercana':'centena más cercana'),ok,[ok+c,ok-c,Math.floor(n/c)*c===ok?Math.ceil(n/c)*c+c:Math.floor(n/c)*c].filter(x=>x>=0&&x!==ok),{num:1,say:'Redondea '+n+' a la '+(c===10?'decena':'centena')+' más cercana'})},
 perim(p){const t=pick(p.t),L=R(2,12),b=R(2,12);let q,ok;if(t==='cuad'){q='Un cuadrado tiene lados de '+L+' cm. ¿Cuál es su PERÍMETRO?';ok=4*L}else if(t==='rect'){q='Un rectángulo mide '+L+' cm de largo y '+b+' cm de ancho. ¿Cuál es su PERÍMETRO?';ok=2*(L+b)}else if(t==='tri'){q='Un triángulo con 3 lados iguales de '+L+' cm. ¿Cuál es su PERÍMETRO?';ok=3*L}else{q='Un rectángulo mide '+L+' cm de largo y '+b+' cm de ancho. ¿Cuál es su ÁREA?';ok=L*b}return mk(q,ok+(t==='area'?' cm²':' cm'),[ok+2,ok-2,ok+L,t==='area'?2*(L+b):L*b].filter(x=>x!==ok).map(x=>x+(t==='area'?' cm²':' cm')),{num:1,say:q})},
 fracpint(p){const d=pick(p.d),k=R(1,d-1),big=Array(k).fill('🟩').concat(Array(d-k).fill('⬜')).join('');return mk('¿Qué fracción está pintada de verde?',k+'/'+d,[(d-k)+'/'+d,k+'/'+(d+1),(k+1)+'/'+d].filter(x=>x!==k+'/'+d),{big,num:1,say:'¿Qué fracción está pintada de verde?'})},
 sumdec(p){const a=R(11,89)/10,b=R(11,89)/10,n=Math.round((a+b)*10)/10,f=x=>x.toFixed(1).replace('.',',');return mk(f(a)+' + '+f(b)+' = ?',f(n),[f(n+.1),f(n-.1),f(n+1)],{num:1,say:f(a)+' más '+f(b)+'. ¿Cuánto es?'})},
 promedio(){const m=R(4,9),d=R(1,3),a=m-d,c=m+d,v=shuf([a,m,c]);return mk('¿Cuál es el PROMEDIO de '+v.join(', ')+'?',m,[m+1,m-1,m+2].filter(x=>x>0),{num:1,say:'¿Cuál es el promedio de '+v.join(', ')+'?'})},
 comp(p){let a=R(1,p.max),b=Math.random()<.15?a:R(1,p.max);const ok=a>b?'>':a<b?'<':'=';return mk('¿Qué signo va? '+a+' ___ '+b,ok,['>','<','='].filter(x=>x!==ok),{big:a+'   ❓   '+b,say:'¿Qué signo va entre '+a+' y '+b+'?',num:1})},
 dobles(p){if(Math.random()<.5){const n=R(1,p.max);return mk('¿Cuál es el DOBLE de '+n+'?',2*n,[2*n+1,2*n-1,n+2].filter(x=>x>0),{num:1,say:'¿Cuál es el doble de '+n+'?'})}const k=R(1,p.max);return mk('¿Cuál es la MITAD de '+2*k+'?',k,[k+1,k-1,2*k].filter(x=>x>0),{num:1,say:'¿Cuál es la mitad de '+2*k+'?'})},
 pares(p){const n=R(1,p.max),ok=n%2?'Impar':'Par';return mk('¿El número '+n+' es par o impar?',ok,[n%2?'Par':'Impar'],{big:String(n),say:'¿El número '+n+' es par o impar?'})},
 compl(p){const T=pick(p.t),a=R(1,T-1);return mk(a+' + ❓ = '+T,T-a,[T-a+1,T-a-1,T-a+2].filter(x=>x>0),{num:1,say:a+' más cuántos es igual a '+T+'?'})},
 monedas(p){const C=[100,200,500,1000],i=R(0,3);let j=R(0,3);if(j===i)j=(i+1)%4;const c1=R(1,4),c2=R(1,3),n=c1*C[i]+c2*C[j],f=x=>'$'+String(x).replace(/\B(?=(\d{3})+(?!\d))/g,'.'),q='Tengo '+c1+' moneda'+(c1>1?'s':'')+' de '+f(C[i])+' y '+c2+' de '+f(C[j])+'. ¿Cuánto dinero tengo?';return mk(q,f(n),[f(n+100),f(n-100),f(n+C[i])].filter(x=>x!==f(n)),{big:'🪙',say:q,num:1})},
 ecuac(p){const x=R(1,p.max),a=R(2,p.max),t=p.mul&&Math.random()<.5?2:R(0,1);let q;if(t===0)q='❓ + '+a+' = '+(x+a);else if(t===1)q=a+' + ❓ = '+(a+x);else{const b=R(2,9);q='❓ × '+b+' = '+(x*b)}return mk(q,x,[x+1,x-1,x+2].filter(v=>v>0),{num:1,say:'¿Qué número falta? '+q.replace('❓','cuál')})},
 tono(){const lo=pick([262,294,330,349]),hi=lo*pick([1.5,1.78,2]),first=Math.random()<.5,snd=first?[hi,lo]:[lo,hi];return mk('🔊 Escucha los dos sonidos. ¿Cuál es más AGUDO (más alto)?',first?'El primero':'El segundo',[first?'El segundo':'El primero'],{big:'🎵 ➜ 🎵',snd,say:'Escucha los dos sonidos. ¿Cuál es más agudo?'})},
 golpes(p){const n=R(1,p.max);return mk('🔊 Cuenta cuántos golpes escuchas',n,malos(n,1,p.max+2,2),{big:'🥁',snd:Array(n).fill(440),dur:.12,gap:.4,num:1,say:'Cuenta cuántos golpes escuchas'})},
 secuencia(p){const d=pick(p.steps),s=d===10?R(1,9)*1:R(0,10),seq=[0,1,2,3].map(i=>s+d*i),n=s+d*4;return mk('¿Qué número sigue?',n,malos(n,0,n+d+3,2),{big:seq.join(' , ')+' , ❓',num:1,say:'¿Qué número sigue?'})}
};
function desdeBanco(a){const row=pick(a.bank),parts=row.split('#'),big=parts[1]||'',f=parts[0].split('|'),q=f[0],ok=f[1],bad=shuf(f.slice(2));
  const hayEmoji=/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(ok)&&ok.length<12;
  const it=mk(q,ok,bad,{big,say:q,lang:a.lang||'es',num:/^\d+$/.test(ok)||/^\$/.test(ok)});
  if(a.lang==='en'&&!/means/.test(q)){it.sayEn=1}
  return it}
function preguntas(a,n){const out=[],vistos=new Set();let t=0;while(out.length<n&&t++<80){const it=a.gen?Object.assign(GEN[a.gen](a.p||{}),{lang:a.lang||'es'}):desdeBanco(a);const k=it.q+'|'+(it.big||'')+'|'+(it.snd||'');if(vistos.has(k)&&t<60)continue;vistos.add(k);if(it.opts.length<2||it.ok<0)continue;out.push(it)}return out}

/* ── Sonido y voz ── */
let AC=null;
function beep(ok){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const f=ok?[660,880]:[220,170];f.forEach((fr,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ok?'triangle':'sine';o.frequency.value=fr;g.gain.value=.12;o.connect(g);g.connect(AC.destination);const t=AC.currentTime+i*.14;o.start(t);o.stop(t+.14)})}catch(_){}}
function tocar(fr,dur,gap){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();dur=dur||.5;gap=gap||.8;fr.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.25,AC.currentTime+i*gap);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+i*gap+dur);o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+i*gap);o.stop(AC.currentTime+i*gap+dur+.05)})}catch(_){}}
function hablar(txt,lang){if(!Z.voz||!window.speechSynthesis||!txt)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(txt).replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu,' ').replace(/_/g,' ').replace(/−/g,' menos ').replace(/\+/g,' más '));u.lang=lang==='en'?'en-US':'es-CO';u.rate=.85;speechSynthesis.speak(u)}catch(_){}}

/* ── Datos ── */
async function load(){
  if(isEst()){const g=parseInt(M.grade,10);Z.g=g>=0&&g<=5?g:1}else if(Z.g==null)Z.g=Z.gsel;
  Z.prog={};if(isEst()){try{const r=await sb.from('prim_progreso').select('*').eq('user_id',M.id);(r.data||[]).forEach(x=>Z.prog[x.actividad]=x)}catch(_){}}
  Z.tareas=[];if(isEst()){try{const r=await sb.from('prim_tareas').select('*').order('fecha_limite',{ascending:true,nullsFirst:false});Z.tareas=r.data||[]}catch(_){}}
  Z.cargado=1;Z.v=Z.v==='quiz'||Z.v==='fin'?'home':Z.v}
const acts=(g,a)=>D().filter(x=>x.g.includes(g)&&(!a||x.a===a));
const estrellas=()=>Object.values(Z.prog).reduce((s,x)=>s+(x.mejor||0),0);
const stars=n=>'⭐'.repeat(n)+'☆'.repeat(3-n);
async function guardar(a,st,ac,n){if(!isEst())return;const old=Z.prog[a.id]||{};const row={user_id:M.id,grado:Z.g,area:a.a,actividad:a.id,mejor:Math.max(old.mejor||0,st),intentos:(old.intentos||0)+1,aciertos:(old.aciertos||0)+ac,preguntas:(old.preguntas||0)+n,updated_at:new Date().toISOString()};Z.prog[a.id]=row;try{await sb.from('prim_progreso').upsert(row)}catch(_){}}

/* ── Estilos ── */
const CSS=`<style>
.pm{font-family:inherit}.pm *{box-sizing:border-box}
.pm-grid{display:grid!important;gap:12px}
.pm-btn{border:0;border-radius:20px;cursor:pointer;font-weight:800;color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.18);transition:transform .08s;font-family:inherit}
.pm-btn:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.18)}
.pm-btn[disabled]{cursor:default;opacity:1}
.pm-card{background:#fff;border-radius:24px;padding:16px;box-shadow:0 4px 18px rgba(15,23,42,.08)}
.pm-op{background:#fff;color:#1e293b;border:4px solid #cbd5e1;box-shadow:0 5px 0 #cbd5e1;min-height:84px;font-size:26px!important;padding:10px 14px;border-radius:22px;cursor:pointer;font-weight:800;font-family:inherit;word-break:break-word}
#prim_root .pm-op{font-size:28px!important;padding:10px 14px!important;min-height:84px}
.pm-op.ok{background:#bbf7d0;border-color:#16a34a;box-shadow:0 5px 0 #16a34a}.pm-op.no{background:#fecaca;border-color:#dc2626;box-shadow:0 5px 0 #dc2626}
.pm-op:disabled{cursor:default}
@keyframes pmup{0%{transform:scale(.8);opacity:0}100%{transform:scale(1);opacity:1}}.pm-pop{animation:pmup .25s}
.pm-bar{height:14px;background:#e2e8f0;border-radius:99px;overflow:hidden}.pm-bar i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#facc15);transition:width .3s}
</style>`;

/* ── Vistas ── */
function cab(){return `<div class="pm-card" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:space-between;background:linear-gradient(135deg,#fef3c7,#fde68a)">
 <div><div style="font-size:26px!important;font-weight:900;color:#92400e">🧸 ${isEst()?'¡Hola, '+esc((M.full_name||'amiguito').split(' ')[0])+'!':'Primaria · '+esc(GL[Z.g])}</div><div style="font-size:15px!important;color:#92400e;font-weight:700">${isEst()?esc(GL[Z.g])+' · ⭐ '+estrellas()+' estrellas':'Prueba las actividades como las ve el niño'}</div></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap">${isEst()?'<button class="pm-btn" style="background:#7c3aed;padding:10px 16px;font-size:16px!important" onclick="PRIM.mibol()">🧾 Mi boletín</button>':''}<button class="pm-btn" style="background:${Z.voz?'#16a34a':'#94a3b8'};padding:10px 16px;font-size:16px!important" onclick="PRIM.voz()">${Z.voz?'🔊 Voz: sí':'🔇 Voz: no'}</button></div></div>`}
function banTareas(){
  if(!isEst()||!(Z.tareas||[]).length)return'';const h=new Date().toISOString().slice(0,10);
  const L=Z.tareas.map(t=>({t,a:D().find(x=>x.id===t.actividad)})).filter(x=>x.a);if(!L.length)return'';
  return`<div class="pm-card" style="margin-top:12px;background:#eff6ff;border:3px solid #3b82f6"><div style="font-size:22px!important;font-weight:900;color:#1d4ed8;margin-bottom:8px">📌 Tareas de mi profe</div><div class="pm-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${L.map(({t,a})=>{const p=Z.prog[a.id]||{},hecha=(p.mejor||0)>0,venc=!hecha&&t.fecha_limite&&t.fecha_limite<h;return`<button class="pm-btn" style="background:${hecha?'#16a34a':venc?'#dc2626':AREAS[a.a][2]};padding:14px;font-size:18px!important" onclick="PRIM.jugar('${a.id}')">${hecha?'✅':a.i} ${esc(a.n)}<div style="font-size:14px!important;margin-top:4px">${hecha?stars(p.mejor):(t.fecha_limite?(venc?'⚠️ Vencida · ':'📅 Para el ')+t.fecha_limite:'Por hacer')}</div></button>`}).join('')}</div></div>`}
function vHome(){
  const ar=Object.keys(AREAS).filter(a=>acts(Z.g,a).length);
  if(!ar.length)return cab()+`<div class="pm-card" style="margin-top:12px;font-size:18px!important">🚧 Las actividades de ${esc(GL[Z.g])} se están preparando. ¡Pronto estarán aquí!</div>`;
  return cab()+banTareas()+`<div class="pm-grid" style="margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">${ar.map(a=>{const [ic,nm,co]=AREAS[a],L=acts(Z.g,a),hechas=L.filter(x=>(Z.prog[x.id]||{}).mejor>0).length;return`<button class="pm-btn" style="background:${co};padding:22px 12px;font-size:22px!important;min-height:150px" onclick="PRIM.area('${a}')"><div style="font-size:54px!important">${ic}</div>${nm}<div style="font-size:14px!important;margin-top:6px;opacity:.95">${isEst()?hechas+' de '+L.length+' hechas':L.length+' actividades'}</div></button>`}).join('')}</div>`}
function vArea(){const [ic,nm,co]=AREAS[Z.area];return`<div style="display:flex;gap:10px;align-items:center;margin-bottom:12px;flex-wrap:wrap"><button class="pm-btn" style="background:#64748b;padding:10px 18px;font-size:18px!important" onclick="PRIM.home()">⬅️ Volver</button><div style="font-size:26px!important;font-weight:900;color:${co}">${ic} ${nm}</div></div>
 <div class="pm-grid" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">${acts(Z.g,Z.area).map(a=>{const p=Z.prog[a.id]||{};return`<button class="pm-btn" style="background:${co};padding:16px 12px;font-size:19px!important;min-height:130px" onclick="PRIM.jugar('${a.id}')"><div style="font-size:44px!important">${a.i}</div>${esc(a.n)}<div style="margin-top:6px;font-size:20px!important">${isEst()?stars(p.mejor||0):'▶️ Probar'}</div></button>`}).join('')}</div>`}
function vQuiz(){const a=Z.act,it=Z.items[Z.i],co=AREAS[a.a][2],n=Z.items.length;
  const op=it.opts.map((t,k)=>`<button class="pm-op" data-k="${k}" style="${it.emoOpts?'font-size:34px!important':''}" onclick="PRIM.resp(${k})">${esc(t)}</button>`).join('');
  return`<div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap"><button class="pm-btn" style="background:#64748b;padding:8px 16px;font-size:16px!important" onclick="PRIM.area('${a.a}')">⬅️ Salir</button><div style="flex:1;min-width:140px"><div class="pm-bar"><i style="width:${Math.round(Z.i/n*100)}%"></i></div></div><b style="color:${co};font-size:18px!important">${Z.i+1} / ${n}</b></div>
 <div class="pm-card pm-pop" style="text-align:center">
  <div style="font-size:${it.big&&it.big.length<4&&!/\p{Extended_Pictographic}/u.test(it.big)?'72px':'46px'};line-height:1.35;min-height:60px;letter-spacing:2px;word-break:break-word">${esc(it.big||'')}</div>
  <div style="font-size:24px!important;font-weight:900;color:#1e293b;margin:10px 0 14px">${esc(it.showq||it.q)} <button class="pm-btn" style="background:${co};padding:4px 12px;font-size:22px!important;vertical-align:middle" onclick="PRIM.oir()" aria-label="Escuchar">🔊</button></div>
  <div id="pm_ops" class="pm-grid" style="grid-template-columns:repeat(auto-fit,minmax(${it.emoOpts||it.num?130:210}px,1fr))">${op}</div>
  <div id="pm_fb" style="min-height:40px;margin-top:14px;font-size:24px!important;font-weight:900"></div></div>`}
function vFin(){const a=Z.act,n=Z.items.length,st=Z.ok>=n-0?3:Z.ok>=Math.ceil(n*.7)?2:Z.ok>=Math.ceil(n*.5)?1:0;
  return`<div class="pm-card pm-pop" style="text-align:center;padding:26px"><div style="font-size:70px!important">${st===3?'🏆':st>=1?'🎉':'💪'}</div><div style="font-size:30px!important;font-weight:900;color:#1e293b">${st===3?'¡Excelente!':st>=1?'¡Muy bien!':'¡Sigue intentando!'}</div><div style="font-size:19px!important;margin:6px 0">${Z.ok} de ${n} respuestas buenas</div><div style="font-size:48px!important">${stars(st)}</div>
  <div class="pm-grid" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));margin-top:18px"><button class="pm-btn" style="background:#2563eb;padding:16px;font-size:20px!important" onclick="PRIM.jugar('${a.id}')">🔁 Otra vez</button><button class="pm-btn" style="background:#16a34a;padding:16px;font-size:20px!important" onclick="PRIM.area('${a.a}')">➡️ Más actividades</button></div></div>`}

/* ── Vista docente ── */
function vDoc(){
  const gs=[0,1,2,3,4,5].map(g=>`<option value="${g}" ${g===Z.gsel?'selected':''}>${GL[g]}</option>`).join('');
  const tabs=[['home','🧸 Probar actividades'],['cat','🖨️ Hojas para imprimir'],['tar','📌 Asignar tareas'],['bol','🧾 Boletín'],['exa','📝 Examen imprimible'],['av','📊 Avance de estudiantes']].map(([k,l])=>`<button class="pm-btn" style="background:${Z.dv===k?'#0f766e':'#94a3b8'};padding:9px 16px;font-size:15px!important" onclick="PRIM.dv('${k}')">${l}</button>`).join(' ');
  let body='';
  if(Z.v==='quiz'){body=vQuiz()}else if(Z.v==='fin'){body=vFin()}else if(Z.v==='area'){body=vArea()}
  else if(Z.dv==='cat'){const L=acts(Z.g);body=`<div class="pm-card"><b style="font-size:17px!important">Hojas de trabajo de ${GL[Z.g]}</b><div style="font-size:13px!important;color:#475569;margin:4px 0 10px">Cada hoja trae 10 preguntas nuevas cada vez que la generas, con las respuestas al final. Se abre para imprimir.</div>${L.length?`<div class="pm-grid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">${L.map(a=>`<button class="pm-btn" style="background:${AREAS[a.a][2]};padding:12px;font-size:15px!important;text-align:left" onclick="PRIM.print('${a.id}')">🖨️ ${a.i} ${esc(a.n)}<div style="font-size:12px!important;opacity:.9">${AREAS[a.a][1]}</div></button>`).join('')}</div>`:'<i>Todavía no hay actividades para este grado.</i>'}</div>`}
  else if(Z.dv==='tar'){body=vTar()}
  else if(Z.dv==='bol'){body=vBol()}
  else if(Z.dv==='exa'){body=vExa()}
  else if(Z.dv==='av'){body=vAv()}
  else body=vHome();
  return CSS+`<div class="pm"><div class="pm-card" style="margin-bottom:12px;display:flex;gap:10px;flex-wrap:wrap;align-items:center"><b>Grado:</b><select style="font-size:16px!important;padding:6px 10px;border-radius:12px;border:2px solid #cbd5e1" onchange="PRIM.setg(this.value)">${gs}</select>${tabs}</div>${body}</div>`}

function vTar(){
  if(Z.cursos==null)return`<div class="pm-card">Cargando…</div>`;
  if(!Z.cursos.length)return`<div class="pm-card">No tienes cursos de preescolar a 5°. Crea uno en <b>Cursos y estudiantes</b> con el grado correspondiente y registra a los niños.</div>`;
  const c=Z.cursos.find(x=>x.id===Z.tc)||Z.cursos[0];Z.tc=c.id;const g=c.grade;
  const L=acts(g).filter(x=>!Z.tc_a||x.a===Z.tc_a);
  const opts=Z.cursos.map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>${esc(x.name)} (${esc(GL[x.grade])})</option>`).join('');
  const ars=['<option value="">Todas las áreas</option>'].concat(Object.keys(AREAS).filter(a=>acts(g,a).length).map(a=>`<option value="${a}" ${Z.tc_a===a?'selected':''}>${AREAS[a][0]} ${AREAS[a][1]}</option>`)).join('');
  const mias=(Z.tareasD||[]).filter(t=>t.course_id===c.id);
  const est=Z.estC||[];
  const filas=mias.map(t=>{const a=D().find(x=>x.id===t.actividad);if(!a)return'';const hechos=est.filter(e=>((Z.progC[e.id]||{})[t.actividad]||0)>0).length;
    return`<tr style="border-top:1px solid #e2e8f0"><td style="padding:6px">${a.i} ${esc(a.n)}<br><small>${esc(AREAS[a.a][1])}</small></td><td>${t.fecha_limite||'—'}</td><td><b>${hechos}</b> de ${est.length}</td><td><button onclick="PRIM.tdet('${t.id}')" style="font-size:13px!important">👀 Ver</button> <button onclick="PRIM.tdel('${t.id}')" style="font-size:13px!important">🗑️</button></td></tr>`}).join('');
  let det='';if(Z.tdet){const t=mias.find(x=>x.id===Z.tdet);if(t)det=`<div style="margin-top:10px;background:#f8fafc;border-radius:12px;padding:10px"><b>Quién la hizo</b><div style="margin-top:6px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:4px">${est.map(e=>{const m=(Z.progC[e.id]||{})[t.actividad]||0;return`<div>${m>0?'✅':'⬜'} ${esc(e.full_name)} ${m>0?stars(m):''}</div>`}).join('')||'Este curso no tiene estudiantes.'}</div></div>`}
  return`<div class="pm-card"><b style="font-size:17px!important">Asignar una actividad a un curso</b>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0"><select style="font-size:15px!important;padding:8px;border-radius:10px;border:2px solid #cbd5e1" onchange="PRIM.tcurso(this.value)">${opts}</select><select style="font-size:15px!important;padding:8px;border-radius:10px;border:2px solid #cbd5e1" onchange="PRIM.tarea_area(this.value)">${ars}</select></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><select id="pt_a" style="font-size:15px!important;padding:8px;border-radius:10px;border:2px solid #cbd5e1;max-width:100%">${L.map(a=>`<option value="${a.id}">${a.i} ${esc(a.n)} — ${esc(AREAS[a.a][1])}</option>`).join('')}</select><input id="pt_f" type="date" style="font-size:15px!important;padding:8px;border-radius:10px;border:2px solid #cbd5e1"><button class="pm-btn" style="background:#2563eb;padding:10px 16px;font-size:15px!important" onclick="PRIM.tasignar()">📌 Asignar</button></div></div>
  <div class="pm-card" style="margin-top:12px;overflow:auto"><b style="font-size:17px!important">Tareas de ${esc(c.name)}</b>${mias.length?`<table style="width:100%;border-collapse:collapse;margin-top:8px;font-size:14px!important"><tr style="text-align:left;background:#f1f5f9"><th style="padding:6px">Actividad</th><th>Fecha límite</th><th>Hechas</th><th></th></tr>${filas}</table>${det}`:'<div style="margin-top:6px;color:#64748b">Aún no has asignado tareas a este curso.</div>'}</div>`}
async function cargaTar(){
  try{const c=await sb.from('courses').select('id,name,grade').eq('teacher_id',M.id).lte('grade',5).order('grade').order('name');Z.cursos=c.data||[];
  const t=await sb.from('prim_tareas').select('*').eq('docente_id',M.id).order('created_at',{ascending:false});Z.tareasD=t.data||[];
  await cargaCurso()}catch(e){Z.cursos=Z.cursos||[]}}
async function cargaCurso(){
  Z.estC=[];Z.progC={};const c=(Z.cursos||[]).find(x=>x.id===Z.tc)||(Z.cursos||[])[0];if(!c)return;Z.tc=c.id;
  const p=await sb.from('profiles').select('id,full_name').eq('course_id',c.id).eq('role','est').order('full_name');Z.estC=p.data||[];
  if(Z.estC.length){const r=await sb.from('prim_progreso').select('user_id,actividad,mejor').in('user_id',Z.estC.map(x=>x.id));(r.data||[]).forEach(x=>{(Z.progC[x.user_id]=Z.progC[x.user_id]||{})[x.actividad]=x.mejor})}
  // progC indexado por estudiante → actividad
}

const NIV={S:['Superior','#16a34a'],A:['Alto','#2563eb'],B:['Básico','#d97706'],Bj:['Bajo','#dc2626']};
const ANIO=()=>new Date().getFullYear();
function sugerir(estId,g,area){const L=acts(g,area);let n=0,t=0;L.forEach(a=>{const m=((Z.progC||{})[estId]||{})[a.id]||0;if(m>0){n++;t+=m}});if(!n)return'';const p=t/n/3;return p>=.85?'S':p>=.65?'A':p>=.4?'B':'Bj'}
function areasG(g){return Object.keys(AREAS).filter(a=>acts(g,a).length)}
function vBol(){
  if(Z.cursos==null)return`<div class="pm-card">Cargando…</div>`;
  if(!Z.cursos.length)return`<div class="pm-card">No tienes cursos de preescolar a 5°. Crea uno en <b>Cursos y estudiantes</b>.</div>`;
  const c=Z.cursos.find(x=>x.id===Z.tc)||Z.cursos[0];Z.tc=c.id;const g=c.grade,ars=areasG(g),est=Z.estC||[];Z.bp=Z.bp||1;
  const opts=Z.cursos.map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>${esc(x.name)} (${esc(GL[x.grade])})</option>`).join('');
  const per=[1,2,3,4].map(p=>`<option value="${p}" ${Z.bp===p?'selected':''}>Periodo ${p}</option>`).join('');
  const sel=(e,a)=>{const v=((Z.bol[e.id]||{})[a]||{}).nivel||'',sg=sugerir(e.id,g,a);return`<select onchange="PRIM.bnivel('${e.id}','${a}',this.value)" style="font-size:14px!important;padding:5px;border-radius:8px;border:2px solid ${v?NIV[v][1]:'#cbd5e1'}"><option value="">${sg?'(sug. '+NIV[sg][0]+')':'—'}</option>${Object.keys(NIV).map(k=>`<option value="${k}" ${v===k?'selected':''}>${NIV[k][0]}</option>`).join('')}</select>`};
  return`<div class="pm-card"><b style="font-size:17px!important">Boletín de ${esc(GL[g])}</b><div style="font-size:13px!important;color:#475569;margin:4px 0 8px">Elige el nivel de cada niño por área (Superior, Alto, Básico, Bajo). Si dejas "sug.", se sugiere según las estrellas que ganó en las actividades.</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><select style="font-size:15px!important;padding:8px;border-radius:10px;border:2px solid #cbd5e1" onchange="PRIM.tcurso(this.value,1)">${opts}</select><select style="font-size:15px!important;padding:8px;border-radius:10px;border:2px solid #cbd5e1" onchange="PRIM.bper(this.value)">${per}</select>
  <button class="pm-btn" style="background:#7c3aed;padding:9px 14px;font-size:14px!important" onclick="PRIM.bsug()">✨ Usar sugerencias</button><button class="pm-btn" style="background:#16a34a;padding:9px 14px;font-size:14px!important" onclick="PRIM.bsave()">💾 Guardar</button><button class="pm-btn" style="background:#0f766e;padding:9px 14px;font-size:14px!important" onclick="PRIM.bprint()">🖨️ Imprimir boletines</button></div>
  ${est.length?`<div style="overflow:auto"><table style="border-collapse:collapse;font-size:14px!important;min-width:100%"><tr style="background:#f1f5f9;text-align:left"><th style="padding:6px">Estudiante</th>${ars.map(a=>`<th style="padding:6px">${AREAS[a][0]} ${AREAS[a][1]}</th>`).join('')}<th>Comentario</th></tr>${est.map(e=>`<tr style="border-top:1px solid #e2e8f0"><td style="padding:6px;white-space:nowrap">${esc(e.full_name)}</td>${ars.map(a=>`<td style="padding:4px">${sel(e,a)}</td>`).join('')}<td><input maxlength="600" value="${esc(((Z.bol[e.id]||{})._obs||{}).obs||'')}" onchange="PRIM.bobs('${e.id}',this.value)" placeholder="Comentario general" style="font-size:14px!important;padding:5px;border-radius:8px;border:2px solid #cbd5e1;min-width:200px"></td></tr>`).join('')}</table></div>`:'<i>Este curso no tiene estudiantes registrados.</i>'}</div>`}
async function cargaBol(){
  Z.bol={};Z.bdirty={};const ids=(Z.estC||[]).map(x=>x.id);if(!ids.length)return;
  const r=await sb.from('prim_boletin').select('est_id,area,nivel,obs').eq('anio',ANIO()).eq('periodo',Z.bp||1).in('est_id',ids);
  (r.data||[]).forEach(x=>{(Z.bol[x.est_id]=Z.bol[x.est_id]||{})[x.area]={nivel:x.nivel,obs:x.obs}})}
function bolHtml(nom,g,per,B,rows){const ars=areasG(g);
  return`<div style="page-break-after:always;font-family:Arial,sans-serif;max-width:760px;margin:20px auto;color:#0f172a"><h2 style="text-align:center;margin:0">BOLETÍN DE VALORACIÓN — PRIMARIA</h2><div style="text-align:center;color:#475569">${esc(M.school_name||'')} · Año ${ANIO()} · Periodo ${per}</div>
  <p><b>Estudiante:</b> ${esc(nom)} &nbsp; <b>Grado:</b> ${esc(GL[g])}</p>
  <table style="width:100%;border-collapse:collapse"><tr style="background:#e2e8f0"><th style="border:1px solid #94a3b8;padding:6px;text-align:left">Área</th><th style="border:1px solid #94a3b8;padding:6px">Valoración</th></tr>${ars.map(a=>{const n=(B[a]||{}).nivel;return`<tr><td style="border:1px solid #94a3b8;padding:6px">${AREAS[a][0]} ${esc(AREAS[a][1])}</td><td style="border:1px solid #94a3b8;padding:6px;text-align:center"><b>${n?NIV[n][0]:'—'}</b></td></tr>`}).join('')}</table>
  <p><b>Comentario del docente:</b><br>${esc((B._obs||{}).obs||'')||'&nbsp;'}</p><p style="margin-top:40px">______________________________<br>Firma del docente</p>
  <p style="font-size:11px;color:#475569">Escala: Superior · Alto · Básico · Bajo.</p></div>`}
function vMiBol(){
  const B=Z.mibol||{};const pers=Object.keys(B).sort();const g=Z.g;
  return`<div style="display:flex;gap:10px;align-items:center;margin-bottom:12px"><button class="pm-btn" style="background:#64748b;padding:10px 18px;font-size:18px!important" onclick="PRIM.home()">⬅️ Volver</button><div style="font-size:26px!important;font-weight:900;color:#7c3aed">🧾 Mi boletín</div></div>`+
  (pers.length?pers.map(p=>`<div class="pm-card" style="margin-bottom:10px"><b style="font-size:20px!important">Periodo ${p}</b>${areasG(g).map(a=>{const n=((B[p]||{})[a]||{}).nivel;return n?`<div style="font-size:18px!important;margin-top:6px">${AREAS[a][0]} ${esc(AREAS[a][1])}: <b style="color:${NIV[n][1]}">${NIV[n][0]}</b></div>`:''}).join('')}${((B[p]||{})._obs||{}).obs?`<div style="margin-top:8px;font-size:16px!important">💬 ${esc(B[p]._obs.obs)}</div>`:''}</div>`).join(''):'<div class="pm-card" style="font-size:18px!important">Tu profe todavía no ha publicado tu boletín.</div>')}

function vExa(){
  const g=Z.g,ars=areasG(g);Z.ex=Z.ex||{n:5,sel:null};const sel=Z.ex.sel||ars.slice(0,5);
  return`<div class="pm-card"><b style="font-size:17px!important">Examen imprimible de ${esc(GL[g])}</b><div style="font-size:13px!important;color:#475569;margin:4px 0 10px">Arma un cuadernillo con preguntas nuevas cada vez, hoja de respuestas para el niño y claves al final para el docente. Las actividades de sonido no se incluyen.</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">${ars.map(a=>`<label style="font-size:15px!important;background:#f1f5f9;border-radius:10px;padding:7px 10px;cursor:pointer"><input type="checkbox" ${sel.includes(a)?'checked':''} onchange="PRIM.exsel('${a}',this.checked)"> ${AREAS[a][0]} ${esc(AREAS[a][1])}</label>`).join('')}</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><label style="font-size:15px!important">Preguntas por área <select style="font-size:15px!important;padding:6px;border-radius:8px;border:2px solid #cbd5e1" onchange="PRIM.exn(this.value)">${[3,4,5,6,8,10].map(n=>`<option ${Z.ex.n===n?'selected':''}>${n}</option>`).join('')}</select></label>
  <label style="font-size:15px!important">Periodo <select id="ex_p" style="font-size:15px!important;padding:6px;border-radius:8px;border:2px solid #cbd5e1">${[1,2,3,4].map(n=>`<option>${n}</option>`).join('')}</select></label>
  <button class="pm-btn" style="background:#0f766e;padding:10px 16px;font-size:15px!important" onclick="PRIM.exprint()">🖨️ Generar examen</button></div></div>`}

/* Hoja para imprimir dentro de la misma página (no depende de ventanas emergentes) */
function hoja(){
  let h='';return{document:{write(x){h+=x},close(){
    h=h.replace(/<!doctype html>/i,'').replace(/<meta[^>]*>/ig,'').replace(/<title>[\s\S]*?<\/title>/i,'').replace(/<script>[\s\S]*?<\/script>/ig,'').replace(/<body[^>]*>/i,'');
    let ov=document.getElementById('pm_ov');if(ov)ov.remove();
    ov=document.createElement('div');ov.id='pm_ov';
    ov.innerHTML='<style>@media print{body>*:not(#pm_ov){display:none!important}#pm_ov{position:static!important;overflow:visible!important;height:auto!important}.pm-noprint{display:none!important}}</style><div class="pm-noprint" style="position:sticky;top:0;background:#0f172a;padding:10px;display:flex;gap:10px;z-index:2"><button onclick="window.print()" style="background:#16a34a;color:#fff;padding:12px 20px;border-radius:12px;font-size:18px;font-weight:800">🖨️ Imprimir</button><button onclick="document.getElementById(\'pm_ov\').remove()" style="background:#64748b;color:#fff;padding:12px 20px;border-radius:12px;font-size:18px;font-weight:800">✖ Cerrar</button></div><div style="padding:10px 14px">'+h+'</div>';
    ov.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow:auto;color:#0f172a';
    document.body.appendChild(ov);ov.scrollTop=0}}}}
function vAv(){
  if(Z.rows==null)return`<div class="pm-card">Cargando…</div>`;
  if(!Z.rows.length)return`<div class="pm-card">Aún no hay estudiantes de primaria (preescolar a 5°) en tus cursos. Crea un curso de ese grado y registra a los niños; aquí verás sus estrellas y aciertos.</div>`;
  return`<div class="pm-card" style="overflow:auto"><b style="font-size:17px!important">Avance de tus estudiantes de primaria</b><table style="width:100%;border-collapse:collapse;margin-top:8px;font-size:14px!important"><tr style="text-align:left;background:#f1f5f9"><th style="padding:6px">Estudiante</th><th>Grado</th><th>⭐ Estrellas</th><th>Actividades</th><th>Aciertos</th></tr>${Z.rows.map(r=>`<tr style="border-top:1px solid #e2e8f0"><td style="padding:6px">${esc(r.n)}</td><td>${esc(GL[r.g]||r.g)}</td><td>${r.est}</td><td>${r.act}</td><td>${r.pre?Math.round(r.ac/r.pre*100)+'%':'—'}</td></tr>`).join('')}</table></div>`}
async function cargaAv(){
  try{const p=await sb.from('profiles').select('id,full_name,grade').eq('role','est').lte('grade',5).order('grade').order('full_name');const ps=p.data||[];Z.rows=[];if(!ps.length)return;
  const r=await sb.from('prim_progreso').select('user_id,mejor,aciertos,preguntas').in('user_id',ps.map(x=>x.id));const by={};(r.data||[]).forEach(x=>{(by[x.user_id]=by[x.user_id]||[]).push(x)});
  Z.rows=ps.map(x=>{const L=by[x.id]||[];return{n:x.full_name,g:x.grade,est:L.reduce((s,y)=>s+y.mejor,0),act:L.filter(y=>y.mejor>0).length,ac:L.reduce((s,y)=>s+y.aciertos,0),pre:L.reduce((s,y)=>s+y.preguntas,0)}})}catch(e){Z.rows=[]}}

/* ── API pública ── */
function paint(){const root=document.getElementById('prim_root');if(!root)return render();root.innerHTML=isEst()?CSS+'<div class="pm">'+(Z.v==='quiz'?vQuiz():Z.v==='fin'?vFin():Z.v==='area'?vArea():Z.v==='bol'?vMiBol():vHome())+'</div>':vDoc()}
function view(){return `<div id="prim_root">${!Z.cargado?'<div class="pm-card">Cargando…</div>':isEst()?CSS+'<div class="pm">'+(Z.v==='quiz'?vQuiz():Z.v==='fin'?vFin():Z.v==='area'?vArea():Z.v==='bol'?vMiBol():vHome())+'</div>':vDoc()}</div>`}
const API={
 load:async()=>{await load();if(!isEst()&&!Z.dv)Z.dv='home'},
 view,
 voz(){Z.voz=!Z.voz;if(!Z.voz)try{speechSynthesis.cancel()}catch(_){}paint()},
 home(){Z.v='home';paint()},
 area(a){clearTimeout(Z.tm);Z.area=a;Z.v='area';paint()},
 jugar(id){const a=D().find(x=>x.id===id);if(!a)return;clearTimeout(Z.tm);Z.act=a;Z.area=a.a;Z.items=preguntas(a,6);Z.i=0;Z.ok=0;Z.lock=0;Z.v='quiz';paint();API.oir()},
 oir(){const it=Z.items[Z.i];if(!it)return;const en=Z.act.lang==='en';if(it.snd){tocar(it.snd,it.dur,it.gap);setTimeout(()=>hablar(it.say||it.q,'es'),it.snd.length*((it.gap||.8)*1000)+300)}else hablar(it.say||it.q,en?'en':'es')},
 resp(k){if(Z.lock)return;Z.lock=1;const it=Z.items[Z.i],good=k===it.ok;if(good)Z.ok++;beep(good);
  document.querySelectorAll('#pm_ops .pm-op').forEach((b,j)=>{b.disabled=true;if(j===it.ok)b.classList.add('ok');else if(j===k)b.classList.add('no')});
  const fb=document.getElementById('pm_fb');if(fb){fb.style.color=good?'#16a34a':'#dc2626';fb.textContent=good?pick(['¡Muy bien! 🎉','¡Excelente! ⭐','¡Correcto! 👏','¡Genial! 🌟']):'Casi… la respuesta es: '+it.opts[it.ok]}
  if(!good)hablar('La respuesta es '+it.opts[it.ok],Z.act.lang==='en'?'en':'es');
  Z.tm=setTimeout(()=>{Z.lock=0;Z.i++;if(Z.i>=Z.items.length){const n=Z.items.length,st=Z.ok>=n?3:Z.ok>=Math.ceil(n*.7)?2:Z.ok>=Math.ceil(n*.5)?1:0;guardar(Z.act,st,Z.ok,n);Z.v='fin';paint()}else{paint();API.oir()}},good?1300:2600)},


 exsel(a,v){const ars=areasG(Z.g);Z.ex=Z.ex||{n:5,sel:null};let s=Z.ex.sel||ars.slice(0,5);s=v?s.concat([a]).filter((x,i,l)=>l.indexOf(x)===i):s.filter(x=>x!==a);Z.ex.sel=s},
 exn(v){Z.ex=Z.ex||{sel:null};Z.ex.n=parseInt(v,10)},
 exprint(){const g=Z.g,ars=areasG(g),sel=(Z.ex&&Z.ex.sel)||ars.slice(0,5),n=(Z.ex&&Z.ex.n)||5;if(!sel.length){alert('Elige al menos un área.');return}
  const per=(document.getElementById('ex_p')||{}).value||1;let num=0,cuerpo='',claves=[];
  sel.forEach(a=>{const L=acts(g,a);if(!L.length)return;const qs=[];let t=0;while(qs.length<n&&t++<60){const it=preguntas(pick(L),1)[0];if(!it||it.snd)continue;if(qs.some(x=>x.q===it.q))continue;qs.push(it)}
   if(!qs.length)return;cuerpo+=`<h3 style="background:${AREAS[a][2]};color:#fff;padding:6px 10px;border-radius:8px">${AREAS[a][0]} ${esc(AREAS[a][1])}</h3>`;
   qs.forEach(it=>{num++;claves.push(num+'. '+'abc'[it.ok]);cuerpo+=`<div style="break-inside:avoid;border:1px solid #cbd5e1;border-radius:10px;padding:8px;margin:6px 0"><b>${num}.</b> ${it.big?`<span style="font-size:24px;letter-spacing:3px">${esc(it.big)}</span><br>`:''}<b>${esc(it.showq||it.q)}</b><div style="margin-top:5px;font-size:17px">${it.opts.map((o,k)=>`<span style="display:inline-block;margin-right:20px">${'abc'[k]}) ${esc(o)}</span>`).join('')}</div></div>`})});
  if(!num){alert('No hay preguntas imprimibles para esas áreas.');return}
  const w=hoja();
  w.document.write(`<!doctype html><meta charset="utf-8"><title>Examen ${esc(GL[g])}</title><body style="font-family:Arial,sans-serif;max-width:780px;margin:20px auto;color:#0f172a"><h2 style="text-align:center;margin:0">EXAMEN DE PERIODO ${per} — ${esc(GL[g])}</h2><div style="text-align:center;color:#475569">${esc(M.school_name||'')} · ${new Date().getFullYear()}</div><p>Nombre: ______________________________ &nbsp; Fecha: ____________ &nbsp; Nota: ______</p>${cuerpo}<div style="page-break-before:always;font-size:14px"><b>Claves (solo docente)</b><br>${claves.join(' &nbsp;·&nbsp; ')}</div><script>setTimeout(()=>print(),400)<\/script>`);w.document.close()},
 tcurso(v,b){Z.tc=v;Z.tdet=null;Z.tc_a='';cargaCurso().then(()=>b?cargaBol():0).then(paint)},
 bper(v){Z.bp=parseInt(v,10);cargaBol().then(paint)},
 bnivel(e,a,v){const r=(Z.bol[e]=Z.bol[e]||{});r[a]=Object.assign(r[a]||{},{nivel:v||null});(Z.bdirty[e+'|'+a]=1)},
 bobs(e,v){const r=(Z.bol[e]=Z.bol[e]||{});r._obs=Object.assign(r._obs||{},{obs:v});(Z.bdirty[e+'|_obs']=1)},
 bsug(){const c=Z.cursos.find(x=>x.id===Z.tc);if(!c)return;(Z.estC||[]).forEach(e=>areasG(c.grade).forEach(a=>{const r=(Z.bol[e.id]=Z.bol[e.id]||{});if(!(r[a]||{}).nivel){const sg=sugerir(e.id,c.grade,a);if(sg){r[a]=Object.assign(r[a]||{},{nivel:sg});Z.bdirty[e.id+'|'+a]=1}}}));paint()},
 async bsave(){const rows=Object.keys(Z.bdirty).map(k=>{const [e,a]=k.split('|'),r=(Z.bol[e]||{})[a]||{};return{est_id:e,anio:ANIO(),periodo:Z.bp||1,area:a,nivel:r.nivel||null,obs:r.obs||null,updated_at:new Date().toISOString()}});if(!rows.length){toast('ℹ️','Nada que guardar','No hay cambios nuevos.');return}
  const r=await sb.from('prim_boletin').upsert(rows,{onConflict:'est_id,anio,periodo,area'});if(r.error){toast('⚠️','No se pudo guardar',r.error.message);return}Z.bdirty={};toast('✅','Boletín guardado','Los niños ya pueden verlo en Mi aula.')},
 bprint(){const c=Z.cursos.find(x=>x.id===Z.tc);if(!c||!(Z.estC||[]).length)return;const w=hoja();w.document.write('<!doctype html><meta charset="utf-8"><title>Boletines</title><body>'+Z.estC.map(e=>bolHtml(e.full_name,c.grade,Z.bp||1,Z.bol[e.id]||{})).join('')+'<script>setTimeout(()=>print(),400)<\/script>');w.document.close()},
 async mibol(){Z.mibol={};try{const r=await sb.from('prim_boletin').select('periodo,area,nivel,obs').eq('est_id',M.id).eq('anio',ANIO());(r.data||[]).forEach(x=>{((Z.mibol[x.periodo]=Z.mibol[x.periodo]||{})[x.area]={nivel:x.nivel,obs:x.obs})})}catch(_){}Z.v='bol';paint()},
 tarea_area(v){Z.tc_a=v;paint()},
 tdet(id){Z.tdet=Z.tdet===id?null:id;paint()},
 async tasignar(){const a=document.getElementById('pt_a'),f=document.getElementById('pt_f');if(!a||!a.value){return}
  const act=D().find(x=>x.id===a.value);
  const r=await sb.from('prim_tareas').upsert({docente_id:M.id,course_id:Z.tc,actividad:a.value,titulo:act?act.n:null,fecha_limite:f&&f.value?f.value:null},{onConflict:'course_id,actividad'}).select().single();
  if(r.error){toast('⚠️','No se pudo asignar',r.error.message);return}
  Z.tareasD=(Z.tareasD||[]).filter(x=>!(x.course_id===Z.tc&&x.actividad===a.value));Z.tareasD.unshift(r.data);toast('📌','Tarea asignada','Los niños la verán arriba en Mi aula.');paint()},
 async tdel(id){if(!confirm('¿Quitar esta tarea del curso?'))return;const r=await sb.from('prim_tareas').delete().eq('id',id);if(r.error){toast('⚠️','No se pudo quitar',r.error.message);return}Z.tareasD=Z.tareasD.filter(x=>x.id!==id);paint()},
 dv(k){Z.dv=k;Z.v='home';if(k==='av'&&Z.rows==null)cargaAv().then(paint);if((k==='tar'||k==='bol')&&Z.cursos==null)cargaTar().then(()=>k==='bol'?cargaBol():0).then(paint);else if(k==='bol')cargaBol().then(paint);paint()},
 setg(v){Z.gsel=Z.g=parseInt(v,10);Z.v='home';paint()},
 print(id){const a=D().find(x=>x.id===id);if(!a)return;const L=preguntas(a,16).filter(x=>!x.snd).slice(0,10);if(!L.length){alert('Esta actividad es de sonido: se hace en pantalla y no se puede imprimir.');return}const w=hoja();
  const q=L.map((it,n)=>`<div style="break-inside:avoid;border:1px solid #cbd5e1;border-radius:10px;padding:10px;margin:8px 0"><b>${n+1}.</b> ${it.big?`<span style="font-size:26px!important;letter-spacing:3px">${esc(it.big)}</span><br>`:''}<b>${esc(it.showq||it.q)}</b><div style="margin-top:6px;font-size:18px!important">${it.opts.map((o,k)=>`<span style="display:inline-block;margin-right:22px">${'abc'[k]}) ${esc(o)}</span>`).join('')}</div></div>`).join('');
  const cl=L.map((it,n)=>`${n+1}. ${'abc'[it.ok]}) ${esc(it.opts[it.ok])}`).join(' &nbsp; · &nbsp; ');
  w.document.write(`<!doctype html><meta charset="utf-8"><title>${esc(a.n)}</title><body style="font-family:Arial,sans-serif;max-width:780px;margin:20px auto;color:#0f172a"><h2>${a.i} ${esc(a.n)} — ${esc(GL[Z.g])} (${esc(AREAS[a.a][1])})</h2><div>Nombre: ______________________________ &nbsp; Fecha: ____________</div>${q}<div style="margin-top:20px;font-size:12px!important;color:#475569;border-top:2px dashed #94a3b8;padding-top:8px"><b>Respuestas (docente):</b> ${cl}</div><script>setTimeout(()=>print(),400)<\/script>`);w.document.close()},
 _gen:{preguntas,GEN,desdeBanco},_z:Z
};
window.PRIM=API;
})();
