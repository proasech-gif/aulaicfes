# Plan de Área — integración con la Supabase existente

La decisión vigente es reutilizar la base de datos de AULA ICFES. No se deben crear tablas paralelas `v2_*` para currículo.

La inspección confirmó que el repositorio ya consulta `planes_area` desde el módulo de evaluaciones de periodo. Antes de agregar estructura nueva, se debe inventariar esa tabla, sus relaciones, políticas RLS, funciones y bucket asociado.

## Flujo funcional esperado
1. Rector/coordinador configura o asigna responsabilidades académicas usando los permisos actuales.
2. Docente carga o consulta su Plan de Área.
3. El sistema conserva el documento original y su trazabilidad.
4. La IA puede proponer temas, DBA, estándares, competencias y evidencias.
5. El docente corrige y aprueba cada propuesta.
6. Los elementos aprobados se vinculan con preguntas y evaluaciones.

## Regla de seguridad
No modificar la estructura actual de `planes_area`, Storage ni políticas hasta completar una auditoría de esquema y RLS. Los cambios futuros deben ser aditivos y probados en una transacción o migración revisada.
