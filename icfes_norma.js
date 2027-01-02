/* AULA360 — Modelo oficial Saber 11 (guía de orientación ICFES 2026-2) y panel de calidad del banco */
window.ICF=(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Norma: preguntas por sesión, competencias (con peso) y reglas de los ítems */
const NORMA={
 'Matemáticas':{n:50,ses:'25 + 25',comp:[['Interpretación y representación',34],['Formulación y ejecución',43],['Argumentación',23]],cont:'Estadística, Geometría, Álgebra y cálculo',ctx:'Situaciones reales, tablas, figuras y gráficas; a veces varias preguntas comparten un mismo contexto.'},
 'Lectura Crítica':{n:41,ses:'41 (sesión 1)',comp:[['Identificar y ubicar información local',25],['Relacionar e interpretar información',42],['Evaluar y reflexionar sobre el contenido y la forma',33]],cont:'Textos continuos y discontinuos, literarios e informativos',ctx:'Todas las preguntas llevan texto.'},
 'Sociales y Ciudadanas':{n:50,ses:'25 + 25',comp:[['Pensamiento social',30],['Interpretación y análisis de perspectivas',40],['Pensamiento reflexivo y sistémico',30]],cont:'Historia, geografía, economía, Constitución y ciudadanía',ctx:'Casi todas llevan fuente, norma, caso, dato o gráfica.'},
 'Ciencias Naturales':{n:58,ses:'29 + 29',comp:[['Explicación de fenómenos',30],['Uso comprensivo del conocimiento científico',30],['Indagación',40]],cont:'Biológico 30 %, físico 30 %, químico 30 %, CTS 10 %',ctx:'Experimentos, tablas, gráficas y fenómenos.'},
 'Inglés':{n:55,ses:'55 (sesión 2)',comp:[['Parte 1 (vocabulario)',11],['Parte 2 (avisos)',11],['Parte 3 (conversaciones)',11],['Parte 4 (texto con espacios)',18],['Parte 5 (lectura literal)',16],['Parte 6 (lectura inferencial)',11],['Parte 7 (gramática y léxico)',22]],cont:'7 partes; partes 1 con 7 opciones, 2 a 5 con 3 y 6 y 7 con 4',ctx:'Todo en inglés.'}
};
const REGLAS=['Selección múltiple con única respuesta y 4 opciones (A a D); en Inglés 3, 4 o 7 según la parte.','Enunciado claro, una tarea concreta y opciones plausibles; nunca "todas las anteriores" ni "ninguna de las anteriores".','Cada pregunta evalúa una competencia y un componente del marco oficial.','Las preguntas de un mismo contexto van juntas, con el contexto impreso una sola vez.','Cuadernillo con portada, instrucciones, dos columnas, numeración continua y hoja de respuestas.'];
let Z={ok:false,rows:[],err:'',msg:''};
async function load(){
  const r=await sb.rpc('banco_calidad_icfes');Z.err=r.error?r.error.message:'';Z.rows=r.data||[];
  try{const c=await sb.rpc('clasif_estado');Z.cl=(c.data&&c.data[0])||null}catch(x){Z.cl=null}Z.ok=true}
async function normalizar(){
  if(!confirm('Esto cambia los nombres de las competencias de Matemáticas (grados 10 y 11) a los nombres oficiales de Saber 11. ¿Continuar?'))return;
  const r=await sb.rpc('banco_normalizar_competencias');
  if(r.error){toast('⚠️','No se pudo',r.error.message);return}
  toast('✅','Listo',r.data+' preguntas actualizadas.');Z.ok=false;render();await load();render()}
function cel(v,mal){return`<td style="padding:6px;text-align:center;${v&&mal?'color:#b91c1c;font-weight:800':''}">${v}</td>`}
function clasifHtml(){
  const c=Z.cl;if(!c)return'';
  if(c.error&&c.pausa_hasta&&new Date(c.pausa_hasta)>new Date())return`<div style="margin-top:8px;font-size:13px;color:#b45309">⏸️ La clasificación automática con IA está en pausa porque la IA respondió con error (${e(c.error)}). Se reintenta sola cada hora. Quedan ${c.pendientes} preguntas por clasificar.</div>`;
  return c.pendientes>0?`<div style="margin-top:8px;font-size:13px;color:#1d4ed8">🤖 La IA está clasificando sola las preguntas sin competencia. Faltan ${c.pendientes}.</div>`:`<div style="margin-top:8px;font-size:13px;color:#166534">✅ Todas las preguntas tienen competencia.</div>`}
function view(){
  if(!Z.ok)return'<div class="aic-card" style="padding:16px">Cargando…</div>';
  const fila=r=>`<tr style="border-top:1px solid #e2e8f0"><td style="padding:6px;font-weight:700">${e(r.prueba)}</td>${cel(r.total)}${cel(r.sin_4_opciones,1)}${cel(r.sin_competencia,1)}${cel(r.competencia_fuera_norma,1)}${cel(r.sin_componente,1)}${cel(r.sin_contexto,1)}${cel(r.opciones_repetidas,1)}${cel(r.con_todas_anteriores,1)}${cel(r.sin_clave,1)}</tr>`;
  const n=Object.keys(NORMA).map(k=>{const x=NORMA[k];return`<div class="aic-card" style="padding:12px;margin-bottom:8px"><b>${e(k)}</b> · ${x.n} preguntas (${x.ses})<br><span style="font-size:13px;color:#475569">Competencias: ${x.comp.map(c=>e(c[0])+' '+c[1]+'%').join(' · ')}</span><br><span style="font-size:13px;color:#475569">Contenidos: ${e(x.cont)}. ${e(x.ctx)}</span></div>`}).join('');
  return`<div>${Z.err?`<div class="aic-card" style="padding:12px;color:#b91c1c;margin-bottom:10px">⚠️ ${e(Z.err)}</div>`:''}
  <div class="aic-card" style="padding:16px;margin-bottom:14px"><h3 style="font-weight:800;margin-bottom:6px">📐 Calidad del banco frente al modelo Saber 11</h3><p style="font-size:13px;color:#64748b;margin-bottom:8px">Revisa las preguntas activas de grados 10 y 11. Los números en rojo son preguntas que no cumplen una regla del modelo oficial.</p>
  <div style="overflow:auto"><table style="width:100%;border-collapse:collapse;font-size:13px"><tr style="background:#f1f5f9;text-align:left"><th style="padding:6px">Prueba</th><th>Total</th><th>Sin 4 opciones</th><th>Sin competencia</th><th>Competencia con otro nombre</th><th>Sin componente</th><th>Sin texto</th><th>Opciones repetidas</th><th>"Todas las anteriores"</th><th>Sin clave</th></tr>${Z.rows.map(fila).join('')}</table></div>
  <div style="margin-top:10px;font-size:13px;color:#166534">✅ Los nombres de competencias de Matemáticas se ponen solos en su forma oficial; no tienes que hacer nada.</div>
  ${clasifHtml()}</div>
  <div class="aic-card" style="padding:16px;margin-bottom:14px"><h3 style="font-weight:800;margin-bottom:6px">Reglas del modelo oficial</h3><ul style="padding-left:18px;font-size:14px">${REGLAS.map(r=>`<li style="margin:4px 0">${e(r)}</li>`).join('')}</ul></div>
  <h3 style="font-weight:800;margin:10px 0">Estructura de cada prueba (ICFES 2026)</h3>${n}</div>`}
return{NORMA,REGLAS,load,view,normalizar};
})();
