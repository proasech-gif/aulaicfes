# Matriz de operaciones sin conexión — KAIRUNA

**Estado:** especificación de seguridad para estabilización. No declara offline certificado.
**Alcance:** offline.js, sw.js y los módulos que usan el cliente Supabase.
**Regla:** la interfaz puede mostrar una copia local, pero nunca concede permisos ni sustituye RLS.

## 1. Comportamiento confirmado en la rama

- El Service Worker cachea recursos estáticos de la aplicación y librerías externas.
- IndexedDB guarda una lista positiva de consultas de lectura educativas y de planeación, con claves segmentadas por usuario y contexto de rol/institución.
- Se excluyen de la caché de lectura perfiles, estudiantes, asistencia, notas, intentos, resultados, mensajes, documentos y delegaciones.
- La cola local distingue pendientes, errores, conflictos y operaciones con respuesta ambigua.
- Una respuesta de red ambigua queda en revisión manual; no se reenvía automáticamente.
- El indicador de conectividad y la cola se muestran en la interfaz.
- El modo offline no permite afirmar que una escritura fue guardada en el servidor.

## 2. Hallazgos que bloquean la certificación

1. **Mutaciones de tablas demasiado amplias:** el wrapper reconoce insert, update, upsert y delete, pero no mantiene una lista positiva de tablas y operaciones autorizadas para encolarlas. La cola no debe aceptar mutaciones arbitrarias.
2. **Idempotencia en servidor incompleta:** el fingerprint local evita algunos duplicados en el mismo dispositivo, pero no reemplaza una clave idempotente validada por servidor.
3. **Sesión offline:** recuperar una sesión desde el almacenamiento del navegador solo permite abrir una experiencia local limitada. No prueba que el token siga vigente y jamás debe habilitar consultas ni escrituras privilegiadas.
4. **Conflictos parciales:** la comparación de updated_at cubre solo una parte de las actualizaciones; no resuelve inserciones concurrentes, eliminaciones ni conflictos de negocio.
5. **Cierre de sesión:** la caché de lectura se purga, pero las escrituras pendientes se conservan. Debe probarse el cambio de usuario y garantizarse que la cola nunca sea visible ni sincronizable con otra identidad.
6. **Precaché CDN:** el almacenamiento de respuestas no-cors debe probarse en navegadores reales; no se debe dar por hecho que cada librería estará disponible sin red.
7. **Cobertura real:** preparar pantallas no garantiza que todas las consultas necesarias se hayan descargado ni que los datos correspondan a la institución y permisos actuales.

## 3. Matriz de operaciones

| Dominio | Lectura offline | Escritura offline | Regla |
|---|---|---|---|
| Recursos didácticos publicados | Sí, solo consultas autorizadas y descargadas | No hasta definir operación segura | Datos educativos no personales |
| Banco de preguntas | Sí, según asignaturas/grados autorizados | No | No alterar banco desde cola genérica |
| Plan de Área y planeación | Sí, solo copia autorizada | Pendiente de lista positiva y resolución de conflictos | No sincronizar mutaciones arbitrarias |
| Evaluaciones e intentos | No como regla general | No salvo RPC expresamente diseñada para cola y validada por servidor | Evitar duplicar intentos o respuestas |
| Asistencia | No | No | Requiere conexión y validación inmediata |
| Notas y calificaciones | No | No | Requiere conexión y validación inmediata |
| Perfiles, matrículas y datos de estudiantes | No | No | Privacidad y autorización |
| Mensajes y adjuntos | No | No | Requiere conexión |
| Documentos institucionales | No | No | Requiere conexión y permisos delegados |
| Secretaría y delegaciones | No | No | Nunca cachear permisos ni delegaciones |
| Informe ICFES | No modificar | No modificar | Módulo protegido; regresión independiente |

## 4. Secuencia técnica obligatoria

- [ ] Inventariar en el código todos los from(...).insert/update/upsert/delete y rpc(...) que puedan pasar por el wrapper.
- [ ] Aprobar una lista positiva por tabla + operación + rol + módulo; denegar por defecto.
- [ ] Retirar de la cola genérica cualquier mutación sin contrato explícito.
- [ ] Diseñar claves idempotentes generadas en cliente y validadas/registradas por servidor para cada operación diferible.
- [ ] Definir política de conflictos por entidad; no aplicar una regla genérica basada solo en updated_at.
- [ ] Aislar la cola por usuario e institución; probar cierre de sesión, cambio de cuenta y token vencido.
- [ ] Probar offline real: preparar, cortar red, consultar, intentar operaciones permitidas/no permitidas, reconectar y verificar en servidor.
- [ ] Probar dos usuarios y dos instituciones en el mismo dispositivo.
- [ ] Probar el Service Worker en Chrome Android y escritorio con caché vacía y después de actualización.
- [ ] Ejecutar regresión del Informe ICFES y confirmar que sus archivos, fórmulas y resultados no cambian.

## 5. Criterio de aceptación

KAIRUNA solo puede anunciar una función como disponible sin conexión cuando se demuestre con pruebas reproducibles que:
- la lectura usa una copia previamente descargada y muestra su fecha;
- la copia pertenece al usuario y contexto institucional autenticados;
- las operaciones no autorizadas se rechazan localmente y en servidor;
- cada operación diferible se aplica como máximo una vez;
- los conflictos se presentan para resolución explícita;
- reconectar no mezcla usuarios ni instituciones;
- no se cachean datos excluidos ni se amplían permisos;
- los módulos protegidos permanecen sin cambios.

**Estado actual:** el modo offline es parcial. Este documento convierte las brechas conocidas en criterios de implementación y prueba; no sustituye la validación funcional en dispositivos ni las pruebas autenticadas.