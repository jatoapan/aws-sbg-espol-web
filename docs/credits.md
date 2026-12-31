# Créditos de imágenes, fuentes y material de terceros

Toda imagen, fuente o recurso de terceros que use el sitio queda registrado aquí, con su
fuente, autor y licencia. Las fotos de relleno se marcan como **temporales**: se
reemplazan por fotos propias del grupo con autorización de quienes aparecen.

## Fuentes

| Fuente | Archivo | Autor | Licencia | Origen |
|---|---|---|---|---|
| Schibsted Grotesk (variable) | `public/fonts/schibsted-grotesk-latin-wght-normal.woff2` | The Schibsted-Grotesk Project Authors | SIL OFL 1.1 (`public/fonts/OFL-schibsted-grotesk.txt`) | npm `@fontsource-variable/schibsted-grotesk@5.3.0` |
| JetBrains Mono (variable) | `public/fonts/jetbrains-mono-latin-wght-normal.woff2` | The JetBrains Mono Project Authors | SIL OFL 1.1 (`public/fonts/OFL-jetbrains-mono.txt`) | npm `@fontsource-variable/jetbrains-mono@5.3.0` |

## Fotos de lugares y objetos

En `public/images/lugares/`, sin personas reconocibles. **Sí se publican** y completan los muros de fotos.

| Archivo | Qué muestra | Autor | Origen | Licencia |
|---|---|---|---|---|
| `fiec-*.jpg` | Entrada de la FIEC, recortada | Yesi B. Valdez | https://commons.wikimedia.org/wiki/File:FACHADA_DE_FIEC2.jpg | CC BY-SA 4.0: el crédito sale junto a la foto |
| `mesa-*.jpg` | Mesa con laptops | Sin anotar | https://images.unsplash.com/photo-1519389950473-47ba0277781c | Licencia de Unsplash |
| `microfono-*.jpg` | Micrófono | Sin anotar | https://images.unsplash.com/photo-1475721027785-f74eccf877e2 | Licencia de Unsplash |

## Fotos de relleno

En `public/images/placeholder/`. Son de Unsplash: su licencia no obliga a citar al autor, que no se anotó. Salen personas
ajenas a la comunidad, así que solo decoran los muros y nunca van dentro de un evento. **Se publican** mientras hay pocas
fotos propias: cada una que se sube a un evento en Sanity desplaza a una de estas (`getMomentos`). Cuando sobren, se borran
los archivos y la lista `relleno` de `src/lib/photos.ts`.

| Archivo | Origen |
|---|---|
| `equipo-*.jpg` | https://images.unsplash.com/photo-1522071820081-009f0129c71c |
| `auditorio-*.jpg` | https://images.unsplash.com/photo-1540575467063-178a50c2df87 |
| `taller-*.jpg` | https://images.unsplash.com/photo-1504384308090-c894fdcc538d |
| `amigos-*.jpg` | https://images.unsplash.com/photo-1529156069898-49953e39b3ac |
| `presentacion-*.jpg` | https://images.unsplash.com/photo-1505373877841-8d25f7d46678 |
| `manos-*.jpg` | https://images.unsplash.com/photo-1517245386807-bb43f82c33c4 |

## Gráficos propios

El logo del grupo está redibujado en `src/components/layout/Logo.astro`.

Son dibujos propios el galápago, el caparazón, las olas, el bosque y el cerro
(`src/lib/brand/custom-glyphs.json` y `src/components/sections/TortoiseArt.astro`).

## Figuras de AWS Builder

| Recurso | Dónde | Origen | Licencia |
|---|---|---|---|
| 12 fichas geométricas | `src/lib/brand/glyphs.json` | Herramienta de diseño de AWS Builder (`awsbuildercommunitydesign.manyone.com`) | **Por confirmar**: la herramienta no muestra condiciones de uso |
| 26 siluetas | `src/lib/brand/silhouettes.json` | La misma herramienta | **Por confirmar** |

## Íconos y mapa

| Recurso | Dónde | Autor | Licencia |
|---|---|---|---|
| Íconos de interfaz | `src/components/ui/icons.ts` | Lucide (npm `lucide-static`) | ISC |
| Mapa del campus | `src/assets/mapa-campus.svg` | Colaboradores de OpenStreetMap; dibujo de la web de CIAP con otros colores | ODbL: la atribución se muestra junto al mapa |

## Marcas

"AWS" y "Amazon Web Services" son marcas de Amazon.com, Inc. o sus filiales. El sitio
no incluye logos de AWS (ver `docs/design-brief.md`, sección 5).

El mapa de Ecuador (`src/lib/brand/ecuador.json`) se genera con `scripts/ecuador-map.mjs` desde Natural Earth (dominio
público).
