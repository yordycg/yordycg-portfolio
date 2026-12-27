# Living Task Queue

> Single source of truth for open tasks (`planning/v1`). History lives in Git, PRs, and [`archive/roadmap-history.md`](archive/roadmap-history.md).
> Decisions D1–D19: [`decisions/portfolio-decisions.md`](decisions/portfolio-decisions.md).

## Plan: Projects Final Evaluation [epic:projects-gate] #P1

> Blocked until `arriendo-canchas` ships `v2.0` (`arriendo-canchas/docs/tasks.md`).

### Phase 1 — Gate Evaluation and Case Study
- [ ] [YP-xw0d] #P1 Verify `arriendo-canchas v2.0` release gate (tag, green CI tests, demo, case study) blocked:arriendo-canchas-v2 exec:direct
- [ ] [YP-addx] #P2 Decide whether to archive or timebox-rescue `sistemaVeterinario` under D18 blocked:arriendo-canchas-v2 owner:human
- [ ] [YP-2q2w] #P1 Replace `PREVIEW` placeholders (`project-2.webp`, `project-3.webp`) with real screenshots blocked:arriendo-canchas-v2 after:YP-xw0d exec:direct
- [ ] [YP-kn7z] #P2 Adapt case study copy onto the portfolio from `arriendo-canchas/docs/caso-de-estudio.md` blocked:arriendo-canchas-v2 after:YP-xw0d exec:direct
- [ ] [YP-poag] #P2 Pass live defense test per published project without AI assistance blocked:arriendo-canchas-v2 owner:human after:YP-xw0d

## Plan: Bilingual ES/EN Site [epic:bilingual] #P3

### Phase 2 — Bilingual Pages (Postponed to 2027)
- [ ] [YP-02ss] #P3 Define `src/index.html` and `src/en/index.html` structure exec:orchestrate #backlog
- [ ] [YP-731h] #P3 Translate all visible portfolio copy to English after:YP-02ss exec:direct #backlog
- [ ] [YP-5w8d] #P3 Add static language switcher after:YP-02ss exec:direct #backlog
- [ ] [YP-zodg] #P3 Configure `hreflang`, `x-default`, and canonical links per language after:YP-02ss exec:direct #backlog
- [ ] [YP-t0r2] #P3 Update sitemap with ES and EN URLs after:YP-zodg exec:direct #backlog
- [ ] [YP-6a98] #P3 Run ES/EN parity QA after:YP-731h,YP-5w8d,YP-t0r2 exec:direct #backlog

## Loose tasks

- [ ] [YP-5frs] #P2 Request GitHub Support purge of cached views for the old certificate commit owner:human
- [ ] [YP-hiv3] #P3 Add a tested Go project with README exec:direct #backlog
- [ ] [YP-82r9] #P3 Migrate to custom domain (2027–2028; see `docs/domain-migration.md`) exec:orchestrate #backlog
