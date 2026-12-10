# KAIRUNA EDUCACIÓN

**Gestión educativa inteligente.**

Esta rama desarrolla Kairuna Educación como marca nueva e independiente. La plataforma reutiliza gradualmente el sistema existente y **la misma instancia Supabase**: `pmigzkhhqxzhspqmkbvf`.

## Protección de producción
- No borrar, renombrar ni reemplazar tablas existentes.
- No modificar datos, funciones, políticas o cálculos del Informe ICFES.
- Reutilizar tablas y RPC existentes cuando ya resuelvan la necesidad.
- Cualquier cambio de base debe ser aditivo, revisado, probado y documentado.
- Nunca almacenar claves secretas en el frontend.

## Identidad
- Marca: **Kairuna Educación**
- Descriptor: **Gestión educativa inteligente**
- Logo vectorial: `V2/brand/kairuna-logo.svg`
- Manual de identidad: `V2/brand/IDENTIDAD.md`

## Inventario confirmado en Supabase
La base actual contiene banco de preguntas, simulacros, evaluaciones, hojas impresas, perfiles, colegios, cursos y estudiantes. Se prioriza reutilizar lo existente y evitar duplicación.

## Módulos y continuidad
- Arquitectura integral y hoja de ruta: [`ARQUITECTURA_INTEGRAL.md`](./ARQUITECTURA_INTEGRAL.md).
La evolución incluye gestión académica, Plan de Área, currículo, evaluaciones, asistencia, recursos pedagógicos, informes, IA educativa y trabajo offline.

## Informe ICFES
El módulo y sus cálculos quedan fuera del alcance de cambios de marca y de las entregas funcionales. Toda integración futura debe pasar pruebas de regresión.

## Regla fundamental
La marca visible cambia a Kairuna Educación; los nombres técnicos heredados permanecen intactos mientras sean necesarios para garantizar compatibilidad.
