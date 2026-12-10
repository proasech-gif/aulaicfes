# Plan de construcción — KAIRUNA EDUCACIÓN

## Estrategia vigente
Construir KAIRUNA sobre el repositorio existente y la misma instancia Supabase `pmigzkhhqxzhspqmkbvf`. Reutilizar módulos, tablas, datos, RLS, RPC y buckets que ya funcionan. Los cambios de base deben ser aditivos, auditados y autorizados; no crear una base paralela.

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
- [ ] Pruebas visuales y funcionales en el preview de la rama.

## Entrega 2 — Diagnósticos
- [x] Revisión del RPC actual `create_diag`.
- [x] Crear RPC aditiva `create_diag_v2` con mínimo 30 preguntas por área seleccionada.
- [x] Verificar cobertura real del banco por área y grado; la RPC rechaza solicitudes sin cobertura.
- [ ] Pruebas funcionales autenticadas con cuentas de prueba autorizadas y cursos controlados; no crear registros en cursos activos.
- [x] Mantener intacto `create_diag`; la nueva interfaz V2 llama a `create_diag_v2`.

## Entrega 3 — Saber 11 y evaluación impresa
- [ ] Validar estructura contra especificaciones oficiales ICFES vigentes antes de cambiar plantillas.
- [ ] Pruebas de cuadernillos y hojas de respuesta.
- [ ] OMR: revisión humana obligatoria de marcas ambiguas.
- [ ] Reportes por estudiante, grupo, área y competencia.

## Entrega 4 — Integración curricular
- [ ] Reutilizar `planes_area` y sus archivos existentes.
- [ ] Vincular temas aprobados con preguntas y evaluaciones.
- [ ] IA propone; el docente revisa y aprueba.

## Entrega 5 — Offline y calidad
- [ ] Cola offline idempotente, matriz de operaciones permitidas y manejo de conflictos.
- [ ] Pruebas de aislamiento institucional y roles.
- [ ] Congelar y comparar resultados del Informe ICFES.
- [ ] Despliegue gradual con reversión.

## Criterio de terminado
No declarar un módulo terminado por tener una pantalla. Debe guardar y recuperar datos reales, respetar RLS, manejar errores y pasar pruebas.


La RPC `create_diag_v2` ya está aplicada a la misma Supabase. Falta prueba funcional autenticada con curso controlado antes de declarar la generación completa como validada. La RPC `saber_imp_resultados_v2` también está aplicada; su prueba visual con datos calificados autorizados sigue pendiente.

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


## Actualización de arquitectura KAIRUNA — 9 de diciembre de 2026

- La rama de trabajo es `aula-icfes-profesional-v2`; la rama `main` permanece sin integrar estos cambios.
- Se conserva la Supabase existente. No se debe crear una segunda base ni asumir que existe un proyecto V2 aislado.
- La arquitectura integral, roles, mapa de módulos, capas de infraestructura, brechas y fases están documentados en [ARQUITECTURA_INTEGRAL.md](./ARQUITECTURA_INTEGRAL.md).
- La Secretaría se debe construir como rol explícito de permisos mínimos y delegables; no se debe equiparar automáticamente a rectoría o coordinación.
- El diseño de permisos delegados, tablas aditivas propuestas, límites de acceso y pruebas está en [DELEGACION_SECRETARIA.md](./DELEGACION_SECRETARIA.md). No se aplica a Supabase hasta contar con autorización expresa.
- El modo offline actual es una primera implementación y no se considera validado para todos los módulos. La idempotencia y la resolución de conflictos son tareas prioritarias.
- Informe ICFES permanece protegido y requiere pruebas de regresión antes de cualquier integración.
