# Seguimiento curricular — Kairuna Educación

## Objetivo
Dar a rectoría, coordinación y docentes una vista trazable del avance del Plan de Área frente a las clases realmente registradas, sin crear una segunda fuente de verdad.

## Inventario de origen confirmado en el código
- `planes_area`: el módulo docente lee `asignatura`, `grado`, `anio` y `malla`; cada periodo de `malla.periodos` contiene filas con temas/contenidos.
- `planeador_diario`: el módulo de planeación guarda registros con `docente_id`, `fecha`, `asignatura`, `grado`, `grupo`, `estado` y `datos`. Estados de interfaz: `pendiente`, `dictada`, `no_dictada`, `reprogramada`.
- `courses`: el módulo docente consulta cursos asignados mediante `teacher_id`, con nombre y grado.
- `planeador_config`: configuración institucional del planeador.
- `planeador_recibidos`: RPC existente usada por directivos para consultar planeadores recibidos.

Este inventario procede del código cliente; antes de hacer consultas nuevas hay que verificar columnas reales, índices y RLS en Supabase.

## Indicadores propuestos (solo con datos existentes)
1. **Temas planeados:** número de filas con tema en la malla del periodo.
2. **Clases registradas:** número de entradas del planeador en el periodo.
3. **Clases dictadas:** entradas con estado `dictada`.
4. **Clases no dictadas:** entradas con estado `no_dictada`.
5. **Pendientes y reprogramadas:** mostradas por separado, nunca contadas como dictadas.
6. **Cobertura documentada:** temas planeados que aparecen de forma verificable en el texto del planeador diario. Debe etiquetarse como coincidencia textual aproximada, no como prueba de aprendizaje.
7. **Aprendizaje evaluado:** se reporta aparte usando resultados de evaluaciones existentes; no se infiere a partir de que una clase figure como dictada.

## Filtros
- Institución (siempre limitada por la sesión/RLS).
- Año lectivo y periodo.
- Grado, grupo, asignatura y docente.
- Rango de fechas.

## Roles y alcance
- Docente: consulta y corrige sus propios planes y registros, según permisos ya existentes.
- Coordinador: consulta los grupos/docentes bajo su alcance institucional.
- Rector: consulta indicadores institucionales y reportes consolidados.
- Secretaría: solo datos administrativos autorizados; no obtiene acceso a notas o planeación pedagógica por defecto.

La UI no debe confiar en filtros del navegador para seguridad. RLS y RPC existentes son la autoridad.

## Reglas de cálculo
- Denominador de ejecución = clases planeadas/registradas que tengan fecha dentro del periodo y estado válido.
- Tasa de dictadas = dictadas / (dictadas + no dictadas + reprogramadas + pendientes) × 100. Mostrar también el tamaño de muestra.
- No tratar una clase pendiente como incumplimiento definitivo si su fecha aún no ha pasado.
- No sumar registros duplicados; usar el identificador real de cada registro una vez confirmado el esquema.
- No comparar docentes con grupos, asignaturas o cargas horarias diferentes sin normalización explícita.
- No asignar automáticamente un porcentaje de aprendizaje a partir del avance curricular.

## Etapas de implementación segura
1. Confirmar esquema real y políticas RLS de las tablas mencionadas en Supabase.
2. Crear consultas de solo lectura usando columnas confirmadas y los permisos actuales.
3. Validar los conteos contra registros de muestra con cada rol.
4. Implementar tarjetas y tablas sin alterar formularios actuales.
5. Agregar exportación PDF/Excel después de validar los resultados.
6. Ejecutar pruebas de regresión para Informe ICFES, asistencia y planeación.

## Criterios de aceptación
- No hay tablas, columnas, RPC, triggers, políticas ni buckets nuevos en esta fase.
- Los datos del docente A no son visibles al docente B.
- Coordinador y rector solo ven información de su institución y alcance.
- Un registro futuro en estado pendiente no reduce indebidamente el indicador de cumplimiento.
- Reprogramadas, no dictadas y pendientes se presentan como estados distintos.
- La cobertura temática se identifica como aproximada y puede revisarse.
- Informe ICFES y sus cálculos producen exactamente los mismos resultados antes y después.
- Si falla una consulta o falta un permiso, se muestra un error claro; nunca se muestran cifras inventadas.
