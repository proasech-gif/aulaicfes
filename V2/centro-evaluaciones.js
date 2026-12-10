/* Centro unificado de evaluación KAIRUNA EDUCACIÓN. Reutiliza módulos existentes. */
(function(){
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isDir=()=>!!window.M&&(M.role==='rector'||M.role==='coordinador'||M.is_admin);
const isProf=()=>!!window.M&&M.role==='prof';
const goTo=k=>{if(typeof window.go==='function')window.go(k)};
const directivos=[
 {k:'diag',ic:'🩺',t:'Diagnóstico institucional',d:'Crea diagnósticos por grupo y revisa los resultados por área.',tag:'Rector y coordinador'},
 {k:'saberimp',ic:'🎯',t:'Simulacros Saber 11 impresos',d:'Genera cuadernillos y hojas de respuesta para los cursos.',tag:'Rector y coordinador'},
 {k:'icfes',ic:'📥',t:'Resultados reales ICFES',d:'Carga reportes oficiales y consulta el análisis institucional.',tag:'Rector y coordinador'},
 {k:'anal',ic:'📊',t:'Análisis y mejoramiento',d:'Consulta fortalezas, alertas y oportunidades de mejora.',tag:'Rector y coordinador'},
 {k:'planeador',ic:'📋',t:'Seguimiento de planeación',d:'Revisa los planeadores enviados por docentes y su avance curricular.',tag:'Rector y coordinador'},
 {k:'secdeleg',ic:'🔐',t:'Delegaciones de Secretaría',d:'Concede y revoca permisos administrativos específicos.',tag:'Solo Rector'},
 {k:'preg',ic:'📚',t:'Banco de preguntas',d:'Consulta la disponibilidad de preguntas y su clasificación.',tag:'Banco existente'}
];
const docentes=[
 {k:'plan',ic:'📘',t:'Plan de Área y mejoramiento',d:'Organiza temas, registra acciones de refuerzo y compara resultados de evaluaciones posteriores.',tag:'Seguimiento curricular'},
 {k:'examc',ic:'📝',t:'Examen de clase',d:'Selecciona temas y preguntas del banco para evaluar.',tag:'Virtual o imprimible'},
 {k:'periodo',ic:'🧾',t:'Examen de periodo',d:'Programa, publica y consulta intentos y resultados.',tag:'Evaluación institucional'},
 {k:'recup',ic:'🔁',t:'Recuperaciones',d:'Prepara evaluaciones para estudiantes que requieren refuerzo.',tag:'Seguimiento'},
 {k:'simp',ic:'🎯',t:'Simulacros y tareas',d:'Crea pruebas virtuales y asigna cursos.',tag:'Virtual'},
 {k:'saber',ic:'🏅',t:'Saber 11 completo',d:'Practica las dos sesiones y revisa el desempeño por área.',tag:'Cinco áreas'},
 {k:'imp',ic:'🖨️',t:'Imprimir pruebas',d:'Prepara versiones, cuadernillos y hojas de respuesta.',tag:'Papel'},
 {k:'cal',ic:'📷',t:'Calificar hojas por foto',d:'Lee las marcas y permite revisar respuestas dudosas antes de guardar.',tag:'OMR con revisión'},
 {k:'preg',ic:'📚',t:'Banco de preguntas',d:'Busca preguntas publicadas según asignatura y grado.',tag:'Banco existente'}
];
function card(x){return `<button type="button" onclick="go('${x.k}')" style="text-align:left;background:#fff;border:1px solid #dce7e2;border-radius:16px;padding:17px;min-height:154px;box-shadow:0 5px 18px rgba(18,60,53,.06);display:flex;flex-direction:column;gap:8px;transition:transform .18s,border-color .18s"><span style="font-size:26px">${x.ic}</span><b style="font-size:15px;color:#123C35">${esc(x.t)}</b><span style="font-size:12.5px;line-height:1.45;color:#52645f">${esc(x.d)}</span><span style="margin-top:auto;font-size:11px;font-weight:800;color:#168675">${esc(x.tag)} ↗</span></button>`}
const tablero={rows:[],errors:[],truncated:[],loaded:false};
async function cargarTablero(){
 if(!isDir()||typeof sb==='undefined'){tablero.loaded=true;return}
 const defs=[['attempts','created_at,correct_count,total,grade,subject','correct_count'],['periodo_intentos','created_at,correct,total','correct'],['saber_attempts','created_at,correct,total','correct']];
 const desde=new Date();desde.setMonth(desde.getMonth()-11);desde.setDate(1);desde.setHours(0,0,0,0);
 const rs=await Promise.all(defs.map(async d=>{try{const r=await sb.from(d[0]).select(d[1],{count:'exact'}).gte('created_at',desde.toISOString()).limit(5000);if(r.error)throw r.error;return {name:d[0],rows:r.data||[],field:d[2],count:r.count||0}}catch(e){return {name:d[0],rows:[],error:true}}}));
 tablero.rows=rs.flatMap(x=>x.rows.map(v=>({date:v.created_at,correct:Number(v[x.field])||0,total:Number(v.total)||0,source:x.name,grade:v.grade??null,subject:v.subject??null})).filter(v=>v.total>0));
 tablero.errors=rs.filter(x=>x.error).map(x=>x.name);tablero.truncated=rs.filter(x=>x.count>5000).map(x=>x.name);tablero.loaded=true;
}
function actividadHTML(){
 const meses=[];const hoy=new Date();for(let i=11;i>=0;i--){const d=new Date(hoy.getFullYear(),hoy.getMonth()-i,1),key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');meses.push({key,label:d.toLocaleDateString('es-CO',{month:'short'}),n:0})}
 tablero.rows.forEach(x=>{const d=new Date(x.date),key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),m=meses.find(z=>z.key===key);if(m)m.n++});
 const max=Math.max(1,...meses.map(m=>m.n));
 return '<div><b style="font-size:12px;color:#123C35">Actividad mensual</b><div style="height:112px;display:flex;align-items:end;gap:6px;padding-top:8px">'+meses.map(m=>'<div style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:end;gap:4px"><small style="font-size:9px;color:#64756f">'+m.n+'</small><div title="'+m.label+': '+m.n+' intentos" style="width:100%;max-width:30px;height:'+Math.max(3,Math.round(m.n/max*68))+'px;background:#168675;border-radius:5px 5px 1px 1px"></div><span style="font-size:9px;color:#64756f;text-transform:capitalize">'+m.label+'</span></div>').join('')+'</div></div>';
}
function desgloseHTML(){
 const a=tablero.rows.filter(x=>x.source==='attempts');
 if(!a.length)return '';
 const by=(key)=>{const m={};a.forEach(x=>{const k=x[key]===null||x[key]===undefined||x[key]===''?'Sin dato':String(x[key]);m[k]=(m[k]||0)+1});return Object.entries(m).sort((x,y)=>y[1]-x[1]).slice(0,8)};
 const grades=by('grade'),subjects=by('subject');
 const table=(title,rows)=>'<div style="min-width:220px;flex:1"><b style="font-size:12px;color:#123C35">'+title+'</b><div style="margin-top:6px;display:grid;gap:5px">'+rows.map(([k,v])=>'<div style="display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid #edf1ee;padding:5px 0;font-size:12px"><span>'+esc(k)+'</span><b>'+v+'</b></div>').join('')+'</div></div>';
 return '<div style="border-top:1px solid #e5ece7;padding-top:10px"><b style="font-size:13px;color:#123C35">Distribución de simulacros y prácticas</b><p style="font-size:11px;color:#64756f;margin:3px 0 8px">Desglose de la fuente de prácticas por grado y asignatura; no mezcla las otras fuentes de evaluación.</p><div style="display:flex;gap:18px;flex-wrap:wrap">'+table('Por grado',grades)+table('Por asignatura',subjects)+'</div></div>';
}
function tableroHTML(){
 if(!tablero.loaded)return '';
 const n=tablero.rows.length,c=tablero.rows.reduce((a,x)=>a+x.correct,0),t=tablero.rows.reduce((a,x)=>a+x.total,0),p=t?Math.round(c/t*100):0;
 return '<section style="background:#fff;border:1px solid #dce7e2;border-radius:16px;padding:17px;display:grid;gap:12px"><div><h3 style="font-size:17px;font-weight:900;color:#123C35;margin:0">📈 Seguimiento evaluativo institucional</h3><p style="font-size:12px;color:#64756f;margin:4px 0">Últimos 12 meses · intentos visibles según permisos del perfil</p></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:9px"><div style="background:#f3f6f2;border-radius:12px;padding:12px"><small>Intentos</small><div style="font-size:25px;font-weight:900">'+n.toLocaleString('es-CO')+'</div></div><div style="background:#f3f6f2;border-radius:12px;padding:12px"><small>Respuestas correctas</small><div style="font-size:25px;font-weight:900">'+c.toLocaleString('es-CO')+'</div></div><div style="background:#f3f6f2;border-radius:12px;padding:12px"><small>Acierto agregado</small><div style="font-size:25px;font-weight:900;color:#168675">'+(t?p+'%':'—')+'</div></div></div>'+actividadHTML()+desgloseHTML()+'<p style="font-size:11px;line-height:1.5;color:#64756f;margin:0">Indicador descriptivo de respuestas correctas sobre respuestas contabilizadas; no equivale a puntaje oficial ICFES ni mide por sí solo el aprendizaje. No se muestran nombres de estudiantes.'+(tablero.errors.length?' Fuentes no disponibles: '+tablero.errors.join(', ')+'.':'')+(tablero.truncated.length?' Se alcanzó el límite de 5.000 registros en: '+tablero.truncated.join(', ')+'.':'')+'</p>'+(n?'':'<p style="font-size:12px;color:#9a5b20">No hay intentos visibles en el periodo consultado.</p>')+'</section>';
}
function view(){
 const items=isDir()?directivos.filter(x=>x.k!=='secdeleg'||M.role==='rector'):isProf()?docentes:[];
 if(!items.length)return '<div class="aic-card" style="padding:20px">Este centro está disponible para docentes y directivos.</div>';
 const role=isDir()?'Directivos':'Docentes';
 return `<div style="display:grid;gap:16px">
  ${isDir()?tableroHTML():''}
  <section style="background:linear-gradient(125deg,#123C35,#168675);color:#fff;border-radius:20px;padding:24px;box-shadow:0 12px 28px rgba(18,60,53,.16)">
   <div style="display:flex;align-items:center;gap:9px;font-size:11px;font-weight:900;letter-spacing:.14em;opacity:.9"><span style="width:8px;height:8px;border-radius:50%;background:#C47A45;display:inline-block"></span> KAIRUNA EDUCACIÓN</div>
   <h2 style="font-size:26px;font-weight:900;margin:8px 0 5px;letter-spacing:-.03em">Centro de Evaluaciones</h2>
   <p style="font-size:13px;max-width:740px;line-height:1.65;opacity:.94;margin:0">Diseña, aplica y analiza experiencias de evaluación. Accesos organizados según el perfil de ${role.toLocaleLowerCase('es')} · ${esc(M.full_name||'')}</p>
  </section>
  <section style="background:#f3f6f2;border:1px solid #dce7e2;border-radius:14px;padding:14px;color:#34534b;font-size:12px;line-height:1.6">
   <b style="color:#123C35">Integración con la plataforma:</b> los accesos reutilizan los módulos de evaluación disponibles en esta instalación. Los resultados y permisos dependen de cada módulo y del perfil autenticado.
  </section>
  <section><div style="display:flex;align-items:end;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:11px"><div><h3 style="font-weight:900;font-size:18px;color:#123C35;margin:0">${role}: herramientas disponibles</h3><p style="font-size:12px;color:#64756f;margin:3px 0 0">Selecciona una herramienta para abrir su módulo.</p></div><span style="font-size:11px;font-weight:800;color:#168675;background:#e5f2ed;padding:6px 10px;border-radius:999px">${items.length} herramientas</span></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:12px">${items.map(card).join('')}</div></section>
  <section style="background:#fff;border:1px solid #e3eae6;border-left:4px solid #C47A45;border-radius:12px;padding:13px;color:#52645f;font-size:12px;line-height:1.6">
   <b style="color:#123C35">Nota sobre diagnósticos:</b> la disponibilidad de preguntas depende del banco clasificado y de las reglas del generador. El sistema debe confirmar la cobertura antes de crear un diagnóstico; no se deben asumir preguntas que no estén disponibles.
  </section>
 </div>`;
}
window.CEVAL={load:async()=>{await cargarTablero();return true},view};
})();