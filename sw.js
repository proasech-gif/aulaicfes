/* AULA360 — service worker (modo sin internet).
   Guarda los archivos de la propia app y las librerías externas para abrir sin conexión. Los datos (Supabase) NO se guardan aquí:
   de eso se encarga offline.js en el dispositivo, separado por usuario. */
const V='aulaicfes-v173';
const APP=["academico.js", "primaria.js", "primaria_datos.js", "primaria_datos2.js", "primaria_datos3.js", "primaria_datos4.js", "primaria_datos5.js", "analisis.js", "analisis_motor.js", "asistencia.js", "avisos.js", "icfes_norma.js", "calendario.js", "auditor.js", "aula360-ui.css", "aulavirtual.js", "banco.js", "bibvirtual.js", "lector.js", "banco_paquete.js", "banco_preguntas.js", "bancoia.js", "biblioteca.js", "clase_ia.js", "claseasis.js", "colegio.js", "constancias.js", "consulta_grupos.js", "cuadernillo.js", "dashboard.js", "docente.js", "docped.js", "estmis.js", "fisica_g10.js", "fisica_g11.js", "fisica_g6.js", "fisica_g7.js", "fisica_g8.js", "fisica_g9.js", "fisica_motor.js", "fisica_ui.js", "formatos.js", "guias.js", "hoja.js", "horario.js", "horarios.js", "horarios_archivo.js", "icfes.js", "informes.js", "labs.js", "layout.js", "listados.js", "matematicas_g6.js", "matematicas_g7.js", "matematicas_g8.js", "matematicas_g9.js", "matematicas_motor.js", "matematicas_ui.js", "mensajes.js", "modo.js", "observador.js", "offline.js", "omr.js", "periodo.js", "periodos.js", "permisos.js", "planeador.js", "planillas.js", "plantillas.js", "quimica_g10.js", "quimica_g11.js", "quimica_g6.js", "quimica_g7.js", "quimica_g8.js", "quimica_g9.js", "quimica_motor.js", "quimica_practica.js", "quimica_estq.js", "quimica_estq2.js", "quimica_estq_datos.js", "quimica_org.js", "quimica_org2.js", "quimica_org_datos1.js", "quimica_org_datos2.js", "quimica_nom.js", "quimica_nom2.js", "quimica_nomlab.js", "quimica_nom_datos1.js", "quimica_nom_datos2.js", "quimica_ui.js", "recursos_ia.js", "repaso.js", "reuniones.js", "revision.js", "saber.js", "saberimp.js", "sims.js", "soporte.js", "styles.css", "subirpreg.js", "suscripcion.js", "suscripcion_admin.js", "taller_ia.js", "talleres.js", "vercomo.js", "virtual.js", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "aula360-logo-horizontal.png", "aula360-pwa-192.png", "manifest.json"];
const CDN=["https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js", "https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js", "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js", "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js", "https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js"];
const CDN_HOSTS=/^https:\/\/(cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
  await Promise.allSettled(['./','index.html',...APP].map(u=>c.add(new Request(u,{cache:'reload'}))));
  await Promise.allSettled(CDN.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r))));
})());self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  const mismo=u.origin===location.origin;
  if(!mismo&&!CDN_HOSTS.test(r.url))return;          // Supabase y demás: directo a la red
  if(mismo&&/\/(auth|rest|functions|storage)\//.test(u.pathname))return;
  e.respondWith((async()=>{
    const c=await caches.open(V);
    if(!mismo){const hit=await c.match(r.url);const red=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))c.put(r.url,x.clone());return x}).catch(()=>null);return hit||(await red)||Response.error()}
    try{const res=await fetch(r);if(res&&res.ok)c.put(r,res.clone());return res}
    catch(_){
      const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;
      if(r.mode==='navigate'){const i=await c.match('index.html',{ignoreSearch:true})||await c.match('./');if(i)return i}
      return Response.error();
    }
  })());
});
