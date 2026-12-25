# Roadmap — yordycg-portfolio

> Fuente de verdad del trabajo. Una fase activa a la vez.
> Última actualización: 2026-12-13

## Estado actual

- Fase activa: ninguna en el sitio — P1 bloqueada hasta `v2.0` de `arriendo-canchas`.
- Próxima acción: trabajo de proyectos en `arriendo-canchas/TASKS.md` (F0).
- Release actual: v2.1.1 en GitHub Pages (el tag es la fuente de verdad)
- Base definida: decisiones D7–D19 (idioma, rubro anterior, disponibilidad, certificado, flujo de ramas, regla del stack, nomenclatura, privacidad del CV, perfil, gate de proyectos y uso de IA)

## Convenciones

- `[ ]` pendiente
- `[x]` completado
- Cada fase indica estado, objetivo, dependencias, subtareas y criterio de salida.
- IDs de tarea: F1.1, F1.2, P1.1...
- No se abre una fase nueva hasta cerrar la anterior. Excepción: Fase 2, postergada a 2027 y desacoplada.
- Una rama por fase: `feature/f1-content`, `feature/f2-bilingue`, etc. Se integra a `develop` vía PR.
- `develop` se integra a `main` solo en release.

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

## Fase 2 — Bilingüe ES/EN

**Estado:** Postergada (objetivo 2027)
**Objetivo:** ofrecer el portfolio completo en español e inglés sin duplicar deuda.
**Depende de:** Fase 1. No bloquea Fases 3–6.
**Criterio de salida:** ambas páginas completas, con hreflang, canonical y sitemap. La versión EN se publica cuando el autor pueda sostener una entrevista técnica en inglés; no antes, no por certificado.

- [ ] [YP-F21] #P3 Definir estructura `src/index.html` + `src/en/index.html`.
- [ ] [YP-F22] #P3 Traducir todo el contenido.
- [ ] [YP-F23] #P3 Añadir selector de idioma.
- [ ] [YP-F24] #P3 Configurar hreflang, x-default y canonical por idioma.
- [ ] [YP-F25] #P3 Actualizar sitemap con ambas URLs.
- [ ] [YP-F26] #P3 QA de paridad ES/EN.

## Proyectos — evaluación final

> **Nota de alcance (D13 + D18):** los proyectos se trabajan fuera de este repositorio.
> El estado y los próximos pasos viven en `arriendo-canchas/TASKS.md`. Aquí solo queda el
> vínculo con el sitio, para no mantener dos fuentes de verdad: el análisis se hace allí y el
> sitio consume el resultado.

**Estado:** Bloqueada — arranca cuando `arriendo-canchas` publique `v2.0`
**Depende de:** `arriendo-canchas/TASKS.md` F0–F7.
**Criterio de salida:** cada proyecto publicado cumple el gate de D18; las tarjetas tienen capturas reales (sin placeholders) y caso de estudio.

### Pendiente de este repositorio

- [ ] [YP-P14] #P1 `arriendo-canchas v2.0`: tag, tests verdes en CI, demo y `docs/caso-de-estudio.md`.
- [ ] [YP-P15] #P2 Decisión sobre `sistemaVeterinario`: archivar o rescatar con timebox. Con D18 hoy no pasa el gate; queda visible con el stack corregido hasta que se decida.
- [ ] [YP-P16] #P1 Capturas reales y retiro de los placeholders `PREVIEW` (`project-2.webp`, `project-3.webp`).
- [ ] [YP-P17] #P2 Caso de estudio en el sitio: adaptar el copy desde `docs/caso-de-estudio.md`.
- [ ] [YP-P18] #P2 Prueba de defensa por proyecto: explicar una parte del código y modificarla sin IA.

> `biblioteca-viva` no entra como tarjeta técnica: es un proyecto de proceso (requisitos, diseño, QA y trazabilidad) en Node/Express, con el mismo dominio que `arriendo-canchas`. Su lugar es una tarjeta propia que muestre el proceso y el trabajo en equipo; su código es un demostrador, no profundidad de ingeniería.

## Backlog

- [ ] [YP-B01] #P3 Proyecto Go con tests y README.
- [ ] [YP-B02] #P3 Dominio propio (2027–2028; checklist en `docs/domain-migration.md`).
- [ ] [YP-B03] #P2 Privacidad: pedir a soporte de GitHub la purga de vistas cacheadas del commit antiguo del certificado.

## Historial

### F8 — QA y release (v2.0)

- Lighthouse local/live mobile y desktop; accesibilidad, SEO y best practices en 100.
- Responsive de 320 a 1920 sin overflow; 404 y targets táctiles verificados.
- Link checker interno y revisión de assets/enlaces externos.
- Contenido ES auditado y `docs/content.md` sincronizado; placeholders de proyectos quedan para P1.4.
- Release v2.0 con PR, tag, deploy y verificación live.

### F7 — README, CV y LinkedIn (v1.6)

- README con URL, screenshots, estructura y scripts.
- CV reconstruido como fuente HTML/CSS + PDF con Playwright; ATS-friendly, una página, TrueType, teléfono y portfolio.
- Línea neutra de arquitectura (dic 2016 – dic 2022) y stack Python-first con C#/.NET secundario.
- Guía de LinkedIn con copy y pasos desktop/móvil; perfil actualizado.
- Matriz de consistencia entre portfolio, CV y LinkedIn.

### F6 — Tooling y CI (v1.5)

- `package.json` + `package-lock.json`; npm solo para tooling, sin dependencias de runtime.
- Scripts reproducibles con binarios locales; `just` delega en npm.
- CI con lint, formato, HTML, links, axe y Lighthouse CI.
- Dependabot semanal para npm y Actions.
- Nginx unprivileged pinneado, headers de seguridad, gzip y healthcheck.
- QA: `npm ci`, `npm run check`, links 0 roto, axe 0, Lighthouse a11y/SEO 100.

### F5 — SEO técnico (v1.4)

- JSON-LD `Person` completo con email, imagen, stack, país, bootcamp y ocupación.
- Manifest movido a la raíz y completado para instalación/PWA.
- Página 404 propia, accesible y `noindex`.
- Checklist de migración a dominio propio para 2027–2028.
- QA: JSON-LD válido, HTML validado, Lighthouse SEO/a11y en verde y 404 verificado en live.

### F4 — CSS y JS (v1.3)

- Transiciones explícitas por propiedad; se elimina `transition: all`.
- `--font-mono` pasa a `--font-accent` (Space Grotesk no es monoespaciada).
- `100svh` queda reservado al hero; projects y contact recuperan altura natural.
- Tags a 12px; tokens sin uso eliminados y guía del CSS actualizada.
- `DESIGN.md` sincronizado con tokens reales; halo de sección documentado como excepción.
- QA: sin overflow de 320 a 1440, axe 0, Lighthouse a11y 100 y performance 100.

### F3 — Accesibilidad y UX (v1.2)

- Publicada en v1.2.
- Skip link, `main#main` enfocable y secciones nombradas con `aria-labelledby`.
- Proyectos sin overlay hover-only: descripción y enlace `Código` visibles, con `article` nombrado por su `h3`.
- Tooltip del CV eliminado; el enlace usa `aria-label` completo.
- Nombres accesibles por proyecto y aviso de nueva pestaña; `rel="noopener noreferrer"` en enlaces externos.
- Targets táctiles de 44 px y header móvil ajustado para 320 px sin overflow.
- QA: axe 0 violaciones, Lighthouse a11y 100, teclado, árbol de accesibilidad, reduced motion y sin JS.

### v1.1.1 — Privacidad y cara pública

- Certificado del bootcamp retirado del repositorio y de todo el historial; queda en almacenamiento privado (D11).
- Teléfono: el sitio no lo publica; el CV descargable sí lo incluye por decisión de reclutamiento (D16, F7.6).
- OG image regenerada con la identidad v1.1: nombre, rol, stack, disponibilidad y solo GitHub/LinkedIn.
- Metadatos sociales completos (`og:image:width/height/alt`, `twitter:image:alt`, `theme-color`) y link a `favicon.ico` (F5.3/F5.5).
- Enlaces `Demo` retirados: apuntaban al README; la tarjeta 1 pasa a llamarse `Sistema Veterinario`.
- Description documentada con su longitud real (152 caracteres).
- Fuente base del `body` fijada a Inter para que el `h1` y el rol no hereden `system-ui`.
- Pendiente externo: GitHub mantiene accesible el commit antiguo por SHA; solicitar la purga de vistas cacheadas a soporte.

### 2026-10-24 — Base del roadmap v2

- F1.1 cerrado: inglés A2 no se publica, disponibilidad remota (sin etiqueta part-time; D9), sin teléfono en el sitio.
- Certificado del bootcamp verificado (Awakelab / Talento Digital para Chile · 472 h · mar–ago 2023).
- Fase 2 desacoplada de la cadena y postergada a 2027.
- Proyectos movidos a evaluación final, uno por uno (D13).
- Rubro anterior (arquitectura) fuera del sitio; una línea neutra en el CV (D8).
- Stack redefinido con prueba de defensa; PostgreSQL queda fuera del sitio (D14).

### v1.1 — Contenido e IA (F1)

- Hero de primera pantalla: nombre como `h1`, rol, stack, badge de disponibilidad y CTAs.
- Sidebar fija de `16rem` en desktop con sección activa vía `IntersectionObserver`.
- Contacto con dos canales (email + LinkedIn) y ventana full-time dic–feb.
- Stack recortado a seis tecnologías tras la prueba de defensa: `EF Core` y `MySQL` salen de la línea.
- Manifest con el nombre real y `alt` vacío en los placeholders de proyectos.
- El CV descargable queda desactualizado a propósito; se rehace en F7.2.

### v1.0 — Portfolio base

- Sitio publicado en GitHub Pages.
- 2 proyectos, SEO técnico, favicon y OG image.
- Fuentes self-hosted.
- CI/CD y deploy.
- Lighthouse mobile 97 / desktop 100.
