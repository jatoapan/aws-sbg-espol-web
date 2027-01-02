# Créditos de imágenes, fuentes y material de terceros

Toda imagen, fuente o recurso de terceros que use el sitio queda registrado aquí, con su
fuente, autor y licencia. Las fotos de la comunidad están en Sanity y se suben
solo con autorización de quienes aparecen.

## Fuentes

| Fuente | Archivo | Autor | Licencia | Origen |
|---|---|---|---|---|
| Schibsted Grotesk (variable) | `public/fonts/schibsted-grotesk-latin-wght-normal.woff2` | The Schibsted-Grotesk Project Authors | SIL OFL 1.1 (`public/fonts/OFL-schibsted-grotesk.txt`) | npm `@fontsource-variable/schibsted-grotesk@5.3.0` |
| JetBrains Mono (variable) | `public/fonts/jetbrains-mono-latin-wght-normal.woff2` | The JetBrains Mono Project Authors | SIL OFL 1.1 (`public/fonts/OFL-jetbrains-mono.txt`) | npm `@fontsource-variable/jetbrains-mono@5.3.0` |

## Foto de la FIEC

En `public/images/lugares/`, sin personas reconocibles.

| Archivo | Qué muestra | Autor | Origen | Licencia |
|---|---|---|---|---|
| `fiec-*.jpg` | Entrada de la FIEC, recortada | Yesi B. Valdez | https://commons.wikimedia.org/wiki/File:FACHADA_DE_FIEC2.jpg | CC BY-SA 4.0: el crédito sale junto a la foto |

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
