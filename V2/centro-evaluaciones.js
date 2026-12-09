/* Centro unificado de evaluación AULA ICFES PROFESIONAL V2.
   Reutiliza tablas, RPC y módulos existentes de la misma Supabase.
   No crea ni modifica tablas. */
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
 {k:'preg',ic:'📚',t:'Banco de preguntas',d:'Consulta la disponibilidad de preguntas y su clasificación.',tag:'Banco existente'}
];
const docentes=[
 {k:'examc',ic:'📝',t:'Examen de clase',d:'Selecciona temas y preguntas del banco para evaluar.',tag:'Virtual o imprimible'},
 {k:'periodo',ic:'🧾',t:'Examen de periodo',d:'Programa, publica y consulta intentos y resultados.',tag:'Evaluación institucional'},
 {k:'recup',ic:'🔁',t:'Recuperaciones',d:'Prepara evaluaciones para estudiantes que requieren refuerzo.',tag:'Seguimiento'},
 {k:'simp',ic:'🎯',t:'Simulacros y tareas',d:'Crea pruebas virtuales y asigna cursos.',tag:'Virtual'},
 {k:'saber',ic:'🏅',t:'Saber 11 completo',d:'Practica las dos sesiones y revisa el desempeño por área.',tag:'Cinco áreas'},
 {k:'imp',ic:'🖨️',t:'Imprimir pruebas',d:'Prepara versiones, cuadernillos y hojas de respuesta.',tag:'Papel'},
 {k:'cal',ic:'📷',t:'Calificar hojas por foto',d:'Lee las marcas y permite revisar respuestas dudosas antes de guardar.',tag:'OMR con revisión'},
 {k:'preg',ic:'📚',t:'Banco de preguntas',d:'Busca preguntas publicadas según asignatura y grado.',tag:'Banco existente'}
];
function card(x){return `<button type="button" onclick="go('${x.k}')" style="text-align:left;background:#fff;border:1px solid #dbe3ef;border-radius:16px;padding:16px;min-height:150px;box-shadow:0 2px 8px rgba(15,23,42,.04);display:flex;flex-direction:column;gap:7px"><span style="font-size:26px">${x.ic}</span><b style="font-size:15px;color:#0f172a">${esc(x.t)}</b><span style="font-size:12.5px;line-height:1.45;color:#475569">${esc(x.d)}</span><span style="margin-top:auto;font-size:11px;font-weight:800;color:#4f46e5">${esc(x.tag)} ↗</span></button>`}
function view(){
 const items=isDir()?directivos:isProf()?docentes:[];
 if(!items.length)return '<div class="aic-card" style="padding:20px">Este centro está disponible para docentes y directivos.</div>';
 const role=isDir()?'Directivos':'Docentes';
 return `<div style="display:grid;gap:16px">
  <section style="background:linear-gradient(135deg,#102a43,#1d4e89);color:#fff;border-radius:18px;padding:22px">
   <div style="font-size:12px;font-weight:800;letter-spacing:.08em;opacity:.85">AULA ICFES PROFESIONAL V2</div>
   <h2 style="font-size:24px;font-weight:900;margin:5px 0">Centro de Evaluaciones</h2>
   <p style="font-size:13px;max-width:720px;line-height:1.6;opacity:.92">Un solo punto de entrada para diagnósticos, pruebas de aula, simulacros, Saber 11, impresión, calificación y análisis. ${role} · ${esc(M.full_name||'')}</p>
  </section>
  <section style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:14px;padding:13px;color:#1e3a8a;font-size:12px;line-height:1.55">
   <b>Conexión segura con la base actual:</b> este centro reutiliza el banco de preguntas, las tablas de evaluaciones, los intentos, los cuadernillos y los resultados que ya existen en la Supabase de AULA ICFES. No crea tablas duplicadas ni cambia el Informe ICFES.
  </section>
  <section><h3 style="font-weight:900;font-size:17px;margin-bottom:10px">${role}: herramientas disponibles</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:11px">${items.map(card).join('')}</div></section>
  <section style="background:#fff7ed;border:1px solid #fed7aa;border-radius:14px;padding:13px;color:#9a3412;font-size:12px;line-height:1.55">
   <b>Nota de validación:</b> el diagnóstico actual de la base tiene un límite de 20 a 120 preguntas en total. La regla solicitada de mínimo 30 por cada área seleccionada requiere ampliar esa validación mediante una función nueva y pruebas de disponibilidad del banco; no se ha cambiado todavía.
  </section>
 </div>`;
}
window.CEVAL={load:async()=>true,view};
})();