# Decisiones cerradas — yordycg-portfolio

> Extraído de `docs/tasks.md` al migrar a `planning/v1` (2026-12-26).

## Decisiones cerradas

- **D1:** Vanilla Web, sin frameworks.
- **D2:** Go no se muestra públicamente hasta tener un proyecto real.
- **D3:** Bilingüe con páginas estáticas ES/EN, no traducción por JS. (Postergado: ver D7 y Fase 2.)
- **D4:** Dominio propio más adelante (objetivo 2027–2028). Checklist en `docs/domain-migration.md`.
- **D5:** No habrá demos hasta tener evidencia real.
- **D6:** Dark-only por diseño.
- **D7:** El inglés no se publica hasta poder sostener una entrevista técnica en inglés. Sin sección Idiomas.
- **D8:** El rubro anterior (arquitectura, dic 2016 – dic 2022) no se menciona en el sitio. En el CV va una línea neutra, sin funciones. El sitio lidera con la identidad nueva.
- **D9:** Disponibilidad = oportunidad laboral · remoto. No se usa "práctica": esa palabra significa la pasantía curricular, no trabajo remunerado. Sin distinción part-time/full-time en el badge; la ventana concreta (full-time dic–feb) vive en Contacto.
- **D10:** Ambos proyectos son académicos. Sin métricas de uso: se usa alcance técnico verificable.
- **D11:** El certificado del bootcamp no se publica en el sitio ni se versiona en el repositorio (contiene RUT). Vive en almacenamiento privado, fuera de Git. Si se muestra, solo versión redactada.
- **D12:** El bootcamp se presenta como formación (472 h, programa estatal), nunca como nivel autodeclarado de JavaScript. En el sitio las horas no se publican (F1.4): el dato vive en el CV.
- **D13:** Los proyectos se evalúan al final, uno por uno, después de cerrar la base (portfolio + CV + LinkedIn). Ver sección "Proyectos — evaluación final".
- **D14:** Regla del stack: solo se publica lo que pasa la prueba de defensa (explicarlo 60 s sin notas y poder modificarlo). Lo que no pase no se publica; no hay lista de "aprendiendo".
- **D15:** Nomenclatura: clases CSS, `id`, nombres de archivo y de atributo en inglés; `aria-label`, `alt`, valores de `data-tooltip` y copy visible en español.
- **D16:** El sitio no publica el teléfono. El CV descargable sí lo incluye, por decisión de reclutamiento; se revisa en F7.6.
- **D17:** Perfil objetivo = backend Python/Django. El stack del hero pasa a liderar con Python y Django; `C#/.NET/SQL Server` se conserva como rango en las etiquetas de proyecto, no como eje de identidad.
- **D18:** El código heredado se reutiliza; la evidencia se reconstruye. Un proyecto no entra al sitio por su origen (académico o propio) sino por pasar el gate de `v2.0`: tests verdes en CI, entorno reproducible, demo, README con decisiones y prueba de defensa. Lo que no lo pase se archiva.
- **D19:** Uso de IA declarado. Zonas de trabajo en cada proyecto: **roja** (esquema, reglas de negocio, auth, aserciones de tests, ADR y README de decisiones → escribe el autor), **verde** (plantillas, config, CI, seeds → puede escribir la IA) y **azul** (revisión, casos borde, tests que fallan, preguntas de defensa → IA obligatoria). Regla de reescritura: no se commitea código que el autor no pueda rehacer desde cero. Regla de los 60 segundos: antes de cada commit, el diff se explica en voz alta. Se declara en la sección "Proceso" del README del proyecto.
