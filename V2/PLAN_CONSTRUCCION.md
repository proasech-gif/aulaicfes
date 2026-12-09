# Plan de construcción — AULA ICFES PROFESIONAL V2

## Estrategia vigente
Construir sobre el repositorio y la Supabase existentes. La prioridad es reutilizar módulos y datos que ya funcionan. Los cambios de base serán aditivos y solo cuando se demuestre que falta una capacidad.

## Entrega 0 — Protección
- [x] Rama independiente de GitHub.
- [x] Inspección de tablas y migraciones de Supabase.
- [x] Confirmación de módulos de evaluación existentes.
- [x] No se han modificado tablas ni registros existentes.

## Entrega 1 — Centro de Evaluaciones
- [x] Panel unificado para docentes y directivos.
- [x] Enlaces a diagnóstico, examen de clase, periodo, recuperación, simulacros y Saber 11.
- [x] Enlaces a impresión, hojas de respuesta, calificación por foto y análisis ICFES.
- [x] Reutilización de tablas y RPC existentes.
- [ ] Pruebas visuales y funcionales en entorno de despliegue.

## Entrega 2 — Diagnósticos
- [x] Revisión del RPC actual `create_diag`.
- [x] Crear RPC aditiva `create_diag_v2` con mínimo 30 preguntas por área seleccionada.
- [x] Verificar cobertura real del banco por área y grado; la RPC rechaza solicitudes sin cobertura.
- [ ] Pruebas funcionales de creación con cuentas reales de rector, coordinador y docentes autorizados.
- [x] Mantener intacto `create_diag`; la nueva interfaz V2 llama a `create_diag_v2`.

## Entrega 3 — Saber 11 y evaluación impresa
- [ ] Validar estructura contra guía ICFES vigente antes de cambiar plantillas.
- [ ] Pruebas de cuadernillos y hojas de respuesta.
- [ ] OMR: revisión humana obligatoria de marcas ambiguas.
- [ ] Reportes por estudiante, grupo, área y competencia.

## Entrega 4 — Integración curricular
- [ ] Reutilizar `planes_area` y sus archivos existentes.
- [ ] Vincular temas aprobados con preguntas y evaluaciones.
- [ ] IA propone; el docente revisa y aprueba.

## Entrega 5 — Offline y calidad
- [ ] Cola de sincronización idempotente y manejo de conflictos.
- [ ] Pruebas de aislamiento institucional y roles.
- [ ] Congelar y comparar resultados del Informe ICFES.
- [ ] Despliegue gradual con reversión.

## Criterio de terminado
No declarar un módulo terminado por tener una pantalla. Debe guardar y recuperar datos reales, respetar RLS, manejar errores y pasar pruebas.


La RPC V2 ya está aplicada a la misma Supabase. Falta prueba funcional autenticada con cursos reales de prueba antes de declarar la generación completa como validada.

## Entrega 3 — Informes por competencia
- [x] Nueva RPC aditiva para agregar resultados por competencia y componente.
- [x] Integración con el módulo de resultados impresos.
- [x] Tablas de desempeño por competencia en informes individuales y grupales.
- [ ] Prueba visual con un diagnóstico ya calificado y datos reales autorizados.
- [ ] Verificar calidad de clasificación: preguntas sin competencia aparecen como “Sin clasificar”.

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
