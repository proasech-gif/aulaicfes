# Delegación de funciones a Secretaría — diseño seguro

**Estado:** diseño técnico preparado; no aplicado a Supabase.  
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
| `personal.gestionar_documentos` | Recibir y clasificar documentos administrativos, sin editar perfiles | Posterior |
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
- [ ] Aprobar y aplicar migración aditiva.
- [ ] Crear funciones de servidor específicas y políticas RLS.
- [ ] Implementar interfaz real de concesión/revocación.
- [ ] Habilitar primero la consulta de datos institucionales básicos.
- [ ] Probar con cuentas reales autorizadas antes de ampliar.

## Estado actual
Este documento es un diseño, no una autorización para modificar la base de datos. La inspección realizada fue de solo lectura: no se crearon tablas, políticas, funciones, permisos ni registros. La aplicación no debe presentar permisos como activos hasta que el servidor los valide.
