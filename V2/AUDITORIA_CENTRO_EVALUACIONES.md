# Auditoría del Centro de Evaluaciones — Supabase actual

Fecha de revisión: 2026-12-09.
Proyecto revisado: `aulaicfes` (`pmigzkhhqxzhspqmkbvf`).
Tipo de operación realizada: consultas de solo lectura. No se ejecutaron migraciones ni escrituras.

## Inventario de capacidades existentes

| Capacidad | Tablas existentes | Estado observado |
|---|---|---|
| Banco de preguntas | `questions`, `question_keys` | 10.342 preguntas registradas en la inspección |
| Simulacro virtual | `simulacros`, `simulacro_targets`, `attempts` | Estructura existente |
| Saber 11 virtual | `saber_sims`, `saber_sim_items`, `saber_sim_targets`, `saber_attempts` | Estructura existente |
| Exámenes de clase/periodo/recuperación | `periodo_pruebas`, `periodo_items`, `periodo_targets`, `periodo_intentos` | Estructura existente |
| Saber 11 impreso y diagnósticos | `saber_imp`, `saber_imp_items`, `saber_imp_courses`, `saber_imp_results` | Estructura existente |
| Impresión | `print_jobs`, `print_exams`, `print_results` | Estructura existente |
| Usuarios e instituciones | `profiles`, `colegios`, `courses`, `roster` | Estructura existente |

El repositorio también contiene los módulos `saber.js`, `saberimp.js`, `periodo.js`, `hoja.js`, `omr.js`, `cuadernillo.js` e `icfes.js`.

## Hallazgo importante: diagnóstico por áreas

La función actual `create_diag(p_courses, p_title, p_date, p_per_area, p_areas)`:
- Crea un diagnóstico por curso.
- Calcula el total como preguntas por área multiplicado por áreas seleccionadas.
- Rechaza totales menores de 20 o mayores de 120.
- Para grados 4 a 11, intenta seleccionar preguntas de grados anteriores.
- Puede marcar el diagnóstico como incompleto cuando no consigue todas las preguntas solicitadas.

Por tanto, **no cumple todavía** la especificación nueva de mínimo 30 preguntas por cada área seleccionada en todos los casos. Cinco áreas a 30 preguntas sumarían 150, por encima del límite actual. No se debe cambiar el RPC actual sin preservar su contrato: hay clientes existentes que lo llaman.

## Cobertura observada del banco

La consulta por asignatura y grado muestra que la cobertura es desigual. Ejemplos de preguntas publicadas y activas al momento de la consulta:
- Matemáticas grado 11: 530.
- Lectura Crítica grado 11: 289.
- Inglés grado 11: 204.
- Ciencias Sociales grado 11: 104.
- Ciencias Naturales grado 11: 66.
- Competencias Ciudadanas grado 11: 28.
- Biología grado 8: 14.
- Química grado 6: 14.

Los diagnósticos no deben prometer un número de preguntas por área sin comprobar primero la cobertura elegible, el grado, la asignatura equivalente y la no repetición. En ciencias naturales hay preguntas en subasignaturas (Biología, Química y Física), que deben mapearse de forma explícita.

## Seguridad observada

Las tablas de evaluación revisadas tienen RLS activado. Existen políticas específicas para docentes, directivos, estudiantes y cursos. Algunas RPC existentes usan `SECURITY DEFINER`; por tanto, su control interno y su `search_path` son parte esencial de la seguridad. No se deben crear funciones nuevas con permisos elevados sin revisar el código y el modelo de autorización.

## Siguiente cambio recomendado

Crear una nueva RPC aditiva, por ejemplo `create_diag_v2`, que:
1. No reemplace ni cambie la firma de `create_diag`.
2. Valide permisos de cada curso y asignatura en servidor.
3. Permita un mínimo de 30 preguntas por área, con máximo total configurable y explícito.
4. Compruebe la cobertura antes de insertar cualquier registro; si falta cobertura, devuelva un diagnóstico de faltantes y no cree simulacros parciales.
5. No repita preguntas dentro de un mismo diagnóstico y mantenga trazabilidad de área, grado y competencia.
6. Mantenga compatible la lectura por `saber_imp_contenido`, impresión, hojas y resultados.
7. Se pruebe con un curso de prueba y sin afectar registros reales.
8. Use una transacción: todo se crea o no se crea.

## Cambios realizados en esta entrega

- Se agregó el panel unificado `V2/centro-evaluaciones.js`.
- Se agregó la ruta `ceval` a la navegación de la aplicación.
- Se agregó el acceso de directivos en `dashboard.js`.
- Se actualizó la documentación V2 para usar la Supabase existente.
- Se retiraron los borradores de esquema paralelo `v2_*` de esta rama.
- No se cambió ninguna tabla, registro, función, política, bucket ni cálculo en Supabase.
- No se modificó el módulo Informe ICFES.

## Implementación del diagnóstico ampliado (9 de diciembre de 2026)

- Se creó la RPC aditiva `public.create_diag_v2(uuid[],text,date,integer,text[])` en la misma Supabase.
- La RPC original `create_diag` permanece sin reemplazar y conserva sus límites y contrato para los módulos anteriores.
- La nueva RPC exige entre 30 y 60 preguntas por área, máximo 402 preguntas totales y máximo 30 cursos por operación.
- Agrupa subasignaturas: Lectura Crítica/Lenguaje; Sociales y Ciudadanas con Sociales, Competencias Ciudadanas, Democracia, Economía, Ciencias Políticas y Filosofía; Ciencias Naturales con Ciencias Naturales, Biología, Química, Física y Agroambiental.
- Exige preguntas activas, publicadas, con clave, y excluye origen diagnóstico/docente.
- Comprueba cobertura y selecciona todas las áreas antes de insertar. Si falta cobertura, lanza excepción y no deja diagnósticos parciales.
- Divide automáticamente las preguntas en cuadernillos de máximo 134 preguntas para ajustarse al generador de hojas actual.
- La ejecución requiere usuario autenticado; EXECUTE está concedido a authenticated y revocado a anon/PUBLIC.
- La interfaz de diagnósticos del módulo Saber impreso ahora llama a `create_diag_v2` y su valor inicial es 30 preguntas por área.

La migración se aplicó correctamente a `aulaicfes`. La verificación posterior confirmó la firma, `SECURITY DEFINER`, `search_path=pg_catalog, public`, acceso denegado a `anon` y acceso concedido a `authenticated`.

No se generaron datos nuevos de diagnóstico durante la implementación. No se modificaron los diagnósticos ya existentes, ni las preguntas, ni las claves, ni las funciones originales del Informe ICFES.

## Resultados ampliados por competencia y componente

- Se agregó la RPC aditiva `saber_imp_resultados_v2(uuid)`, protegida por `_imp_ve` y con permisos de ejecución solo para usuarios autenticados.
- Devuelve los resultados ya calificados junto con agregados por competencia y componente, calculados desde las preguntas reales asociadas a cada cuadernillo y las respuestas guardadas.
- Se conserva sin cambios `saber_imp_resultados(uuid)` para los clientes anteriores.
- El módulo de simulacros impresos consulta la nueva RPC y agrupa resultados por estudiante, competencia y componente.
- Los informes individual y grupal incorporan tablas de desempeño por competencia.
- La función fue aplicada a la misma Supabase y se verificó que anon no tiene EXECUTE y authenticated sí.
- No se crearon resultados de prueba ni se modificaron calificaciones existentes.

## Cobertura de clasificación pedagógica del banco

Consulta de solo lectura al banco activo y publicado:
- 10.178 preguntas activas y publicadas.
- 8.698 tienen competencia registrada (aprox. 85,5 %).
- 7.061 tienen componente registrado (aprox. 69,4 %).
- 1.480 no tienen competencia clasificada.

Los informes muestran únicamente la clasificación disponible. Los registros sin clasificación no se inventan ni se asignan automáticamente; aparecen como “Sin clasificar” en el agregado.
