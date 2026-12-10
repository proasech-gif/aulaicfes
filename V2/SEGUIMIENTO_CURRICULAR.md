# Seguimiento curricular — Kairuna Educación

## Objetivo
Dar a rectoría, coordinación y docentes una vista trazable del avance del Plan de Área frente a las clases realmente registradas, sin crear una segunda fuente de verdad.

## Inventario confirmado en el código y en Supabase

### Tablas y columnas existentes
- `planes_area`: `id`, `docente_id`, `colegio_id`, `asignatura`, `grado`, `anio`, `malla` (JSONB), `archivo_path`, `archivo_nombre`, `archivo_tipo`, `archivo_size`, `created_at`, `updated_at`. La malla contiene `periodos` y filas con `tema`, `estandar`, `indicador`, `evaluacion`, `semanas`.
- `planeador_diario`: `id`, `docente_id`, `colegio_id`, `fecha`, `asignatura`, `grado`, `grupo`, `datos` (JSONB), `estado`, `enviado_a`, `enviado_at`, `revisado_por`, `revisado_at`, `created_at`, `updated_at`.
- `courses`: `id`, `teacher_id`, `name`, `grade`, `created_at`.
- `planeador_config`: `colegio_id`, `modo`, `archivo_path`, `archivo_nombre`, `updated_by`, `updated_at`.
- `profiles`: incluye `id`, `role`, `colegio_id`, `is_admin`, `activo` y datos de perfil.
- `colegios`: `id`, `municipio_id`, `codinst`, `nombre`, `naturaleza`, `es_prueba`, `activo`, `permanente`.

### Seguridad verificada
Las cinco tablas principales (`planes_area`, `planeador_diario`, `courses`, `planeador_config`, `profiles`) tienen RLS habilitado. Políticas observadas:
- `planes_area_dueno`: el docente solo opera sus propios planes (`docente_id = auth.uid()` e `is_prof()`).
- `planes_area_directivo_ve`: lectura directiva mediante `ve_docente(docente_id)`.
- `pd_doc`: el docente solo opera sus propios planeadores.
- `pd_dir`: directivos pueden leer registros no borrador del colegio propio y solo si fueron enviados al rol correspondiente.
- `pd_dir_audit`: lectura adicional condicionada por `ve_docente(docente_id)`.
- `courses_select`: el docente ve sus cursos; `courses_directivo_select` limita lectura directiva mediante `ve_docente(teacher_id)`.
- `planeador_config`: lectura limitada a `mi_colegio()`; escritura reservada al rector del colegio.
- `profiles`: las lecturas directivas se rigen por políticas específicas; no se debe consultar perfiles en bloque para construir filtros de autorización.

No se deben duplicar ni sustituir estas reglas en el navegador. Los filtros de institución/docente son de presentación; RLS sigue siendo la autoridad.

## RPC directiva existente
La función `planeador_recibidos()` devuelve `id`, nombre del docente, fecha, asignatura, grado, grupo, estado, destinatarios, fecha de envío, datos JSON y fecha de revisión. Filtra por `mi_colegio()`, el rol autenticado (rector/coordinador) y destinatario correspondiente. Está declarada `SECURITY DEFINER` y tiene un límite fijo de 500 filas ordenadas por fecha de envío. Por tanto:
- Es adecuada para la bandeja de planeadores enviados que ya consume el módulo actual.
- No es una fuente completa para calcular el total histórico de clases dictadas/no dictadas ni la cobertura curricular.
- No se debe ampliar ni reemplazar sin auditoría de seguridad y aprobación explícita.
- Antes de un tablero directivo nuevo, probar el resultado con sesiones reales de rector y coordinador y validar los permisos efectivos.

## Indicadores propuestos (solo con datos existentes)
1. **Temas planeados:** filas con tema en la malla del periodo.
2. **Clases registradas:** registros de `planeador_diario` dentro del periodo.
3. **Clases dictadas:** registros con estado `dictada`.
4. **Clases no dictadas:** registros con estado `no_dictada`.
5. **Pendientes y reprogramadas:** mostradas por separado, nunca contadas como dictadas.
6. **Cobertura documentada:** temas planeados que aparecen de forma verificable en el texto de `datos`. Debe etiquetarse como coincidencia textual aproximada, no como prueba de aprendizaje.
7. **Aprendizaje evaluado:** se reporta aparte usando resultados de evaluaciones existentes; no se infiere a partir de que una clase figure como dictada.

## Filtros
- Año lectivo y periodo.
- Grado, grupo, asignatura y docente.
- Rango de fechas.
- La institución se obtiene del contexto autorizado y de las políticas/RPC existentes; no se permite seleccionar otra institución manipulando la interfaz.

## Roles y alcance
- Docente: consulta y corrige sus propios planes y registros, según permisos existentes.
- Coordinador: consulta planeadores enviados a coordinación y docentes bajo su alcance institucional, conforme a RLS/RPC.
- Rector: consulta planeadores enviados a rectoría y docentes bajo su alcance institucional, conforme a RLS/RPC.
- Secretaría: solo datos administrativos autorizados; no obtiene acceso a notas o planeación pedagógica por defecto.

## Reglas de cálculo
- Denominador de ejecución = registros con fecha dentro del periodo y estado válido.
- Mostrar conteos por estado y tamaño de muestra. No presentar una tasa única hasta confirmar el significado operativo de cada estado y validar los registros reales.
- No tratar una clase futura en estado pendiente como incumplimiento.
- No sumar registros duplicados; usar `id` como identidad.
- No comparar docentes con grupos, asignaturas o cargas horarias diferentes sin normalización explícita.
- No asignar automáticamente un porcentaje de aprendizaje a partir del avance curricular.

## Etapas de implementación segura
1. Esquema y RLS verificados en el proyecto Supabase existente.
2. Probar `planeador_recibidos` con roles reales; la definición se inspeccionó, pero aún no se ha probado con sesiones de rector y coordinador.
3. Construir consultas de solo lectura usando columnas confirmadas y permisos actuales.
4. Validar los conteos contra muestras anonimizadas con cada rol.
5. Implementar tarjetas y tablas sin alterar formularios actuales.
6. Agregar exportación PDF/Excel después de validar los resultados.
7. Ejecutar pruebas de regresión para Informe ICFES, asistencia y planeación.

## Criterios de aceptación
- No se crean tablas, columnas, RPC, triggers, políticas ni buckets nuevos en esta fase.
- Los datos del docente A no son visibles al docente B.
- Coordinador y rector solo ven información permitida de su institución y alcance.
- Pendientes, reprogramadas y no dictadas se presentan como estados distintos.
- La cobertura temática se identifica como aproximada y puede revisarse.
- Informe ICFES y sus cálculos producen exactamente los mismos resultados antes y después.
- Si falla una consulta o falta un permiso, se muestra un error claro; nunca se muestran cifras inventadas.


## Acciones de mejoramiento y línea base — 9 de diciembre de 2026

Sin agregar columnas ni alterar el esquema de `planes_area`, cada fila de `malla.periodos[].filas[]` puede conservar estos campos JSONB opcionales:
- `mejoramiento`: historial textual de acciones confirmadas por el docente, con el resultado de la evaluación que originó la acción.
- `mejoramiento_estado`: `pendiente`, `en_curso` o `completado`.
- `fecha_seguimiento`: fecha opcional de revisión.
- `mejoramiento_base`: objeto con `prueba_id`, `titulo`, `fecha`, `porcentaje`, `correctas` y `respuestas`; se conserva al normalizar la malla.

El análisis de una evaluación posterior compara el porcentaje de aciertos del tema con la última línea base registrada y muestra la variación en puntos porcentuales. Solo se guarda una nueva acción cuando el docente la redacta y confirma; la coincidencia de tema con la fila del Plan de Área es exacta tras normalizar mayúsculas, espacios y acentos. Si no existe coincidencia, no se modifica la malla. El porcentaje es un indicador interno de aciertos, no el puntaje oficial ICFES.


## Endurecimiento del guardado y envío — 9 de diciembre de 2026

El módulo `planeador.js` valida ahora fecha, asignatura y grado antes de guardar. Las actualizaciones verifican que el servidor devuelva el identificador del registro modificado, para no presentar como exitoso un cambio bloqueado por RLS. Antes de enviar a Rectoría o Coordinación, exige un tema/unidad y al menos una actividad de secuencia didáctica o desarrollo real; además valida la lista de destinatarios. La actualización no crea tablas ni cambia políticas/RPC. Se mantienen separados los estados planeado y ejecutado; no se infiere cobertura o aprendizaje por el simple envío del documento.

Pruebas pendientes: flujo autenticado con docente, rechazo de actualización sin permiso, envío a cada destinatario, datos vacíos, tema y actividades de semana, y visualización directiva.


## Confirmación de escrituras del diario — 9 de diciembre de 2026

El diario de campo ahora comprueba que el servidor devuelva el registro actualizado o eliminado antes de reflejar la operación como exitosa en la interfaz. La carga de tema desde el Plan de Área y la copia semanal también verifican las actualizaciones de filas existentes. Esto evita mensajes de «Guardado» o desapariciones visuales cuando RLS bloquea la operación o el registro ya no está disponible. No se modifica el esquema ni se amplían permisos.


## Actualización dinámica del seguimiento — 9 de diciembre de 2026

Se corrigió la actualización del resumen semanal del diario pedagógico: después de guardar cambios de estado, tema u observaciones, la sección de seguimiento curricular se vuelve a calcular en pantalla sin recargar el módulo. El indicador conserva la distinción entre clases dictadas, no dictadas, pendientes y reprogramadas; la comparación con el Plan de Área sigue siendo aproximada y no se presenta como medición de aprendizaje.

Se agregaron validaciones de consistencia en la interfaz: una clase no puede marcarse como dictada si no tiene tema registrado; una clase no dictada o reprogramada requiere justificación en Observaciones. La validación no sustituye las políticas RLS ni altera permisos. Se actualizó `docente.js?v=14` y la caché PWA `kairuna-v1.98.3`. No se modificó el esquema ni se escribieron datos en Supabase.


## Precisión del indicador de cumplimiento — 9 de diciembre de 2026

El promedio de cumplimiento semanal del docente se calcula ahora exclusivamente con clases cuyo estado es «Dictada» y que tienen un porcentaje de cumplimiento registrado. Las clases pendientes, no dictadas o reprogramadas no alteran ese promedio. La interfaz muestra cuántas clases dictadas tienen dato de cumplimiento, evitando presentar como cobertura ejecutada un dato que no corresponde. No se cambia el esquema ni se alteran registros existentes.


## Bandeja directiva: resumen por docente y exportación — 9 de diciembre de 2026

Se amplió la bandeja de planeadores que Rectoría y Coordinación ya reciben mediante la RPC y las políticas existentes:
- Nuevo resumen agregado por docente: total de planeadores recibidos, pendientes de revisión, revisados y fecha del último envío.
- Exportación CSV de los registros que la bandeja tiene autorizados y que coinciden con los filtros activos (búsqueda, asignatura, grado y estado).
- El CSV incluye únicamente metadatos del planeador (fecha de envío, docente, fecha de clase, asignatura, grado, grupo y estado); no exporta el contenido JSON, observaciones, archivos ni datos de estudiantes.
- Se conserva la nota visible de que estos conteos representan solo la bandeja autorizada y no equivalen a cobertura curricular ni al histórico completo de clases.

No se amplió el acceso a datos ni se cambió la RPC, RLS o el esquema. El cargador se actualizó a `planeador.js?v=14` y la caché PWA a `kairuna-v1.98.6`. Pendiente: prueba de sesión real de Rectoría y Coordinación y comprobación de descarga CSV en navegador.


## Tablero curricular institucional por docente y grupo — 9 de diciembre de 2026

Se integró en la bandeja de Rectoría/Coordinación un tablero de seguimiento de la planeación diaria existente:
- Consulta de solo lectura de `planeaciones` para el año calendario actual, filtrada por `colegio_id` y sujeta a RLS.
- Cruce de nombres desde `profiles` y mallas de `planes_area`, también con el alcance de lectura del directivo.
- Conteo diferenciado de clases dictadas, pendientes, no dictadas y reprogramadas; agrupación por docente, asignatura y curso/grupo.
- Comparación orientativa del tema registrado frente a los temas de la malla del mismo docente, asignatura, grado y año. No se presenta como certificación de cobertura ni como medición de aprendizaje.
- Búsqueda y filtro por estado, con actualización manual del tablero.
- Límite explícito de 5.000 registros de planeación y 3.000 planes de área para evitar consultas sin límite. Si una consulta falla, se muestra el error y no se fabrican indicadores.

No se crearon tablas, vistas, RPC, columnas ni políticas. No se modificaron datos ni el módulo Informe ICFES. Se actualizó el cargador a `planeador.js?v=15` y la caché PWA a `kairuna-v1.98.7`.

Pendiente: validar con sesiones reales de Rectoría y Coordinación, confirmar alcance de la relación curso/grupo en datos históricos, probar la tabla con volúmenes superiores al límite y ejecutar regresión visual. El chequeo de sintaxis automático está en curso; no se declara despliegue en producción.


## Seguimiento de evaluaciones institucionales — 9 de diciembre de 2026

Se amplió el tablero directivo de seguimiento curricular con un resumen agregado de evaluaciones registradas en `periodo_pruebas`, agrupadas por docente, asignatura, grado y período. Se cuentan los intentos visibles en `periodo_intentos`, se calcula un promedio ponderado sobre los puntajes visibles y se muestra la distribución de estados de las evaluaciones, sin mostrar información individual de estudiantes. La consulta usa las políticas RLS existentes; si el rol no tiene permiso o la consulta falla, se muestra el error y no se generan datos ficticios. El tablero no presenta este promedio como resultado oficial ni como medida directa de aprendizaje.

No se crearon tablas, columnas, RPC ni políticas, y no se modificó el módulo Informe ICFES. Se actualizó el cargador a `planeador.js?v=16` y la caché PWA a `kairuna-v1.98.8`. Pendiente: prueba con sesiones reales de directivos y docentes, y verificación del despliegue.


## Cumplimiento del Plan de Área por período — 10 de diciembre de 2026

Se amplió el tablero curricular para desglosar la malla programada por período y compararla con los registros de clases dictadas. La asignación del período a una clase se realiza exclusivamente cuando existe un planeador diario enviado y visible para el directivo que declara ese período para la fecha; en planeadores semanales se aplica a los cinco días laborables. No se infiere el período a partir de la fecha. Las clases sin evidencia temporal quedan identificadas como no clasificadas.

El resumen muestra temas programados, temas con coincidencia temática en clases dictadas del mismo período, clases con período trazable, DBA consignados, estándares escritos en la malla y referentes que el propio texto marca como pendientes de verificación. La coincidencia no demuestra aprendizaje. La presencia de un estándar o DBA en el archivo no certifica correspondencia oficial con el MEN. El tablero respeta RLS de `planeador_diario`, `planeaciones` y `planes_area`; no se crean ni modifican tablas, columnas, políticas o RPC.

También se corrigió el cálculo del promedio de puntajes de evaluaciones: solo se promedian puntajes no nulos y el promedio se pondera por intento visible. Cargador `planeador.js?v=19`; caché PWA `kairuna-v1.98.11`.


Se incorporó la exportación CSV del cumplimiento del Plan de Área por docente, asignatura, grado y período. El archivo incluye temas programados, coincidencias temáticas con clases dictadas, clases con período trazable y conteos de DBA/estándares consignados y referentes marcados para verificación. La exportación utiliza los datos ya autorizados y cargados en el tablero, sin incorporar información individual de estudiantes.


Ajuste adicional: la resolución de nombres de docentes ahora incluye los identificadores que aparecen únicamente en planes de área o evaluaciones, incluso cuando aún no tienen clases diarias registradas en el período consultado. Se mantiene la visibilidad determinada por las políticas existentes.


## Acciones y planes de mejoramiento — 10 de diciembre de 2026

Se añadió al tablero de Rectoría/Coordinación un resumen agregado de `planes_mejora`, agrupado por docente, asignatura y período. Presenta cantidad de planes registrados, enviados, distribución por estado y fecha del último registro. La consulta filtra por colegio y año, usa las políticas RLS existentes y no solicita ni expone `estudiante_id`, nombres de estudiantes, temas individuales ni el contenido JSON de los planes.

La tabla existente no tiene registros al momento de la consulta de desarrollo; por ello el panel muestra un estado vacío informativo y no genera cifras de ejemplo. La existencia de un plan se presenta como evidencia de una acción documentada, no como prueba de que el aprendizaje haya mejorado. Para afirmar avances se requieren mediciones comparables antes y después. No se crearon ni modificaron tablas, columnas, políticas o RPC; no se modificó Informe ICFES.

Cargador actualizado a `planeador.js?v=22`; caché PWA `kairuna-v1.98.14`.
