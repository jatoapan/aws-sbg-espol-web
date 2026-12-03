# Identidad visual · AWS Student Builder Group at ESPOL

Brief de diseño del sitio. Los tokens viven en `src/styles/tokens.css`; esta guía
explica de dónde salen y cómo se usan. Se puede ver en vivo en `/guia-de-estilo/`
(página interna, `noindex`, fuera del sitemap).

## 1. De dónde sale

Se analizaron 12 capturas del Instagram del grupo (`imagenes/`, no versionada: salen
personas). Se usaron **solo como guía de estilo**: nada de esas imágenes entra al sitio.

| Rasgo observado en Instagram | Cómo pasa a la web |
|---|---|
| Fondo tinta casi negro con cuadrícula fina, celdas rellenas al azar en celeste y verde menta | La **cuadrícula** es el sistema: papel milimetrado en claro, "pizarra" en oscuro. Las celdas de color dejan de ser decoración aleatoria y **significan algo** (ver 4) |
| Pósters claros con bloques celeste translúcidos y una palabra clave en celeste | Fondo claro por defecto; el acento azul marca la acción, no adorna |
| Titulares en sans geométrica gruesa (tipo Poppins/Montserrat) | Sans grotesca sólida (Schibsted Grotesk): igual de firme, menos genérica |
| Firma "AWS Student Builder Group at ESPOL" en monoespaciada | La **mono es la voz de la bitácora**: fechas, lugares, cargos, etiquetas |
| Íconos pixel-art (personas, carita, altavoz) | Set propio de íconos pixel en 12 × 12 (`src/components/ui/pixel-icons.ts`) |
| Garabatos a mano: estrellas, flechas, nubes, focos | Una sola **anotación a mano** por página (un círculo o una flecha en SVG), como quien subraya un apunte |
| Algo de violeta y magenta (del póster del Community Day) | **Fuera.** El violeta es el color del kit de marca de AWS y de otros SBG |

## 2. Concepto: el cuaderno de ingeniería

ESPOL es una politécnica: la web se piensa como un **cuaderno cuadriculado** donde el
grupo anota lo que construye. Tres ideas:

1. **La cuadrícula es estructura, no fondo.** Módulo de 24 px (`--spacing-celda`).
   - Márgenes, paddings y gaps de layout son múltiplos del módulo: en Tailwind, `6` = 24 px, `12` = 48, `18` = 72, `24` = 96 y `30` = 120.
   - El contenedor mide 1200 px de contenido (50 módulos) más 24 px de padding por lado.
   - El papel cuadriculado se dibuja **solo donde hay datos** (detrás de la bitácora). Nunca va bajo texto: el texto va sobre papel liso.
   - Un bloque con cuadrícula usa `.lienzo` (o `.modular` si no lleva cuadrícula). Su ancho se redondea a un múltiplo de 24 y se apoya en el borde izquierdo del contenedor, así sus líneas caen sobre el módulo.
   - Dentro de un bloque de texto, el ritmo entre etiqueta y título puede ser de 12 px (medio módulo).
2. **Una celda llena es un hecho.** Celeste = un evento; menta = un hito. Nunca se pinta
   una celda "porque queda bonito".
3. **Bitácora, no folleto.** Fechas, lugares y cargos en mono, como entradas de un registro.

### Firma del sitio: la bitácora del año (propuesta de hero)

El hero muestra, junto al titular, una cuadrícula de 52 celdas (13 × 4), una por semana
del año. Los datos salen del contenido real (Sanity o los datos de ejemplo), así que la
cuadrícula **crece sola** con cada evento publicado. Si el año no tiene eventos, la
bitácora no se muestra.

| Semana | Se ve | Significa |
|---|---|---|
| Vacía | Papel liso con su borde de cuadrícula | Sin evento |
| Celeste lleno | Celda rellena | Evento realizado |
| Menta lleno | Celda rellena | Hito realizado |
| Borde celeste (2 px), sin relleno | Celda vacía con contorno | **Evento próximo**: todavía no es un hecho |

- El contador cuenta solo los realizados: "5 realizados · 1 próximo" (sin "próximo" si no hay).
- Medidas: cada semana mide 1 módulo (24 px) y 2 módulos (48 px) desde 1280 px, cuando el
  hero pasa a dos columnas exactas: 480 + 48 + 672 = 1200 px.
- Por debajo de 360 px de ancho, las 13 semanas no caben a 24 px. Ahí se achican y dejan
  de coincidir con las líneas, en vez de desbordar la pantalla.

Por qué sirve: dice de entrada que el grupo **hace cosas, seguido**, con datos y no con
adjetivos. Ninguna web de SBG revisada (Ucuenca, Univalle, UG Ecuador, Community Day Kit)
tiene algo así: no hay collage, partículas ni marquee.

## 3. Paleta

| Token | Hex | Uso | Contraste medido (WCAG) |
|---|---|---|---|
| `papel` | `#f6f7f4` | Fondo de página | — |
| `superficie` | `#eceee9` | Tarjetas y bandas suaves | — |
| `blanco` | `#ffffff` | Tarjetas sobre papel | — |
| `cuadricula` | `#dde1e6` | Líneas de la cuadrícula. Decorativo, nunca texto | — |
| `tinta` | `#121722` | Texto principal | 16,7:1 sobre papel |
| `tenue` | `#474e5a` | Texto secundario | 7,8:1 sobre papel · 7,2:1 sobre superficie (AAA) |
| `azul` | `#1a63c2` | Enlaces y botón principal | 5,4:1 sobre papel · blanco encima 5,8:1 |
| `azul-hondo` | `#134d99` | Hover y press del azul | más que el azul |
| `celeste` | `#45a8f2` | **Relleno**: celdas de evento, selección de texto | tinta encima 7,0:1 · **sobre papel 2,4:1: no es texto** |
| `menta` | `#00d98b` | **Relleno**: celdas de hito | tinta encima 9,7:1 · **sobre papel 1,7:1: no es texto** |
| `pizarra` | `#121722` | Banda oscura | — |
| `tiza` / `tiza-tenue` | `#f6f7f4` / `#a3abb9` | Texto sobre pizarra | 16,7:1 / 7,8:1 |
| celeste, menta sobre pizarra | | Acento de texto en banda oscura | 7,0:1 / 9,7:1 |
| `pizarra-3` | `#0c111b` | Pie de página (D-19) | tiza encima 17,6:1 |
| `tiza-tenue-2` | `#b4bcc9` | Secundario sobre pizarra, más legible que `tiza-tenue` (D-19) | 9,4:1 sobre pizarra · 8,3:1 sobre pizarra-2 |
| `azul-claro` | `#7cc0f7` | Enlace, subrayado y foco sobre pizarra (el `azul` da 3,1:1 ahí) (D-19) | 9,2:1 sobre pizarra |
| `cuadricula-oscura-2` | `#323b4f` | Líneas de la bitácora sobre `pizarra-2`. Decorativo, nunca texto (D-19) | — |
| `violeta` / `magenta` / `naranja` | `#9048fc` / `#e4306c` / `#ed7100` | **Rellenos** de bloque y banda (D-20). Nunca texto de color. Violeta: texto blanco encima 4,7:1. Naranja: tinta encima 5,9:1. Magenta: sin texto encima | — |
| `borde` | `#c7ced8` | Borde de tarjeta sobre papel. Solo separa, nunca es el único indicio de un control | 1,5:1 (no cumple 3:1) |

Reglas:
- La paleta por defecto de Tailwind está borrada: **solo existen estos colores.**
- Celeste y menta **solo como relleno** sobre claro. Como texto, únicamente sobre pizarra.
- **Pizarra una vez por página** (o dos en la portada, nunca seguidas), más el pie de página en `pizarra-3` en todas. Desde D-19 el hero de la portada es una de esas bandas, con la cuadrícula visible detrás del texto (D-17 punto 1 queda reemplazado); Trayectoria es la otra, y "Únete" va sobre papel para no pegarse al pie.
- **Sin degradados.** Violeta, magenta y naranja existen desde D-20, solo como relleno (ver tabla). Lila y rosa pastel siguen fuera.

## 4. Tipografía

| Rol | Fuente | Detalle |
|---|---|---|
| Titulares y texto | **Schibsted Grotesk** (variable, 400–900) | Titulares en 600, tracking negativo (`--tracking-display`) |
| Bitácora: fechas, lugares, cargos, etiquetas | **JetBrains Mono** (variable) | 13 px, mayúsculas, tracking +0,02 em (clase `.etiqueta`) |

Ambas tienen licencia SIL Open Font License 1.1 y se alojan en `public/fonts/` (solo el
subconjunto latino, que incluye á, é, í, ó, ú, ñ, ü, ¿ y ¡). No se cargan de Google Fonts:
el sitio no hace peticiones a terceros para mostrar texto.

Escala fluida (375 → 1440 px): cuerpo 17 px · entradilla 19–22 · h3 22–28 · h2 30–46 · h1 42–68.
El h1 se limita a 68 px para que "construyendo", la palabra más larga del titular de ejemplo, quepa en la columna de 480 px.

Por qué estas fuentes: Schibsted Grotesk salió primera en la selección de taste-skill para
la página (sólida y editorial). La mono se eligió distinta de las de otros sitios de
referencia: Univalle usa Space Mono y UG Ecuador, Geist Mono.

## 5. Íconos e ilustración

- **Íconos pixel propios** (12 × 12, `shape-rendering: crispEdges`), en color tinta. Son
  los que puede elegir el campo "Ícono" de los pilares en Sanity:
  - construir: bloques apilados;
  - aprender: libro abierto;
  - comunidad: dos personas con cabeza y hombros;
  - certificar: sello circular con un visto y dos cintas;
  - charlas: globo de diálogo;
  - red: un nodo central unido a cuatro.

  Se usan a **48 px** (pilares) y **24 px** (en línea). Revisados a ambos tamaños en
  `/guia-de-estilo/`. Un ícono nuevo se dibuja en la misma cuadrícula y se revisa a los dos.
- **Sin íconos oficiales de AWS** ni del kit de marca del programa.
- **Logos:** la marca va **solo como texto** ("AWS Student Builder Group at ESPOL" o
  "SBG ESPOL") hasta tener los archivos oficiales. No se dibuja, modifica ni imita ningún
  logo, tampoco el chip del programa.
- **Anotación a mano:** un único trazo SVG por página, en azul: un **subrayado bajo la
  última palabra del titular**, por debajo del descendente, para que nunca toque letras.
  Medido con Playwright, deja 5,2 px de aire a 42 px de cuerpo y 8,4 px a 64 px. Por eso el
  titular debe terminar en su palabra clave ("Aprendemos la nube construyendo"). Así
  funciona con cualquier título que se escriba en Sanity, sin un campo extra. Es lo
  único "a mano" del sitio.
- **Fotos:** de personas, solo reales y con autorización. Mientras no las haya, fotos de
  relleno de lugares y objetos sin rostros (Unsplash/Pexels), registradas en
  `docs/credits.md` y marcadas como temporales. Nada de rostros generados.

## 6. Forma y movimiento

- Celdas y marcadores: **cuadrados**, sin radio. Tarjetas y botones: radio 12 px; chips y
  campos: 6 px.
- Movimiento sobrio, decidido caso a caso con la skill de animación (emil) en la Fase 4.
  Base: salida `cubic-bezier(0.23, 1, 0.32, 1)`, 150–240 ms. Todo respeta
  `prefers-reduced-motion`.
- Candidato principal: la bitácora del hero se llena una vez al cargar, celda por celda y
  en menos de 1 s. Con movimiento reducido aparece ya llena.

## 7. Tono de voz

Tomado de los textos del Instagram, sin su exceso de emojis:

```
Registro: cercano y entusiasta, de estudiante a estudiante; concreto en lo técnico
Persona: "tú" para quien lee, "nosotros" para el grupo
Frases: cortas, 8 a 16 palabras; verbos de hacer (construir, desplegar, aprender)
Exclamaciones: como mucho una por página, nunca en títulos
Palabras de la casa: taller, charla, directiva, hito, campus; siempre la misma palabra
Nunca: emojis en la web, "apasionados", "innovador", "de clase mundial", cifras inventadas
```

Botones con verbo y objeto: "Únete al grupo", "Ver eventos", "Inscríbete en Meetup".

## 8. Qué evitamos a propósito

| Patrón común en webs de SBG | Aquí |
|---|---|
| Kit de marca de AWS tal cual (morado, íconos oficiales) | Paleta propia del grupo (azul, celeste, menta), íconos pixel propios |
| Fondo de partículas o aurora | Cuadrícula estática con significado |
| Cintas tipo marquee | No hay |
| Collage de fotos en el hero | La bitácora del año, con datos reales |
| Plantilla Hero / Qué es / Beneficios / FAQ / Contacto | Portada como registro: próximo evento, pilares, trayectoria, eventos, equipo |
| Celdas de color al azar (como en los pósters) | Cada celda llena es un evento o un hito |

## 9. Pendiente de confirmar

- Archivos oficiales del logo del SBG ESPOL, si el programa los entrega.
- Fotos reales con autorización para reemplazar las de relleno.
- El chip del programa aparece en los pósters del grupo. Si se quiere usar en la web,
  debe ser el archivo oficial y según las guías del programa.
