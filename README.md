# Bigger Than J

Web del clan BTJ de Age of Empires II: un mapa isométrico jugable donde cada edificio es una sección.

- Qué se construye y en qué orden: [docs/ESPECIFICACION.md](docs/ESPECIFICACION.md)
- Reglas de trabajo y arquitectura: [CLAUDE.md](CLAUDE.md)
- Decisiones: [docs/adr/](docs/adr/)
- Origen y licencia de cada recurso: [docs/RECURSOS.md](docs/RECURSOS.md)

## Arrancar

Hace falta Node 24.

```
corepack enable
pnpm install
pnpm dev
```

## Controles

Son los mismos que corre el CI en cada pull request.

| Comando | Qué revisa |
|---|---|
| `pnpm format:check` | Formato (`pnpm format` lo corrige) |
| `pnpm lint` | Errores comunes e importaciones entre capas |
| `pnpm typecheck` | Tipos |
| `pnpm test:coverage` | Tests, con cobertura mínima de 80 % |
| `pnpm build` y después `pnpm e2e` | La web en un navegador, en escritorio y a 390 px |

La primera vez, para `pnpm e2e` hay que bajar el navegador: `pnpm --filter @btj/web exec playwright install chromium`.
