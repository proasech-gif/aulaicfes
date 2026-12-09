# Plan de Área — especificación funcional V2

## Alcance de esta entrega
La migración 0002 establece el modelo relacional para años, grados, asignaturas, periodos, asignaciones docentes, documentos fuente y elementos curriculares. No modifica el Informe ICFES ni las tablas heredadas.

## Flujo esperado
1. Rector/coordinador configura año, grados, asignaturas y periodos.
2. Rector/coordinador asigna docentes a asignatura, grado y año.
3. Docente asignado carga el documento original del Plan de Área.
4. Se conserva el archivo original, nombre, MIME, tamaño, versión y huella SHA-256.
5. Un proceso de extracción podrá proponer temas, DBA, estándares, competencias, evidencias y objetivos.
6. Toda propuesta queda como `proposed_by_ai` y requiere revisión docente; no se publica automáticamente.
7. El docente ajusta, rechaza o envía a aprobación según el flujo institucional.
8. Los elementos aprobados se relacionan con periodos y podrán enlazarse después al banco de preguntas y evaluaciones.

## Límites y controles
- Tamaño máximo por documento: 20 MiB en metadatos; Storage deberá aplicar el mismo límite.
- Tipos permitidos: PDF, DOC/DOCX y XLS/XLSX.
- El contenido del documento no se ejecuta ni se interpreta como instrucciones del sistema.
- Las rutas de Storage deben incluir institución y documento, pero la autorización real debe imponerse con políticas de Storage, no confiando en el nombre de ruta.
- El archivo no se considera cargado hasta que Storage confirme la escritura y se registre su metadato.
- Las actualizaciones de revisión deben registrar actor y fecha; la auditoría ampliada se implementará con RPC/trigger en la siguiente iteración.
- Secretaría no recibe permisos académicos automáticamente.
- La extracción de PDF/DOCX/XLSX y el almacenamiento seguro requieren servicio y bucket del proyecto V2; todavía no se ejecutan sin ese entorno.

## Permisos
- Rector/coordinador: administrar estructura académica, asignaciones y revisión institucional.
- Docente: consultar estructura; gestionar documentos y currículo únicamente para sus asignaciones activas.
- Estudiante: sin permisos de escritura sobre planes.
- Secretaría: sin permisos académicos por defecto.
- Administrador global: acceso de plataforma sujeto a operaciones auditadas.

## Pruebas obligatorias antes de aplicar
- Docente asignado puede crear y actualizar el plan de su materia/grado.
- Docente no asignado no puede leer ni modificar documentos de esa asignación.
- Docente de institución A no accede a institución B.
- Secretaría no puede alterar asignaciones, planes ni aprobaciones.
- Coordinador de institución A no puede cambiar información de institución B.
- La clave foránea compuesta impide asociar un periodo/documento de otra institución.
- El borrado de periodos/documentos no debe dejar relaciones huérfanas.
