/* KAIRUNA · Delegaciones de Secretaría. La autorización real siempre la valida Supabase. */
(function(){
  const PERMISOS=[{id:'institucion.ver_datos_basicos',label:'Consultar datos básicos de la institución',desc:'Solo información general institucional.'}];
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=s=>s?new Date(s).toLocaleDateString('es-CO',{day:'2-digit',month:'long',year:'numeric'}):'—';
  const state={cuentas:[],delegaciones:[],institucion:null,loading:false,secretariaId:'',desde:'',hasta:'',permiso:PERMISOS[0].id};
  const msg=(t)=>toast('⚠️','Delegaciones',t);
  async function load(){
    state.loading=true;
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
    if(!(b>a)||((b-a)/86400000)>90)return msg('La vigencia debe ser posterior al inicio y no superar 90 días.');
    const btn=document.getElementById('sd-crear');if(btn){btn.disabled=true;btn.textContent='Guardando…'}
    const r=await sb.rpc('secretaria_crear_delegacion',{p_secretaria_id:id,p_permisos:[PERMISOS[0].id],p_vigente_desde:a.toISOString(),p_vence_at:b.toISOString()});
    if(r.error){if(btn){btn.disabled=false;btn.textContent='Conceder permiso'}return msg(r.error.message||'No se pudo crear la delegación.')}
    toast('✅','Permiso concedido','La delegación quedó registrada en el servidor.');await load();render();
  }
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
    return '<div class="space-y-4"><header class="bg-white rounded-2xl shadow p-5"><h2 class="text-xl font-extrabold">🔐 Delegaciones de Secretaría</h2><p class="text-sm text-slate-600 mt-1">Concede únicamente permisos administrativos limitados a cuentas aprobadas de tu institución. La autorización se comprueba en Supabase.</p></header><section class="bg-white rounded-2xl shadow p-5 space-y-3"><h3 class="font-bold">Conceder un permiso</h3><label class="block text-sm font-semibold">Cuenta de Secretaría<select id="sd-cuenta" class="w-full border rounded-lg p-2 mt-1"><option value="">Selecciona una cuenta aprobada…</option>'+opts+'</select></label><div class="rounded-xl p-3 bg-emerald-50 border border-emerald-100"><b class="text-sm">'+PERMISOS[0].label+'</b><p class="text-xs text-slate-600 mt-1">'+PERMISOS[0].desc+'</p></div><div class="grid sm:grid-cols-2 gap-3"><label class="text-sm">Vigente desde<input id="sd-desde" type="date" class="w-full border rounded-lg p-2 mt-1" value="'+new Date(Date.now()+86400000).toISOString().slice(0,10)+'"></label><label class="text-sm">Vence el<input id="sd-hasta" type="date" class="w-full border rounded-lg p-2 mt-1"></label></div><p class="text-xs text-slate-500">Máximo 90 días. Para ampliar el acceso se deberá emitir una nueva delegación.</p><button id="sd-crear" onclick="SECDEL.crear()" class="px-4 py-2 rounded-lg bg-emerald-700 text-white font-semibold">Conceder permiso</button>'+(state.cuentas.length?'':'<p class="text-sm text-amber-700">No aparecen cuentas de Secretaría aprobadas y activas en tu institución.</p>')+'</section><section class="space-y-3"><h3 class="font-bold">Historial de delegaciones</h3>'+(cards||'<div class="bg-white rounded-xl p-4 text-sm text-slate-500">Todavía no hay delegaciones registradas.</div>')+'</section></div>';
  }
  function vistaSecretaria(){
    const ds=state.delegaciones,active=ds.filter(d=>d.estado==='activa'&&new Date(d.vigente_desde)<=new Date()&&new Date(d.vence_at)>new Date());
    const perms=active.flatMap(d=>d.secretaria_delegacion_permisos||[]).map(p=>PERMISOS.find(x=>x.id===p.codigo)?.label||p.codigo);
    const inst=state.institucion;
    return '<div class="space-y-4"><section class="bg-white rounded-2xl shadow p-5"><h2 class="text-xl font-extrabold">🗂️ Espacio de Secretaría</h2><p class="text-sm text-slate-600 mt-1">Institución: '+esc(M.school_name||M.school_other||'')+'</p><div class="mt-3 rounded-xl p-3 '+(active.length?'bg-emerald-50':'bg-amber-50')+'"><b>'+ (active.length?'Delegación vigente':'Sin permisos vigentes')+'</b><p class="text-sm mt-1">'+(active.length?'Tienes '+perms.length+' permiso(s) administrativo(s) habilitado(s).':'Solicita al rector que te conceda una delegación. No se habilita acceso por pertenecer al rol Secretaría.')+'</p></div></section><section class="bg-white rounded-2xl shadow p-5"><h3 class="font-bold mb-2">Permisos asignados</h3>'+(perms.length?perms.map(p=>'<div class="border-b py-2 text-sm">✓ '+esc(p)+'</div>').join(''):'<p class="text-sm text-slate-500">No hay permisos activos.</p>')+'</section>'+(inst?'<section class="bg-white rounded-2xl shadow p-5"><h3 class="font-bold mb-2">Datos básicos de la institución</h3><div class="grid sm:grid-cols-2 gap-3 text-sm"><div><span class="text-slate-500">Institución</span><div class="font-semibold">'+esc(inst.nombre)+'</div></div><div><span class="text-slate-500">Naturaleza</span><div class="font-semibold">'+esc(inst.naturaleza||'—')+'</div></div><div><span class="text-slate-500">Código institucional</span><div class="font-semibold">'+esc(inst.codigo_institucional||'—')+'</div></div><div><span class="text-slate-500">Municipio</span><div class="font-semibold">'+esc(inst.municipio||'—')+(inst.departamento?', '+esc(inst.departamento):'')+'</div></div></div></section>':'')+'<section class="bg-white rounded-2xl shadow p-5"><h3 class="font-bold mb-2">Vigencia</h3>'+(ds.map(d=>{const st=status(d);return '<div class="border-b py-2 text-sm flex flex-wrap justify-between gap-2"><span>'+fmt(d.vigente_desde)+' — '+fmt(d.vence_at)+'</span><b>'+st[0]+'</b></div>'}).join('')||'<p class="text-sm text-slate-500">No hay delegaciones registradas.</p>')+'</section><p class="text-xs text-slate-500">Los permisos solo habilitan las funciones expresamente autorizadas. No incluyen notas, resultados, datos sensibles ni administración de usuarios.</p></div>';
  }
  window.SECDEL={async load(){await load()},view(){return M.role==='rector'?vistaRector():vistaSecretaria()},crear,revocar};
})();