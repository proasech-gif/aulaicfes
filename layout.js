/* Ordena automáticamente los botones de acción: en fila, con espacio y ajuste de línea (no uno debajo de otro) */
(function(){
  const SKIP='.aic-nav,.aic-tabs,.aic-sidebar,.aic-side,nav,table,.ac-tabs,.ac-actions,.ac-acts,.ac-bar';
  const okBtn=b=>b.tagName==='BUTTON'&&!b.classList.contains('aic-nav')&&!/\b(w-full|block)\b/.test(b.className)&&!/width:\s*100%/.test(b.getAttribute('style')||'')&&(b.textContent||'').trim().length<=42&&!b.closest(SKIP);
  function fixParent(p){
    if(p.dataset.acrow)return;
    const kids=[...p.children];
    const bts=kids.filter(okBtn);
    if(bts.length<2)return;
    const others=kids.filter(k=>!okBtn(k));
    // solo contenedores de botones (permite etiquetas pequeñas/enlaces)
    if(others.some(k=>k.querySelector&&k.querySelector('button,input,select,textarea,table')))return;
    if(others.length>bts.length)return;
    const cs=getComputedStyle(p);
    if(cs.display==='flex'&&cs.flexWrap!=='nowrap'&&bts.length>=2&&others.length===0){p.dataset.acrow='1';p.classList.add('ac-row');return}
    const col=cs.display==='grid'||cs.display==='block'||(cs.display==='flex'&&cs.flexDirection==='column');
    if(!col&&cs.display!=='flex'&&cs.display!=='inline-flex')return;
    p.dataset.acrow='1';p.classList.add('ac-row');
  }
  function groupWrapped(p){
    if(p.classList.contains('ac-row')||p.dataset.acrow)return;
    // varios hijos seguidos que contienen cada uno solo un botón -> una fila
    const kids=[...p.children];let run=[];
    const flush=()=>{if(run.length>=2&&!p.dataset.acwrap){const w=document.createElement('div');w.className='ac-row';w.dataset.acrow='1';p.insertBefore(w,run[0]);run.forEach(x=>{x.style.margin='0';w.appendChild(x)});}run=[]};
    for(const k of kids){
      const b=k.children&&k.children.length===1&&k.firstElementChild;
      if(k.tagName==='DIV'&&b&&okBtn(b)&&k.textContent.trim()===b.textContent.trim())run.push(k);else flush();
    }
    flush();
  }
  let t=0;
  function run(){
    t=0;const root=document.getElementById('app')||document.body;
    root.querySelectorAll('button').forEach(b=>{const p=b.parentElement;if(p&&!p.dataset.acrow&&!p.closest(SKIP)){if(p.parentElement)groupWrapped(p.parentElement);fixParent(p)}});
  }
  new MutationObserver(()=>{if(!t)t=requestAnimationFrame(run)}).observe(document.documentElement,{childList:true,subtree:true});
  run();
})();
