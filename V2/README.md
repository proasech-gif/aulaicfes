# AULA ICFES PROFESIONAL V2

Esta rama desarrolla una evolución gradual de la aplicación existente sobre **la misma Supabase de AULA ICFES**: `pmigzkhhqxzhspqmkbvf`.

## Protección de producción
- No borrar, renombrar ni reemplazar tablas existentes.
- No modificar datos, funciones, políticas o cálculos del Informe ICFES.
- Reutilizar las tablas y RPC existentes cuando ya resuelvan la necesidad.
- Cualquier cambio de base debe ser estrictamente aditivo, revisado, probado y documentado.
- Nunca almacenar claves secretas en el frontend.

## Inventario confirmado en Supabase
La base actual ya contiene:
- Banco: `questions` (10.342 registros al momento de la revisión) y `question_keys`.
- Simulacros virtuales: `simulacros`, `simulacro_targets`, `attempts`.
- Saber 11 virtual: `saber_sims`, `saber_sim_items`, `saber_sim_targets`, `saber_attempts`.
- Pruebas de periodo/clase/recuperación: `periodo_pruebas`, `periodo_items`, `periodo_targets`, `periodo_intentos`.
- Pruebas impresas: `saber_imp`, `saber_imp_items`, `saber_imp_courses`, `saber_imp_results`.
- Impresión y resultados: `print_jobs`, `print_exams`, `print_results`.
- Perfiles y colegios: `profiles`, `colegios`, `courses`, `roster`.

## Centro de Evaluaciones
El nuevo panel `V2/centro-evaluaciones.js` unifica el acceso a los módulos que ya existen. No duplica datos ni requiere una nueva base.

## Informe ICFES
El módulo y sus cálculos quedan fuera del alcance de esta entrega. Toda integración futura debe pasar pruebas de regresión antes de tocar sus archivos o funciones.

## Importante
Las migraciones V2 de identidad multiinstitución y currículo que se habían bosquejado para una base independiente fueron retiradas de esta rama porque la decisión actual es trabajar con la base existente. No ejecutar esquemas duplicados.

La RPC aditiva `create_diag_v2` ya está aplicada a la misma base. Mantiene intacta la función `create_diag` original y divide las hojas diagnósticas en bloques de máximo 134 preguntas.
