# Bigger Than J (BTJ): web oficial del clan

Web del clan de Age of Empires II: Definitive Edition. No es una página con menú: es un **mapa isométrico jugable** donde el visitante mueve una unidad con clics y entra a los edificios, que son las secciones del sitio.

Dueños del proyecto: Leo (LeoQueen) y Ñery (Neryjlc). Responder siempre en español rioplatense.

**Antes de diseñar o programar una pantalla, leer `docs/ESPECIFICACION.md`** (recorrido, edificios, contenido, fases y criterios de aceptación).

## Cómo trabajar

1. Trabajar **una fase por vez**, en el orden de la especificación. No adelantar infraestructura de fases futuras.
2. Al empezar una fase, presentar un plan corto y esperar el visto bueno.
3. Todo cambio visual importante se muestra primero con una captura o boceto.
4. Una tarea está terminada cuando pasan lint, tipos y tests, y se comprobó en el navegador en escritorio y en celular (390 px de ancho).
5. Si una regla de este archivo complica algo sin beneficio real, decirlo y proponer la versión simple.
6. No inventar datos de jugadores, precios ni resultados. Si falta un dato, dejarlo marcado como `PENDIENTE` y avisar.
7. Avisar a Leo si algún plugin ayudaría a trabajar mejor. Verificar antes que sea confiable.
8. Ramas cortas y pull requests. Nunca subir directo a `main`. Commits con formato Conventional Commits.
9. Las decisiones de arquitectura se registran en `docs/adr/` (una página como máximo cada una).

## Dirección visual

Interfaz de juego de estrategia de fines de los 90: mapa, minimapa, barra de recursos, panel de unidad seleccionada, botones con relieve, piedra, madera y pergamino.

- Tipografía, bordes y paneles tienen que parecer de un juego, no de un sitio web.
- **Evitar el aspecto genérico de IA:** gradientes violetas, vidrio esmerilado como estilo general, tarjetas redondeadas iguales en grilla, crema con terracota, negro con un único acento neón, emojis como íconos.
- Los jugadores del clan se presentan como **unidades únicas** del Castillo: retrato, nombre, estadísticas y bonus propio en el panel inferior.
- Textos con humor y vocabulario del juego, siempre entendibles para quien no juega.
- **Arte propio:** no extraer ni copiar sprites, íconos, música ni sonidos del juego (ver "Legal").

## Stack

| Parte | Elección |
|---|---|
| Repositorio | Monorepo con pnpm workspaces |
| Frontend | React + TypeScript estricto + Vite |
| Mapa | PixiJS sobre canvas; la interfaz (HUD, paneles, páginas) va en HTML |
| Datos en el front | TanStack Query |
| Máquinas de estado | XState |
| Backend | Node.js + TypeScript + Fastify |
| Base de datos | PostgreSQL + Drizzle, con migraciones versionadas |
| Contratos | Zod, en un paquete compartido |
| Resiliencia | Cockatiel (timeout, retry con jitter, circuit breaker) |
| Video e imágenes | Cloudinary; en la base se guarda solo la URL y sus metadatos |
| Logs | Pino en JSON |
| Tests | Vitest, Testing Library, MSW, Testcontainers para Node, Playwright |
| CI/CD | GitHub Actions + SonarQube |

Se usa **solo PostgreSQL**, sin Firestore: dos bases duplican trabajo y Firestore no aporta nada que falte acá.

Verificar la versión estable y la documentación vigente de cada librería antes de instalarla.

## Estructura

```
apps/
  web/src/
    app/          arranque, proveedores, rutas
    pages/        una por edificio
    widgets/      hud, minimapa, panel de unidad
    features/     intro, mover-unidad, entrar-edificio, catalogo
    entities/     jugador, edificio, producto, torneo
    shared/       ui, config, api, utilidades
  api/src/
    modules/
      jugadores/  torneos/  mercado/
        domain/           entidades y reglas, sin dependencias externas
        application/      casos de uso y puertos
        infrastructure/   rutas HTTP, repositorios, adaptadores
    shared/       logs, errores, resiliencia, configuración
packages/
  contracts/      esquemas Zod y tipos compartidos
docs/
  ESPECIFICACION.md
  adr/
```

- **Frontend: Feature-Sliced Design.** Cada capa importa solo de las que están debajo. Cada slice expone un `index.ts` público.
- **Backend: arquitectura hexagonal, organizada por módulo de negocio** (screaming architecture). `domain` no importa nada de `infrastructure`.
- Las reglas de importación se verifican con el linter, no a ojo.

## Reglas de arquitectura

**Obligatorias**
- El navegador **nunca** llama a APIs de terceros para obtener datos: siempre pasa por nuestro backend. Única excepción: archivos estáticos (video, imágenes) desde el CDN.
- Cada API externa tiene su **adaptador** y su **capa anticorrupción**: los formatos ajenos se traducen a nuestro dominio en el borde y no se filtran hacia adentro.
- Todo dato que entra (HTTP, API externa, variables de entorno, localStorage) se **valida en runtime** con Zod.
- Toda llamada externa lleva timeout estricto, retry con backoff y jitter (solo operaciones idempotentes) y circuit breaker.
- **Degradación elegante:** si cae una API, se muestra el último dato guardado con su fecha. Si falla el canvas, se muestra la navegación en HTML. Nunca una pantalla en blanco.
- Las operaciones que modifican varias tablas van en una transacción.
- Todo cambio de esquema es una migración nueva. No se edita una ya aplicada.
- Edificios, posiciones y rutas viven en **un archivo de configuración tipado**. Agregar un edificio no debe requerir tocar el motor del mapa.

**Máquinas de estado (FSM)**
- Aplicación: `cargando → intro → mapa → edificio`, con `error` y `modoSimple` como salidas.
- Unidad del jugador: `quieta → moviendo → entrando`.
- Aldeano: `yendo → recolectando → volviendo → depositando`.

**Caché**
- Backend: cache-aside con vencimiento. Empezar en memoria; sumar Redis solo si hay más de una instancia.
- Frontend: stale-while-revalidate con TanStack Query, con `staleTime` definido según cada dato.

**Usar solo con un motivo concreto**
- CQRS: únicamente donde lectura y escritura difieran de verdad. Por defecto, no.
- Patrones de diseño: para resolver un problema presente, nunca por las dudas.
- SOLID guía el diseño, pero no justifica interfaces con una sola implementación fuera de los puertos.

## Seguridad y operación

- CORS con lista cerrada de orígenes y CSP estricta, sin `unsafe-inline` en scripts.
- Rate limit por IP en toda la API, más estricto en escrituras.
- Secretos solo en variables de entorno. Mantener `.env.example` actualizado.
- Logs estructurados con `correlationId` generado o propagado en cada pedido. Sin datos personales.
- `GET /health/live` (el proceso responde) y `GET /health/ready` (la base responde).

## Rendimiento

- El mapa apunta a 60 fps en escritorio y nunca baja de 30 en un celular de gama media.
- JavaScript inicial menor a 200 KB comprimido, sin contar el motor del mapa, que se carga durante la intro.
- Cada página de edificio se carga aparte (code splitting) y se precarga cuando la unidad se dirige hacia ella.
- Sprites en atlas, imágenes en AVIF o WebP. Pausar la animación con la pestaña oculta.

## Tests

| Nivel | Qué cubre |
|---|---|
| Unitario | Dominio, casos de uso, búsqueda de camino, máquinas de estado |
| Integración | Repositorios y rutas contra un PostgreSQL efímero (Testcontainers) |
| Contrato | Adaptadores de APIs externas con respuestas grabadas |
| E2E | Saltar intro, mover la unidad, entrar a un edificio, volver; en escritorio y celular |

Mockito y JUnit son de Java. Sus equivalentes en este proyecto son los mocks de Vitest y Vitest.

**Quality gates del CI** (si uno falla, no se fusiona): formato, lint, tipos, tests, build, cobertura de 80 % en código nuevo y SonarQube aprobado. Cada pull request genera una vista previa.

## Accesibilidad

- Todo el sitio se puede recorrer sin el mapa: hay un menú HTML con los mismos destinos, usable con teclado y lector de pantalla.
- Cada edificio tiene URL propia, que se puede compartir y abrir directamente.
- Con `prefers-reduced-motion`, la intro no se reproduce sola y las animaciones se reducen.

## Legal

- Incluir en el pie el aviso que piden las "Game Content Usage Rules" de Microsoft y el enlace a ellas, si se usa cualquier contenido del juego: https://www.xbox.com/en-US/developers/rules
- Esas reglas **no permiten contenido del juego en una página que se usa para vender productos o servicios**. Como el sitio tendrá un Mercado, el arte, la música y los sonidos deben ser propios o con licencia que permita uso comercial.
- Registrar origen y licencia de cada recurso en `docs/RECURSOS.md`.
