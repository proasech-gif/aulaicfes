# KAIRUNA EDUCACIÓN — Arquitectura integral y hoja de ruta

**Versión:** 1.0 · **Fecha:** 2026-12-09  
**Marca:** KAIRUNA EDUCACIÓN · **Lema:** Gestión educativa inteligente.

Este documento es la referencia de arquitectura para continuar el desarrollo sin perder los acuerdos de la conversación ni duplicar capacidades que ya existen.

## 1. Decisiones obligatorias de continuidad

1. Mantener la misma instancia Supabase: `pmigzkhhqxzhspqmkbvf`.
2. Mantener el repositorio `proasech-gif/aulaicfes` y trabajar en `aula-icfes-profesional-v2`.
3. No integrar cambios a `main` ni fusionar el PR #1 sin aprobación explícita.
4. No crear otra base, tablas paralelas ni duplicar fuentes de datos por conveniencia.
5. No modificar ni reinterpretar el módulo **Informe ICFES**, sus datos, fórmulas, criterios o resultados. Cualquier integración futura requiere regresión comparativa.
6. No cambiar RLS, RPC, triggers, buckets, columnas ni datos de Supabase sin auditoría previa, justificación y autorización.
7. No introducir servicios de pago ni costos nuevos. Priorizar herramientas y servicios ya existentes.
8. No publicar datos de demostración como si fueran datos institucionales reales.
9. Las cifras, coberturas y estados deben proceder de consultas reales; cuando falten permisos o datos, mostrarlo claramente.
10. El frontend nunca será la autoridad de permisos: la seguridad efectiva corresponde a Supabase/RLS y a las funciones del servidor.

## 2. Infraestructura objetivo

| Capa | Tecnología / componente | Función | Estado conocido |
|---|---|---|---|
| Código fuente | GitHub, rama V2 | Control de versiones y revisión aislada | Existe; PR #1 abierto |
| Entrega web | Vercel | Publicar la aplicación y previews por rama | URL de preview configurada; no se certifica aquí el estado del último despliegue |
| Aplicación | HTML, CSS y JavaScript modular | Interfaz responsive y módulos | Existe; aplicación heredada en evolución |
| Identidad | KAIRUNA, logo SVG, tema CSS y manifest PWA | Marca, instalación y apariencia | Implementado parcialmente |
| Autenticación | Supabase Auth | Inicio de sesión, registro, recuperación y sesión | Existe |
| Datos | Supabase PostgreSQL | Instituciones, perfiles, cursos, estudiantes y módulos | Instancia existente; reutilizar |
| Autorización | RLS, policies y RPC | Aislamiento por institución, usuario y rol | Existe; debe auditarse por módulo |
| Archivos | Supabase Storage y rutas existentes | Planes, documentos, formatos y recursos | Uso existente en módulos; inventario completo de buckets pendiente |
| Offline | Service Worker + IndexedDB + `offline.js` | Caché de recursos, cola local y sincronización | Existe una primera implementación; no está certificada para todos los flujos |
| Librerías | Chart.js, Supabase JS, XLSX, JSZip, Mammoth | Gráficas, conexión, hojas de cálculo y documentos | Cargadas desde CDN; el SW intenta cachearlas |
| IA | Integraciones ya presentes en módulos IA | Apoyo a planeación y creación de recursos | Hay módulos; proveedores, costos y límites deben inventariarse antes de ampliar |
| Calidad y operación | Pruebas, logs, auditoría, copias de seguridad y alertas | Continuidad y recuperación | Cobertura y procedimientos por verificar |

### Reglas técnicas de infraestructura

- Separar configuración pública del cliente de secretos de servidor. Nunca incluir service-role keys, contraseñas ni tokens privados en archivos descargados por el navegador.
- Revisar variables de entorno de Vercel y Supabase antes de nuevos despliegues; no copiar secretos a GitHub.
- Aplicar cambios de esquema solo mediante migraciones versionadas, aditivas y reversibles, después de revisar dependencias.
- Mantener nombres heredados de tablas, funciones y rutas cuando sean necesarios para compatibilidad; la identidad visible debe ser KAIRUNA.
- Versionar los recursos del Service Worker y los loaders cuando cambie un módulo.
- No considerar el modo offline como sustituto de autenticación, RLS o validaciones del servidor.
- Definir y probar restauración de base y archivos antes de declarar lista la operación institucional.

## 3. Roles y espacios de trabajo

### Administrador global
- Administración técnica global y soporte autorizado.
- Gestión de altas y solicitudes de instituciones y personal, paquetes y recursos globales.
- Auditoría con trazabilidad; el acceso excepcional debe quedar registrado.
- No confundir administrador global con rector institucional.

### Rector
- Panel de su institución, gestión del personal y cuentas autorizadas.
- Gestión institucional, horarios, asistencia, recursos, documentos y comunicaciones.
- Consulta de reportes y evaluaciones según permisos vigentes.
- Revisión de planeadores que le hayan sido enviados.
- Administración de configuración institucional autorizada.

### Coordinador
- Seguimiento académico y operativo de docentes y grupos bajo su alcance.
- Revisión de planeadores enviados a coordinación.
- Horarios, asistencia, cobertura curricular y reportes autorizados.
- No debe recibir automáticamente permisos de rector ni acceso a datos de otras instituciones.

### Secretaría
- Espacio administrativo específico, con acceso limitado a funciones y datos autorizados.
- Gestión documental y administrativa que el rector delegue.
- No obtiene por defecto acceso a calificaciones, observadores, información pedagógica sensible o datos privados de estudiantes.
- Este rol debe quedar implementado y probado de forma explícita; no asumir que está resuelto por el rol de directivo.

### Docente
- Sus cursos, grupos, estudiantes y asignaturas autorizados.
- Plan de Área, planeación, parcelador, diario y día a día pedagógico.
- Asistencia, evaluaciones, talleres, guías, Aula Virtual, recursos y reportes propios.
- Herramientas IA sujetas a revisión y aprobación del docente.

### Estudiante
- Cursos, materiales, tareas, evaluaciones, entregas, asistencia y resultados propios.
- Sin acceso a información de otros estudiantes ni a funciones administrativas.

### Familia / acudiente
- Espacio futuro o integración controlada para consultar información autorizada del estudiante, comunicaciones y citaciones.
- No habilitar hasta definir verificación de parentesco, consentimiento, alcance y protección de datos.

## 4. Mapa funcional de módulos

Los módulos se organizan por dominios. “Existente” significa que se encontraron rutas o archivos en el repositorio; no certifica que todas sus funciones estén completas o probadas.

### A. Plataforma y administración
- Inicio de sesión, registro, recuperación y perfil.
- Instituciones, sedes si aplica, calendario y periodos.
- Personal, solicitudes y aprobación de docentes/directivos.
- Roles, permisos delegados y cuentas del personal.
- Cursos, grupos, matrículas y roster.
- Horarios y asignaciones.
- Mensajes, notificaciones, reuniones y soporte.
- Suscripciones y administración de acceso, conservando las reglas comerciales existentes.
- Auditoría técnica e historial de acciones.

### B. Gestión académica y pedagógica
- Plan de Área y carga de documentos PDF/Word/Excel.
- Extracción asistida de temas, DBA, estándares, competencias, evidencias y periodos, siempre con revisión del docente.
- Planeación anual y por periodo.
- Parcelador y planeación diaria.
- Día a día pedagógico: planeado, dictado, no dictado, pendiente y reprogramado.
- Diario de campo y observador.
- Ficha de seguimiento y planes de mejora.
- Cobertura curricular docente e institucional.
- Seguimiento semanal y por periodo.
- Informes pedagógicos y documentos institucionales.

### C. Evaluación y calidad
- Banco de preguntas institucional y preguntas de docentes.
- Clasificación por área, asignatura, grado, competencia, componente, tema y fuente.
- Diagnóstico por curso y por áreas.
- Exámenes de clase, tema, unidad, periodo y recuperación.
- Simulacros virtuales y tareas.
- Saber 11 virtual y simulacros impresos.
- Cuadernillos, hojas de respuesta, impresión y calificación OMR con revisión humana de marcas dudosas.
- Resultados por estudiante, grupo, área, competencia y componente, solo cuando exista clasificación.
- Informes y planes de mejoramiento.
- Resultados oficiales ICFES e **Informe ICFES protegido**.

### D. Enseñanza, recursos y comunicación
- Aula Virtual y clases en vivo.
- Trabajos, entregas y talleres.
- Talleres y guías, manuales y descargables.
- Biblioteca compartida y libros de texto.
- Laboratorios y experiencias por área.
- Recursos didácticos y contenidos creados con IA.
- Mensajes a familias, citaciones y comunicaciones.
- Reuniones con enlaces de herramientas externas.

### E. Inteligencia artificial
- Asistente para Plan de Área y planeación.
- Preparación de clases, guías, talleres, libros y recursos.
- Generación asistida de preguntas, rúbricas y evaluaciones.
- Análisis de resultados y sugerencias de refuerzo.
- El docente revisa, corrige y aprueba antes de publicar.
- Debe existir modo manual sin IA; no bloquear la operación pedagógica si no hay cuota, conexión o proveedor.
- No enviar datos personales de menores a servicios externos sin base legal, minimización y controles.

### F. Operación offline
- Descarga previa de pantallas, recursos y datos mínimos autorizados.
- Lectura de última copia local con fecha de actualización visible.
- Escrituras pendientes con identificador idempotente, estado y trazabilidad.
- Sincronización ordenada y reintentos controlados.
- Resolución explícita de conflictos; nunca sobrescribir silenciosamente cambios más recientes.
- Separación estricta por usuario e institución.
- Al cerrar sesión, limpiar caché privada; conservar temporalmente pendientes cifrados o impedir el cierre con aviso, según una política segura aprobada.
- No prometer offline para una función hasta probarla en un dispositivo sin red y luego verificar la sincronización en servidor.

## 5. Conexiones entre módulos: fuentes únicas de verdad

1. **Institución → perfiles → roles → cursos/grupos → estudiantes:** estructura organizacional base.
2. **Plan de Área → planeación diaria → día a día → seguimiento curricular:** cadena de ejecución curricular.
3. **Banco de preguntas → evaluación/simulacro → intento/respuesta → calificación → informe:** cadena de evaluación.
4. **Asistencia → consolidado por estudiante/docente → reporte:** cadena de asistencia.
5. **Aula Virtual → material/tarea → entrega → retroalimentación/calificación:** cadena de trabajo escolar.
6. **Resultados evaluativos + cobertura curricular:** dos indicadores separados. Haber dictado un tema no demuestra que el estudiante lo haya aprendido.
7. **IA:** consume contexto autorizado y produce borradores; no reemplaza registros oficiales ni publica sin aprobación.

## 6. Auditoría inicial de lo que ya existe

### Confirmado en el repositorio
- Aplicación web modular con navegación por rol.
- Identidad KAIRUNA, logo, tema y manifest PWA.
- Módulos/rutas reconocibles para cursos, personal, horarios, asistencia, Plan de Área, planeación, evaluaciones, banco, Saber, impresión, OMR, Aula Virtual, talleres, guías, biblioteca, laboratorios, mensajes, permisos, informes, IA y suscripciones.
- Centro de Evaluaciones unificado en `V2/centro-evaluaciones.js`.
- Seguimiento curricular y bandeja de planeadores directivos documentados en `V2/SEGUIMIENTO_CURRICULAR.md`.
- `offline.js` utiliza IndexedDB, caché de consultas y cola de mutaciones; `sw.js` almacena recursos de la aplicación.

### Confirmado en la documentación de Supabase
- Tablas existentes para perfiles, colegios, cursos, roster, planes de área, planeadores, preguntas, simulacros, exámenes de periodo, Saber virtual e impreso, resultados e impresión.
- RLS activa en tablas principales revisadas; las políticas y RPC deben seguir siendo la autoridad.
- La RPC `planeador_recibidos()` está limitada a 500 registros enviados; no representa el historial institucional completo.
- Se documentaron RPC aditivas `create_diag_v2` y `saber_imp_resultados_v2`; se conserva el contrato de las funciones anteriores.
- El banco tiene cobertura desigual y clasificación incompleta; los informes deben mostrar “Sin clasificar” donde corresponda.
- Informe ICFES queda fuera de cambios.

### Riesgos / brechas técnicas detectadas en lectura de código
1. La cola offline acepta mutaciones genéricas de tablas y solo una lista pequeña de RPC; falta una matriz explícita de operaciones seguras por módulo.
2. La reproducción de una operación tras una respuesta de red perdida puede duplicar una inserción si no existe idempotencia garantizada en servidor.
3. La detección de conflictos está centrada en actualizaciones con `updated_at`; no cubre integralmente inserciones concurrentes, eliminaciones ni todos los modelos de conflicto.
4. La sesión local offline depende del token almacenado por el cliente; no equivale a validar una sesión vigente en servidor. Las escrituras sincronizadas siguen sujetas a autenticación y RLS.
5. La preparación offline recorre pantallas y algunos datos, pero no hay evidencia de cobertura integral por rol, institución y módulo.
6. La caché offline y la cola deben someterse a pruebas de aislamiento entre usuarios, cierre de sesión, expiración de sesión, almacenamiento local y recuperación ante fallos.
7. El Service Worker precachea librerías desde CDN con solicitudes `no-cors`; se debe verificar que las respuestas almacenadas sean realmente utilizables sin red en los navegadores objetivo.
8. No se ha certificado en esta revisión una batería automatizada de pruebas, restauración de copias, monitoreo ni alertas de producción.
9. La navegación actual muestra roles rector/coordinador/docente/estudiante y administrador global; el espacio específico de Secretaría requiere implementación y pruebas.
10. El código de varios módulos conserva comentarios y nombres técnicos heredados de Aula360/AulaICFES; no implica que la marca visible deba conservar esos nombres.

## 7. Orden de construcción recomendado

### Fase 0 — Estabilización de infraestructura
- Inventariar archivos, rutas, RPC, tablas, buckets, políticas y variables de entorno.
- Definir matriz rol × módulo × acción.
- Revisar offline y corregir idempotencia/conflictos antes de ampliar escrituras offline.
- Establecer pruebas de regresión y un procedimiento de restauración.
- Confirmar build y preview sin tocar `main`.

### Fase 1 — Núcleo institucional
- Rector, coordinador, Secretaría, docente y estudiante con navegación y permisos correctos.
- Institución, personal, cursos, grupos, matrícula y horarios.
- Pruebas de aislamiento entre instituciones y roles.

### Fase 2 — Núcleo pedagógico
- Completar el flujo Plan de Área → planeación → día a día → cobertura.
- Conectar cursos y asignaturas reales.
- Validar informes semanales e institucionales con muestras autorizadas.
- Exportación PDF/Excel después de validar los datos.

### Fase 3 — Evaluación integral
- Conectar banco, filtros curriculares, evaluaciones y resultados.
- Validar diagnóstico v2, exámenes, recuperación, Saber virtual e impreso.
- Mantener OMR con revisión humana.
- Pruebas de regresión para Informe ICFES.

### Fase 4 — Enseñanza y recursos
- Aula Virtual, tareas, entregas, talleres, biblioteca, guías y laboratorios.
- Flujos de retroalimentación, calificación y notificaciones.

### Fase 5 — IA y offline ampliados
- IA con aprobación, límites y alternativa manual.
- Offline por módulo con matriz de operaciones permitidas, pruebas de sincronización y conflictos.
- Protección reforzada de datos de menores y auditoría.

### Fase 6 — Calidad y salida a producción
- Pruebas funcionales por rol y por institución.
- Rendimiento, accesibilidad, seguridad, recuperación y regresión.
- Validación del despliegue real y documentación operativa.

## 8. Criterio de “terminado”

Un módulo no se declara terminado solo porque tenga una tarjeta o pantalla. Debe:
- estar conectado a datos reales y a la fuente única correspondiente;
- respetar rol, institución y RLS;
- completar su flujo de creación, lectura, actualización y consulta según corresponda;
- manejar errores, estados vacíos y permisos denegados;
- ser usable en móvil y escritorio;
- tener pruebas funcionales y de regresión;
- funcionar offline solo si esa capacidad fue probada;
- no alterar Informe ICFES ni otros módulos protegidos.

## 9. Próximo bloque de trabajo

El siguiente bloque técnico debe ser **estabilización del núcleo institucional y de la infraestructura offline**, antes de añadir más pantallas de evaluación: construir la matriz rol × módulo × acción desde la navegación y los permisos reales; revisar el wrapper offline; identificar cada operación que puede encolarse; y preparar pruebas de sincronización e idempotencia. La Secretaría debe entrar como rol explícito con permisos mínimos y delegables, no como un alias de rector o coordinador.
