# Especificación: web de Bigger Than J

Ubicación en el proyecto: `docs/ESPECIFICACION.md`

Las marcas **[Propuesta]** son sugerencias a confirmar por Leo y Ñery. El resto sale de lo que ellos definieron.

## 1. Recorrido del visitante

### 1.1 Carga
Pantalla corta con el logo de BTJ mientras se cargan los recursos del mapa.
- **[Propuesta]** La barra de progreso refleja la carga real, con frases del clan que van rotando.

### 1.2 Video de introducción
- Controles: pausar o reproducir, volumen y **saltar**.
- Van en botones semitransparentes en la esquina inferior izquierda. Alternativa a evaluar: panel lateral desplegable translúcido.
- Arranca **silenciado**, porque los navegadores bloquean la reproducción automática con sonido. Se muestra un botón claro para activar el audio.
- El video **todavía no existe**. Hasta tenerlo se usa una intro provisoria animada con el logo, detrás del mismo reproductor, para que cambiarla sea reemplazar una URL.
- El archivo final vive en Cloudinary; la base guarda solo la URL. En las fases sin backend, la URL sale de la configuración.

**Persistencia:** `localStorage` guarda si ya se vio la intro, el volumen y el silencio. El video en sí no entra ahí (el límite ronda los 5 MB): de no volver a descargarlo se encarga la caché del navegador y del CDN.
- **[Propuesta]** En la segunda visita se va directo al mapa, con un botón "Ver intro" disponible.

### 1.3 Mapa
- Vista isométrica, con los edificios principales de una base.
- Aldeanos que se mueven solos y recolectan recursos (madera, comida, oro, piedra) y los llevan a depositar.
- El visitante mueve un **scout** haciendo clic en el terreno. El scout esquiva obstáculos.
- El **coche Cobra** es el modo secreto: aparece al escribir un truco y reemplaza al scout. **[Propuesta]** En celular se activa con varios toques seguidos sobre el scout.
- Al hacer clic en un edificio, el scout va hasta la puerta y se abre esa página.
- Al pasar el cursor, el edificio se resalta y muestra su nombre.
- **[Propuesta]** Minimapa con clic para desplazarse, y barra superior con datos del clan en lugar de recursos.

### 1.4 Página de un edificio
- Se abre como panel del juego, con su propia URL.
- Al cerrarla se vuelve al mapa, con el scout en la puerta.
- El botón "atrás" del navegador funciona igual.

### 1.5 Celular
- Tocar para mover y arrastrar para desplazar el mapa.
- Menú HTML siempre a mano con todos los edificios.
- Si el equipo no puede con el mapa, se ofrece ese menú sobre una ilustración fija.

## 2. Edificios

Lista definida por Leo. Lo único a confirmar es el edificio de Torneos.

| Edificio | Ruta | Contenido | Estado |
|---|---|---|---|
| Mercado | `/mercado` | Emprendimientos de los miembros, con productos, precios y características | Definido |
| Centro urbano | `/clan` | Quiénes somos, historia, cómo sumarse | Definido |
| Castillo | `/jugadores` | Cada miembro como **unidad única**: retrato, estadísticas y bonus propio | Definido |
| Cuartel | `/torneos` | Torneos, reglas, mapas, drafts y llaves | Propuesta |
| Monasterio | `/salon` | Campeones y momentos históricos | Definido |
| Puerto | `/contacto` | Discord, WhatsApp, Instagram y YouTube | Definido |

## 3. Contenido existente

Fuente: https://biggerthanj.netlify.app/ (HTML y CSS, 2024). Extraer textos, enlaces e imágenes de los **archivos originales**, no volver a escribirlos.

**El clan:** se formó en 2020, durante la pandemia, en Discord. Participa en torneos, juega también Counter-Strike y otros juegos, y recibe gente de cualquier nivel.

**Jugadores en la web actual:** LoboTHC, Nexxumos, pons.avila, Norma Plá, Jota, MatiasEzeTola, Alee Carp 14, william waller, Tupapaneta, Ignitius22, Nakuneta, Jabuon, arancito, La duraneta, McVisas, Ñery.

**Cambios pedidos:**
- Norma Plá pasa a llamarse **El Tori**.
- La duraneta pasa a llamarse **Juan el Duro**.
- Se agrega **Springles** (`PENDIENTE`: foto y puntajes).

Los puntajes publicados son de 2024 y hay que actualizarlos. Confirmar también quiénes eran solo participantes del torneo y quiénes son miembros del clan.

## 4. Datos

**Mercado (PostgreSQL)**
- `emprendimiento`: nombre, dueño, descripción, logo, contacto, activo.
- `producto`: emprendimiento, nombre, descripción, precio, moneda, características, activo.
- `producto_imagen`: producto, URL, texto alternativo, orden.

El precio se guarda en centavos, como entero. No hay pagos en el sitio: el botón lleva al contacto del vendedor.

**Medios:** `medio` con tipo, URL, duración, póster y texto alternativo.

**Jugadores:** nombre, foto, perfil externo, puntajes y fecha de actualización.

**API de puntajes:** `PENDIENTE` de elegir. Antes de integrarla, revisar documentación, límites y términos de uso. Mientras tanto, los datos se cargan a mano detrás del mismo puerto, para que después solo haya que cambiar el adaptador.

## 5. Fases

Cada fase termina publicada y funcionando.

### Fase 0: Base
Monorepo, linter, tipos, tests, CI y publicación automática.
- [ ] Un pull request ejecuta todos los controles y genera una vista previa.

### Fase 1: El mapa
Carga, intro, mapa, scout, aldeanos y un edificio que abre una página de prueba. Sin backend.
- [ ] La intro se puede saltar, pausar y ajustar, y recuerda las preferencias.
- [ ] El scout llega a cualquier punto accesible sin atravesar edificios.
- [ ] Funciona con mouse, con el dedo y con teclado mediante el menú.
- [ ] Cumple los objetivos de rendimiento de `CLAUDE.md`.

### Fase 2: Contenido
Todos los edificios con el contenido de la web actual, desde archivos tipados.
- [ ] La web nueva reemplaza a la anterior sin perder información.
- [ ] Cada ruta se puede abrir y compartir directamente.

### Fase 3: Backend y Mercado
API, PostgreSQL, migraciones y catálogo de emprendimientos.
- [ ] Un producto cargado en la base aparece en el Mercado.
- [ ] Con la API apagada, el resto del sitio sigue funcionando.

### Fase 4: Puntajes en vivo
Adaptador externo, capa anticorrupción, caché y resiliencia completa.
- [ ] Con la API externa caída, se ve el último puntaje con su fecha.

### Fase 5: Administración y cierre
Carga de productos y jugadores sin tocar código, revisión de seguridad, accesibilidad y rendimiento.

## 6. Decisiones abiertas

1. **Torneos:** ¿Cuartel u otro edificio, como una Maravilla?
2. **Arte:** quién lo hace o de dónde sale. Tiene que permitir uso comercial, porque el sitio tendrá un Mercado.
3. **Video:** definir guion, estilo y herramienta. Aplica la misma condición si usa imágenes o música del juego.
4. **Alojamiento del backend y la base:** se define al empezar la fase 3. El frontend puede seguir en Netlify.
5. **Quién administra el Mercado:** cada vendedor lo suyo, o Leo y Ñery todo.
6. **Bonus de cada jugador:** los escriben Leo y Ñery. No inventarlos.

## 7. Páginas de inspiración

`PENDIENTE`: Leo y Ñery van a pasar enlaces. No frenan la fase 0, pero hay que pedirlos **antes de diseñar el mapa** (fase 1). Anotar qué les gusta de cada una y tomar solo eso.

| Página | Qué tomar |
|---|---|
| `PENDIENTE` | |
