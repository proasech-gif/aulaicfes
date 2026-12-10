/* KAIRUNA · Delegaciones de Secretaría. La autorización real siempre la valida Supabase. */
(function(){
  const PERMISOS=[{id:'institucion.ver_datos_basicos',label:'Consultar datos básicos de la institución',desc:'Solo información general institucional.'},{id:'personal.gestionar_documentos',label:'Gestionar documentos administrativos',desc:'Cargar y consultar documentos institucionales no sensibles.'}];
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=s=>s?new Date(s).toLocaleDateString('es-CO',{day:'2-digit',month:'long',year:'numeric'}):'—';
  const state={cuentas:[],delegaciones:[],institucion:null,documentos:[],loading:false,secretariaId:'',desde:'',hasta:'',permiso:PERMISOS[0].id};
  const msg=(t)=>toast('⚠️','Delegaciones',t);
  // La interfaz aplica el mismo alcance mínimo que se espera de RLS; Supabase sigue siendo la autoridad.
  function permisoVigente(codigo){
    if(!isSec()||!M?.id||!M?.colegio_id)return false;
    const ahora=Date.now();
    return state.delegaciones.some(d=>{
      const inicio=new Date(d.vigente_desde).getTime(),fin=new Date(d.vence_at).getTime();
      return d.secretaria_id===M.id&&d.estado==='activa'&&Number.isFinite(inicio)&&Number.isFinite(fin)&&inicio<=ahora&&fin>ahora&&
        (d.secretaria_delegacion_permisos||[]).some(p=>p.codigo===codigo);
    });
  }
  async function load(){
    state.loading=true;state.documentos=[];
    try{
      if(M.role==='rector'){
        const [a,b]=await Promise.all([
          sb.rpc('secretaria_listar_cuentas'),
          sb.from('secretaria_delegaciones').select('id,secretaria_id,estado,vigente_desde,vence_at,created_at,secretaria_delegacion_permisos(codigo)').order('created_at',{ascending:false}).limit(100)
        ]);
        if(a.error)throw a.error;if(b.error)throw b.error;
        state.cuentas=a.data||[];state.delegaciones=b.data||[];
      }else if(isSec()){
        const r=await sb.from('secretaria_delegaciones').select('id,estado,vigente_desde,vence_at,created_at,secretaria_delegacion_permisos(codigo)').eq('secretaria_id',M.id).order('created_at',{ascending:false}).limit(20);
        if(r.error)throw r.error;state.delegaciones=r.data||[];
        const tieneDocs=state.delegaciones.some(d=>(d.secretaria_delegacion_permisos||[]).some(p=>p.codigo==='personal.gestionar_documentos')&&d.estado==='activa'&&new Date(d.vigente_desde)<=new Date()&&new Date(d.vence_at)>new Date());
        if(tieneDocs){const docs=await sb.from('formatos_inst').select('id,nombre,categoria,mime,bytes,path,created_at,owner').eq('personal',false).eq('colegio_id',M.colegio_id).order('created_at',{ascending:false}).limit(200);if(docs.error)throw docs.error;state.documentos=docs.data||[]}
        const datos=await sb.rpc('secretaria_datos_institucion');
        state.institucion=datos.error?null:((datos.data||[])[0]||null);
      }else throw new Error('Este módulo solo está disponible para Rectoría y Secretaría.');
    }catch(e){msg(e.message||'No se pudieron cargar las delegaciones.')}
    state.loading=false;
  }
  function status(d){
    if(d.estado==='revocada')return ['Revocada','bg-rose-50 text-rose-700'];
    if(new Date(d.vence_at)<new Date()||d.estado==='vencida')return ['Vencida','bg-slate-100 text-slate-600'];
    if(new Date(d.vigente_desde)>new Date())return ['Programada','bg-amber-50 text-amber-700'];
    return ['Activa','bg-emerald-50 text-emerald-700'];
  }
  async function crear(){
    const id=document.getElementById('sd-cuenta')?.value||'';
    const desde=document.getElementById('sd-desde')?.value||'';
    const hasta=document.getElementById('sd-hasta')?.value||'';
    if(!id)return msg('Selecciona una cuenta de Secretaría aprobada.');
    if(!desde||!hasta)return msg('Indica la fecha de inicio y vencimiento.');
    const a=new Date(desde+'T00:00:00'),b=new Date(hasta+'T23:59:59');
    if(!(b>a)||((b-a)/86400000)>=90)return msg('La vigencia debe ser posterior al inicio y no superar 90 días.');
    const permisos=[...document.querySelectorAll('input[name=sd-perm]:checked')].map(x=>x.value);if(!permisos.length)return msg('Selecciona al menos un permiso.');
    const btn=document.getElementById('sd-crear');if(btn){btn.disabled=true;btn.textContent='Guardando…'}
    const r=await sb.rpc('secretaria_crear_delegacion',{p_secretaria_id:id,p_permisos:permisos,p_vigente_desde:a.toISOString(),p_vence_at:b.toISOString()});
    if(r.error){if(btn){btn.disabled=false;btn.textContent='Conceder permiso'}return msg(r.error.message||'No se pudo crear la delegación.')}
    toast('✅','Permiso concedido','La delegación quedó registrada en el servidor.');await load();render();
  }
  async function subirDocumento(file){
    if(!file)return;
    if(!permisoVigente('personal.gestionar_documentos'))return msg('No tienes una delegación documental vigente. Solicita autorización a Rectoría.');
    if(file.size>10*1024*1024)return msg('El archivo supera 10 MB.');
    const allowed=['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','image/jpeg','image/png'];
    if(!allowed.includes(file.type))return msg('Formato no permitido. Usa PDF, Word, Excel, JPG o PNG.');
    if(!M||!M.colegio_id)return msg('No se pudo identificar la institución de tu sesión.');
    const id=crypto.randomUUID(),safe=file.name.replace(/[^a-zA-Z0-9._-]/g,'_'),path=M.colegio_id+'/'+id+'_'+safe;
    const up=await sb.storage.from('formatos-inst').upload(path,file,{contentType:file.type,upsert:false});if(up.error)return msg(up.error.message);
    const ins=await sb.from('formatos_inst').insert({colegio_id:M.colegio_id,owner:M.id,personal:false,categoria:document.getElementById('sd-categoria')?.value||'Administrativo',nombre:file.name,path,mime:file.type,bytes:file.size});
    if(ins.error){await sb.storage.from('formatos-inst').remove([path]);return msg(ins.error.message);}
    toast('✅','Documento recibido','Se guardó en el archivo institucional.');await load();render();
  }
  function filtrarDocs(){const q=(document.getElementById('sd-doc-buscar')?.value||'').trim().toLocaleLowerCase('es'),c=document.getElementById('sd-doc-filtro')?.value||'Todas';let n=0;document.querySelectorAll('[data-sd-doc]').forEach(el=>{const ok=(!q||el.dataset.name.includes(q))&&(c==='Todas'||el.dataset.cat===c);el.hidden=!ok;if(ok)n++});const t=document.getElementById('sd-doc-total');if(t)t.textContent=n+' documentos visibles de '+state.documentos.length}
  async function descargarDocumento(path){if(!permisoVigente('personal.gestionar_documentos'))return msg('No tienes una delegación documental vigente.');const r=await sb.storage.from('formatos-inst').createSignedUrl(path,120);if(r.error)return msg(r.error.message);window.location.assign(r.data.signedUrl);}
  async function revocar(id){
    if(!confirm('¿Revocar inmediatamente esta delegación? La Secretaría perderá este permiso.'))return;
    const r=await sb.rpc('secretaria_revocar_delegacion',{p_delegacion_id:id});
    if(r.error)return msg(r.error.message||'No se pudo revocar.');
    toast('✅','Delegación revocada','El permiso dejó de estar vigente.');await load();render();
  }
  function vistaRector(){
    const opts=state.cuentas.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.nombre||'Sin nombre')+' · '+esc(x.correo||'')+'</option>').join('');
    const cards=state.delegaciones.map(d=>{
      const u=state.cuentas.find(x=>x.id===d.secretaria_id),st=status(d),codes=(d.secretaria_delegacion_permisos||[]).map(p=>PERMISOS.find(x=>x.id===p.codigo)?.label||p.codigo).join(', ')||'Sin permisos';
      return '<article class="border rounded-xl p-4 bg-white space-y-2"><div class="flex flex-wrap justify-between gap-2"><b>'+esc(u?.nombre||'Cuenta Secretaría')+'</b><span class="px-2 py-1 rounded-full text-xs '+st[1]+'">'+st[0]+'</span></div><div class="text-sm text-slate-600">'+esc(u?.correo||'')+'</div><div class="text-sm"><b>Permiso:</b> '+esc(codes)+'</div><div class="text-xs text-slate-500">Desde '+fmt(d.vigente_desde)+' · vence '+fmt(d.vence_at)+'</div>'+(d.estado!=='revocada'&&new Date(d.vence_at)>new Date()?'<button onclick="SECDEL.revocar(\''+esc(d.id)+'\')" class="px-3 py-2 rounded-lg bg-rose-50 text-rose-700 text-sm font-semibold">Revocar acceso</button>':'')+'</article>';
    }).join('');
    return '<div class="space-y-4"><header class="bg-white rounded-2xl shadow p-5"><h2 class="text-xl font-extrabold">🔐 Delegaciones de Secretaría</h2><p class="text-sm text-slate-600 mt-1">Concede únicamente permisos administrativos limitados a cuentas aprobadas de tu institución. La autorización se comprueba en Supabase.</p></header><section class="bg-white rounded-2xl shadow p-5 space-y-3"><h3 class="font-bold">Conceder un permiso</h3><label class="block text-sm font-semibold">Cuenta de Secretaría<select id="sd-cuenta" class="w-full border rounded-lg p-2 mt-1"><option value="">Selecciona una cuenta aprobada…</option>'+opts+'</select></label><div class="rounded-xl p-3 bg-emerald-50 border border-emerald-100 space-y-3">'+PERMISOS.map(p=>'<label class="flex items-start gap-2 text-sm"><input type="checkbox" name="sd-perm" value="'+p.id+'"><span><b>'+p.label+'</b><small class="block text-slate-600">'+p.desc+'</small></span></label>').join('')+'</div><div class="grid sm:grid-cols-2 gap-3"><label class="text-sm">Vigente desde<input id="sd-desde" type="date" min="'+new Date(Date.now()+86400000).toISOString().slice(0,10)+'" class="w-full border rounded-lg p-2 mt-1" value="'+new Date(Date.now()+86400000).toISOString().slice(0,10)+'"></label><label class="text-sm">Vence el<input id="sd-hasta" type="date" min="'+new Date(Date.now()+86400000).toISOString().slice(0,10)+'" class="w-full border rounded-lg p-2 mt-1"></label></div><p class="text-xs text-slate-500">Máximo 90 días. Para ampliar el acceso se deberá emitir una nueva delegación.</p><button id="sd-crear" onclick="SECDEL.crear()" class="px-4 py-2 rounded-lg bg-emerald-700 text-white font-semibold">Conceder permiso</button>'+(state.cuentas.length?'':'<p class="text-sm text-amber-700">No aparecen cuentas de Secretaría aprobadas y activas en tu institución.</p>')+'</section><section class="space-y-3"><h3 class="font-bold">Historial de delegaciones</h3>'+(cards||'<div class="bg-white rounded-xl p-4 text-sm text-slate-500">Todavía no hay delegaciones registradas.</div>')+'</section></div>';
  }
  function vistaSecretaria(){
    const ds=state.delegaciones,active=ds.filter(d=>d.estado==='activa'&&new Date(d.vigente_desde)<=new Date()&&new Date(d.vence_at)>new Date());
    const perms=active.flatMap(d=>d.secretaria_delegacion_permisos||[]).map(p=>PERMISOS.find(x=>x.id===p.codigo)?.label||p.codigo);
    const inst=state.institucion;
    const puedeGestionarDocs=permisoVigente('personal.gestionar_documentos');
    return '<div class="space-y-4"><section class="bg-white rounded-2xl shadow p-5"><h2 class="text-xl font-extrabold">🗂️ Espacio de Secretaría</h2><p class="text-sm text-slate-600 mt-1">'+(inst?'Institución: '+esc(inst.nombre):'Los datos institucionales solo se muestran cuando Rectoría los delega.')+'</p><div class="mt-3 rounded-xl p-3 '+(active.length?'bg-emerald-50':'bg-amber-50')+'"><b>'+ (active.length?'Delegación vigente':'Sin permisos vigentes')+'</b><p class="text-sm mt-1">'+(active.length?'Tienes '+perms.length+' permiso(s) administrativo(s) habilitado(s).':'Solicita al rector que te conceda una delegación. No se habilita acceso por pertenecer al rol Secretaría.')+'</p></div></section><section class="bg-white rounded-2xl shadow p-5"><h3 class="font-bold mb-2">Permisos asignados</h3>'+(perms.length?perms.map(p=>'<div class="border-b py-2 text-sm">✓ '+esc(p)+'</div>').join(''):'<p class="text-sm text-slate-500">No hay permisos activos.</p>')+'</section>'+(puedeGestionarDocs?'<section class="bg-white rounded-2xl shadow p-5 space-y-3"><h3 class="font-bold">📁 Gestión documental institucional</h3><p class="text-sm text-slate-600">Carga y consulta documentos administrativos institucionales no sensibles.</p><div class="grid sm:grid-cols-2 gap-2"><select id="sd-categoria" class="border rounded-lg p-2 text-sm"><option>Administrativo</option><option>Comunicaciones</option><option>Circulares</option><option>Formatos institucionales</option><option>Otros</option></select><input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png" class="border rounded-lg p-2 text-sm" onchange="SECDEL.subirDocumento(this.files[0]);this.value=\'\'"></div><p class="text-xs text-slate-500">Máximo 10 MB. PDF, Word, Excel, JPG y PNG.</p><div class="grid sm:grid-cols-2 gap-2"><input id="sd-doc-buscar" type="search" placeholder="Buscar por nombre…" oninput="SECDEL.filtrarDocs()" class="border rounded-lg p-2 text-sm"><select id="sd-doc-filtro" onchange="SECDEL.filtrarDocs()" class="border rounded-lg p-2 text-sm"><option>Todas</option><option>Administrativo</option><option>Comunicaciones</option><option>Circulares</option><option>Formatos institucionales</option><option>Otros</option></select></div><p id="sd-doc-total" class="text-xs text-slate-500">'+state.documentos.length+' documentos visibles de '+state.documentos.length+'</p><div class="space-y-2">'+(state.documentos.map(d=>'<div data-sd-doc data-name="'+esc(d.nombre).toLocaleLowerCase('es')+'" data-cat="'+esc(d.categoria||'Administrativo')+'" class="border rounded-lg p-3 flex justify-between gap-2"><div><b class="text-sm">'+esc(d.nombre)+'</b><div class="text-xs text-slate-500">'+esc(d.categoria||'Administrativo')+' · '+fmt(d.created_at)+'</div></div><button class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 text-sm" onclick="SECDEL.descargarDocumento(\''+esc(d.path)+'\')">Abrir</button></div>').join('')||'<p class="text-sm text-slate-500">Aún no hay documentos institucionales.</p>')+'</div></section>':'')+(inst?'<section class="bg-white rounded-2xl shadow p-5"><h3 class="font-bold mb-2">Datos básicos de la institución</h3><div class="grid sm:grid-cols-2 gap-3 text-sm"><div><span class="text-slate-500">Institución</span><div class="font-semibold">'+esc(inst.nombre)+'</div></div><div><span class="text-slate-500">Naturaleza</span><div class="font-semibold">'+esc(inst.naturaleza||'—')+'</div></div><div><span class="text-slate-500">Código institucional</span><div class="font-semibold">'+esc(inst.codigo_institucional||'—')+'</div></div><div><span class="text-slate-500">Municipio</span><div class="font-semibold">'+esc(inst.municipio||'—')+(inst.departamento?', '+esc(inst.departamento):'')+'</div></div></div></section>':'')+'<section class="bg-white rounded-2xl shadow p-5"><h3 class="font-bold mb-2">Vigencia</h3>'+(ds.map(d=>{const st=status(d);return '<div class="border-b py-2 text-sm flex flex-wrap justify-between gap-2"><span>'+fmt(d.vigente_desde)+' — '+fmt(d.vence_at)+'</span><b>'+st[0]+'</b></div>'}).join('')||'<p class="text-sm text-slate-500">No hay delegaciones registradas.</p>')+'</section><p class="text-xs text-slate-500">Los permisos solo habilitan las funciones expresamente autorizadas. No incluyen notas, resultados, datos sensibles ni administración de usuarios.</p></div>';
  }
  window.SECDEL={async load(){await load()},view(){return M.role==='rector'?vistaRector():vistaSecretaria()},crear,revocar,subirDocumento,descargarDocumento,filtrarDocs};
})();