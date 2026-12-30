# 0002. Node 24 y TypeScript 6

**Fecha:** 2026-12-30. **Estado:** aceptada.

**Contexto.** jsdom pide Node 22.22.2 o más, o 24.15 o más. typescript-eslint 8.79 acepta TypeScript menor a 6.1, y ya salió TypeScript 7.

**Decisión.** Node 24 LTS y TypeScript 6.0.3. Las versiones de las herramientas quedan fijas en `package.json`.

**Consecuencias.** Se pasa a TypeScript 7 cuando typescript-eslint lo acepte.
