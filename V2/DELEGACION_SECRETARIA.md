# Delegación de funciones a Secretaría — diseño seguro

**Estado:** delegación, consulta institucional y gestión documental integradas en la rama V2; las pruebas funcionales con cuentas reales siguen pendientes.  
**Rama:** `aula-icfes-profesional-v2`

## Objetivo
Permitir que Rectoría delegue tareas administrativas concretas a una cuenta `secretaria`, sin convertirla en directiva ni docente.

## Principios obligatorios
1. La delegación pertenece a una sola institución y a una cuenta Secretaría aprobada y activa.
2. Solo el rector activo de esa institución puede crear, modificar o revocar delegaciones.
3. La delegación no cambia `profiles.role`, `is_admin` ni el colegio del usuario.
4. Denegar por defecto; la ausencia de un permiso significa no autorizado.
5. La interfaz nunca es autoridad: cada operación se valida en servidor.
6. Toda delegación tiene inicio, vencimiento, revocación inmediata y trazabilidad.
7. No conceder acceso general a todas las filas de la institución.
8. No tocar Informe ICFES, calificaciones, banco de preguntas, intentos, resultados, observador ni datos sensibles de menores.

## Catálogo de permisos

| Código | Acción | Primera entrega |
|---|---|---|
| `institucion.ver_datos_basicos` | Consultar nombre, sede, dirección y canales institucionales | Sí |
| `personal.ver_directorio_basico` | Consultar nombre, cargo y correo institucional | Sí |
| `personal.gestionar_documentos` | Cargar y consultar documentos institucionales no sensibles | Implementado con límites RLS/Storage |
| `estudiantes.ver_datos_matricula` | Consultar datos mínimos de matrícula | No; requiere revisión de privacidad |
| `estudiantes.gestionar_documentos` | Adjuntar documentos administrativos de matrícula | No; requiere controles de privacidad |
| `asistencia.ver_resumen` | Consultar consolidados, sin editar registros | Posterior |
| `comunicaciones.gestionar` | Preparar comunicaciones para aprobación del rector | Posterior |
| `reportes.administrativos` | Descargar reportes administrativos definidos | Posterior |

**No delegables:** administrar roles, aprobar personal, cambiar institución, modificar seguridad, consultar Informe ICFES, notas, resultados individuales, intentos, observador o información médica/disciplinaria.

## Modelo aditivo propuesto
No reutilizar la tabla existente `permisos`: corresponde a solicitudes de ausencia/licencia del personal.

Crear, solo tras autorización expresa:

### `secretaria_delegaciones`
- `id uuid primary key`
- `colegio_id integer not null references colegios(id)`
- `rector_id uuid not null references profiles(id)`
- `secretaria_id uuid not null references profiles(id)`
- `estado text not null check (estado in ('activa','revocada','vencida'))`
- `vigente_desde timestamptz not null`
- `vence_at timestamptz not null`
- `revocada_at timestamptz null`
- `revocada_por uuid null references profiles(id)`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### `secretaria_delegacion_permisos`
- `id uuid primary key`
- `delegacion_id uuid not null references secretaria_delegaciones(id)`
- `codigo text not null`, validado contra lista cerrada en servidor
- `concedido_at timestamptz not null default now()`
- Restricción única `(delegacion_id, codigo)`.

## Validaciones del servidor
- En concesión: `auth.uid()` debe ser el rector; perfil activo, `role='rector'` y mismo `colegio_id`.
- Destinatario: perfil `role='secretaria'`, activo, aprobado y del mismo colegio.
- Vencimiento posterior al inicio y dentro del plazo máximo definido.
- Rechazar códigos no incluidos en la lista blanca.
- Secretaría no puede crear, ampliar, transferir ni autoasignarse permisos.
- En cada operación: verificar usuario, institución, vigencia, no revocación y código exacto.
- Devolver solo columnas mínimas. Nunca aceptar el `colegio_id` enviado por el navegador como autorización.

## Seguridad Supabase / RLS
- RLS habilitada en ambas tablas.
- Rector: solo administra delegaciones de su colegio.
- Secretaría: solo lee su propia delegación y permisos concedidos.
- No añadir Secretaría a `is_directivo()`, `is_rector()` ni `is_prof()`.
- No ampliar la lectura general de `profiles` ni dar acceso directo a tablas académicas.
- Cada recurso necesita una consulta o RPC específica; no crear RPC universal que reciba nombres de tablas o SQL.
- Si una función requiere `SECURITY DEFINER`: fijar `search_path`, validar `auth.uid()` y la delegación dentro de cada llamada, revocar ejecución a `PUBLIC` y `anon`, conceder solo a `authenticated` y ejecutar asesores de seguridad.
- No usar `user_metadata` como fuente de autorización.

## Interfaz prevista
**Rectoría → Personal → Secretaría → Delegaciones**
- Listar cuentas Secretaría activas y aprobadas de la institución.
- Conceder permisos específicos y fecha de vencimiento.
- Mostrar resumen antes de guardar e historial de cambios.
- Revocar inmediatamente con confirmación.
- Estados: activa, vencida o revocada.

**Secretaría**
- Mostrar solo tareas realmente autorizadas.
- Mostrar quién delegó y cuándo vence.
- Ocultar opciones no concedidas; servidor rechaza cualquier llamada no autorizada.

## Pruebas obligatorias
1. Rector A concede a Secretaría A y esta solo accede al recurso permitido.
2. Secretaría A no accede a notas, datos sensibles ni recursos no delegados manipulando REST.
3. Secretaría no puede editar su rol ni autoasignarse permisos.
4. Secretaría B no accede a delegaciones del colegio A.
5. Coordinador, docente y estudiante no pueden conceder permisos.
6. Revocación y vencimiento bloquean inmediatamente nuevas operaciones.
7. Informe ICFES, asistencia y flujos existentes permanecen intactos.

## Secuencia
- [x] Separar Secretaría en la navegación y bloquear rutas no delegadas en el cliente.
- [x] Mantener al administrador global separado.
- [x] Inspeccionar en solo lectura políticas actuales de `profiles` y confirmar que `permisos` tiene otro propósito.
- [x] Aplicar migración aditiva en el proyecto Supabase existente.
- [x] Crear funciones de servidor específicas, permisos de ejecución restringidos y políticas RLS.
- [x] Implementar interfaz real de concesión/revocación para el primer permiso.
- [x] Conectar `institucion.ver_datos_basicos` a una consulta institucional mínima protegida.
- [x] Habilitar `personal.gestionar_documentos` con validación de delegación vigente.
- [x] Restringir lectura, carga y apertura de documentos en tabla y Storage para Secretaría.
- [ ] Probar concesión, revocación, vencimiento y carga/descarga con cuentas reales autorizadas.
- [ ] Probar con cuentas reales autorizadas antes de ampliar.

## Estado actual — actualización 2026-12-09
La migración aditiva `secretaria_delegaciones_seguras` se aplicó al proyecto Supabase existente `pmigzkhhqxzhspqmkbvf`.

Se crearon únicamente:
- `secretaria_delegaciones` y `secretaria_delegacion_permisos`, con RLS habilitada.
- RPC `secretaria_listar_cuentas()`: rector aprobado consulta cuentas Secretaría aprobadas y activas de su institución.
- RPC `secretaria_crear_delegacion(...)`: valida rector, institución, cuenta Secretaría, lista cerrada de permisos y vigencia máxima de 90 días.
- RPC `secretaria_revocar_delegacion(uuid)`: revocación limitada al rector dueño de la delegación.
- RPC `secretaria_tiene_permiso(text)`: verifica la delegación vigente de la cuenta autenticada.
- Función auxiliar de lectura limitada para las políticas RLS.

Las tablas solo conceden lectura a `authenticated`; las escrituras se realizan por RPC con validaciones de servidor. Se revocó ejecución a `PUBLIC` y `anon` en las funciones nuevas. La verificación confirmó RLS activa en ambas tablas. No se modificaron tablas, datos ni funciones preexistentes.

**Límite importante:** todavía no se conectó el permiso a una consulta real de datos institucionales ni se construyó la pantalla de concesión/revocación. El catálogo inicial solo admite `institucion.ver_datos_basicos`. La revisión de asesores de seguridad sigue mostrando alertas preexistentes en otras funciones/tablas del proyecto; las funciones nuevas aparecen como SECURITY DEFINER ejecutables por usuarios autenticados porque son RPC protegidas y validadas. No se alteraron esas funciones preexistentes.

No se han creado delegaciones ni se han otorgado permisos a usuarios reales. La función no habilita acceso efectivo a datos hasta que la consulta destino compruebe `secretaria_tiene_permiso('institucion.ver_datos_basicos')`.


## Actualización de interfaz — 2026-12-09
Se incorporó `V2/secretaria-delegaciones.js` y se integró en `index.html`:
- Rectoría dispone de la pestaña **Delegaciones de Secretaría**.
- Lista las cuentas aprobadas devueltas por `secretaria_listar_cuentas()`.
- Concede el permiso inicial `institucion.ver_datos_basicos` con fecha de inicio y vencimiento (máximo 90 días), mediante `secretaria_crear_delegacion()`.
- Muestra historial y permite revocar mediante `secretaria_revocar_delegacion()`.
- Secretaría ve sus permisos vigentes y el estado de sus delegaciones; no recibe privilegios heredados.
- Se añadió el módulo al precaché offline y se incrementó la versión del service worker a `kairuna-v1.12.0`.

Validación realizada: sintaxis del módulo, scripts inline de `index.html` y service worker. No se ha realizado todavía una prueba funcional en navegador con cuentas reales. El permiso no se presenta como acceso efectivo a información hasta conectar una consulta institucional mínima que lo verifique en servidor.


## Consulta institucional protegida — 2026-12-09
Se añadió la RPC `secretaria_datos_institucion()` como migración aditiva. La función:
- Exige sesión autenticada y perfil `secretaria` activo y aprobado.
- Obtiene el colegio desde el perfil autenticado, no desde parámetros del navegador.
- Exige que `secretaria_tiene_permiso('institucion.ver_datos_basicos')` sea verdadero.
- Devuelve únicamente nombre, naturaleza, código institucional, municipio y departamento del colegio asociado.
- Tiene `search_path` fijo, es `SECURITY DEFINER` y su ejecución se concede solo a `authenticated`.

El panel de Secretaría ahora solicita esta RPC y presenta esos datos solo cuando el servidor los autoriza. La ausencia de permiso mantiene el panel restringido. La prueba de autorización real requiere iniciar sesión con una cuenta de Secretaría a la que Rectoría haya concedido el permiso.


## Gestión documental delegada — 9 de diciembre de 2026

Se habilitó el permiso adicional `personal.gestionar_documentos` en la lista blanca de `secretaria_crear_delegacion`. El permiso permite únicamente cargar y consultar documentos institucionales no personales mediante el bucket privado existente `formatos-inst` y la tabla existente `formatos_inst`.

Se añadieron dos políticas aditivas:
- Inserción de metadatos en `formatos_inst`, únicamente para la cuenta Secretaría autenticada, en su institución, con `personal=false` y delegación vigente.
- Carga de objetos en `formatos-inst`, limitada al prefijo de la institución de la cuenta y al permiso vigente.

La pantalla de Rectoría permite seleccionar permisos individualmente. El panel de Secretaría muestra la bandeja documental cuando el permiso está vigente, permite cargar PDF, Word, Excel, JPG y PNG (límite de interfaz: 15 MB) y abrir archivos mediante URL firmada de corta duración. No se habilita borrado ni acceso a expedientes personales, calificaciones o datos sensibles.

La interfaz reutiliza la base y el almacenamiento existentes; no se creó una segunda base ni otro bucket. Se actualizó el cargador del módulo y la caché offline a `kairuna-v1.15.0`.

**Validaciones realizadas:** migración aplicada; políticas nuevas visibles en el catálogo de RLS; sintaxis JavaScript del módulo validada. **Pendiente:** prueba funcional con cuentas reales de Rector y Secretaría, y comprobación del flujo de carga/descarga en navegador. No declarar el flujo probado hasta completar esa prueba.


## Endurecimiento documental — 9 de diciembre de 2026

Se detectó que las políticas permisivas preexistentes podían permitir lectura de documentos institucionales por cualquier perfil de la misma institución. Para el rol Secretaría se añadieron políticas **restrictivas** (no solo permisivas) en `formatos_inst` y `storage.objects`: el rol Secretaría requiere cuenta activa/aprobada, prefijo de su institución y permiso documental vigente. Los demás roles conservan el alcance que ya tenían en sus políticas existentes.

El bucket privado `formatos-inst` tiene un límite configurado de 10 MiB; la interfaz se ajustó a ese máximo. La apertura usa una URL firmada de 120 segundos y navega en la misma pestaña para evitar bloqueo de ventanas emergentes. No se habilitó borrado de documentos.

Validación: las políticas nuevas aparecen como `RESTRICTIVE` en el catálogo de Supabase. No se realizaron pruebas de sesión real.


Se añadió además una política restrictiva de eliminación en `formatos_inst`: Secretaría no puede borrar metadatos de documentos, ni siquiera los que ella misma haya cargado. La política permisiva preexistente por propiedad del registro queda limitada para este rol. La política de Storage existente tampoco habilita borrado de los archivos cargados bajo el prefijo institucional.


## Endurecimiento de interfaz — 9 de diciembre de 2026 (continuación)

Se actualizó `V2/secretaria-delegaciones.js` para centralizar la comprobación de permisos documentales vigentes en la interfaz. La carga de documentos, la apertura de archivos y la visualización del panel documental requieren ahora que la sesión corresponda al rol Secretaría, tenga institución identificada y posea una delegación activa dentro de su periodo de vigencia con el permiso `personal.gestionar_documentos`.

Esta comprobación es una segunda barrera de interfaz; **no sustituye RLS ni las validaciones de las RPC**. La base de datos sigue siendo la autoridad.

### Verificación de base de datos (solo lectura)

- Proyecto Supabase `pmigzkhhqxzhspqmkbvf`: estado `ACTIVE_HEALTHY`, PostgreSQL 17.
- Las tablas públicas devueltas por el inventario mantienen RLS habilitado.
- Las seis funciones `secretaria_*` revisadas son `SECURITY DEFINER`, tienen `search_path` fijado y conceden ejecución a `authenticated` (no a `anon`). Las funciones que exponen o modifican datos validan `auth.uid()`, rol, institución, aprobación y/o permiso según su responsabilidad.
- Las políticas de Secretaría para lectura, inserción y eliminación documental están marcadas como `RESTRICTIVE`; se combinan con las políticas permisivas existentes para limitar el rol Secretaría.
- No se modificó esquema, función, política, bucket ni dato de Supabase durante esta continuación.

### Calidad y despliegue

El commit de interfaz es `687b71014d70ba6f0431849590d975a707393fd9`. No se obtuvo una ejecución de GitHub Actions asociada a ese commit. El estado de Vercel reportó fallo por límite de compilaciones del plan (`build-rate-limit`); por tanto, este cambio está guardado en la rama, pero **no se declara desplegado ni probado en navegador**.

### Pendientes de validación funcional

- Probar con cuentas reales: rector, Secretaría con permiso vigente, Secretaría sin permiso, delegación programada, vencida y revocada.
- Verificar que una Secretaría sin permiso no pueda listar ni abrir documentos, incluso manipulando la interfaz; confirmar la denegación en RLS.
- Probar carga de PDF/Word/Excel/imagen y apertura de URL firmada.
- Revisar por separado los avisos generales del asesor de seguridad de Supabase sobre funciones heredadas `SECURITY DEFINER` y protección contra contraseñas filtradas. No se aplicaron revocaciones masivas porque podrían romper contratos existentes y requieren revisión individual.
