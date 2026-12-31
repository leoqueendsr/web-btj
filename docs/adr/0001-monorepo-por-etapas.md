# 0001. Monorepo que crece por etapas

**Fecha:** 2026-12-30. **Estado:** aceptada.

**Contexto.** El sitio va a tener frontend, API y contratos compartidos, pero hasta la fase 3 no hay backend.

**Decisión.** Monorepo con pnpm workspaces que arranca solo con `apps/web`. `apps/api` y `packages/contracts` se crean cuando haya algo que poner adentro. Las capas de Feature-Sliced Design se verifican con `eslint-plugin-boundaries`, incluido que cada slice se use solo por su `index.ts`.

**Consecuencias.** No se mantiene código vacío. Al llegar la fase 3 hay que sumar `packages/*` a `pnpm-workspace.yaml` y las reglas de importación del backend.
