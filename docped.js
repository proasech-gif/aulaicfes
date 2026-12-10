/* AULA360 — Documentos pedagógicos reglamentarios (docente): planeador, observador/ficha de seguimiento y plan de área en un solo lugar */
window.DPD=(function(){
let sub='planeador';
const MODS={planeador:['planeador.js?v=11','PLN','planeador','📒 Planeador'],obsv:['observador.js?v=5','OBS','obsv','📘 Observador y ficha de seguimiento'],plan:['docente.js?v=21','DOCP','plan','🗂️ Plan de área']};
async function load(s){if(s&&MODS[s])sub=s;const m=MODS[sub];await loadScript(m[0]);await window[m[1]].load(m[2])}
function tabs(){return`<div class="aic-card" style="padding:14px"><div class="ac-tabs" style="margin:0">${Object.keys(MODS).map(k=>`<button onclick="DPD.tab('${k}')" class="ac-tab${sub===k?' on':''}">${MODS[k][3]}</button>`).join('')}</div></div>`}
function view(){const m=MODS[sub];return`<div style="display:grid;gap:14px">${tabs()}${window[m[1]]?window[m[1]].view(m[2]==='plan'?'plan':undefined):''}</div>`}
return{load,view,async tab(s){try{await load(s);render()}catch(x){err(x)}}}})();
