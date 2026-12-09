# Plan de construcción por entregas — AULA ICFES PROFESIONAL V2

## Objetivo
Convertir la plataforma existente en una solución institucional multi-colegio, manteniendo los módulos que ya funcionan y agregando capacidades nuevas sin regresiones.

## Entrega 0 — Aislamiento y seguridad (en curso)
- [x] Crear rama independiente de GitHub.
- [x] Documentar el inventario de capacidades existentes.
- [x] Diseñar el núcleo multiinstitución V2 sin tocar el esquema legado.
- [ ] Crear proyecto Supabase V2 independiente.
- [ ] Ejecutar migración solo después de revisar y probar RLS.

## Entrega 1 — Identidad y gobierno institucional
- [ ] Inicio de sesión y perfil V2.
- [ ] Una cuenta puede pertenecer a varias instituciones.
- [ ] Roles institucionales: rector, coordinador, secretaría, docente y estudiante.
- [ ] Administrador global separado y no asignable desde el cliente.
- [ ] Invitaciones, aprobaciones, suspensiones y auditoría mediante RPC seguras.
- [ ] Matriz de permisos de secretaría configurable por el rector.

## Entrega 2 — Plan de Área
- [ ] Carga de PDF, DOCX y XLSX con límites de tamaño y tipo MIME.
- [ ] Versionado del documento original y trazabilidad.
- [ ] Extracción asistida de áreas, asignaturas, grados, periodos, temas, DBA, estándares, competencias y evidencias.
- [ ] La IA propone; el docente corrige y aprueba.
- [ ] Relación entre temas y preguntas del banco.
- [ ] Cobertura curricular y alertas de temas pendientes.

## Entrega 3 — Centro de evaluación
- [ ] Diagnósticos, evaluaciones de clase, unidad, periodo, recuperación y simulacros.
- [ ] Banco de preguntas con metadatos y control de calidad.
- [ ] Plantillas por evaluación y blueprint oficial vigente para Saber 11.
- [ ] Asignación a grupos, fechas, tiempos, intentos y adaptaciones.
- [ ] Cuadernillos imprimibles y hojas de respuesta.
- [ ] OMR con confianza por marca y revisión humana de lecturas dudosas.
- [ ] Resultados individuales, por grupo, competencia y área.

## Entrega 4 — Offline confiable
- [ ] Service Worker y caché de shell estático.
- [ ] IndexedDB para borradores y tareas permitidas.
- [ ] Cola de sincronización idempotente.
- [ ] Conflictos visibles y resolubles; nunca sobrescritura silenciosa.
- [ ] No almacenar tokens, secretos ni datos sensibles innecesarios en caché.

## Entrega 5 — Integración y regresión
- [ ] Integrar por módulos, no reemplazar toda la aplicación de una vez.
- [ ] Pruebas automáticas de permisos y aislamiento.
- [ ] Congelar casos de prueba de Informe ICFES y comparar resultados.
- [ ] Pruebas en móvil, escritorio, impresión y accesibilidad.
- [ ] Despliegue gradual con opción de reversión.

## Criterio de terminado
Un módulo no se declara terminado porque tenga una pantalla. Debe guardar y recuperar datos reales, respetar permisos, manejar errores, pasar pruebas y documentar sus límites.
