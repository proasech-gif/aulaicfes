/* AULA360 — Formatos de la institución (ambos entornos).
   Rector/coordinador suben los formatos del colegio (Word, Excel, PDF, imagen) por tipo de documento; los docentes los ven y descargan
   donde los necesitan. Si el colegio no sube uno, el docente puede subir el suyo. La plataforma también trae sus propios modelos. */
(function(){
const e=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CATS=[['planeador','📒 Planeador'],['observador','📘 Observador y ficha de seguimiento'],['plan_area','🗂️ Plan de área'],['clase','📖 Plan de clase'],['taller','✏️ Taller o guía de trabajo'],['examen','📝 Examen o evaluación'],['seguimiento','🎯 Plan de mejora, boletín o rúbrica'],['familias','📣 Comunicado a familias'],['permisos','📄 Permisos y planillas'],['cobertura','✅ Cobertura curricular'],['otro','📎 Otro']];
const TAB2CAT={docped:'planeador',claseia:'clase',recia:'taller',talleria:'taller',guias:'taller',ceval:'examen',exia:'examen',diag:'examen',examc:'examen',periodo:'examen',recup:'examen',simp:'examen',acad:'seguimiento',familias:'familias',permisos:'permisos',cobdoc:'cobertura',cobrec:'cobertura'};
const NOMCAT=Object.fromEntries(CATS);
let Z={lista:null,busy:false,cat:'planeador',filtro:'',error:''};
const isDirM=()=>typeof M!=='undefined'&&M&&(M.role==='rector'||M.role==='coordinador');
async function cargar(force){
  if(Z.lista&&!force)return;
  try{const r=await sb.from('formatos_inst').select('*').order('created_at',{ascending:false});if(r.error)throw r.error;Z.lista=r.data||[];Z.error=''}catch(x){Z.lista=[];Z.error=x.message||'No fue posible consultar los formatos.'}
}
async function abrir(id){
  const f=(Z.lista||[]).find(x=>x.id===id);if(!f)return;
  const r=await sb.storage.from('formatos-inst').createSignedUrl(f.path,300);
  if(r.data&&r.data.signedUrl)window.open(r.data.signedUrl,'_blank');else toast('⚠️','No pude abrir el archivo','Intenta de nuevo.');
}
async function subir(cat,input,personal){
  const file=input.files&&input.files[0];input.value='';if(!file)return;
  const ext=(file.name.split('.').pop()||'').toLowerCase();if(!['doc','docx','xls','xlsx','pdf','png','jpg','jpeg','odt','ods'].includes(ext))return toast('⚠️','Formato no permitido','Usa Word, Excel, PDF o imagen JPG/PNG.');
  if(file.size>10*1024*1024)return toast('⚠️','El archivo pesa más de 10 MB','Comprímelo o sube uno más liviano.');
  const nom=file.name.replace(/[^\w.\- ]+/g,'_');
  const pers=!!personal||!isDirM();
  const col=pers?null:(M.colegio_id||null);
  if(!pers&&!col)return toast('⚠️','Tu cuenta no tiene colegio asignado','');
  const path=(pers?'u/'+M.id:String(col))+'/'+(crypto.randomUUID?crypto.randomUUID():Date.now())+'-'+nom;
  Z.busy=true;repintar();
  const up=await sb.storage.from('formatos-inst').upload(path,file,{contentType:file.type||'application/octet-stream'});
  if(up.error){Z.busy=false;repintar();return toast('⚠️','No se pudo subir',up.error.message)}
  const ins=await sb.from('formatos_inst').insert({colegio_id:col,personal:pers,categoria:cat,nombre:file.name,path,mime:file.type||null,bytes:file.size});
  if(ins.error){await sb.storage.from('formatos-inst').remove([path]);Z.busy=false;repintar();return toast('⚠️','No se pudo guardar',ins.error.message)}
  await cargar(true);Z.busy=false;repintar();toast('✅','Formato subido',pers?'Solo tú lo ves.':'Los docentes de tu colegio ya lo ven.');
}
async function borrar(id){
  const f=(Z.lista||[]).find(x=>x.id===id);if(!f||!confirm('¿Quitar este formato?'))return;
  const rm=await sb.storage.from('formatos-inst').remove([f.path]);if(rm.error)return err(rm.error);
  const del=await sb.from('formatos_inst').delete().eq('id',id);if(del.error)return err(del.error);
  await cargar(true);repintar();
}
const puedeBorrar=f=>f.owner===M.id||(isDirM()&&!f.personal);
const fila=f=>`<div class="fm-row"><span class="fm-n">${f.personal?'👤':'🏫'} ${e(f.nombre)}</span><span class="fm-t">${e((NOMCAT[f.categoria]||'').replace(/^\S+\s/,''))}${f.personal?' · mío':' · del colegio'}</span><span class="fm-a"><button class="ac-btn ac-pri" onclick="FMI.abrir('${f.id}')">⬇ Abrir</button>${puedeBorrar(f)?`<button class="ac-btn ac-neu" onclick="FMI.borrar('${f.id}')" title="Quitar">🗑</button>`:''}</span></div>`;
const subirBtn=(cat,personal)=>`<label class="ac-btn ${personal?'ac-neu':'ac-ok'} fm-up">${personal?'⬆ Subir uno mío':'⬆ Subir formato del colegio'}<input type="file" hidden accept=".doc,.docx,.xls,.xlsx,.pdf,.png,.jpg,.jpeg,.odt,.ods" onchange="FMI.subir('${cat}',this,${personal?1:0})"></label>`;
function panel(cat){
  const l=(Z.lista||[]).filter(f=>f.categoria===cat);
  const sin=typeof MODO!=='undefined'&&MODO.sin();
  const quien=isDirM();
  return`<div id="fmt-panel" class="fm-panel"><div class="fm-h"><b>📎 Formatos de mi institución</b><small>${l.length?l.length+' disponible'+(l.length>1?'s':''):'Aún no hay formato subido'}${sin?' · También puedes usar los modelos de la plataforma':''}</small><span class="fm-sp"></span>${quien?subirBtn(cat,false):''}${subirBtn(cat,true).replace('ac-neu','ac-neu').replace(quien?'⬆ Subir uno mío':'⬆ Subir uno mío',quien?'⬆ Subir uno mío':'⬆ Subir el de mi colegio')}</div>${Z.error?`<div class="fm-b" style="color:#b91c1c">⚠️ ${e(Z.error)}</div>`:''}${l.length?`<div class="fm-list">${l.map(fila).join('')}</div>`:''}${Z.busy?'<div class="fm-b">⏳ Subiendo…</div>':''}</div>`;
}
function inyecta(){
  const main=document.querySelector('.aic-main');if(!main||typeof tab==='undefined'||typeof M==='undefined'||!M||M.role==='est')return;
  const cat=TAB2CAT[tab];const cur=document.getElementById('fmt-panel');
  if(!cat||tab==='formatos'){if(cur)cur.remove();return}
  if(cur&&cur.dataset.cat===cat)return;if(cur)cur.remove();
  if(!Z.lista){cargar().then(inyecta);return}
  const host=document.getElementById('livebar')||main.querySelector('header');if(!host)return;
  const d=document.createElement('div');d.innerHTML=panel(cat);const p=d.firstChild;p.dataset.cat=cat;host.insertAdjacentElement('afterend',p);
}
function repintar(){const c=document.getElementById('fmt-panel');if(c)c.remove();if(tab==='formatos'){if(typeof render==='function')render()}else inyecta()}
/* pantalla completa: Formatos de la institución */
function view(){
  const dir=isDirM();
  const l=(Z.lista||[]).filter(f=>!Z.filtro||f.categoria===Z.filtro);
  return`<div class="aic-card ac" style="padding:20px"><h2 class="ac-h">📎 Formatos de la institución</h2>
  <p class="ac-p">${dir?'Sube aquí los formatos de tu colegio (Word, Excel, PDF o imagen). Los docentes los encuentran en cada pantalla donde se usan.':'Aquí están los formatos que subió tu colegio. También puedes subir los tuyos; solo tú los ves.'} La plataforma además trae sus propios modelos listos para usar.</p>
  <div class="ac-bar"><label class="ac-lbl">Tipo de documento<br><select onchange="FMI.set('cat',this.value)" style="border:1px solid #d3dbe7;border-radius:10px;padding:9px 11px;font-size:13px;min-width:260px">${CATS.map(([k,t])=>`<option value="${k}" ${Z.cat===k?'selected':''}>${t}</option>`).join('')}</select></label></div>
  <div class="ac-actions">${dir?subirBtn(Z.cat,false):''}${subirBtn(Z.cat,true)}</div>
  <div class="ac-bar"><label class="ac-lbl">Ver<br><select onchange="FMI.set('filtro',this.value)" style="border:1px solid #d3dbe7;border-radius:10px;padding:9px 11px;font-size:13px"><option value="">Todos los tipos</option>${CATS.map(([k,t])=>`<option value="${k}" ${Z.filtro===k?'selected':''}>${t}</option>`).join('')}</select></label></div>
  ${Z.error?`<div class="fm-vacio" style="color:#b91c1c">⚠️ ${e(Z.error)}</div>`:''}${l.length?`<div class="fm-list">${l.map(f=>fila(f).replace('fm-t">','fm-t">'+e('')) ).join('')}</div>`:'<div class="fm-vacio">Aún no hay formatos subidos en este tipo.</div>'}</div>`;
}
window.FMI={load:()=>cargar(true),view,abrir,subir,borrar,set:(k,v)=>{Z[k]=v;if(typeof render==='function')render()}};
new MutationObserver(()=>{if(!inyecta.t)inyecta.t=requestAnimationFrame(()=>{inyecta.t=0;inyecta()})}).observe(document.documentElement,{childList:true,subtree:true});
const css=document.createElement('style');css.textContent=`
.fm-panel{background:#fff;border:1px solid #dde5f0;border-radius:14px;padding:10px 14px;margin:0 0 12px;box-shadow:0 2px 6px rgba(15,42,85,.05);font-family:"Segoe UI",system-ui,Arial,sans-serif}
.fm-h{display:flex;align-items:center;gap:10px;flex-wrap:nowrap;overflow-x:auto}.fm-h b{font-size:13.5px;color:#0f2a55;white-space:nowrap}.fm-h small{color:#64748b;font-size:12px;white-space:nowrap}.fm-sp{flex:1}
.fm-up{cursor:pointer;margin:0}.fm-list{margin-top:8px;display:grid;gap:6px}
.fm-row{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #e5eaf2;border-radius:10px;background:#f8fafc}
.fm-n{font-size:13px;font-weight:700;color:#1e293b;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fm-t{font-size:11.5px;color:#64748b;white-space:nowrap}.fm-a{display:flex;gap:6px}
.fm-b,.fm-vacio{font-size:13px;color:#64748b;padding:10px 4px}`;
document.head.appendChild(css);
})();
