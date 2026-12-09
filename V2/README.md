# AULA ICFES PROFESIONAL V2

Esta rama contiene la evolución aislada de AULA ICFES. La rama `main` permanece intacta.

## Reglas no negociables
- No cambiar ni migrar automáticamente el proyecto Supabase legado `pmigzkhhqxzhspqmkbvf`.
- No reemplazar el módulo Informe ICFES ni sus cálculos, consultas, vistas o formatos.
- Las nuevas tablas usan prefijo `v2_` para evitar colisiones mientras se desarrolla.
- No desplegar migraciones hasta disponer de un proyecto Supabase V2 independiente, revisar SQL y ejecutar pruebas RLS.
- Nunca guardar claves secretas en el frontend.
- Ningún dato, indicador o resultado de demostración se presenta como dato real.

## Estado inicial del repositorio
La aplicación heredada es una SPA HTML/JavaScript con Supabase JS UMD. Ya existen módulos para asistencia, simulacros, banco de preguntas, Saber 11, OMR, planeación, laboratorios, biblioteca, Aula Virtual y análisis ICFES. La estrategia es conservarlos y modernizar por etapas, no rehacerlos a ciegas.

## Primera entrega V2
La migración `supabase/migrations/0001_v2_identity_and_tenancy.sql` define la base de identidad multiinstitución:
- Instituciones.
- Perfiles vinculados a Auth.
- Membresías con roles rector, coordinador, secretaría, docente y estudiante.
- Administrador global separado de roles institucionales.
- Registro de auditoría.
- RLS activado en todas las tablas.
- Lista global de administradores gestionada exclusivamente desde servidor.

La migración es un artefacto de desarrollo: NO ha sido ejecutada en ningún proyecto.

## Próximos bloques
1. RPC seguras para invitación, aprobación y revocación de membresías, con permisos delegados de secretaría.
2. Plan de Área: documentos originales, versiones, extracción asistida, revisión docente y aprobación.
3. Evaluaciones y simulacros: blueprint por tipo, áreas, competencias, preguntas, sesiones, respuestas y resultados.
4. Offline: almacenamiento local limitado, cola idempotente, reintentos y resolución explícita de conflictos.
5. Integración gradual con módulos existentes y pruebas de regresión del Informe ICFES.

## Validación requerida antes de producción
- Ejecutar pruebas de políticas con dos instituciones y usuarios de roles distintos.
- Confirmar aislamiento entre instituciones.
- Verificar que secretaría no herede permisos de rector/coordinador.
- Verificar que un usuario no pueda asignarse roles ni crear administradores globales.
- Probar recuperación, sincronización y conflictos offline.
- Comparar Informe ICFES con pruebas de regresión congeladas antes y después de cada integración.
