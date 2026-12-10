# Plan de construcción — KAIRUNA EDUCACIÓN

## Estrategia vigente
Construir KAIRUNA sobre el repositorio existente y la misma instancia Supabase `pmigzkhhqxzhspqmkbvf`. Reutilizar módulos, tablas, datos, RLS, RPC y buckets que ya funcionan. Los cambios de base deben ser aditivos, auditados y autorizados; no crear una base paralela.

## Entrega 0 — Protección
- [x] Rama independiente de GitHub.
- [x] Inspección de tablas y migraciones de Supabase.
- [x] Confirmación de módulos de evaluación existentes.
- [x] No se alteraron columnas ni datos de tablas existentes. Se añadieron estructuras y políticas para Secretaría y RPCs V2 de evaluación; se amplió únicamente la función de delegación de Secretaría para aceptar el nuevo permiso. No se modificaron los motores de calificación.

## Entrega 1 — Centro de Evaluaciones
- [x] Panel unificado para docentes y directivos.
- [x] Enlaces a diagnóstico, examen de clase, periodo, recuperación, simulacros y Saber 11.
- [x] Enlaces a impresión, hojas de respuesta, calificación por foto y análisis ICFES.
- [x] Reutilización de tablas y RPC existentes.
- [ ] Pruebas visuales y funcionales en el preview de la rama.

## Entrega 2 — Diagnósticos
- [x] Revisión del RPC actual `create_diag`.
- [x] Crear RPC aditiva `create_diag_v2` con mínimo 30 preguntas por área seleccionada.
- [x] Verificar cobertura real del banco por área y grado; la RPC rechaza solicitudes sin cobertura.
- [ ] Pruebas funcionales autenticadas con cuentas de prueba autorizadas y cursos controlados; no crear registros en cursos activos.
- [x] Mantener intacto `create_diag`; la nueva interfaz V2 llama a `create_diag_v2`.

## Entrega 3 — Saber 11 y evaluación impresa
- [x] Contrastar las cinco pruebas calificadas y tiempos con la guía oficial ICFES 2026-2; comunicar que faltan los 48 ítems auxiliares.
- [ ] Implementar los cuestionarios auxiliares en un módulo separado, sin alterar el motor de calificación.
- [ ] Pruebas de cuadernillos y hojas de respuesta.
- [x] OMR: las marcas dudosas quedan pendientes; el sistema bloquea el guardado hasta que el docente seleccione la opción o anule la pregunta. También bloquea fotos duplicadas y confirma reemplazos.
- [x] Reportes por estudiante y grupo en pruebas de periodo; por área, competencia y componente en Saber 11.
- [ ] Unificar los resultados en un tablero institucional longitudinal con filtros por año, grado y sede.

## Entrega 4 — Integración curricular
- [x] Reutilizar `planes_area` y sus archivos existentes.
- [x] Vincular temas del Plan de Área con el banco y la selección de evaluaciones por asignatura, grado y periodo (selección y aprobación manual del docente).
- [x] IA propone; el docente revisa y aprueba la incorporación de temas a su malla.
- [x] Trazabilidad tema → pregunta → evaluación → resultado con análisis agregado por tema, competencia y componente.
- [x] Conectar resultados por tema con acciones de mejoramiento en la fila correspondiente del Plan de Área; el docente redacta y confirma cada acción.
- [x] Registrar estado de la acción (pendiente/en curso/completado) y fecha de seguimiento en el Plan de Área.
- [x] Guardar la línea base del tema al registrar una acción y comparar evaluaciones posteriores, mostrando la variación en puntos porcentuales.
- [ ] Automatizar tendencias longitudinales por estudiante/grupo y alertas configurables, sin convertir el porcentaje de aciertos en puntaje oficial ICFES.

## Entrega 5 — Offline y calidad
- [x] Cola offline con deduplicación de escrituras pendientes, bloqueo de reenvíos ambiguos, verificación manual y detección de conflictos de actualización.
- [ ] Idempotencia garantizada en servidor y matriz completa de operaciones/RPC diferibles.
- [ ] Pruebas de aislamiento institucional y roles.
- [x] Comparar archivos base: `icfes.js`, `analisis.js` y `analisis_motor.js` son idénticos a `main`; `informes.js` conserva la distribución original y solo añade tablas de competencia/componente, sin cambiar fórmulas.
- [ ] Validar los informes con resultados reales autorizados y confirmar equivalencia de cálculos.
- [ ] Despliegue gradual con reversión.

## Criterio de terminado
No declarar un módulo terminado por tener una pantalla. Debe guardar y recuperar datos reales, respetar RLS, manejar errores y pasar pruebas.


La RPC `create_diag_v2` ya está aplicada a la misma Supabase. Falta prueba funcional autenticada con curso controlado antes de declarar la generación completa como validada. La RPC `saber_imp_resultados_v2` también está aplicada; su prueba visual con datos calificados autorizados sigue pendiente.

## Entrega 3 — Informes por competencia
- [x] Nueva RPC aditiva para agregar resultados por competencia y componente.
- [x] Integración con el módulo de resultados impresos.
- [x] Tablas de desempeño por competencia en informes individuales y grupales.
- [ ] Prueba visual con un diagnóstico ya calificado y datos reales autorizados.
- [x] Mostrar metadatos incompletos como “Sin clasificar”, filtrar preguntas sin metadatos y permitir clasificación manual del administrador.

- [x] Reportar competencias y componentes ya clasificados en el banco.
- [x] Mantener transparentes las preguntas sin competencia o componente.

## Entrega — importación asistida de Plan de Área
- [x] Reutilizar tabla y bucket existentes.
- [x] Extraer texto de PDF seleccionable, DOCX, XLS y XLSX en el navegador.
- [x] Proponer temas, estándares/DBA y competencias/indicadores.
- [x] Revisión y corrección humana antes de agregar a la malla.
- [x] Guardado manual explícito de la malla; no hay escritura automática.
- [x] Mantener carga manual y formatos existentes.
- [ ] Prueba visual con documento real de un docente.
- [ ] Probar un PDF escaneado y confirmar mensaje de OCR requerido.
- [ ] Probar límites de acceso de dos docentes distintos.


## Actualización de arquitectura KAIRUNA — 9 de diciembre de 2026

- La rama de trabajo es `aula-icfes-profesional-v2`; la rama `main` permanece sin integrar estos cambios.
- Se conserva la Supabase existente. No se debe crear una segunda base ni asumir que existe un proyecto V2 aislado.
- La arquitectura integral, roles, mapa de módulos, capas de infraestructura, brechas y fases están documentados en [ARQUITECTURA_INTEGRAL.md](./ARQUITECTURA_INTEGRAL.md).
- La Secretaría se debe construir como rol explícito de permisos mínimos y delegables; no se debe equiparar automáticamente a rectoría o coordinación.
- El diseño de permisos delegados, tablas aditivas propuestas, límites de acceso y pruebas está en [DELEGACION_SECRETARIA.md](./DELEGACION_SECRETARIA.md). No se aplica a Supabase hasta contar con autorización expresa.
- El modo offline actual es una primera implementación y no se considera validado para todos los módulos. La idempotencia y la resolución de conflictos son tareas prioritarias.
- Informe ICFES permanece protegido y requiere pruebas de regresión antes de cualquier integración.


## Actualización Saber 11 — guía ICFES 2026-2

Se contrastó el módulo con la guía oficial ICFES 2026-2, publicada en 2026. Para el cuadernillo estándar, las cinco pruebas calificadas suman 254 preguntas: sesión 1 = 120 (Matemáticas 25, Lectura Crítica 41, Sociales y Ciudadanas 25, Ciencias Naturales 29); sesión 2 = 134 (Matemáticas 25, Sociales y Ciudadanas 25, Ciencias Naturales 29, Inglés 55). Cada sesión corresponde a 4 h 30 min.

La guía también incluye cuestionarios auxiliares no calificables: socioeconómico (11 en sesión 1 y 13 en sesión 2) y clima escolar (12 por sesión). Por tanto, los totales de los cuadernillos estándar son 143 y 159 preguntas, respectivamente. La implementación actual de KAIRUNA reproduce las cinco pruebas calificadas, pero todavía no incorpora esos 48 ítems auxiliares. Se corrigió la interfaz y el cuadernillo impreso para comunicar esa limitación explícitamente y evitar afirmar que el simulacro incluye la totalidad de los cuestionarios oficiales.

Fuente oficial: https://www.icfes.gov.co/evaluaciones-icfes/saber-11/guia-de-orientacion-examen-saber-11/ (Guía de orientación Saber 11, 2026-2, Tabla 1, páginas 11–12 del PDF).

- [x] Contrastar número de preguntas y duración de las cinco pruebas calificadas.
- [x] Separar en la interfaz las preguntas calificadas de los cuestionarios auxiliares.
- [x] Informar que los 48 ítems auxiliares no están implementados todavía.
- [ ] Diseñar un módulo independiente para cuestionarios auxiliares, sin alterar el motor de calificación de las cinco pruebas.
- [ ] Prueba funcional de generación y presentación con cuenta/cursos de prueba autorizados.


## Integración Plan de Área → evaluaciones — 9 de diciembre de 2026

Se amplió el flujo de exámenes de clase, periodo y recuperación sin cambiar el esquema de datos ni las RPC existentes:
- El docente selecciona el grado de la evaluación; el banco se consulta filtrado por ese grado mediante `periodo_banco(p_subject,p_grade)`.
- La selección de cursos se limita al mismo grado y el guardado vuelve a validar la coherencia antes de insertar.
- Los temas del Plan de Área se filtran por asignatura, grado y periodo, evitando mezclar mallas de otros grados.
- El selector de temas informa cuántas preguntas tienen etiqueta de tema coincidente y cuántas contienen el tema en su texto. El docente revisa y selecciona manualmente las preguntas; no hay asociación automática ni publicación sin aprobación.

Validación realizada: sintaxis JavaScript del módulo. Pendiente: prueba visual y funcional con un docente que tenga cursos y Plan de Área de distintos grados. Se reutilizan las tablas `planes_area`, `questions`, `periodo_pruebas`, `periodo_items` y `periodo_targets`; no se aplicó migración de base de datos para este bloque.


## Endurecimiento de privacidad offline — 9 de diciembre de 2026

La caché de lectura ahora usa lista positiva de tablas educativas y de planeación, y solo conserva la RPC docente `periodo_banco` cuando el perfil está aprobado/activo o es administrador. Se excluyen perfiles, estudiantes, asistencia, notas, intentos, resultados, mensajes, documentos y delegaciones. Las claves de caché se segmentan por usuario, rol, institución, estado de cuenta y asignaturas/grados autorizados. En la actualización se purgan entradas antiguas que no cumplan la lista permitida. La cola de escritura se conserva separada por usuario; las peticiones con respuesta ambigua requieren verificación manual.


## Calidad de clasificación del banco — 9 de diciembre de 2026

La vista del banco ahora muestra tema, subtema, competencia, componente y evidencia, y el administrador puede filtrar preguntas sin tema, sin competencia o sin componente. En la consulta de solo lectura de preguntas activas/publicadas se encontraron 10.178 registros: 8.054 sin tema, 1.480 sin competencia, 3.117 sin componente y 10.178 sin subtema ni evidencia. Estas cifras son una fotografía del banco al momento de la consulta; no se inventan clasificaciones ni se alteran preguntas. Queda pendiente una herramienta de clasificación asistida con revisión humana y registro de cambios.


La administración puede editar manualmente tema, subtema, competencia, componente y evidencia de cada pregunta, sin modificar el enunciado, las opciones ni la clave. Los docentes solo consultan estos metadatos. La clasificación asistida en lote y su historial de auditoría quedan pendientes.


La revisión del banco incluye ahora filtros administrativos por metadatos faltantes y edición manual por pregunta de tema, subtema, competencia, componente y evidencia. La actualización modifica únicamente esos campos y requiere confirmación; RLS reserva la escritura al administrador. Pendiente: importación masiva validada, sugerencias asistidas con referentes oficiales y auditoría histórica de cambios.


## Tablero longitudinal institucional — 9 de diciembre de 2026

Se añadió al Centro de Evaluaciones un tablero agregado para Rectoría, Coordinación y administración global. Consulta los intentos visibles por RLS en `attempts`, `periodo_intentos` y `saber_attempts` durante los últimos 12 meses y presenta volumen de intentos, respuestas correctas, proporción agregada de aciertos y actividad mensual. No expone nombres ni respuestas individuales y advierte que el porcentaje no es puntaje oficial ICFES ni una medida suficiente de aprendizaje. Las fuentes sin acceso se excluyen y se informan. No se modificaron tablas, políticas, RPC ni el motor Informe ICFES.

Validación realizada: sintaxis JavaScript. Pendiente: verificación visual y funcional en preview con perfiles directivos autorizados y datos reales; no se han ejecutado pruebas de navegador.


## Consulta institucional de grupos — 9 de diciembre de 2026

Se añadió búsqueda textual local a los resultados ya autorizados de consulta de grupos y exportación CSV de la vista seleccionada (lista, asistencia o notas). Los filtros operan únicamente sobre los datos devueltos por la RPC existente `grupo_consulta`; no amplían el acceso de RLS ni consultan datos adicionales. La búsqueda se reinicia al cambiar de grupo o vista.


## Importación de listados de estudiantes — 9 de diciembre de 2026

El módulo de listados ahora detecta documentos repetidos dentro del mismo archivo, conserva solo la primera fila para evitar duplicación en el lote y muestra los documentos repetidos para revisión. Mantiene la validación de nombre/documento y ahora informa el número de registros omitidos por el servidor al guardar. No cambia la RPC ni el esquema de base de datos.


## Tablero evaluativo por grado y asignatura — 9 de diciembre de 2026

Se amplió el tablero directivo con desglose de intentos de la fuente `attempts` por grado y asignatura. Se mantiene separado de los agregados de pruebas de periodo y Saber 11 para no mezclar poblaciones ni atribuirles campos que no existen. El desglose utiliza únicamente registros visibles por RLS, no muestra identificadores ni nombres de estudiantes y limita la presentación a las ocho categorías con más intentos.


La importación también identifica las filas no interpretables (excepto encabezados comunes) y las presenta en el panel de problemas para que el responsable corrija el archivo antes de guardar; ya no descarta silenciosamente esas líneas.


El panel de importación permite descargar un CSV con las filas no interpretables y los documentos duplicados para corregir el archivo de origen sin tener que transcribir los avisos.


## Protección de adjuntos en mensajería — 9 de diciembre de 2026

Se añadió validación de extensiones admitidas y se eliminó el envío de enlaces firmados de siete días por WhatsApp/correo. El destinatario recibe una indicación para entrar a KAIRUNA y descargar el adjunto desde la conversación autenticada; la descarga interna mantiene su URL firmada de corta duración. No se modificó el esquema ni la RPC de mensajería.


El centro de mensajes incorpora búsqueda por asunto, contenido y persona, además de filtros por tipo de mensaje. La lista se actualiza sin reconstruir el formulario de escritura, para conservar el foco mientras se escribe.


## Formatos institucionales — validación y borrado seguro

El módulo de formatos valida extensiones admitidas antes de subir y ahora comprueba los errores devueltos por Storage y la tabla de metadatos al eliminar. No se amplían permisos ni se modifican buckets o tablas.


## Seguridad en exportaciones CSV — 9 de diciembre de 2026

Las exportaciones de consulta de grupos, listados de estudiantes, asistencia docente y asistencia a clase neutralizan valores de texto que podrían interpretarse como fórmulas al abrir el CSV en hojas de cálculo. Se conserva el contenido numérico y el formato delimitado existente.


La pantalla de formatos ahora diferencia un catálogo vacío de un error real de consulta y muestra el mensaje recibido del servicio, sin aparentar que no existen documentos cuando la lectura falla.


Se corrigieron las referencias de marca visibles en los avisos de mensajería para que los mensajes externos identifiquen a KAIRUNA y no a la marca heredada.


El archivo documental de Secretaría incorpora búsqueda por nombre y filtro por categoría que actúan sobre los documentos ya cargados y autorizados, sin ampliar las consultas ni los permisos.


## Endurecimiento del planeador pedagógico — 9 de diciembre de 2026

Se reforzó el flujo existente de `planeador.js` sin crear tablas ni cambiar RPC:
- El guardado valida fecha real, asignatura y grado antes de escribir.
- Al actualizar, solicita confirmación del registro devuelto; si RLS no permite modificar o el registro ya no es visible, se informa que no se actualizó en lugar de mostrar un falso éxito.
- El envío valida los destinatarios permitidos (Rectoría y/o Coordinación), exige tema/unidad y al menos una actividad registrada en secuencia didáctica o desarrollo real.
- Se actualizó el cargador a `planeador.js?v=12` y la versión de caché PWA a `kairuna-v1.98.1`.

No se modificaron tablas, políticas, RPC, datos ni Informe ICFES. El cambio está guardado en la rama de desarrollo. Pendiente: prueba autenticada con docentes y directivos de prueba, comprobación de RLS al actualizar/enviar, prueba visual en móvil/escritorio y verificación del despliegue; no se declara validado en producción.


## Confirmación de persistencia del diario pedagógico — 9 de diciembre de 2026

Se reforzaron las operaciones de edición de `docente.js` sobre `planeaciones`:
- Cambiar tema, objetivo, estado, cumplimiento u otros campos ahora exige que el servidor devuelva el ID actualizado antes de mostrar «Guardado».
- Aplicar un tema desde el Plan de Área también verifica la confirmación del servidor.
- Quitar una clase solo la retira de la interfaz si el servidor confirma la eliminación.
- Copiar la planeación semanal verifica las actualizaciones de clases existentes.

Se conserva el esquema y se respeta RLS; no se cambia la política de permisos. Se actualizó el cargador a `docente.js?v=13` y el caché PWA a `kairuna-v1.98.2`. Pendiente: prueba autenticada de los casos permitidos y denegados; el chequeo automatizado de sintaxis se ejecutará sobre el siguiente commit.


## Seguimiento curricular en tiempo real — 9 de diciembre de 2026

El diario pedagógico recalcula el bloque de seguimiento semanal al guardar cambios de tema, estado u observaciones, evitando que los KPIs queden desactualizados. Se exige tema antes de marcar una clase como dictada y justificación antes de marcarla como no dictada o reprogramada. Los estados continúan separados y la coincidencia con el Plan de Área no se interpreta como evidencia de aprendizaje. Cambios de interfaz únicamente; esquema, RLS y datos permanecen intactos.
