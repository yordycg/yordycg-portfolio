# Historial del roadmap — yordycg-portfolio

> Archivado desde `docs/tasks.md` al migrar a `planning/v1` (2026-12-26).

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
