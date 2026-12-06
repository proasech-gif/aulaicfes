/* AULA360 — Dos entornos: "Con IA" y "Sin IA".
   En el entorno sin IA no aparece la palabra IA en ninguna parte, se ocultan las funciones de IA y todo se hace manual o con internet. */
(function(){
  const KEY=()=>'aula360_modo_'+((typeof M!=='undefined'&&M&&M.id)||'x');
  const get=()=>{try{return localStorage.getItem(KEY())}catch(e){return null}};
  const set=v=>{try{localStorage.setItem(KEY(),v)}catch(e){}};
  const sin=()=>get()==='sinia';
  const IA_TXT=/(\bIA\b|inteligencia artificial|🤖)/i;
  const IA_TABS=['exia','bancoia'];          // pantallas que solo existen con IA
  const KEEP=['ceval','claseia','talleria','recia'];
  const RENAME_OC=/genPlan|genBol|RIA\.mejora|RIA\.guiaPlt|TIA\.|CIA\./;                              // menús que se quedan (sin la palabra IA)
  const IAFN=/^(guia-ia|calificar-ia|lab-audio|lab-generar|lab-tutor|preparar-clase|recursos-ia|taller-ia)$/;
  const ESC=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

  function limpia(s){
    return s.replace(/\b([Ll]a)\s+IA\b/g,'$1 plataforma').replace(/\s*(?:,|\by|\bcon|\bde|\bpor|\bmediante|\busando|\bgenerad[oa]s?\s+por)\s+(?:la\s+|el\s+)?(?:IA|inteligencia artificial)\b/gi,'')
            .replace(/🤖\s*/g,'').replace(/\b(?:IA|inteligencia artificial)\b[:,.]?\s*/g,m=>/[.]/.test(m)?'. ':'')
            .replace(/\s{2,}/g,' ').replace(/\s+([.,;:!?])/g,'$1');
  }
  function sanea(root){
    if(!sin())return;
    // 1) ocultar controles que solo sirven para IA
    root.querySelectorAll('button,a,option,[onclick]').forEach(el=>{
      if(el.closest('#modo-ov')||el.dataset.noia)return;
      const oc=el.getAttribute('onclick')||'';
      const m=oc.match(/go\('([^']+)'\)/);
      if(m&&IA_TABS.includes(m[1])){el.dataset.noia='1';el.style.display='none';return}
      if(m&&KEEP.includes(m[1]))return;
      if(RENAME_OC.test(oc))return;
      const t=(el.textContent||'').trim();
      if(t.length<=140&&IA_TXT.test(t)){el.dataset.noia='1';el.style.display='none'}
    });
    // 2) quitar la palabra IA de los textos que queden
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
      const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION)$/.test(p.tagName)||p.closest('#modo-ov'))return NodeFilter.FILTER_REJECT;
      return IA_TXT.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
    const L=[];while(w.nextNode())L.push(w.currentNode);
    L.forEach(n=>{n.nodeValue=limpia(n.nodeValue)});
    root.querySelectorAll('[title],[placeholder]').forEach(el=>{['title','placeholder'].forEach(a=>{const v=el.getAttribute(a);if(v&&IA_TXT.test(v)&&!el.closest('#modo-ov'))el.setAttribute(a,limpia(v))})});
    document.title=limpia(document.title);
  }
  const DEST=t=>({exia:'examc',bancoia:'perfil',ceval:'examc'}[t]||t);
  function parcha(){
    try{if(typeof go==='function'&&!window.go.__modo){const og=window.go;const ng=function(t){if(sin())t=DEST(t);return og.apply(this,[t].concat([].slice.call(arguments,1)))};ng.__modo=1;window.go=ng}}catch(e){}
    try{
      if(typeof sb==='undefined'||!sb||!sb.functions||sb.functions.__modo)return;
      const inv=sb.functions.invoke.bind(sb.functions);
      sb.functions.invoke=function(n,o){if(sin()&&IAFN.test(n))return Promise.resolve({data:{ok:false,error:'Trabajo manual.'},error:null});return inv(n,o)};
      sb.functions.__modo=1;
    }catch(e){}
  }
  function escoger(v){
    set(v);const ov=document.getElementById('modo-ov');if(ov)ov.remove();
    try{if(typeof render==='function')render()}catch(e){}
    sanea(document.body);
  }
  window.MODO={escoger,sin,abrir:()=>pantalla(true)};
  function pantalla(forzar){
    if(document.getElementById('modo-ov'))return;
    const ov=document.createElement('div');ov.id='modo-ov';
    const actual=get();
    ov.innerHTML=`<div class="mo-box"><img src="aula360-logo-horizontal.png" alt="AULA360" class="mo-logo"><h2>¿Cómo quieres trabajar hoy?</h2><p>Elige tu entorno. Cada uno funciona completo y puedes cambiar cuando quieras.</p>
    <div class="mo-grid"><button class="mo-b mo-ia" onclick="MODO.escoger('ia')"><span class="mo-i">🤖</span><b>Trabajar con IA</b><small>La plataforma te ayuda a crear exámenes, clases, planes y calificar más rápido. Tú revisas y apruebas.</small>${actual==='ia'?'<em>Entorno actual</em>':''}</button>
    <button class="mo-b mo-no" onclick="MODO.escoger('sinia')"><span class="mo-i">✋</span><b>Trabajar sin IA</b><small>Todo se hace manual o con internet. No aparece ninguna herramienta de IA.</small>${actual==='sinia'?'<em>Entorno actual</em>':''}</button></div>
    <button class="mo-off" onclick="document.getElementById('modo-ov').remove();OFFL.preparar()">📴 Trabajar sin internet · descargar lo necesario</button>
    ${forzar&&actual?'<button class="mo-x" onclick="document.getElementById(\'modo-ov\').remove()">Cerrar</button>':''}</div>`;
    document.body.appendChild(ov);
  }
  function botonCambio(){
    if(document.getElementById('modo-sw')||document.getElementById('modo-box'))return;
    const side=document.querySelector('.aic-side-bottom');
    const b=document.createElement('button');b.id='modo-sw';b.onclick=()=>pantalla(true);
    const s=sin();b.innerHTML=s?'🔄 Cambiar de entorno <small>Entorno manual</small>':'🔄 Cambiar de entorno <small>Con IA</small>';
    const o=document.createElement('button');o.id='offl-sw';o.onclick=()=>{if(window.OFFL)OFFL.preparar()};o.innerHTML='📴 Trabajar sin internet <small>Descargar lo necesario</small>';
    const brand=document.querySelector('.aic-brand');
    if(brand){const w=document.createElement('div');w.id='modo-box';w.appendChild(b);w.appendChild(o);brand.insertAdjacentElement('afterend',w);return}
    if(side){side.parentElement.insertBefore(b,side);side.parentElement.insertBefore(o,side);return}
    const nav=document.querySelector('nav.aic-tabs');if(nav){b.className='modo-sw-top';o.className='modo-sw-top';nav.appendChild(b);nav.appendChild(o)}
  }
  let t=0;
  function ciclo(){
    t=0;parcha();
    if(typeof M!=='undefined'&&M&&M.id&&(document.querySelector('.aic-shell')||document.querySelector('nav.aic-tabs'))){
      if(!get())pantalla(false);
      
      botonCambio();
      document.body.classList.toggle('modo-sinia',sin());
      if(sin()){
        const tab_=typeof tab!=='undefined'?tab:'';
        if(IA_TABS.includes(tab_)&&typeof go==='function'){go(DEST(tab_));return}
        sanea(document.body);
      }
    }
  }
  new MutationObserver(()=>{if(!t)t=requestAnimationFrame(ciclo)}).observe(document.documentElement,{childList:true,subtree:true});
  const css=document.createElement('style');css.textContent=`
#modo-ov{position:fixed;inset:0;z-index:99999;background:rgba(9,20,45,.72);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Segoe UI",system-ui,Arial,sans-serif}
.mo-box{background:#fff;border-radius:22px;max-width:760px;width:100%;padding:28px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.4);max-height:96vh;overflow:auto}
.mo-logo{height:52px;margin:0 auto 10px;display:block}.mo-box h2{font-size:24px;font-weight:800;color:#0f2a55;margin:6px 0}.mo-box p{color:#64748b;font-size:14px;margin:0 0 18px}
.mo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
.mo-b{display:flex;flex-direction:column;align-items:center;gap:6px;padding:22px 16px;border-radius:18px;color:#fff;cursor:pointer;border:0;font-family:inherit;transition:transform .1s}
.mo-b:hover{transform:translateY(-3px)}.mo-b:active{transform:translateY(2px)}
.mo-b .mo-i{font-size:38px}.mo-b b{font-size:19px;font-weight:800}.mo-b small{font-size:12.5px;line-height:1.4;opacity:.95}.mo-b em{font-style:normal;background:rgba(255,255,255,.25);border-radius:999px;padding:2px 10px;font-size:11px;font-weight:800;margin-top:4px}
.mo-ia{background:linear-gradient(180deg,#8b5cf6,#5b21b6);box-shadow:0 5px 0 #3b0f87,0 12px 22px rgba(91,33,182,.3)}
.mo-no{background:linear-gradient(180deg,#14b8a6,#0f766e);box-shadow:0 5px 0 #0b4f4a,0 12px 22px rgba(15,118,110,.3)}
.mo-off{margin-top:14px;padding:10px 18px;border-radius:12px;border:1.5px solid #0f766e;background:#f0fdfa;color:#0f766e;font-weight:800;cursor:pointer;font-family:inherit}
.mo-x{margin-top:16px;padding:8px 18px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#475569;font-weight:700;cursor:pointer}
#modo-box{padding:2px 4px 6px}#modo-box #modo-sw,#modo-box #offl-sw{display:block;margin:6px 0 0;width:100%}
#modo-sw,#offl-sw{margin:10px 6px 0;padding:9px 10px;border-radius:10px;font-weight:800;font-size:12px;background:#ffffff22;color:#fff;text-align:center;width:calc(100% - 12px);border:1px solid #ffffff33;cursor:pointer}
#modo-sw.modo-sw-top,#offl-sw.modo-sw-top{width:auto;margin:0;background:#0f766e;white-space:nowrap}
#offl-sw{background:#0f766e55;border-color:#5eead4aa}
#modo-sw small,#offl-sw small{display:block;font-weight:600;opacity:.8;font-size:10.5px}
#modo-sw small{display:block;font-weight:600;opacity:.8;font-size:10.5px}`;
  document.head.appendChild(css);
})();
