# Cambios realizados
1. `aula360-ui.css` (nuevo): colores institucionales (azul marino, azul vivo, turquesa/verde, dorado), botones 3D con relieve/sombra/animación al pasar y al presionar (azul, verde, rojo, dorado, violeta, secundario), tarjetas con sombra suave y elevación, KPIs con franja de color, tablas con encabezado degradado y fila resaltada, formularios con foco azul, ventanas emergentes con animación, pestañas en relieve, login con portada, responsive y `prefers-reduced-motion`.
2. `dashboard.js`: íconos SVG de línea en el menú (diccionario por emoji; si no hay ícono se muestra el emoji de antes). Sin cambios de lógica.
3. `index.html`: enlace al nuevo CSS (v2), `authWrap()` con logo AULA360 y 3 tarjetas (Simulacros/Resultados/Gestión), versión de dashboard.js 17.
4. `sw.js`: caché v22 e incluye el CSS nuevo.
Cambios funcionales inevitables: ninguno.

## Entorno del administrador (auditor)
- `auditor.js` (nuevo): Panel general, Cuentas (buscar, Entrar, Borrar) y Salud (revisar y corregir).
- `vercomo.js`: si entra el administrador, la sesión es editable (los cambios se guardan) y el aviso morado lo dice; "Volver al panel de auditor".
- `dashboard.js` / `index.html`: menú propio del administrador; al iniciar sesión cae en el Panel del auditor.

## Etapa 3: códigos de documentos y subida de documentos
- Códigos tipo ISO 9001: todo documento que se imprime lleva arriba "Código A360-<colegio>-<TIPO>-<año>-<consecutivo> · Versión 01 · fecha". El consecutivo lo lleva la base de datos (tabla `doc_registro`, función `doc_codigo`). Tipos: EXA, CUA, CLV (claves), SIM, DIA, LST, PER, PLA, NOT, ASI, REU, CLA, TAL, INF.
- Las hojas de respuestas (OMR) NO llevan la banda para no mover los cuadros de lectura; ya traen su propio código.
- Rectores y coordinadores: se quitó la subida de formatos de permisos, planillas y formato de preparación de clase (permisos.js). Los documentos los suben los docentes.
- Se mantienen (no son subida de documentos de rector): registrar el número de documento de los docentes (para la llegada), listas de estudiantes, horarios, membrete del colegio.

## Etapa 4: informes y planes de mejoramiento
- `informes.js` (nuevo) + botones en Simulacros Saber 11 y Diagnósticos (después de calificar): "📄 Informe" por estudiante, "📊 Informe y plan grupal", "🧾 Informes individuales (todos)".
- Informe individual: resultados por área con gráfico contra el grupo, nivel estimado, fortalezas, plan de mejoramiento individual (acciones por área, meta, cronograma de 4 semanas, compromisos y firmas).
- Informe grupal: promedios por área, distribución por niveles, comparación entre cursos, plan de mejoramiento grupal para docentes (estrategias, actividades, estudiantes en riesgo, cronograma y seguimiento).
- Vista previa, imprimir/guardar PDF, con código ISO. No usa IA (sin costo).
- Pendiente: exámenes de "Imprimir/Calificar" simples (no simulacro/diagnóstico), análisis de pruebas reales ICFES del rector, histórico de 10 años.

## Etapa 5: Pruebas Saber 11 reales (rector / coordinador)
- `icfes.js` (nuevo) + menú "Pruebas Saber reales". Lee los reportes individuales del ICFES (PDF suelto, varios PDF, un PDF con varios estudiantes o un ZIP), guarda por año (tabla `icfes_resultados`, funciones `icfes_guardar` / `icfes_borrar_anio`), y genera: análisis institucional (promedio, mediana, desviación, rangos, niveles por prueba, percentiles), comparativo entre años (hasta 10 años atrás), proyección del año siguiente (tendencia + escenarios), estudiantes destacados/en riesgo y plan de mejoramiento institucional con cronograma. Botones: Hacer análisis, Vista previa, Imprimir, Enviar a docentes (resumen por Mensajes, sin nombres de estudiantes).
- Probado con el PDF real entregado por el usuario (lectura correcta de nombre, documento, registro, fecha, global, 5 pruebas y percentiles).
- Niveles de desempeño: calculados con los rangos del ICFES (verificados con el PDF real: LC 58→3, Mat 62→3, Soc 54→2, CN 41→2, Inglés 58→A2).
- Límite: solo el formato de reporte individual 2020 en adelante (el del PDF entregado). Años anteriores con otro formato no se leen todavía.

## Etapa 6: Informes y periodos del docente
- `periodos.js` (nuevo) + menú del docente "Informes y periodos".
- Informe por periodo (por estudiante y por grupo): junta exámenes impresos, pruebas de periodo, simulacros, tareas y trabajos virtuales calificados del docente en su asignatura. Promedio simple, desempeño (Bajo/Básico/Alto/Superior), gráficos, plan de mejoramiento individual y grupal con cronograma. Las fechas de cada periodo son editables (se recuerdan en el navegador).
- Informe de un examen/simulacro/prueba (grupal e individual): promedio, mediana, desviación, % de aprobados, distribución por desempeño, análisis por pregunta y por competencia/tema (exámenes impresos), preguntas críticas, plan de mejoramiento.
- Escala: nota 0 a 5; pruebas con puntaje 0-100 se convierten dividiendo por 20; notas de trabajos virtuales mayores a 5 se asumen sobre 100.
- Probado con datos simulados (sin datos reales, la base aún no tiene notas de estudiantes). Impresión con código ISO.

## Etapa 7: acceso y recuperación de contraseña
- Botón "¿Olvidaste tu contraseña?" (correo con enlace; al abrirlo aparece la pantalla para crear la nueva).
- Los correos de confirmación y recuperación ahora regresan a la misma dirección donde la persona se registró (emailRedirectTo).
- El correo se pasa a minúsculas al entrar (el teclado del celular suele poner la primera letra en mayúscula).
- Aviso "Correo confirmado" al abrir el enlace de confirmación; mensajes de error más claros.
- DIRECCIONES_DE_LA_APLICACION.md con todas las URL.

## Módulo Primaria (Preescolar a 5°) — Preescolar a Quinto completos
- Archivos nuevos: `primaria.js` (motor, pantallas niño/docente) y `primaria_datos.js` (actividades). Pestaña «🧸 Mi aula» para estudiantes de grado 0–5 y «🧸 Primaria» para docentes.
- Niño: botones grandes, dibujos, voz que lee cada pregunta (se puede apagar), sonidos, 6 preguntas por actividad y de 0 a 3 estrellas. 5 áreas: Matemáticas, Lenguaje, Ciencias naturales, Inglés y Sociales (228 actividades en total: archivos `primaria_datos.js` a `primaria_datos4.js`). Preguntas nuevas cada vez.
- Docente: probar actividades, hojas para imprimir (10 preguntas + respuestas) y tabla de avance de sus estudiantes de primaria.
- Base de datos: tabla `prim_progreso` (con RLS: cada niño ve lo suyo, el docente ve el de sus cursos) y los grados 0–5 ahora se aceptan en `profiles` y `courses` (0 = Preescolar). En «Cursos» y en el registro de docentes ya se puede elegir Preescolar a 5°.
- Acceso: menú lateral «🧸 Primaria» para docentes, administrador, rector y coordinador.
- Pruebas: 30.000 preguntas generadas automáticamente sin errores; recorrido completo en navegador de prueba como estudiante y como docente. No probado con cuentas ni celulares reales.

- Ampliación: 10 actividades más por grado en las áreas base (`primaria_datos3.js`) y 6 áreas nuevas: Artística, Música (con ejercicios de sonido: agudo/grave y contar golpes), Danza y baile, Teatro, Educación física y Tecnología e informática (`primaria_datos4.js`, 3 bandas: Preescolar–1°, 2°–3°, 4°–5°). Las actividades de sonido no se imprimen.

## Mejoras traídas del respaldo del 9 de diciembre
- Seguimiento curricular para rector y coordinador (dentro de "Planeadores").
- Mejoras en planeador, docente, periodo, offline, mensajes, listados, consulta por grupos, informes, formatos, saber, colegio, asistencia y banco.
- Calificar por foto más seguro: revisión humana obligatoria de marcas dudosas y confirmación antes de reemplazar resultados.
- Se corrigió un error del archivo original que hacía fallar el panel del rector. No se trajo: marca Kairuna, rol secretaría, herramientas de clasificación del banco.

## Avisos y pendientes (nuevo)
- Pestaña "🔔 Avisos y pendientes" para docentes, rectores/coordinadores y administrador.
- El administrador avisa a todos los docentes; rector/coordinador avisa a su colegio. Cada quien marca leídos.
- Lista personal de pendientes con fecha (vencidas en rojo).
- Base de datos (solo se agregó): tablas avisos, avisos_leidos, pendientes con RLS.
- No se hizo: reportes de asistencia/notas (ya existían con descarga a Excel), listas por foto (ya existe), chat asistente IA (costo de IA).

## Primaria: tareas del docente
- El docente asigna actividades de Primaria a su curso con fecha límite y ve quién la hizo (pestaña "📌 Asignar tareas").
- El niño ve "📌 Tareas de mi profe" arriba en Mi aula.
- Base de datos: tabla prim_tareas con RLS.

## Primaria: boletín
- Pestaña "🧾 Boletín" del docente: nivel por área (Superior, Alto, Básico, Bajo) y comentario por periodo, con sugerencia automática según estrellas; imprime boletines.
- El niño ve "🧾 Mi boletín" en Mi aula.
- Base de datos: tabla prim_boletin con RLS.

## Primaria: examen imprimible y menú del niño
- Pestaña "📝 Examen imprimible": cuadernillo por periodo con áreas elegidas, hoja de datos y claves para el docente.
- El menú del niño ahora incluye Guías de trabajo y Mi asistencia.

## Primaria: 18 actividades más
- 3 por grado (Lenguaje, Ciencias y Sociales), 8 preguntas cada una. Total: 246 actividades.

## Calidad tipo ICFES (nuevo)
- Pestaña "📐 Calidad tipo ICFES" (administrador, rector, coordinador): audita el banco de grados 10 y 11 frente al modelo oficial Saber 11 2026 (4 opciones, competencia, componente, texto, sin "todas las anteriores").
- Botón del administrador para poner los nombres oficiales de competencias en Matemáticas.
- Base de datos: funciones banco_calidad_icfes y banco_normalizar_competencias.
- La IA que crea preguntas (función banco-ia, versión 13) ahora usa las competencias, componentes y porcentajes oficiales Saber 11 2026 en Matemáticas, Lectura, Sociales y Ciencias. El código anterior queda en el historial de Supabase.
- Los simulacros completos ya traían la cantidad oficial (50 Matemáticas, 41 Lectura, 50 Sociales, 58 Ciencias, 55 Inglés); no se cambió.
- Clasificación automática con IA (función clasificar-ia + tarea programada cada 3 minutos): completa la competencia y el contenido de las preguntas de grados 10 y 11 que no lo tienen, solo con alta o media confianza. Si la IA da error, se pausa una hora y no gasta intentos. El componente de Ciencias se asigna por la asignatura (Biología, Química, Física).
- Simulacros Saber 11: ahora eligen las preguntas por competencia con los porcentajes oficiales (Matemáticas 34/43/23, Lectura 25/42/33, Sociales 30/40/30, Inglés por partes) y solo usan preguntas válidas (4 opciones sin repetir y, en Lectura y Sociales, con texto). Ciencias Naturales balancea Biología, Química y Física.
- Nombres antiguos de competencias (Lectura, Sociales, Ciencias, Matemáticas) convertidos a los oficiales; los ambiguos quedaron vacíos para la clasificación con IA.

## Cuadernillo: mejor distribución (simulacros y exámenes)
- Los cuadros de contexto ya no se cortan entre columnas/páginas; el encabezado "Responda las preguntas…" queda junto a su primera pregunta.
- Textos largos (>1600 caracteres) ocupan el ancho completo en 2 columnas; los cortos van en su columna.
- Las tablas escritas con "|" se dibujan como tablas reales.
- Preguntas con solo imagen se ajustan al ancho y no se parten.
- Cada prueba (Matemáticas, Lectura, etc.) empieza en página nueva.
- El simulacro mezcla contextos: texto, tabla, mixto e imagen (según el modelo ICFES).

## Todos los exámenes por competencias y en cuadernillo ICFES
- Base de datos: el simulacro Saber 11 impreso, el diagnóstico y el simulacro semanal ICFES ahora eligen con `_saber_elegir` (pesos oficiales por competencia y mezcla de contextos texto/tabla/mixto/imagen). Si el banco no alcanza, completan con el selector anterior.
- Prueba de periodo, examen de clase y recuperación: botón "⚡ Armar por competencias" (reparte según pesos ICFES, o en partes iguales si la asignatura no es de Saber). El docente puede cambiar preguntas a mano.
- Examen imprimible de Primaria: ahora sale en formato cuadernillo (portada, instrucciones, columnas, 3 opciones A-C) con botón de claves para el docente.
- Cuadernillo: textos medianos se parten entre columnas; encabezados no quedan huérfanos.

## Exámenes solo con temas del Plan de Área y siempre con contexto
- Examen de periodo / de clase / recuperación: si el docente no ha subido el Plan de Área de esa asignatura y grado, la plataforma no deja crear (ni en pantalla ni en la base de datos: disparador `tg_periodo_requiere_plan`).
- Temas habilitados = todos los de periodos anteriores + los del periodo actual que el docente marcó como vistos (cobertura) o dictó en clase. Solo salen preguntas de esos temas y con contexto.
- "Armar por competencias" reparte contexto continuo / discontinuo / mixto.
- Simulacro impreso, diagnóstico y semanal: ya no incluyen preguntas sin contexto.
- Limitación: el banco tiene pocas preguntas de contexto mixto (unas 40 por materia o menos).

## Hoja de respuestas con los rótulos del ICFES
- Encabezado "SABER 11.° · HOJA DE RESPUESTAS"; campos APELLIDOS Y NOMBRES, No. REGISTRO, No. CUADERNILLO, SESIÓN; franja "PARA DILIGENCIAR DURANTE EL EXAMEN" (juramento, firma, documento); recuadro "¡RECUERDE!" con "MARQUE ASÍ" y las reglas oficiales de marcado.
- Las posiciones de los óvalos no cambiaron, por eso el lector automático sigue funcionando. Se conservan los óvalos del documento y del cuadernillo (los usa la autocalificación).
- Basado en el texto de la hoja oficial publicada por el ICFES; no pude ver la imagen real, así que proporciones y colores pueden diferir.
