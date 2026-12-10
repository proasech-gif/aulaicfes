# Matriz de pruebas de seguridad y aceptación V2

Estas pruebas son criterios de aceptación para la rama KAIRUNA sobre la instancia Supabase existente `pmigzkhhqxzhspqmkbvf`. Ejecutarlas solo con cuentas y datos de prueba autorizados, en cursos/instituciones controlados; nunca introducir datos ficticios en cursos activos. No crear una segunda base para esta fase.

| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| TEN-001 | Docente institución A | Leer institución B | Denegado / cero filas |
| TEN-002 | Coordinador A | Actualizar asignatura B | Denegado |
| ROLE-001 | Secretaría | Crear asignación docente | Denegado |
| ROLE-002 | Secretaría | Aprobar Plan de Área | Denegado |
| PLAN-001 | Docente asignado | Crear documento de su asignación | Permitido |
| PLAN-002 | Docente no asignado | Crear documento | Denegado |
| PLAN-003 | Docente asignado | Proponer DBA/tema | Permitido, estado no aprobado |
| PLAN-004 | Estudiante | Insertar elemento curricular | Denegado |
| PLAN-005 | Docente | Enviar ruta de documento de otra institución | Denegado por RLS/Storage |
| DATA-001 | Cualquier usuario | Asociar asignatura de A con grado de B | Rechazo por FK compuesta |
| DATA-002 | Usuario anónimo | Consultar tablas V2 | Denegado |
| REG-001 | Usuario | Consultar Informe ICFES legado | Resultado idéntico a línea base |

## Regresión Informe ICFES
Antes de cada integración, guardar un conjunto de entradas de prueba y salidas esperadas del motor de análisis actual. Comparar:
- indicadores y porcentajes;
- agrupaciones por área, competencia y componente;
- redondeos;
- filtros por año/grado/grupo;
- orden de resultados y exportaciones.
No se acepta una variación no explicada y aprobada.

## Estado
Documentación preparada. KAIRUNA utiliza la instancia Supabase existente; no hay una base V2 separada. Las pruebas funcionales con cuentas reales aún no se han ejecutado porque no se han utilizado cuentas/cursos de prueba autorizados. Las comprobaciones estáticas y de políticas se registran por separado y no equivalen a pruebas funcionales.


## Actualización — Diagnósticos ampliados

La nueva función `create_diag_v2` ya está aplicada a la Supabase existente. La prueba de permisos confirmó que `anon` no puede ejecutarla y `authenticated` sí. La prueba funcional debe hacerse con un curso controlado autorizado, no con cursos activos.

## Actualización — informes por competencia

La RPC `saber_imp_resultados_v2` se aplicó a Supabase y se comprobó su permiso de ejecución. Los módulos de la rama V2 ahora la utilizan para calcular los informes por competencia y componente a partir de respuestas y preguntas reales. La prueba visual con una cuenta docente/directiva autenticada sigue pendiente.

La auditoría del banco activo y publicado encontró 8.698 preguntas con competencia y 7.061 con componente; 1.480 no tienen competencia registrada. El informe no inventa clasificación para esas preguntas.

El módulo Plan de Área ya incluye una importación asistida con revisión humana. No se crearon tablas nuevas para esta función: usa `planes_area`, `malla` y el bucket privado existente. La extracción requiere conexión y un PDF con texto seleccionable, DOCX o Excel. La validación final de usuario real y aislamiento entre docentes sigue pendiente.


## Alineación con KAIRUNA y la infraestructura existente

- La plataforma no se migra a una base V2 separada: se conserva la misma Supabase y se trabaja en la rama Git independiente.
- La matriz debe ampliarse para cubrir explícitamente Administrador global, Rector, Coordinador, Secretaría, Docente y Estudiante.
- Los permisos de Secretaría deben ser mínimos y delegables; por defecto no puede consultar notas, observadores ni información pedagógica sensible.
- Antes de ampliar el modo offline, probar separación por usuario, expiración de sesión, reintentos, idempotencia, conflictos, eliminaciones y recuperación tras pérdida de red.
- Los criterios de aceptación se ejecutan con datos controlados autorizados. No se deben alterar datos de Informe ICFES ni generar evaluaciones de prueba en grupos reales.
- Ver arquitectura completa en [ARQUITECTURA_INTEGRAL.md](./ARQUITECTURA_INTEGRAL.md).


## Offline — prevención de reenvíos ambiguos

Se ajustó `offline.js`: si el navegador ya reporta ausencia de red antes de ejecutar una escritura, la operación se encola como pendiente porque no se envió al servidor. Si la petición sí se envió y después se pierde la respuesta, la operación queda en estado `revisar`; no se reenvía automáticamente. El usuario debe comprobar si el servidor recibió el cambio antes de confirmar un reintento. Esto reduce el riesgo de duplicados, pero no sustituye claves idempotentes en servidor ni garantiza entrega exactamente una vez.

Validación realizada: sintaxis JavaScript de `offline.js`. Pendiente: pruebas de desconexión real, pérdida de respuesta, reanudación y reintento controlado en navegador/dispositivo.


## Evaluaciones por grado y alineación curricular

| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| EVAL-GR-001 | Docente con cursos de varios grados | Seleccionar grado 9 | Solo se muestran cursos de grado 9 y el banco se consulta con `p_grade=9` |
| EVAL-GR-002 | Docente | Guardar examen para curso de grado distinto al elegido | La interfaz y validación previa impiden mezclar grados |
| EVAL-PA-001 | Docente con Plan de Área | Seleccionar asignatura, grado y periodo | Solo aparecen temas de esa malla y periodo |
| EVAL-PA-002 | Docente | Elegir tema sin preguntas etiquetadas | Se muestran conteos transparentes de etiquetas y coincidencias textuales; no se inventa cobertura |
| EVAL-PA-003 | Docente | Seleccionar preguntas y publicar | Solo se guardan preguntas marcadas manualmente y cursos del grado elegido |


## Línea base protegida del Informe ICFES

Al 9 de diciembre de 2026, estos archivos del motor e interfaz del Informe ICFES conservan exactamente el mismo SHA de contenido que `main`:
- `icfes.js`: `8fdaf8653566069d03f674ac5bed32f55876a204`
- `analisis_motor.js`: `fc4d91f9446bac527898e0fa2f932aca8e826a9f`
- `analisis.js`: `0cf4a6759444e449a36885bf7057009deccd3c00`

Estos hashes permiten comprobar que los cambios de KAIRUNA no han alterado esos archivos. La regresión funcional de cálculos y resultados sigue siendo obligatoria antes de integrar a `main`.


## Privacidad de la caché offline

La caché local de lectura se restringió mediante lista positiva a tablas educativas y de planeación. Se excluyen perfiles, listados, asistencia, intentos, resultados, mensajes, documentos y delegaciones. Solo se cachea la RPC `periodo_banco`, destinada a docentes autorizados para contenido de preguntas. En la actualización se purgan las entradas antiguas que no cumplan la lista permitida; la cola de escrituras pendientes se conserva y sigue separada por usuario.

Pendiente: prueba en navegador/dispositivo con dos cuentas distintas, inspección de IndexedDB tras cerrar sesión y verificación de que las tablas excluidas no se almacenan.


Las claves de caché también quedan segmentadas por usuario, rol, institución, estado de aprobación/actividad y asignaturas/grados autorizados. Así, una misma cuenta que cambie de rol, institución o alcance académico no reutiliza automáticamente la caché anterior. La depuración elimina claves creadas por el formato anterior.


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| OFF-PRIV-001 | Docente | Abrir módulos offline | Solo se guardan tablas educativas autorizadas y contenido de preguntas para docente aprobado |
| OFF-PRIV-002 | Cualquier rol | Consultar perfiles, asistencia, notas, resultados o mensajes | La respuesta no se incorpora a la caché de lectura |
| OFF-PRIV-003 | Misma cuenta | Cambiar rol, institución o asignaturas autorizadas | La nueva sesión no reutiliza las claves de caché del alcance anterior |
| OFF-PRIV-004 | Cuenta con caché previa | Actualizar a versión nueva | Las entradas antiguas fuera de lista permitida se purgan; la cola pendiente se conserva |


## Delegación documental de Secretaría

| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| SEC-DOC-001 | Secretaría sin permiso documental | Consultar `formatos_inst` y Storage `formatos-inst` | RLS restrictivo no devuelve documentos institucionales |
| SEC-DOC-002 | Secretaría con permiso vigente | Cargar PDF/Word/Excel/JPG/PNG de hasta 10 MiB | Se registra el archivo en la institución asociada |
| SEC-DOC-003 | Secretaría con permiso vigente | Intentar borrar metadatos o archivo | Operación denegada; Secretaría no puede borrar |
| SEC-DOC-004 | Rector | Revocar delegación | Consultas, carga y enlaces firmados nuevos dejan de estar autorizados |
| SEC-DOC-005 | Secretaría | Intentar cargar a otra institución o usar otro prefijo | RLS de tabla y Storage deniega la operación |
| SEC-DOC-006 | Secretaría con permiso documental pero sin permiso de datos básicos | Abrir el panel | Puede usar documentos; el nombre y los datos de institución no se muestran |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| EVAL-REP-001 | Docente propietario | Abrir resultados y analizar por tema | Agrega respuestas de los intentos por tema, sin identificar estudiantes en el resumen |
| EVAL-REP-002 | Docente propietario | Ver análisis por competencia y componente | Muestra aciertos, errores, blancas y porcentaje por tema, subtema, competencia y componente |
| EVAL-REP-003 | Docente propietario | Analizar preguntas sin clave o sin clasificación | Las marca como “Sin clasificar”/“Sin clave”; no inventa metadatos ni porcentajes |
| EVAL-REP-004 | Estudiante u otro docente | Intentar abrir análisis de prueba ajena | RLS impide leer intentos, preguntas o claves no autorizados |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| EVAL-REP-005 | Docente propietario | Consultar resultados de una prueba | Lista estudiantes con grupo/grado y resumen por grupo usando el mejor intento de cada estudiante, con conteo de estudiantes e intentos |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| OFF-PRIV-005 | Usuario en modo sin conexión | Consultar una tabla excluida de la caché o una consulta sin copia local | No intenta red ni muestra datos antiguos no autorizados; informa que requiere conexión |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| OFF-WRITE-001 | Usuario sin conexión | Repetir dos veces la misma escritura pendiente | Se conserva una sola operación en cola y se reutiliza su identificador local |
| OFF-WRITE-002 | Usuario con respuesta ambigua | Repetir el mismo envío sin verificar el servidor | Se bloquea la segunda operación y se exige revisar la cola |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| EVAL-PA-004 | Docente propietario | Desde el análisis de un tema, registrar una acción de mejoramiento | La acción y el resultado agregado se anexan a la fila coincidente del Plan de Área, en el periodo de la evaluación, solo tras confirmación docente |
| EVAL-PA-005 | Docente propietario | Registrar una acción para un tema sin coincidencia exacta en la malla | Se informa que no existe coincidencia y no se modifica el Plan de Área |
| EVAL-PA-006 | Docente propietario | Abrir Plan de Área después de registrar una acción | El campo “Acción de mejoramiento” conserva la nota y permite editarla/guardar la malla |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| EVAL-PA-007 | Docente | Registrar una acción de mejoramiento | La fila queda con estado “Pendiente” y el docente puede definir fecha de seguimiento |
| EVAL-PA-008 | Docente | Cambiar estado a “En curso” o “Completado” y guardar malla | El estado y fecha quedan persistidos en la fila del Plan de Área |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| EVAL-PA-009 | Docente | Registrar acción y línea base en evaluación A; analizar evaluación B del mismo tema | El reporte B muestra porcentaje base y variación en puntos porcentuales; no compara la evaluación consigo misma |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| BANK-CLS-001 | Administrador | Filtrar preguntas sin tema, competencia o componente | Solo aparecen preguntas con el campo correspondiente vacío o nulo para tema, subtema, competencia, componente y evidencia |
| BANK-CLS-002 | Docente/administrador | Abrir una pregunta del banco | Se muestran tema, subtema, competencia, componente y evidencia; los datos ausentes se rotulan “Sin clasificar” |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| BANK-CLS-003 | Administrador | Editar tema, subtema, competencia, componente y evidencia | Solo se actualizan esos metadatos; texto, opciones y clave de respuesta permanecen intactos |
| BANK-CLS-004 | Docente | Intentar modificar clasificación por API | RLS deniega la actualización; el docente solo consulta los metadatos |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| OFF-CLS-001 | Administrador sin conexión | Guardar clasificación de una pregunta | Se encola la actualización, se informa que está pendiente y no se presenta como sincronizada |
| OFF-PA-001 | Docente sin conexión o en modo forzado | Registrar acción sobre la malla JSONB | Se solicita conexión para evitar sobrescribir una malla desactualizada |


| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| BANK-CLS-005 | Administrador | Abrir una pregunta, mientras otro proceso cambia su clasificación, e intentar guardar | Se detecta la diferencia contra servidor, se cancela el guardado y se recarga la pregunta |
| BANK-CLS-006 | Administrador | Intentar editar clasificación sin conexión o en modo forzado | La edición se bloquea para evitar sobrescribir metadatos desactualizados |


## Tablero longitudinal de evaluación

| Caso | Actor | Acción | Resultado esperado |
|---|---|---|---|
| TAB-EVAL-001 | Rector/Coordinador | Abrir Centro de Evaluaciones | Se consultan intentos visibles por RLS de las fuentes habilitadas en los últimos 12 meses |
| TAB-EVAL-002 | Directivo | Consultar los indicadores | Se muestran conteos agregados, respuestas correctas y proporción ponderada, sin identificar estudiantes |
| TAB-EVAL-003 | Perfil sin acceso a una fuente | Abrir tablero | La fuente denegada se excluye; no se intenta eludir RLS y se informa la disponibilidad parcial |
| TAB-EVAL-004 | Cualquier directivo | Interpretar proporción de aciertos | La interfaz aclara que no es puntaje oficial ICFES ni medida suficiente de aprendizaje |
| TAB-EVAL-005 | Usuario no directivo | Abrir el tablero institucional | No se muestra el tablero agregado institucional |

Pendiente: ejecución visual y funcional con perfiles autorizados en preview; la validación actual es estática y de sintaxis.


## Consulta de grupos — búsqueda y exportación

| Caso | Acción | Resultado esperado |
|---|---|---|
| CGR-CSV-01 | Consultar lista, asistencia o notas y exportar | CSV contiene las columnas correspondientes a la vista seleccionada |
| CGR-FILTRO-01 | Buscar por texto visible | Se filtran solo los registros ya recibidos de `grupo_consulta` |
| CGR-FILTRO-02 | Cambiar grupo o vista | Se limpia el texto de búsqueda para no ocultar resultados por un filtro anterior |
| CGR-SEG-01 | Consultar como directivo | No se amplían permisos ni se omiten controles RLS existentes |

Pendiente: prueba visual/funcional con perfiles reales autorizados.


## Listados de estudiantes — validación de duplicados

| Caso | Acción | Resultado esperado |
|---|---|---|
| LST-DUP-01 | Cargar archivo con el mismo documento dos veces | Se conserva la primera fila y se informa el duplicado |
| LST-VAL-01 | Cargar fila sin nombre completo o documento válido | Se marca como incompleta y no se incluye en el lote |
| LST-SRV-01 | Guardar listado con estudiantes ya existentes | La interfaz informa guardados y omitidos reportados por la RPC |
| LST-SEG-01 | Guardar como rector/coordinador | Se mantienen las validaciones y permisos de `rector_cargar_lista` |

Pendiente: probar archivos reales DOCX/PDF/XLSX/CSV y verificar resultados con cuenta institucional autorizada.


## Tablero evaluativo por grado y asignatura

| Caso | Acción | Resultado esperado |
|---|---|---|
| TAB-GR-01 | Abrir tablero directivo con intentos de práctica visibles | Aparecen conteos agregados por grado y asignatura |
| TAB-GR-02 | No existen intentos en la fuente `attempts` | No se muestra desglose vacío ni se inventan categorías |
| TAB-GR-03 | Comparar desglose con otras fuentes | El desglose se identifica como correspondiente solo a prácticas/simulacros y no mezcla pruebas de periodo ni Saber 11 |
| TAB-GR-04 | Consultar como perfil no directivo | No se expone el tablero institucional |


| LST-PARSE-01 | Importar una fila no reconocible | La fila aparece en problemas con explicación; no se guarda silenciosamente |
| LST-PARSE-02 | Importar encabezado habitual nombre/documento | El encabezado se ignora sin reportarlo como estudiante |

| LST-CSV-01 | Descargar informe de filas problemáticas | El CSV separa filas no interpretables y documentos duplicados con su motivo |


## Mensajería y adjuntos

| Caso | Acción | Resultado esperado |
|---|---|---|
| MSG-ADJ-01 | Adjuntar extensión no admitida | Se rechaza antes de cargar el archivo |
| MSG-ADJ-02 | Adjuntar archivo mayor de 15 MB | Se rechaza con aviso de tamaño |
| MSG-ADJ-03 | Enviar aviso externo con adjunto | El mensaje externo no contiene URL firmada reutilizable; indica descargar desde KAIRUNA |
| MSG-ADJ-04 | Descargar desde la conversación autenticada | Se genera enlace firmado de corta duración |

Pendiente: prueba funcional con dos cuentas autorizadas y archivos reales.


| MSG-BUS-01 | Buscar por asunto, contenido o persona | Se filtran los mensajes visibles sin perder el foco del campo |
| MSG-BUS-02 | Filtrar por tipo y cambiar entre recibidos/enviados | La lista muestra únicamente el tipo y bandeja seleccionados |


| FMT-VAL-01 | Subir archivo con extensión no permitida | Se rechaza antes de Storage |
| FMT-DEL-01 | Eliminar formato | La interfaz informa cualquier error de Storage o metadatos y no muestra éxito falso |


| CSV-SEC-01 | Exportar texto que comienza con `=`, `+`, `-` o `@` | El valor de texto se neutraliza para evitar ejecución como fórmula en hojas de cálculo |


| FMT-ERR-01 | Fallar consulta de formatos | Se muestra un aviso de error y no un estado vacío engañoso |


| SEC-DOC-01 | Buscar por nombre de documento | La lista filtra localmente los documentos ya autorizados |
| SEC-DOC-02 | Filtrar por categoría | Se muestran solo documentos de la categoría seleccionada |
