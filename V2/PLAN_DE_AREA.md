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

## Importación asistida del archivo (rama V2)

Se amplió el módulo existente `docente.js` sin crear otra tabla ni duplicar el Plan de Área:
- Conserva `planes_area`, su JSONB `malla` y el bucket privado `planes-area`.
- Acción “Extraer temas y DBA” en cada plan.
- Lectura local en navegador de PDF con texto seleccionable, DOCX y XLS/XLSX.
- Clasificación preliminar de líneas como tema/contenido, DBA/estándar o competencia/indicador.
- Pantalla de revisión con casillas y campos editables antes de agregar al borrador de la malla.
- El usuario debe guardar expresamente la malla; el archivo original no se modifica.
- PDF escaneado sin texto y DOC antiguo requieren conversión/OCR; no se finge extracción.
- Los lectores se cargan desde CDN al solicitar la extracción; por tanto esta acción requiere conexión. La consulta/edición manual de la malla se conserva.
- Se incrementó el loader de módulos y la versión de caché offline.

Verificación de configuración: bucket privado `planes-area` existe, límite 15 MB y MIME permitidos PDF, DOC, DOCX, XLS y XLSX. Las políticas de Storage limitan escritura a carpeta del usuario autenticado con perfil docente; lectura directiva está separada.
